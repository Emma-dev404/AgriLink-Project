
import logging
from decimal import Decimal

from django.db import transaction
from django.db.models import Q
from django.utils import timezone

from rest_framework import generics, status
from rest_framework.permissions import AllowAny, IsAuthenticated
from rest_framework.response import Response
from rest_framework.views import APIView

from rest_framework_simplejwt.views import TokenObtainPairView

from .models import (
    Category,
    Product,
    UserProfile,
    Order,
    Payment,
)

from .serializers import (
    RegisterSerializer,
    CategorySerializer,
    ProductSerializer,
    UserProfileDetailSerializer,
    OrderSerializer,
    OrderCreateSerializer,
    EmailTokenObtainPairSerializer,
)

from .permissions import IsSellerOrReadOnly

from .mpesa import (
    initiate_stk_push,
    normalize_mpesa_phone,
)


logger = logging.getLogger(__name__)


# ==========================================
# CATEGORY LIST
# ==========================================

class CategoryListView(generics.ListAPIView):
    queryset = Category.objects.all().order_by('name')
    serializer_class = CategorySerializer
    permission_classes = [AllowAny]


# ==========================================
# PRODUCT LIST AND CREATE
# ==========================================

class ProductListCreateView(generics.ListCreateAPIView):
    serializer_class = ProductSerializer
    permission_classes = [IsSellerOrReadOnly]

    def get_queryset(self):
        queryset = Product.objects.select_related(
            'seller',
            'category'
        ).order_by('-created_at')

        # Show available products to everyone.
        # Sellers can also see their own unavailable products.
        if self.request.user.is_authenticated:
            profile = getattr(self.request.user, 'profile', None)

            if profile and profile.role in [
                'farmer',
                'supplier',
                'cooperative'
            ]:
                queryset = queryset.filter(
                    Q(is_available=True) |
                    Q(
                        seller=self.request.user,
                        is_available=False
                    )
                )
            else:
                queryset = queryset.filter(is_available=True)
        else:
            queryset = queryset.filter(is_available=True)

        # Search by product name or description
        search = self.request.query_params.get('search')

        if search:
            queryset = queryset.filter(
                Q(name__icontains=search) |
                Q(description__icontains=search)
            )

        # Filter by category
        category = self.request.query_params.get('category')

        if category:
            queryset = queryset.filter(category_id=category)

        # Filter by product type
        category_type = self.request.query_params.get('type')

        if category_type:
            queryset = queryset.filter(
                category__category_type=category_type
            )

        # Filter by location
        location = self.request.query_params.get('location')

        if location:
            queryset = queryset.filter(
                location__icontains=location
            )

        # Minimum price
        min_price = self.request.query_params.get('min_price')

        if min_price:
            queryset = queryset.filter(price__gte=min_price)

        # Maximum price
        max_price = self.request.query_params.get('max_price')

        if max_price:
            queryset = queryset.filter(price__lte=max_price)

        # Sorting
        ordering = self.request.query_params.get('ordering')

        allowed_ordering = {
            'price': 'price',
            '-price': '-price',
            'newest': '-created_at',
            'oldest': 'created_at',
            'name': 'name',
            '-name': '-name',
        }

        if ordering in allowed_ordering:
            queryset = queryset.order_by(
                allowed_ordering[ordering]
            )

        return queryset

    def perform_create(self, serializer):
        serializer.save(seller=self.request.user)


# ==========================================
# PRODUCT DETAILS
# ==========================================

class ProductDetailView(generics.RetrieveUpdateDestroyAPIView):
    queryset = Product.objects.select_related(
        'seller',
        'category'
    )
    serializer_class = ProductSerializer
    permission_classes = [IsSellerOrReadOnly]


# ==========================================
# USER REGISTRATION
# ==========================================

class RegisterView(generics.CreateAPIView):
    serializer_class = RegisterSerializer
    permission_classes = [AllowAny]


# ==========================================
# USER PROFILE
# ==========================================

class MyProfileView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        profile = UserProfile.objects.filter(
            user=request.user
        ).first()

        if not profile:
            return Response(
                {
                    "message": "No profile exists for this user yet."
                },
                status=status.HTTP_404_NOT_FOUND
            )

        serializer = UserProfileDetailSerializer(profile)
        return Response(serializer.data)


# ==========================================
# ORDER CREATION
# ==========================================

class OrderCreateView(generics.CreateAPIView):
    serializer_class = OrderCreateSerializer
    permission_classes = [IsAuthenticated]

    def get_serializer_context(self):
        context = super().get_serializer_context()
        context['request'] = self.request
        return context


# ==========================================
# BUYER ORDERS
# ==========================================

class BuyerOrderListView(generics.ListAPIView):
    serializer_class = OrderSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        return Order.objects.filter(
            buyer=self.request.user
        ).prefetch_related(
            'items__product'
        ).order_by('-created_at')


# ==========================================
# SELLER ORDERS
# ==========================================

class SellerOrderListView(generics.ListAPIView):
    serializer_class = OrderSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        return Order.objects.filter(
            items__product__seller=self.request.user
        ).distinct().prefetch_related(
            'items__product'
        ).order_by('-created_at')


# ==========================================
# EMAIL LOGIN
# ==========================================

class EmailTokenObtainPairView(TokenObtainPairView):
    serializer_class = EmailTokenObtainPairSerializer


# ==========================================
# M-PESA STK PUSH INITIATION
# ==========================================

class MpesaInitiateView(APIView):
    permission_classes = [IsAuthenticated]

    def post(self, request):

        order_id = request.data.get("order_id")
        phone = request.data.get("phone_number")

        if not order_id or not phone:
            return Response(
                {
                    "error": "Order ID and phone number are required."
                },
                status=status.HTTP_400_BAD_REQUEST
            )

        # Validate phone number
        try:
            phone = normalize_mpesa_phone(phone)

        except ValueError as error:
            return Response(
                {"error": str(error)},
                status=status.HTTP_400_BAD_REQUEST
            )

        # Find order and create payment record
        try:
            with transaction.atomic():

                order = Order.objects.select_for_update().get(
                    id=order_id,
                    buyer=request.user
                )

                if order.payment_status == "paid":
                    return Response(
                        {
                            "error": "This order has already been paid."
                        },
                        status=status.HTTP_400_BAD_REQUEST
                    )

                # Prevent duplicate pending payments
                existing_payment = Payment.objects.filter(
                    order=order,
                    payment_method="mpesa",
                    status__in=["pending", "processing"]
                ).first()

                if existing_payment:
                    return Response(
                        {
                            "error": (
                                "A payment request is already pending "
                                "for this order."
                            )
                        },
                        status=status.HTTP_400_BAD_REQUEST
                    )

                amount = Decimal(str(order.total_amount))

                if amount < 1 or amount != amount.to_integral_value():
                    return Response(
                        {
                            "error": (
                                "The order amount must be a whole "
                                "KES amount of at least 1."
                            )
                        },
                        status=status.HTTP_400_BAD_REQUEST
                    )

                payment = Payment.objects.create(
                    order=order,
                    payment_method="mpesa",
                    amount=amount,
                    status="pending"
                )

        except Order.DoesNotExist:
            return Response(
                {"error": "Order not found."},
                status=status.HTTP_404_NOT_FOUND
            )

        # Send STK Push request to Safaricom
        try:
            mpesa_response = initiate_stk_push(
                amount=payment.amount,
                phone=phone,
                account_reference=str(order.order_number)
            )

            checkout_id = mpesa_response.get("CheckoutRequestID")

            if not checkout_id:
                raise ValueError(
                    "Safaricom did not return a Checkout Request ID."
                )

            payment.provider_reference = checkout_id
            payment.status = "processing"

            payment.save(
                update_fields=[
                    "provider_reference",
                    "status"
                ]
            )

            return Response(
                {
                    "message": (
                        "STK Push sent. Please check your phone "
                        "and enter your M-Pesa PIN."
                    ),
                    "payment_id": payment.id,
                    "checkout_request_id": payment.provider_reference,
                    "amount": str(payment.amount),
                },
                status=status.HTTP_200_OK
            )

        except Exception:
            payment.status = "failed"
            payment.save(update_fields=["status"])

            logger.exception(
                "M-Pesa STK Push initiation failed for payment %s.",
                payment.id
            )

            return Response(
                {
                    "error": (
                        "Unable to initiate M-Pesa payment. "
                        "Please try again."
                    )
                },
                status=status.HTTP_502_BAD_GATEWAY
            )


# ==========================================
# M-PESA CALLBACK
# ==========================================


class MpesaCallbackView(APIView):
    permission_classes = [AllowAny]
    authentication_classes = []

    def post(self, request):

        callback = (
            request.data.get("Body", {})
            .get("stkCallback", {})
        )

        checkout_id = callback.get("CheckoutRequestID")
        result_code = callback.get("ResultCode")
        result_desc = callback.get("ResultDesc", "No description provided")

        if not checkout_id or result_code is None:
            logger.warning("Received an invalid M-Pesa callback.")
            return Response({
                "ResultCode": 0,
                "ResultDesc": "Accepted"
            })

        logger.info(
            "M-Pesa callback received. Checkout ID: %s, Result Code: %s, Description: %s",
            checkout_id,
            result_code,
            result_desc
        )

        try:
            with transaction.atomic():

                payment = Payment.objects.select_for_update().filter(
                    provider_reference=checkout_id,
                    payment_method="mpesa"
                ).first()

                if not payment:
                    logger.warning(
                        "Unknown M-Pesa checkout ID received: %s",
                        checkout_id
                    )
                    return Response({
                        "ResultCode": 0,
                        "ResultDesc": "Accepted"
                    })

                if payment.status == "completed":
                    logger.info(
                        "Duplicate successful callback ignored for payment %s.",
                        payment.id
                    )
                    return Response({
                        "ResultCode": 0,
                        "ResultDesc": "Accepted"
                    })

                order = Order.objects.select_for_update().get(
                    id=payment.order_id
                )

                if str(result_code) == "0":

                    items = callback.get(
                        "CallbackMetadata", {}
                    ).get("Item", [])

                    metadata = {
                        item.get("Name"): item.get("Value")
                        for item in items
                    }

                    receipt = metadata.get("MpesaReceiptNumber")
                    paid_amount = metadata.get("Amount")

                    if not receipt or paid_amount is None:
                        logger.error(
                            "Successful callback missing payment details for payment %s.",
                            payment.id
                        )
                        return Response({
                            "ResultCode": 0,
                            "ResultDesc": "Accepted"
                        })

                    if Decimal(str(paid_amount)) != payment.amount:
                        logger.error(
                            "M-Pesa amount mismatch for payment %s. Expected: %s, received: %s.",
                            payment.id,
                            payment.amount,
                            paid_amount
                        )
                        return Response({
                            "ResultCode": 0,
                            "ResultDesc": "Accepted"
                        })

                    if order.payment_status != "paid":

                        payment.transaction_reference = str(receipt)
                        payment.status = "completed"
                        payment.paid_at = timezone.now()

                        payment.save(
                            update_fields=[
                                "transaction_reference",
                                "status",
                                "paid_at",
                            ]
                        )

                        order.payment_status = "paid"
                        order.save(update_fields=["payment_status"])

                        logger.info(
                            "Payment %s completed successfully. Receipt: %s",
                            payment.id,
                            receipt
                        )

                    else:
                        logger.warning(
                            "Order %s was already paid before this callback.",
                            order.id
                        )

                else:
                    payment.status = "failed"
                    payment.save(update_fields=["status"])

                    if order.payment_status != "paid":
                        order.payment_status = "pending"
                        order.save(update_fields=["payment_status"])

                    logger.warning(
                        "M-Pesa payment %s failed. Result Code: %s. Description: %s",
                        payment.id,
                        result_code,
                        result_desc
                    )

        except Exception:
            logger.exception("Error processing M-Pesa callback.")

        return Response({
            "ResultCode": 0,
            "ResultDesc": "Accepted"
        })
