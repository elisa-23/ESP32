idf_component_register(SRCS "mqtt.c" "main.c" "wifi.c"
                    INCLUDE_DIRS "."
                    REQUIRES esp_driver_gpio log mqtt esp_wifi esp_event esp_netif nvs_flash freertos)
