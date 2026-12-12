
from django.contrib import admin
from .models import UserProfile, Category, Product
from .models import Order, OrderItem
from .models import (
    UserProfile,
    Category,
    Product,
    Order,
    OrderItem,
    Payment,
    Delivery,
)

@admin.register(UserProfile)
class UserProfileAdmin(admin.ModelAdmin):
    list_display = (
        'user',
        'role',
        'phone_number',
        'location',
        'business_name',
        'created_at',
    )
    list_filter = ('role', 'created_at')
    search_fields = (
        'user__username',
        'user__email',
        'phone_number',
        'business_name',
    )


@admin.register(Category)
class CategoryAdmin(admin.ModelAdmin):
    list_display = ('name', 'category_type', 'created_at')
    list_filter = ('category_type',)
    search_fields = ('name',)


@admin.register(Product)
class ProductAdmin(admin.ModelAdmin):
    list_display = (
        'name',
        'seller',
        'category',
        'price',
        'unit',
        'quantity_available',
        'is_available',
    )
    list_filter = ('category', 'unit', 'is_available')
    search_fields = ('name', 'description', 'location')

class OrderItemInline(admin.TabularInline):
    model = OrderItem
    extra = 0


@admin.register(Order)
class OrderAdmin(admin.ModelAdmin):
    list_display = (
        'order_number',
        'buyer',
        'status',
        'payment_status',
        'total_amount',
        'created_at',
    )

    list_filter = (
        'status',
        'payment_status',
        'delivery_method',
    )

    search_fields = (
        'order_number',
        'buyer__username',
    )

    inlines = [OrderItemInline]


@admin.register(OrderItem)
class OrderItemAdmin(admin.ModelAdmin):
    list_display = (
        'order',
        'product',
        'quantity',
        'unit_price',
    )
    

@admin.register(Payment)
class PaymentAdmin(admin.ModelAdmin):

    list_display = (
        'order',
        'payment_method',
        'amount',
        'status',
        'transaction_reference',
        'created_at',
    )

    list_filter = ('payment_method', 'status')

    search_fields = (
        'order__order_number',
        'transaction_reference',
        'provider_reference',
    )


@admin.register(Delivery)
class DeliveryAdmin(admin.ModelAdmin):

    list_display = (
        'order',
        'delivery_method',
        'delivery_status',
        'county',
        'town',
        'tracking_number',
        'estimated_delivery',
    )

    list_filter = ('delivery_method', 'delivery_status', 'county')

    search_fields = (
        'order__order_number',
        'tracking_number',
        'town',
        'county',
    )
    