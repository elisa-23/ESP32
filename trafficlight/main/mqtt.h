#ifndef MQTT_H
#define MQTT_H

/** Start the MQTT client. Wi-Fi must already be connected. */
void mqtt_start(void);

/** Publish the latest colors for the two traffic lights as JSON on `traffic`. */
void mqtt_publish_light_state(const char *light_one, const char *light_two);

#endif // MQTT_H
