
from django.urls import path

from rest_framework_simplejwt.views import (
    TokenObtainPairView,
    TokenRefreshView,
)

from .views import (
    CategoryListView,
    MpesaCallbackView,
    MpesaInitiateView,
    ProductListCreateView,
    ProductDetailView,
    RegisterView,
    MyProfileView,
    OrderCreateView,
    BuyerOrderListView,
    SellerOrderListView,
    EmailTokenObtainPairView,
    MpesaInitiateView,
    MpesaCallbackView,
)

urlpatterns = [
    # Categories
    path('categories/', CategoryListView.as_view(), name='category-list'),

    # Products
    path('products/', ProductListCreateView.as_view(), name='product-list-create'),
    path('products/<int:pk>/', ProductDetailView.as_view(), name='product-detail'),

    # Authentication
    path('register/', RegisterView.as_view(), name='register'),
    path(
    'login/',
    EmailTokenObtainPairView.as_view(),
    name='token-obtain-pair'
),
    path('token/refresh/', TokenRefreshView.as_view(), name='token-refresh'),

    # User profile
    path('profile/', MyProfileView.as_view(), name='my-profile'),
    
    path('orders/create/', OrderCreateView.as_view(), name='order-create'),
path('orders/my-orders/', BuyerOrderListView.as_view(), name='buyer-orders'),
path('orders/seller-orders/', SellerOrderListView.as_view(), name='seller-orders'),
# M-Pesa Payments
path(
    'payments/mpesa/initiate/',
    MpesaInitiateView.as_view(),
    name='mpesa-initiate'
),

path(
    'payments/mpesa/callback/',
    MpesaCallbackView.as_view(),
    name='mpesa-callback'
),

]
