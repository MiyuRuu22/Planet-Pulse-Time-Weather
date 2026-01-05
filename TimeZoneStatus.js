import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ImageBackground } from 'react-native';

const safeString = (value) => (value !== undefined && value !== null ? String(value) : 'N/A');

const getTime = (timeZone) =>
  new Date().toLocaleString('en-US', {
    timeZone,
    timeStyle: 'medium',
    hourCycle: 'h12',
  });

const getWeather = async (city) => {
  try {
    const apiKey = 'd80f280c9e256dcf041daa8984d9714a';
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apiKey}`;
    const response = await fetch(url);
    const data = await response.json();
    return data.main?.temp ?? 'N/A';
  } catch (error) {
    console.error(`Error fetching weather for ${city}:`, error);
    return 'N/A';
  }
};

const TimeBox = ({ city, time, weather }) => (
  <View style={styles.timebox}>
    <Text style={styles.header}>{safeString(city)}</Text>
    <Text style={styles.time}>{safeString(time)}</Text>
    <Text style={styles.weather}>{`Temp: ${safeString(weather)}°C`}</Text>
  </View>
);

const TimeZoneStatus = () => {
  const [times, setTimes] = useState({});
  const [weatherData, setWeatherData] = useState({});

  // Fetch weather
  useEffect(() => {
    const fetchWeatherData = async () => {
      const cities = ['Kolkata', 'Paris', 'New York', 'London', 'Tokyo', 'Sydney'];
      const weatherUpdates = await Promise.all(
        cities.map(async (city) => ({ city, temp: await getWeather(city) }))
      );
      setWeatherData(
        weatherUpdates.reduce((acc, { city, temp }) => {
          acc[city] = temp;
          return acc;
        }, {})
      );
    };
    fetchWeatherData();
  }, []);

  // Update times
  useEffect(() => {
    const updateTimes = () => {
      setTimes({
        India: getTime('Asia/Kolkata'),
        Paris: getTime('Europe/Paris'),
        NewYork: getTime('America/New_York'),
        London: getTime('Europe/London'),
        Tokyo: getTime('Asia/Tokyo'),
        Sydney: getTime('Australia/Sydney'),
      });
    };
    updateTimes();
    const interval = setInterval(updateTimes, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <ImageBackground
      source={{ uri: 'https://images.unsplash.com/photo-1653903056453-a52d9a2df52b?q=80' }}
      style={styles.backgroundImage}
      resizeMode="cover"
    >
      <View style={styles.overlay} />
      <Text style={styles.heading}>Planet Pulse: Time & Weather</Text>
      <View style={styles.container}>
        <TimeBox city="India" time={times.India} weather={weatherData['Kolkata']} />
        <TimeBox city="Paris" time={times.Paris} weather={weatherData['Paris']} />
        <TimeBox city="New York" time={times.NewYork} weather={weatherData['New York']} />
        <TimeBox city="London" time={times.London} weather={weatherData['London']} />
        <TimeBox city="Tokyo" time={times.Tokyo} weather={weatherData['Tokyo']} />
        <TimeBox city="Sydney" time={times.Sydney} weather={weatherData['Sydney']} />
      </View>
    </ImageBackground>
  );
};

const styles = StyleSheet.create({
  backgroundImage: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  overlay: { ...StyleSheet.absoluteFillObject, backgroundColor: 'rgba(0, 0, 0, 0.7)' },
  heading: {
    fontSize: 38,
    fontWeight: 'bold',
    color: '#F5C542',
    textAlign: 'center',
    marginBottom: 20,
  },
  container: { flex: 1, flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', alignItems: 'center' },
  timebox: {
    width: 150,
    height: 150,
    borderRadius: 75,
    backgroundColor: 'rgba(37, 118, 142, 0.6)',
    borderWidth: 4,
    borderColor: '#f5c542',
    margin: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  header: { fontSize: 18, fontWeight: 'bold', color: '#fff', marginBottom: 5 },
  time: { fontSize: 16, color: '#eee' },
  weather: { fontSize: 14, color: '#ddd', marginTop: 5 },
});

export default TimeZoneStatus;
