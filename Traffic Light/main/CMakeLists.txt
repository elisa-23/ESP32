idf_component_register(SRCS "main.c" "wifi.c"
                    INCLUDE_DIRS "."
                    REQUIRES esp_driver_gpio esp_wifi esp_event esp_netif nvs_flash esp_err esp_log)
