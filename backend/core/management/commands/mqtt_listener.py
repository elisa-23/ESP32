import json

import paho.mqtt.client as mqtt
from django.conf import settings
from django.core.management.base import BaseCommand, CommandError

from core.models import DeviceState


class Command(BaseCommand):
	help = "Subscribe to the traffic-light MQTT topic and save reported state."

	def handle(self, *args, **options):
		client = mqtt.Client(
			callback_api_version=mqtt.CallbackAPIVersion.VERSION2,
			client_id=f"django-{settings.MQTT_DEVICE_ID}",
			protocol=mqtt.MQTTv311,
		)
		if settings.MQTT_USERNAME:
			client.username_pw_set(
				settings.MQTT_USERNAME,
				settings.MQTT_PASSWORD or None,
			)

		client.on_connect = self._on_connect
		client.on_message = self._on_message

		self.stdout.write(
			f"Connecting to MQTT broker {settings.MQTT_HOST}:{settings.MQTT_PORT}"
		)
		try:
			client.connect(settings.MQTT_HOST, settings.MQTT_PORT, keepalive=60)
			client.loop_forever()
		except (OSError, mqtt.MQTTException) as exc:
			raise CommandError(f"MQTT listener stopped: {exc}") from exc
		finally:
			client.disconnect()

	def _on_connect(self, client, userdata, connect_flags, reason_code, properties):
		if reason_code != 0:
			self.stderr.write(f"MQTT connection rejected: {reason_code}")
			return

		result, _message_id = client.subscribe(settings.MQTT_TOPIC, qos=1)
		if result != mqtt.MQTT_ERR_SUCCESS:
			self.stderr.write(f"Could not subscribe to {settings.MQTT_TOPIC}")
			return

		self.stdout.write(f"Connected; subscribed to {settings.MQTT_TOPIC}")

	def _on_message(self, client, userdata, message):
		try:
			state = json.loads(message.payload.decode("utf-8"))
		except (UnicodeDecodeError, json.JSONDecodeError) as exc:
			self.stderr.write(f"Ignoring invalid JSON on {message.topic}: {exc}")
			return

		if not isinstance(state, dict) or not {"light1", "light2"}.issubset(state):
			self.stderr.write(
				f"Ignoring unexpected payload on {message.topic}; "
				"expected light1 and light2 fields"
			)
			return

		DeviceState.objects.update_or_create(
			device_id=settings.MQTT_DEVICE_ID,
			defaults={"state": state},
		)
		self.stdout.write(
			f"Saved {settings.MQTT_DEVICE_ID}: "
			f"light1={state['light1']}, light2={state['light2']}"
		)
