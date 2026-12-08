#include <stdio.h>
#include "freertos/FreeRTOS.h"
#include "freertos/task.h"
#include "driver/gpio.h"
#include "sdkconfig.h"
#include "esp_log.h"
#include "mqtt.h"
#include "wifi.h"

#define ONBOARD_LED_GPIO GPIO_NUM_2

struct traffic_light
{
    int red_gpio;
    int yellow_gpio;
    int green_gpio;
};

struct traffic_light one = {
    .red_gpio = GPIO_NUM_27,
    .yellow_gpio = GPIO_NUM_14,
    .green_gpio = GPIO_NUM_12};

struct traffic_light two = {
    .red_gpio = GPIO_NUM_32,
    .yellow_gpio = GPIO_NUM_33,
    .green_gpio = GPIO_NUM_25};

#define YELLOW_PERIOD_MS 2000
#define GREEN_PERIOD_MS 4000

#define WAIT_PERIOD_MS 1500

#define ONBOARD_LED_PERIOD_MS 1000

void onboard_led_task(void *arg)
{
    while (1)
    {
        gpio_set_level(ONBOARD_LED_GPIO, 1);
        vTaskDelay(pdMS_TO_TICKS(ONBOARD_LED_PERIOD_MS));
        gpio_set_level(ONBOARD_LED_GPIO, 0);
        vTaskDelay(pdMS_TO_TICKS(ONBOARD_LED_PERIOD_MS));
    }
}

static void set_traffic_light(struct traffic_light *light, int red, int yellow, int green)
{
    gpio_set_level(light->red_gpio, red);
    gpio_set_level(light->yellow_gpio, yellow);
    gpio_set_level(light->green_gpio, green);
}

static void traffic_controller_task(void *arg)
{
    (void)arg;

    while (1)
    {
        set_traffic_light(&one, 1, 0, 0);
        set_traffic_light(&two, 1, 0, 0);
        mqtt_publish_light_state("RED", "RED");
        vTaskDelay(pdMS_TO_TICKS(WAIT_PERIOD_MS));

        set_traffic_light(&one, 0, 0, 1);
        set_traffic_light(&two, 1, 0, 0);
        mqtt_publish_light_state("GREEN", "RED");
        vTaskDelay(pdMS_TO_TICKS(GREEN_PERIOD_MS));

        set_traffic_light(&one, 0, 1, 0);
        set_traffic_light(&two, 1, 0, 0);
        mqtt_publish_light_state("YELLOW", "RED");
        vTaskDelay(pdMS_TO_TICKS(YELLOW_PERIOD_MS));

        set_traffic_light(&one, 1, 0, 0);
        set_traffic_light(&two, 1, 0, 0);
        mqtt_publish_light_state("RED", "RED");
        vTaskDelay(pdMS_TO_TICKS(WAIT_PERIOD_MS));

        set_traffic_light(&one, 1, 0, 0);
        set_traffic_light(&two, 0, 0, 1);
        mqtt_publish_light_state("RED", "GREEN");
        vTaskDelay(pdMS_TO_TICKS(GREEN_PERIOD_MS));

        set_traffic_light(&one, 1, 0, 0);
        set_traffic_light(&two, 0, 1, 0);
        mqtt_publish_light_state("RED", "YELLOW");
        vTaskDelay(pdMS_TO_TICKS(YELLOW_PERIOD_MS));
    }
}

void init_traffic_light(void *arg)
{
    struct traffic_light *light = (struct traffic_light *)arg;

    gpio_reset_pin(light->red_gpio);
    gpio_reset_pin(light->yellow_gpio);
    gpio_reset_pin(light->green_gpio);

    gpio_set_direction(light->red_gpio, GPIO_MODE_OUTPUT);
    gpio_set_direction(light->yellow_gpio, GPIO_MODE_OUTPUT);
    gpio_set_direction(light->green_gpio, GPIO_MODE_OUTPUT);
}

void app_main(void)
{
    init_traffic_light(&one);
    init_traffic_light(&two);
    set_traffic_light(&one, 1, 0, 0);
    set_traffic_light(&two, 1, 0, 0);

    gpio_reset_pin(ONBOARD_LED_GPIO);
    gpio_set_direction(ONBOARD_LED_GPIO, GPIO_MODE_OUTPUT);

    xTaskCreate(traffic_controller_task, "traffic_controller_task", 2048, NULL, 5, NULL);
    xTaskCreate(onboard_led_task, "onboard_led_task", 2048, NULL, 5, NULL);

    wifi_init_sta();
    mqtt_start();
}