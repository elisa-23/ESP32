from django.db import models

# Create your models here.
class DeviceState(models.Model):
    device_id = models.CharField(max_length=64, primary_key=True)
    state = models.JSONField(default=dict)
    updated_at = models.DateTimeField(auto_now=True)

class DeviceCommand(models.Model):
    device = models.ForeignKey(DeviceState, on_delete=models.CASCADE)
    command = models.JSONField(default=dict)
    created_at = models.DateTimeField(auto_now_add=True)