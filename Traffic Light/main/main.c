#include <stdio.h>
#include "freertos/FreeRTOS.h"
#include "freertos/task.h"
#include "driver/gpio.h"
#include "sdkconfig.h"
#include "esp_log.h"

// Define the GPIO pin for the LED (GPIO 2 is common for onboard LEDs)
#define RED_GPIO GPIO_NUM_4
#define YELLOW_GPIO GPIO_NUM_0
#define GREEN_GPIO GPIO_NUM_2

// Define the time the LED is on for
#define ON_PERIOD_MS 5000

static const char *TAG = "traffic light";

void app_main(void)
{
    // Configuring the GPIO Pins
    // Clears previous configurations of the pin
    gpio_reset_pin(RED_GPIO);
    gpio_reset_pin(YELLOW_GPIO);
    gpio_reset_pin(GREEN_GPIO);

    // Configures each pin as an output
    ESP_ERROR_CHECK(gpio_set_direction(RED_GPIO, GPIO_MODE_OUTPUT));
    ESP_ERROR_CHECK(gpio_set_direction(YELLOW_GPIO, GPIO_MODE_OUTPUT));
    ESP_ERROR_CHECK(gpio_set_direction(GREEN_GPIO, GPIO_MODE_OUTPUT));

    // Initialize the level of the LEDs
    uint32_t red_level = 0;
    uint32_t yellow_level = 0;
    uint32_t green_level = 0;

    // Initialize which one turns on
    int current_light = 0; // 0: Red, 1: Yellow, 2: Green

    while (1) // Ensures the code runs indefinitely
    {
        // Log the current light state
        ESP_LOGI(TAG, "CURRENT: %s",
                 (current_light == 0)   ? "RED"
                 : (current_light == 1) ? "YELLOW"
                 : (current_light == 2) ? "GREEN"
                                        : "UNKNOWN");

        // Set the GPIO levels based on the current light state
        switch (current_light)
        {
        case 0: // Red light
            red_level = 1;
            yellow_level = 0;
            green_level = 0;
            current_light = 1;
            break;

        case 1: // Yellow light
            red_level = 0;
            yellow_level = 1;
            green_level = 0;
            current_light = 2;
            break;

        case 2: // Green light
            red_level = 0;
            yellow_level = 0;
            green_level = 1;
            current_light = 0;
            break;

        default:
            red_level = 0;
            yellow_level = 0;
            green_level = 0;
            ESP_LOGE(TAG, "Invalid light state");
            break;
        }

        // Set the GPIO levels for the LEDs
        gpio_set_level(RED_GPIO, red_level);
        gpio_set_level(YELLOW_GPIO, yellow_level);
        gpio_set_level(GREEN_GPIO, green_level);

        vTaskDelay(pdMS_TO_TICKS(ON_PERIOD_MS)); // Wait for the defined period
    }
}