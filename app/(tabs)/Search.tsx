import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
import { LinearGradient } from 'expo-linear-gradient';
import React, { useState } from 'react';
import { ActivityIndicator, Button, Image, StyleSheet, TextInput } from 'react-native';

const weatherStyles: any = {
  Clear: {
    gradient: ['#fceabb', '#f8b500'],
    icon: require('../../assets/images/sun.png'),
  },
  Clouds: {
    gradient: ['#d7d2cc', '#304352'],
    icon: require('../../assets/images/cloud.png'),
  },
  Rain: {
    gradient: ['#4e54c8', '#8f94fb'],
    icon: require('../../assets/images/rain.png'),
  },
  Thunderstorm: {
    gradient: ['#141E30', '#243B55'],
    icon: require('../../assets/images/thunder.png'),
  },
  Drizzle: {
    gradient: ['#89f7fe', '#66a6ff'],
    icon: require('../../assets/images/drizzle.png'),
  },
  Snow: {
    gradient: ['#e6dada', '#274046'],
    icon: require('../../assets/images/snow.png'),
  },
  Mist: {
    gradient: ['#606c88', '#3f4c6b'],
    icon: require('../../assets/images/mist.png'),
  },
  Default: {
    gradient: ['#bdc3c7', '#2c3e50'],
    icon: require('../../assets/images/default.png'),
  },
};

export default function Search() {
  const [searchQuery, setSearchQuery] = useState('');
  const [weatherData, setWeatherData] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const fetchWeather = async () => {
    if (!searchQuery.trim()) {
      setErrorMessage('Please enter a city name');
      setWeatherData(null);
      return;
    }

    try {
      setLoading(true);
      setErrorMessage('');
      console.log(`Fetching weather for: ${searchQuery}`);
      const API_KEY = process.env.EXPO_PUBLIC_OPENWEATHER_API_KEY;
      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${searchQuery}&appid=${API_KEY}&units=metric`
      );
      const data = await response.json();
      console.log('Weather API response:', data);

      if (data.cod === '404') {
        setErrorMessage('! City not found');
        setWeatherData(null);
      } else if (!response.ok) {
        setErrorMessage('Failed to fetch weather');
        setWeatherData(null);
      } else {
        setWeatherData(data);
      }
    } catch (error) {
      console.error('Error fetching weather:', error);
      setErrorMessage('Failed to fetch weather');
    } finally {
      setLoading(false);
    }
  };

  const weatherCondition = weatherData?.weather?.[0]?.main || 'Default';
  const currentStyle = weatherStyles[weatherCondition] || weatherStyles['Default'];

  return (
    <ThemedView style={styles.container}>
      <ThemedText type="title" style={styles.title}>Search Weather</ThemedText>

      <TextInput
        placeholder="Enter city name"
        value={searchQuery}
        onChangeText={setSearchQuery}
        style={styles.input}
        placeholderTextColor="#666"
      />

      <Button title="Search" onPress={fetchWeather} color="#3c3c3c" />

      {loading && <ActivityIndicator size="large" style={{ marginVertical: 10 }} />}

      {errorMessage ? (
        <ThemedText style={styles.errorText}>{errorMessage}</ThemedText>
      ) : weatherData?.main ? (
        <LinearGradient colors={currentStyle.gradient} style={styles.resultBox}>
          <Image source={currentStyle.icon} style={styles.icon} />
          <ThemedText type="title" style={styles.city}>{weatherData.name}</ThemedText>
          <ThemedText style={styles.info}>Temperature: {weatherData.main.temp}°C</ThemedText>
          <ThemedText style={styles.info}>Humidity: {weatherData.main.humidity}%</ThemedText>
        </LinearGradient>
      ) : null}
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    justifyContent: 'flex-start',
  },
  title: {
    marginTop: 40,
    marginBottom: 20,
    textAlign: 'center',
  },
  input: {
    borderColor: '#ccc',
    borderWidth: 1,
    borderRadius: 8,
    padding: 12,
    marginBottom: 12,
    backgroundColor: '#1c1c1c',
    color:'#ffffff'
  },
  resultBox: {
    marginTop: 25,
    padding: 40,
    borderRadius: 16,
    alignItems: 'center',
  },
  icon: {
    width: 80,
    height: 80,
    marginBottom: 10,
    resizeMode: 'contain',
  },
  city: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 6,
  },
  info: {
    fontSize: 18,
    color: '#fff',
    marginTop: 4,
  },
  errorText: {
    marginTop: 30,
    color: '#660000',
    fontSize: 16,
    fontWeight:'bold',
    textAlign: 'center',
  },
});
