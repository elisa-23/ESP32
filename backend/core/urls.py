from django.urls import path, include
from rest_framework import routers
from .views import DeviceStateViewSet

router = routers.DefaultRouter()
router.register(r'device-state', DeviceStateViewSet)

urlpatterns = [
    path('', include(router.urls)),
]