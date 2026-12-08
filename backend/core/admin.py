from django.contrib import admin
from .models import DeviceState, DeviceCommand

# Register your models here.
admin.site.register(DeviceState)
admin.site.register(DeviceCommand)