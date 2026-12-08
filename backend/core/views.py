from django.shortcuts import render
from rest_framework import viewsets
from .models import DeviceState
from .serializers import DeviceStateSerializer

# Create your views here.

class DeviceStateViewSet(viewsets.ModelViewSet):
    queryset = DeviceState.objects.all()
    serializer_class = DeviceStateSerializer