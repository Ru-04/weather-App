import { LinearGradient } from 'expo-linear-gradient';
import * as Location from 'expo-location';
import React, { useEffect, useState } from 'react';
import { ActivityIndicator, Image, StyleSheet, Text, View } from 'react-native';

interface WeatherData {
  name: string;
  main: {
    temp: number;
    feels_like: number;
    humidity: number;
  };
  weather: {
    description: string;
    main: string;
  }[];
  wind: {
    speed: number;
  };
}

const weatherStyles = {
  Clear: {
    gradient: ['#fceabb', '#f8b500'],
    icon: require('../../assets/images/sun.png'),
    text: "It's sunny now.",
  },
  Clouds: {
    gradient: ['#d7d2cc', '#304352'],
    icon: require('../../assets/images/cloud.png'),
    text: "It's cloudy now.",
  },
  Rain: {
    gradient: ['#4e54c8', '#8f94fb'],
    icon: require('../../assets/images/rain.png'),
    text: "It's raining now.",
  },
  Thunderstorm: {
    gradient: ['#141E30', '#243B55'],
    icon: require('../../assets/images/thunder.png'),
    text: "It's thundering now.",
  },
  Drizzle: {
    gradient: ['#89f7fe', '#66a6ff'],
    icon: require('../../assets/images/drizzle.png'),
    text: "It's drizzling now.",
  },
  Snow: {
    gradient: ['#e6dada', '#274046'],
    icon: require('../../assets/images/snow.png'),
    text: "It's snowing now.",
  },
  Mist: {
    gradient: ['#606c88', '#3f4c6b'],
    icon: require('../../assets/images/mist.png'),
    text: "It's misty now.",
  },
  Default: {
    gradient: ['#bdc3c7', '#2c3e50'],
    icon: require('../../assets/images/default.png'),
    text: "It's something now.",
  }
};

export default function home() {
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
  (async () => {
    console.log(' Requesting location permission...');
    let { status } = await Location.requestForegroundPermissionsAsync();
    if (status !== 'granted') {
      setErrorMsg('Permission to access location was denied');
      setLoading(false);
      return;
    }

    console.log(' Getting current location...');
    let location = await Location.getCurrentPositionAsync({});
    console.log(' Location:', location);

    try {
      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?lat=${location.coords.latitude}&lon=${location.coords.longitude}&units=metric&appid=${process.env.EXPO_PUBLIC_OPENWEATHER_API_KEY}`
      );
      if (!response.ok) throw new Error(`OpenWeatherMap returned ${response.status}`);
      const data = await response.json();
      console.log('Weather data:', data);
      setWeather(data);
    } catch (error) {
      console.error(' Failed to fetch weather data:', error);
      setErrorMsg('Failed to fetch weather data');
    }

    setLoading(false);
  })();
}, []);


  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#fff" />
      </View>
    );
  }

  if (errorMsg) {
    return <Text style={styles.errorText}>{errorMsg}</Text>;
  }

  if (!weather) {
    return <Text style={styles.errorText}>No weather data found.</Text>;
  }

  const weatherType = weather.weather[0].main;
console.log(' Weather Type:', weatherType);

const weatherUI = weatherStyles[weatherType as keyof typeof weatherStyles] || weatherStyles.Default;
console.log(' Using UI:', weatherUI);


  return (
    <LinearGradient colors={[...weatherUI.gradient] as [string, string]} style={styles.container}>
      <Image source={weatherUI.icon} style={styles.icon} />
      <Text style={styles.weatherText}>{weatherUI.text}</Text>
      <View style={styles.infoContainer}>
      <Text style={styles.infoText}> Temperature: {weather.main.temp}°C</Text>
      <Text style={styles.infoText}> Feels Like: {weather.main.feels_like}°C</Text>
      <Text style={styles.infoText}> Humidity: {weather.main.humidity}%</Text>
      <Text style={styles.infoText}> Wind Speed: {weather.wind.speed} m/s</Text>
      <Text style={styles.infoText}> Description: {weather.weather[0].description}</Text>
      <Text style={styles.infoText}> Location: {weather.name}</Text>
    </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  icon: {
    width: 80,
    height: 80,
    marginBottom: 20,
  },
  weatherText: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#fff',
    textAlign: 'center',
    paddingHorizontal: 20,
  },
  loadingContainer: {
    flex: 1,
    backgroundColor: '#000',
    justifyContent: 'center',
    alignItems: 'center',
  },
  errorText: {
    flex: 1,
    textAlign: 'center',
    textAlignVertical: 'center',
    fontSize: 18,
    color: 'red',
    backgroundColor: '#000',
    padding: 20,
  },
  // 🔧 Add these two:
  infoContainer: {
    marginTop: 20,
    paddingHorizontal: 20,
  },
  infoText: {
    fontSize: 16,
    color: '#fff',
    marginVertical: 4,
  },
});

