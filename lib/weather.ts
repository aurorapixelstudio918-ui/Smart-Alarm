/**
 * Weather Service using Open-Meteo (Free, No API Key required)
 */

export interface WeatherData {
  temp: number;
  condition: string;
  icon: string;
  isRaining: boolean;
  city?: string;
}

const WEATHER_CODES: Record<number, { label: string; icon: string; isRaining: boolean }> = {
  0: { label: 'Clear Sky', icon: 'Sun', isRaining: false },
  1: { label: 'Mainly Clear', icon: 'CloudSun', isRaining: false },
  2: { label: 'Partly Cloudy', icon: 'CloudSun', isRaining: false },
  3: { label: 'Overcast', icon: 'Cloud', isRaining: false },
  45: { label: 'Foggy', icon: 'CloudFog', isRaining: false },
  48: { label: 'Foggy', icon: 'CloudFog', isRaining: false },
  51: { label: 'Light Drizzle', icon: 'CloudDrizzle', isRaining: true },
  53: { label: 'Drizzle', icon: 'CloudDrizzle', isRaining: true },
  55: { label: 'Heavy Drizzle', icon: 'CloudDrizzle', isRaining: true },
  61: { label: 'Slight Rain', icon: 'CloudRain', isRaining: true },
  63: { label: 'Rain', icon: 'CloudRain', isRaining: true },
  65: { label: 'Heavy Rain', icon: 'CloudRain', isRaining: true },
  71: { label: 'Snow Fall', icon: 'CloudSnow', isRaining: false },
  80: { label: 'Rain Showers', icon: 'CloudRain', isRaining: true },
  95: { label: 'Thunderstorm', icon: 'CloudLightning', isRaining: true },
};

export async function fetchWeather(lat: number = -6.2088, lon: number = 106.8456): Promise<WeatherData> {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 10000); // 10s timeout

  try {
    const response = await fetch(
      `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true`,
      { 
        signal: controller.signal,
        mode: 'cors',
        headers: { 'Accept': 'application/json' }
      }
    );
    
    if (!response.ok) {
      throw new Error(`Weather API returned ${response.status}`);
    }
    
    const data = await response.json();
    clearTimeout(timeoutId);
    
    if (!data?.current_weather) {
      throw new Error('Invalid weather data structure');
    }
    
    const code = data.current_weather.weathercode;
    const weatherInfo = WEATHER_CODES[code] || { label: 'Unknown', icon: 'Cloud', isRaining: false };
    
    return {
      temp: Math.round(data.current_weather.temperature),
      condition: weatherInfo.label,
      icon: weatherInfo.icon,
      isRaining: weatherInfo.isRaining
    };
  } catch (error) {
    clearTimeout(timeoutId);
    // Silent fail to default as we don't want to crash the UI
    console.warn('Weather fetch failed, using fallback:', error);
    return {
      temp: 24,
      condition: 'Cloudy',
      icon: 'Cloud',
      isRaining: false
    };
  }
}
