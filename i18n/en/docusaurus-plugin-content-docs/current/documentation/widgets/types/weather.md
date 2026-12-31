---
title: "Weather"
hide_title: true
description: "The current weather and the forecast for the next four days, from your weather plugin."
keywords: ["forecast", "rain"]
---

<!-- AUTO:HEADER:START - généré par scripts/generateWidgetDocs.js, ne pas modifier -->
<WidgetHero type="weather" name="Weather" plugin="Météo" summary="The current weather and the forecast for the next four days, from your weather plugin." family="Everyday life" familyId="quotidien" since="2.0.0" />

<WidgetShots type="weather" name="Weather" />

<AtGlance view="The conditions, humidity, wind, rain and sun, then the forecast day by day." />
<!-- AUTO:HEADER:END -->

## Filling the widget from a weather plugin {#remplir-le-widget-depuis-un-plugin-météo}

You don't need to choose the commands one by one. In the plugin's window for adding a widget, choose the “Météo” (weather) type, click **Création automatique** (automatic creation) then choose your weather equipment: if its commands have the generic types given below, the widget is filled in one go, forecast included.

- The **Conditions** and **Temperature** commands are needed for the equipment to be offered
- The others are optional: an item without a command isn't shown, and a day without conditions or temperature doesn't appear in the forecast
- If a command is missing afterwards, check its generic type on the weather equipment, or choose it by hand

## Icon {#icône}

As long as no **Picture** is chosen, the icon follows the conditions: sun, sunny spells, clouds, fog, rain, heavy rain, snow, hail, thunderstorm, wind. It comes from the code of the conditions if it is recognized (OpenWeatherMap, WeatherAPI), otherwise from the text, in French, English, Spanish or Catalan.

With the sunrise and sunset times, the icon becomes a moon at night.

## Using it {#utilisation}

- **Tile**: the icon, the temperature and the conditions
- **Card**: in addition, today's minimum and maximum temperatures, and the forecast for the next days (Dynamic style)
- **Big widget** and details page: humidity, wind (the arrow shows where it is going), rain, pressure, sunrise and sunset, then the forecast. For each day, the bar places the temperatures in relation to those of the other days
- The details page also contains the history of the temperature, if the command is historized

In Dynamic style, the forecast and the information (humidity, wind...) can be hidden in the [widget customization](/docs/documentation/widgets/apparence#personnaliser).

<!-- AUTO:CONFIG:START - généré par scripts/generateWidgetDocs.js, ne pas modifier -->
## Configuration {#configuration}

### Commands {#commandes}

<Options>

<Option name="Conditions" type="Info command" required generic="WEATHER_CONDITION">

Current weather conditions, in words (Sunny, Overcast, Showers...)

</Option>

<Option name="Temperature" plugin="Température" type="Numeric info command" required generic="WEATHER_TEMPERATURE">

Current outdoor temperature

</Option>

<Option name="Conditions code" plugin="Code des conditions" type="Info command" generic="WEATHER_CONDITION_ID">

Conditions code (OpenWeatherMap, WeatherAPI or Météo-France), used to choose the icon. Without it, the icon is chosen from the text of the conditions

</Option>

<Option name="Minimum temperature" plugin="Température minimale" type="Numeric info command" generic="WEATHER_TEMPERATURE_MIN">

Today's minimum temperature

</Option>

<Option name="Maximum temperature" plugin="Température maximale" type="Numeric info command" generic="WEATHER_TEMPERATURE_MAX">

Today's maximum temperature

</Option>

<Option name="Humidity" plugin="Humidité" type="Numeric info command" generic="WEATHER_HUMIDITY">

Outdoor humidity in %

</Option>

<Option name="Wind" plugin="Vent" type="Numeric info command" generic="WEATHER_WIND_SPEED">

Wind speed

</Option>

<Option name="Wind direction" plugin="Direction du vent" type="Info command" generic="WEATHER_WIND_DIRECTION">

Wind direction in degrees (0 = north) or as compass points

</Option>

<Option name="Rain" plugin="Pluie" type="Numeric info command" generic="WEATHER_RAIN">

Amount of rain, or probability of rain in %

</Option>

<Option name="Pressure" plugin="Pression" type="Numeric info command" generic="WEATHER_PRESSURE">

Atmospheric pressure

</Option>

<Option name="Sunrise" plugin="Lever du soleil" type="Info command" generic="WEATHER_SUNRISE">

Sunrise time (0745, 07:45 or timestamp). With the sunset, shows the night icons

</Option>

<Option name="Sunset" plugin="Coucher du soleil" type="Info command" generic="WEATHER_SUNSET">

Sunset time (1830, 18:30 or timestamp)

</Option>

</Options>

<details>
<summary>Forecast for the next four days</summary>

<Options>

<Option name="Conditions D+1" plugin="Conditions J+1" type="Info command" generic="WEATHER_CONDITION_1">

Conditions forecast for D+1, in words

</Option>

<Option name="Conditions code D+1" plugin="Code des conditions J+1" type="Info command" generic="WEATHER_CONDITION_ID_1">

Code of the conditions forecast for D+1, used to choose the icon

</Option>

<Option name="Minimum temperature D+1" plugin="Température minimale J+1" type="Numeric info command" generic="WEATHER_TEMPERATURE_MIN_1">

Minimum temperature forecast for D+1

</Option>

<Option name="Maximum temperature D+1" plugin="Température maximale J+1" type="Numeric info command" generic="WEATHER_TEMPERATURE_MAX_1">

Maximum temperature forecast for D+1

</Option>

<Option name="Rain D+1" plugin="Pluie J+1" type="Numeric info command" generic="WEATHER_RAIN_1">

Rain forecast for D+1 (amount, or probability in %)

</Option>

<Option name="Conditions D+2" plugin="Conditions J+2" type="Info command" generic="WEATHER_CONDITION_2">

Conditions forecast for D+2, in words

</Option>

<Option name="Conditions code D+2" plugin="Code des conditions J+2" type="Info command" generic="WEATHER_CONDITION_ID_2">

Code of the conditions forecast for D+2, used to choose the icon

</Option>

<Option name="Minimum temperature D+2" plugin="Température minimale J+2" type="Numeric info command" generic="WEATHER_TEMPERATURE_MIN_2">

Minimum temperature forecast for D+2

</Option>

<Option name="Maximum temperature D+2" plugin="Température maximale J+2" type="Numeric info command" generic="WEATHER_TEMPERATURE_MAX_2">

Maximum temperature forecast for D+2

</Option>

<Option name="Rain D+2" plugin="Pluie J+2" type="Numeric info command" generic="WEATHER_RAIN_2">

Rain forecast for D+2 (amount, or probability in %)

</Option>

<Option name="Conditions D+3" plugin="Conditions J+3" type="Info command" generic="WEATHER_CONDITION_3">

Conditions forecast for D+3, in words

</Option>

<Option name="Conditions code D+3" plugin="Code des conditions J+3" type="Info command" generic="WEATHER_CONDITION_ID_3">

Code of the conditions forecast for D+3, used to choose the icon

</Option>

<Option name="Minimum temperature D+3" plugin="Température minimale J+3" type="Numeric info command" generic="WEATHER_TEMPERATURE_MIN_3">

Minimum temperature forecast for D+3

</Option>

<Option name="Maximum temperature D+3" plugin="Température maximale J+3" type="Numeric info command" generic="WEATHER_TEMPERATURE_MAX_3">

Maximum temperature forecast for D+3

</Option>

<Option name="Rain D+3" plugin="Pluie J+3" type="Numeric info command" generic="WEATHER_RAIN_3">

Rain forecast for D+3 (amount, or probability in %)

</Option>

<Option name="Conditions D+4" plugin="Conditions J+4" type="Info command" generic="WEATHER_CONDITION_4">

Conditions forecast for D+4, in words

</Option>

<Option name="Conditions code D+4" plugin="Code des conditions J+4" type="Info command" generic="WEATHER_CONDITION_ID_4">

Code of the conditions forecast for D+4, used to choose the icon

</Option>

<Option name="Minimum temperature D+4" plugin="Température minimale J+4" type="Numeric info command" generic="WEATHER_TEMPERATURE_MIN_4">

Minimum temperature forecast for D+4

</Option>

<Option name="Maximum temperature D+4" plugin="Température maximale J+4" type="Numeric info command" generic="WEATHER_TEMPERATURE_MAX_4">

Maximum temperature forecast for D+4

</Option>

<Option name="Rain D+4" plugin="Pluie J+4" type="Numeric info command" generic="WEATHER_RAIN_4">

Rain forecast for D+4 (amount, or probability in %)

</Option>

</Options>

</details>

And as for all widgets: Name, Display name, Subtitle, Picture, Pictures under conditions, Forced display, Additional widgets, Hide the device. See the [common settings](../reglages.md).

## Variables {#variables}

To be written in the name, the subtitle or a condition: the app replaces them with their value. See the [dynamic texts](../textes-dynamiques.md).

| Variable | Value |
|---|---|
| `#room#` | Room |
| `#value#` | Temperature |
| `#conditions#` | Weather conditions |
| `#min#` | Today's minimum temperature |
| `#max#` | Today's maximum temperature |

<!-- AUTO:CONFIG:END -->
