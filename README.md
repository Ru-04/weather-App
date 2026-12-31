# Weather App

## Overview

A React Native (Expo) app that shows the current weather for where you are, or for any city you search, using OpenWeatherMap.

## Features

- **Home:** asks for location permission, then shows temperature, "feels like", humidity, wind and a description, with a background and icon that match the conditions
- **Search:** temperature and humidity for a city, with a "City not found" message

## Technology stack

Expo SDK 53, React Native 0.79, TypeScript, Expo Router, `expo-location`, `expo-linear-gradient` and the OpenWeatherMap current weather API.

## How it works

The Home tab reads the device position with `expo-location` and requests the weather for those coordinates in metric units. The Search tab sends the city name to the same API. The first value in the response's `weather` list picks the colours and icon.

## Project structure

```text
app/
  _layout.tsx
  (tabs)/_layout.tsx   tab bar
  (tabs)/home.tsx      weather for the current location
  (tabs)/Search.tsx    city search
components/  constants/  hooks/  assets/
.env.example           API key variable
```

## Installation

Needs Node.js 20.19 or later and a free [OpenWeatherMap API key](https://home.openweathermap.org/api_keys).

```bash
git clone https://github.com/Ru-04/weather-App.git
cd weather-App
npm install
cp .env.example .env      # Windows: copy .env.example .env
```

Put your key in `.env`:

```text
EXPO_PUBLIC_OPENWEATHER_API_KEY=your_key
```

## Running

```bash
npx expo start
```

Scan the QR code with Expo Go, or press `a`, `i` or `w`. Restart the server after changing `.env`.

## Testing

There are no automated tests. The TypeScript check passes and an Android bundle exports. Live API calls and behaviour on a device have not been tested.

## Limitations

- `EXPO_PUBLIC_` values are compiled into the app, so the key can be extracted from a built copy. A production app should call the API through its own server.
- Current conditions only: no forecast, caching or offline mode.

## Future improvements

- Show a short forecast.
- Cache the last result for use offline.

## Author

GitHub: https://github.com/Ru-04
