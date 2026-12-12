
from rest_framework.permissions import BasePermission, SAFE_METHODS


class IsSellerOrReadOnly(BasePermission):

    SELLER_ROLES = ['farmer', 'supplier', 'cooperative']

    def has_permission(self, request, view):

        if request.method in SAFE_METHODS:
            return True

        if not request.user or not request.user.is_authenticated:
            return False

        try:
            return request.user.profile.role in self.SELLER_ROLES
        except Exception:
            return False

    def has_object_permission(self, request, view, obj):

        if request.method in SAFE_METHODS:
            return True

        return obj.seller == request.user
