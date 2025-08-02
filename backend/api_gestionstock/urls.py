from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import ClientViewSet, ProductViewSet, InvoiceViewSet, InvoiceItemViewSet

router = DefaultRouter()
router.register('clients', ClientViewSet)
router.register('products', ProductViewSet) 
router.register('invoices', InvoiceViewSet)
router.register('invoice-items', InvoiceItemViewSet)


urlpatterns = [
    path('', include(router.urls)),
]
