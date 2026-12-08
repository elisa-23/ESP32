#include "mqtt.h"

#include "esp_event.h"
#include "esp_log.h"
#include "mqtt_client.h"
#include "freertos/FreeRTOS.h"

#include <stdbool.h>
#include <stdio.h>
#include <string.h>

#define BROKER_URI "mqtt://100.101.74.141:1883" // CHANGE to your computer's IP
// mqtt://       = the protocol to speak
// 192.168.1.50  = where the broker lives (your computer's IP, not "localhost")
// 1883          = the port, MQTT's usual door number
#define TOPIC "traffic" // the channel name the message is sent to

static const char *TAG = "traffic_mqtt"; // label printed in front of our log messages

#define STATE_PAYLOAD_SIZE 96

static portMUX_TYPE state_mux = portMUX_INITIALIZER_UNLOCKED;
static esp_mqtt_client_handle_t mqtt_client;
static bool mqtt_connected;
static bool has_light_state;
static char latest_light_state[STATE_PAYLOAD_SIZE];

static void publish_latest_light_state(void)
{
    esp_mqtt_client_handle_t client;
    bool connected;
    bool has_state;
    char payload[STATE_PAYLOAD_SIZE];

    portENTER_CRITICAL(&state_mux);
    client = mqtt_client;
    connected = mqtt_connected;
    has_state = has_light_state;
    memcpy(payload, latest_light_state, sizeof(payload));
    portEXIT_CRITICAL(&state_mux);

    if (client == NULL || !connected || !has_state)
    {
        return;
    }

    int message_id = esp_mqtt_client_publish(client, TOPIC, payload, 0, 1, 1);
    if (message_id >= 0)
    {
        ESP_LOGI(TAG, "Queued state on '%s': %s", TOPIC, payload);
    }
    else
    {
        ESP_LOGE(TAG, "Failed to queue light state");
    }
}

void mqtt_publish_light_state(const char *light_one, const char *light_two)
{
    char payload[STATE_PAYLOAD_SIZE] = {0};
    snprintf(payload, sizeof(payload),
             "{\"light1\":\"%s\",\"light2\":\"%s\"}",
             light_one, light_two);

    portENTER_CRITICAL(&state_mux);
    memcpy(latest_light_state, payload, sizeof(latest_light_state));
    has_light_state = true;
    portEXIT_CRITICAL(&state_mux);

    // Keep the most recent state; it will be published when MQTT connects.
    publish_latest_light_state();
}

// The library calls this function whenever something happens with MQTT.
// You never call it yourself. You hand it to the library in app_main().
static void mqtt_event_handler(void *arg,
                               esp_event_base_t base,
                               int32_t event_id,
                               void *event_data)
{
    (void)arg;
    (void)base;

    esp_mqtt_event_handle_t event = event_data;

    if (event_id == MQTT_EVENT_CONNECTED)
    {
        ESP_LOGI(TAG, "Connected to broker");
        portENTER_CRITICAL(&state_mux);
        mqtt_connected = true;
        portEXIT_CRITICAL(&state_mux);
        publish_latest_light_state();
    }
    else if (event_id == MQTT_EVENT_DISCONNECTED)
    {
        ESP_LOGW(TAG, "Disconnected from broker; client will reconnect");
        portENTER_CRITICAL(&state_mux);
        mqtt_connected = false;
        portEXIT_CRITICAL(&state_mux);
    }
    else if (event_id == MQTT_EVENT_PUBLISHED)
    {
        ESP_LOGI(TAG, "Broker acknowledged message id %d", event->msg_id);
    }
    else if (event_id == MQTT_EVENT_ERROR)
    {
        ESP_LOGE(TAG, "MQTT transport/protocol error");
    }
}

void mqtt_start(void)
{
    const esp_mqtt_client_config_t cfg = {
        .broker.address.uri = BROKER_URI,
    };

    esp_mqtt_client_handle_t client = esp_mqtt_client_init(&cfg);
    ESP_ERROR_CHECK(client == NULL ? ESP_FAIL : ESP_OK);

    portENTER_CRITICAL(&state_mux);
    mqtt_client = client;
    portEXIT_CRITICAL(&state_mux);

    ESP_ERROR_CHECK(esp_mqtt_client_register_event(
        client, ESP_EVENT_ANY_ID, mqtt_event_handler, NULL));
    ESP_ERROR_CHECK(esp_mqtt_client_start(client));
}