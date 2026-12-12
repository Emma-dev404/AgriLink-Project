from django.db import models

# Create your models here.
import uuid
from django.db import models
from django.contrib.auth.models import User


class UserProfile(models.Model):

    ROLE_CHOICES = [
        ('farmer', 'Farmer'),
        ('buyer', 'Buyer'),
        ('supplier', 'Supplier'),
        ('wholesaler', 'Wholesaler'),
        ('retailer', 'Retailer'),
        ('cooperative', 'Cooperative'),
    ]

    user = models.OneToOneField(
        User,
        on_delete=models.CASCADE,
        related_name='profile'
    )

    role = models.CharField(
        max_length=20,
        choices=ROLE_CHOICES
    )

    phone_number = models.CharField(
        max_length=20,
        blank=True
    )

    location = models.CharField(
        max_length=150,
        blank=True
    )

    profile_image = models.ImageField(
        upload_to='profile_images/',
        blank=True,
        null=True
    )

    business_name = models.CharField(
        max_length=150,
        blank=True
    )

    created_at = models.DateTimeField(auto_now_add=True)

    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return f"{self.user.username} - {self.get_role_display()}"



class Category(models.Model):

    CATEGORY_TYPES = [
        ('produce', 'Agricultural Produce'),
        ('input', 'Farming Inputs'),
    ]

    name = models.CharField(max_length=100, unique=True)

    category_type = models.CharField(
        max_length=20,
        choices=CATEGORY_TYPES
    )

    description = models.TextField(blank=True)

    image = models.ImageField(
        upload_to='category_images/',
        blank=True,
        null=True
    )

    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.name


class Product(models.Model):

    UNIT_CHOICES = [
        ('kg', 'Kilogram'),
        ('bag', 'Bag'),
        ('piece', 'Piece'),
        ('litre', 'Litre'),
        ('tonne', 'Tonne'),
        ('crate', 'Crate'),
        ('packet', 'Packet'),
    ]

    seller = models.ForeignKey(
        User,
        on_delete=models.CASCADE,
        related_name='products'
    )

    category = models.ForeignKey(
        Category,
        on_delete=models.PROTECT,
        related_name='products'
    )

    name = models.CharField(max_length=150)

    description = models.TextField()

    price = models.DecimalField(
        max_digits=12,
        decimal_places=2
    )

    unit = models.CharField(
        max_length=20,
        choices=UNIT_CHOICES,
        default='kg'
    )

    quantity_available = models.DecimalField(
        max_digits=12,
        decimal_places=2,
        default=0
    )

    location = models.CharField(max_length=150)

    image = models.ImageField(
        upload_to='product_images/',
        blank=True,
        null=True
    )

    is_available = models.BooleanField(default=True)

    created_at = models.DateTimeField(auto_now_add=True)

    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return self.name


import uuid


class Order(models.Model):

    STATUS_CHOICES = [
        ('pending', 'Pending'),
        ('confirmed', 'Confirmed'),
        ('processing', 'Processing'),
        ('ready', 'Ready for Delivery'),
        ('shipped', 'Shipped'),
        ('delivered', 'Delivered'),
        ('cancelled', 'Cancelled'),
    ]

    DELIVERY_CHOICES = [
        ('seller', 'Seller Arranged'),
        ('platform', 'Platform Coordinated'),
    ]

    PAYMENT_STATUS_CHOICES = [
        ('pending', 'Pending'),
        ('paid', 'Paid'),
        ('failed', 'Failed'),
        ('refunded', 'Refunded'),
    ]

    order_number = models.UUIDField(
        default=uuid.uuid4,
        unique=True,
        editable=False
    )

    buyer = models.ForeignKey(
        User,
        on_delete=models.PROTECT,
        related_name='orders'
    )

    status = models.CharField(
        max_length=20,
        choices=STATUS_CHOICES,
        default='pending'
    )

    payment_status = models.CharField(
        max_length=20,
        choices=PAYMENT_STATUS_CHOICES,
        default='pending'
    )

    delivery_method = models.CharField(
        max_length=20,
        choices=DELIVERY_CHOICES
    )

    delivery_address = models.TextField()

    delivery_fee = models.DecimalField(
        max_digits=12,
        decimal_places=2,
        default=0
    )

    total_amount = models.DecimalField(
        max_digits=12,
        decimal_places=2,
        default=0
    )

    notes = models.TextField(blank=True)

    created_at = models.DateTimeField(auto_now_add=True)

    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return f"Order {self.order_number}"


class OrderItem(models.Model):

    order = models.ForeignKey(
        Order,
        on_delete=models.CASCADE,
        related_name='items'
    )

    product = models.ForeignKey(
        Product,
        on_delete=models.PROTECT,
        related_name='order_items'
    )

    quantity = models.DecimalField(
        max_digits=12,
        decimal_places=2
    )

    unit_price = models.DecimalField(
        max_digits=12,
        decimal_places=2
    )

    def __str__(self):
        return f"{self.product.name} - {self.quantity}"

    @property
    def subtotal(self):
        return self.quantity * self.unit_price


class Payment(models.Model):

    PAYMENT_METHODS = [
        ('mpesa', 'M-Pesa'),
        ('card', 'Debit/Credit Card'),
        ('bank', 'Bank Transfer'),
        ('cash', 'Cash on Delivery'),
    ]

    PAYMENT_STATUSES = [
        ('pending', 'Pending'),
        ('processing', 'Processing'),
        ('completed', 'Completed'),
        ('failed', 'Failed'),
        ('refunded', 'Refunded'),
    ]

    order = models.ForeignKey(
        Order,
        on_delete=models.PROTECT,
        related_name='payments'
    )

    payment_method = models.CharField(
        max_length=20,
        choices=PAYMENT_METHODS
    )

    amount = models.DecimalField(
        max_digits=12,
        decimal_places=2
    )

    status = models.CharField(
        max_length=20,
        choices=PAYMENT_STATUSES,
        default='pending'
    )

    transaction_reference = models.CharField(
        max_length=150,
        unique=True,
        null=True,
        blank=True
    )

    provider_reference = models.CharField(
        max_length=150,
        blank=True
    )

    paid_at = models.DateTimeField(
        null=True,
        blank=True
    )

    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"Payment for {self.order.order_number}"


class Delivery(models.Model):

    DELIVERY_STATUSES = [
        ('pending', 'Pending'),
        ('assigned', 'Assigned'),
        ('picked_up', 'Picked Up'),
        ('in_transit', 'In Transit'),
        ('delivered', 'Delivered'),
        ('failed', 'Failed'),
    ]

    DELIVERY_METHODS = [
        ('seller', 'Seller Arranged'),
        ('platform', 'Platform Coordinated'),
    ]

    order = models.OneToOneField(
        Order,
        on_delete=models.CASCADE,
        related_name='delivery'
    )

    delivery_method = models.CharField(
        max_length=20,
        choices=DELIVERY_METHODS
    )

    delivery_status = models.CharField(
        max_length=20,
        choices=DELIVERY_STATUSES,
        default='pending'
    )

    delivery_address = models.TextField()

    county = models.CharField(max_length=100)

    town = models.CharField(max_length=100)

    delivery_person = models.CharField(
        max_length=150,
        blank=True
    )

    delivery_phone = models.CharField(
        max_length=20,
        blank=True
    )

    tracking_number = models.CharField(
        max_length=100,
        unique=True,
        null=True,
        blank=True
    )

    estimated_delivery = models.DateTimeField(
        null=True,
        blank=True
    )

    delivered_at = models.DateTimeField(
        null=True,
        blank=True
    )

    created_at = models.DateTimeField(auto_now_add=True)

    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return f"Delivery for {self.order.order_number}"
