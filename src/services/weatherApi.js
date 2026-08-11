const BASE_URL = 'https://api.openweathermap.org/data/2.5/weather';
const DEFAULT_API_KEY = '5b75bd922087dc649b214332838e01ca';

export async function getWeather(city) {
  const apiKey = import.meta.env.VITE_OPENWEATHER_API_KEY || DEFAULT_API_KEY;

  if (!apiKey || apiKey === 'your_openweathermap_api_key') {
    throw new Error('Add your OpenWeatherMap API key to a .env file to see live weather.');
  }

  const response = await fetch(
    `${BASE_URL}?q=${encodeURIComponent(city)}&units=metric&appid=${apiKey}`,
  );

  if (!response.ok) {
    throw new Error(response.status === 404 ? 'City weather was not found.' : 'Weather is unavailable right now. Please try again.');
  }

  return response.json();
}
