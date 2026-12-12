
from decimal import Decimal

from django.contrib.auth.models import User
from django.db import transaction

from rest_framework import serializers
from rest_framework_simplejwt.serializers import TokenObtainPairSerializer

from .models import (
    UserProfile,
    Category,
    Product,
    Order,
    OrderItem,
    Payment,
    Delivery,
)


# ==========================================
# USER SERIALIZERS
# ==========================================

class UserSerializer(serializers.ModelSerializer):

    class Meta:
        model = User
        fields = [
            'id',
            'username',
            'email',
            'first_name',
            'last_name'
        ]


class UserProfileSerializer(serializers.ModelSerializer):

    user = UserSerializer(read_only=True)

    class Meta:
        model = UserProfile
        fields = [
            'id',
            'user',
            'role',
            'phone_number',
            'location',
            'profile_image',
            'business_name',
            'created_at',
        ]


class UserProfileDetailSerializer(serializers.ModelSerializer):

    username = serializers.CharField(
        source='user.username',
        read_only=True
    )

    email = serializers.EmailField(
        source='user.email',
        read_only=True
    )

    first_name = serializers.CharField(
        source='user.first_name',
        read_only=True
    )

    last_name = serializers.CharField(
        source='user.last_name',
        read_only=True
    )

    class Meta:
        model = UserProfile
        fields = [
            'id',
            'username',
            'email',
            'first_name',
            'last_name',
            'role',
            'phone_number',
            'location',
            'business_name',
            'profile_image',
            'created_at',
        ]

        read_only_fields = [
            'id',
            'username',
            'email',
            'first_name',
            'last_name',
            'role',
            'created_at'
        ]


# ==========================================
# CATEGORY SERIALIZER
# ==========================================

class CategorySerializer(serializers.ModelSerializer):

    class Meta:
        model = Category
        fields = '__all__'


# ==========================================
# PRODUCT SERIALIZER
# ==========================================

class ProductSerializer(serializers.ModelSerializer):

    seller_name = serializers.SerializerMethodField()

    category_name = serializers.CharField(
        source='category.name',
        read_only=True
    )

    category_type = serializers.CharField(
        source='category.category_type',
        read_only=True
    )

    def get_seller_name(self, obj):

        profile = getattr(obj.seller, 'profile', None)

        if profile and profile.business_name:
            return profile.business_name

        return obj.seller.username

    class Meta:
        model = Product

        fields = [
            'id',
            'seller',
            'seller_name',
            'category',
            'category_name',
            'category_type',
            'name',
            'description',
            'price',
            'unit',
            'quantity_available',
            'location',
            'image',
            'is_available',
            'created_at',
            'updated_at',
        ]

        read_only_fields = [
            'id',
            'seller',
            'created_at',
            'updated_at',
        ]


# ==========================================
# ORDER ITEM SERIALIZER
# ==========================================

class OrderItemSerializer(serializers.ModelSerializer):

    product_name = serializers.CharField(
        source='product.name',
        read_only=True
    )

    subtotal = serializers.DecimalField(
        max_digits=14,
        decimal_places=2,
        read_only=True
    )

    class Meta:
        model = OrderItem

        fields = [
            'id',
            'product',
            'product_name',
            'quantity',
            'unit_price',
            'subtotal',
        ]

        read_only_fields = [
            'id',
            'product_name',
            'unit_price',
            'subtotal',
        ]


# ==========================================
# ORDER SERIALIZER
# ==========================================

class OrderSerializer(serializers.ModelSerializer):

    items = OrderItemSerializer(
        many=True,
        read_only=True
    )

    class Meta:
        model = Order
        fields = '__all__'

        read_only_fields = [
            'id',
            'order_number',
            'buyer',
            'payment_status',
            'total_amount',
            'created_at',
            'updated_at',
        ]


# ==========================================
# PAYMENT SERIALIZER
# ==========================================

class PaymentSerializer(serializers.ModelSerializer):

    class Meta:
        model = Payment
        fields = '__all__'

        read_only_fields = [
            'id',
            'amount',
            'status',
            'provider_reference',
            'paid_at',
            'created_at',
        ]


# ==========================================
# DELIVERY SERIALIZER
# ==========================================

class DeliverySerializer(serializers.ModelSerializer):

    class Meta:
        model = Delivery
        fields = '__all__'

        read_only_fields = [
            'id',
            'created_at',
            'updated_at'
        ]


# ==========================================
# USER REGISTRATION SERIALIZER
# ==========================================

class RegisterSerializer(serializers.ModelSerializer):

    password = serializers.CharField(
        write_only=True,
        min_length=8
    )

    confirm_password = serializers.CharField(
        write_only=True
    )

    role = serializers.ChoiceField(
        choices=UserProfile.ROLE_CHOICES,
        write_only=True
    )

    phone_number = serializers.CharField(
        required=False,
        allow_blank=True
    )

    location = serializers.CharField(
        required=False,
        allow_blank=True
    )

    business_name = serializers.CharField(
        required=False,
        allow_blank=True
    )

    class Meta:
        model = User

        fields = [
            'id',
            'username',
            'email',
            'first_name',
            'last_name',
            'password',
            'confirm_password',
            'role',
            'phone_number',
            'location',
            'business_name',
        ]

        read_only_fields = ['id']

    def validate_email(self, value):

        if User.objects.filter(
            email__iexact=value
        ).exists():

            raise serializers.ValidationError(
                "An account with this email already exists."
            )

        return value

    def validate(self, attrs):

        if attrs['password'] != attrs['confirm_password']:

            raise serializers.ValidationError({
                'confirm_password': 'Passwords do not match.'
            })

        return attrs

    @transaction.atomic
    def create(self, validated_data):

        validated_data.pop('confirm_password')

        role = validated_data.pop('role')

        phone_number = validated_data.pop(
            'phone_number', ''
        )

        location = validated_data.pop(
            'location', ''
        )

        business_name = validated_data.pop(
            'business_name', ''
        )

        password = validated_data.pop('password')

        user = User(**validated_data)

        user.set_password(password)
        user.save()

        UserProfile.objects.create(
            user=user,
            role=role,
            phone_number=phone_number,
            location=location,
            business_name=business_name,
        )

        return user


# ==========================================
# ORDER CREATION INPUT SERIALIZERS
# ==========================================

class OrderItemCreateSerializer(serializers.Serializer):

    product_id = serializers.IntegerField(
        min_value=1
    )

    quantity = serializers.DecimalField(
        max_digits=12,
        decimal_places=2,
        min_value=Decimal('0.01')
    )


class OrderCreateSerializer(serializers.Serializer):

    items = OrderItemCreateSerializer(
        many=True
    )

    delivery_method = serializers.ChoiceField(
        choices=Order.DELIVERY_CHOICES
    )

    delivery_address = serializers.CharField()

    county = serializers.CharField(
        max_length=100
    )

    town = serializers.CharField(
        max_length=100
    )

    notes = serializers.CharField(
        required=False,
        allow_blank=True
    )

    def validate_items(self, items):

        if not items:
            raise serializers.ValidationError(
                "An order must contain at least one product."
            )

        product_ids = [
            item['product_id'] for item in items
        ]

        if len(product_ids) != len(set(product_ids)):

            raise serializers.ValidationError(
                "A product cannot appear more than once in an order."
            )

        return items

    @transaction.atomic
    def create(self, validated_data):

        items_data = validated_data.pop('items')

        county = validated_data.pop('county')
        town = validated_data.pop('town')

        request = self.context['request']
        buyer = request.user

        product_ids = [
            item['product_id'] for item in items_data
        ]

        products = Product.objects.select_for_update().select_related(
            'seller',
            'category'
        ).filter(
            id__in=product_ids
        )

        products_by_id = {
            product.id: product for product in products
        }

        if len(products_by_id) != len(product_ids):

            raise serializers.ValidationError(
                "One or more selected products do not exist."
            )

        selected_products = [
            products_by_id[item['product_id']]
            for item in items_data
        ]

        if any(
            product.seller_id == buyer.id
            for product in selected_products
        ):

            raise serializers.ValidationError(
                "You cannot purchase your own products."
            )

        seller_ids = {
            product.seller_id
            for product in selected_products
        }

        if len(seller_ids) > 1:

            raise serializers.ValidationError(
                "Please place separate orders for products "
                "from different sellers."
            )

        total_amount = Decimal('0.00')

        for item in items_data:

            product = products_by_id[item['product_id']]

            if not product.is_available:

                raise serializers.ValidationError(
                    f"{product.name} is currently unavailable."
                )

            if item['quantity'] > product.quantity_available:

                raise serializers.ValidationError(
                    f"Insufficient stock for {product.name}. "
                    f"Available quantity: {product.quantity_available}"
                )

            total_amount += (
                product.price * item['quantity']
            )

        order = Order.objects.create(
            buyer=buyer,
            total_amount=total_amount,
            delivery_fee=Decimal('0.00'),
            **validated_data
        )

        for item in items_data:

            product = products_by_id[item['product_id']]

            OrderItem.objects.create(
                order=order,
                product=product,
                quantity=item['quantity'],
                unit_price=product.price
            )

            product.quantity_available -= item['quantity']

            if product.quantity_available == 0:
                product.is_available = False

            product.save(
                update_fields=[
                    'quantity_available',
                    'is_available',
                    'updated_at'
                ]
            )

        Delivery.objects.create(
            order=order,
            delivery_method=order.delivery_method,
            delivery_address=order.delivery_address,
            county=county,
            town=town
        )

        return order

    def to_representation(self, instance):

        return OrderSerializer(
            instance,
            context=self.context
        ).data


# ==========================================
# EMAIL LOGIN SERIALIZER
# ==========================================

class EmailTokenObtainPairSerializer(TokenObtainPairSerializer):

    def __init__(self, *args, **kwargs):
        super().__init__(*args, **kwargs)

        self.fields.pop(self.username_field, None)
        self.fields['email'] = serializers.EmailField()

    def validate(self, attrs):

        email = attrs.pop('email').strip()

        user = User.objects.filter(
            email__iexact=email
        ).first()

        if not user:
            raise serializers.ValidationError(
                'Invalid email address or password.'
            )

        attrs[self.username_field] = user.get_username()

        return super().validate(attrs)
