import axios from 'axios';

const GEOCODING_API_URL = 'https://geocoding-api.open-meteo.com/v1/search';
const WEATHER_API_URL = 'https://api.open-meteo.com/v1/forecast';

// WMO Weather interpretation codes (WW)
export const getWeatherIcon = (code) => {
  const icons = {
    0: 'Sun', // Clear sky
    1: 'CloudSun', // Mainly clear
    2: 'CloudSun', // Partly cloudy
    3: 'Cloud', // Overcast
    45: 'CloudFog', // Fog
    48: 'CloudFog', // Depositing rime fog
    51: 'CloudDrizzle', // Drizzle: Light
    53: 'CloudDrizzle', // Drizzle: Moderate
    55: 'CloudDrizzle', // Drizzle: Dense intensity
    56: 'CloudDrizzle', // Freezing Drizzle: Light
    57: 'CloudDrizzle', // Freezing Drizzle: Dense
    61: 'CloudRain', // Rain: Slight
    63: 'CloudRain', // Rain: Moderate
    65: 'CloudRain', // Rain: Heavy
    66: 'CloudRain', // Freezing Rain: Light
    67: 'CloudRain', // Freezing Rain: Heavy
    71: 'CloudSnow', // Snow fall: Slight
    73: 'CloudSnow', // Snow fall: Moderate
    75: 'CloudSnow', // Snow fall: Heavy
    77: 'CloudSnow', // Snow grains
    80: 'CloudRain', // Rain showers: Slight
    81: 'CloudRain', // Rain showers: Moderate
    82: 'CloudRain', // Rain showers: Violent
    85: 'CloudSnow', // Snow showers slight
    86: 'CloudSnow', // Snow showers heavy
    95: 'CloudLightning', // Thunderstorm: Slight or moderate
    96: 'CloudLightning', // Thunderstorm with slight hail
    99: 'CloudLightning', // Thunderstorm with heavy hail
  };
  return icons[code] || 'Cloud';
};

export const getWeatherDescription = (code) => {
  const descriptions = {
    0: 'Clear sky',
    1: 'Mainly clear',
    2: 'Partly cloudy',
    3: 'Overcast',
    45: 'Fog',
    48: 'Depositing rime fog',
    51: 'Light drizzle',
    53: 'Moderate drizzle',
    55: 'Dense drizzle',
    56: 'Light freezing drizzle',
    57: 'Dense freezing drizzle',
    61: 'Slight rain',
    63: 'Moderate rain',
    65: 'Heavy rain',
    66: 'Light freezing rain',
    67: 'Heavy freezing rain',
    71: 'Slight snow fall',
    73: 'Moderate snow fall',
    75: 'Heavy snow fall',
    77: 'Snow grains',
    80: 'Slight rain showers',
    81: 'Moderate rain showers',
    82: 'Violent rain showers',
    85: 'Slight snow showers',
    86: 'Heavy snow showers',
    95: 'Thunderstorm',
    96: 'Thunderstorm with slight hail',
    99: 'Thunderstorm with heavy hail',
  };
  return descriptions[code] || 'Unknown';
};

export const searchCity = async (query) => {
  try {
    const response = await axios.get(GEOCODING_API_URL, {
      params: {
        name: query,
        count: 5,
        language: 'en',
        format: 'json',
      },
    });
    return response.data.results || [];
  } catch (error) {
    console.error('Error searching city:', error);
    throw error;
  }
};

export const getWeather = async (lat, lon) => {
  try {
    const response = await axios.get(WEATHER_API_URL, {
      params: {
        latitude: lat,
        longitude: lon,
        current: 'temperature_2m,relative_humidity_2m,apparent_temperature,is_day,precipitation,weather_code,wind_speed_10m,pressure_msl',
        daily: 'weather_code,temperature_2m_max,temperature_2m_min,sunrise,sunset,precipitation_sum,precipitation_probability_max',
        timezone: 'auto',
      },
    });
    return response.data;
  } catch (error) {
    console.error('Error fetching weather:', error);
    throw error;
  }
};
