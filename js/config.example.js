const CONFIG = {
  // Your OpenWeatherMap 32-character API key
  API_KEY: 'YOUR_OPENWEATHERMAP_API_KEY_HERE',

  // OpenWeatherMap 2.5 API base URL
  BASE_URL: 'https://api.openweathermap.org/data/2.5',

  // Geocoding API base URL (for city coordinates and direct search)
  GEO_URL: 'https://api.openweathermap.org/geo/1.0',

  // Default initial city to display when the app opens for the first time
  DEFAULT_CITY: 'London',

  // Default temperature unit: 'metric' (Celsius, m/s) or 'imperial' (Fahrenheit, mph)
  DEFAULT_UNIT: 'metric',

  // Application metadata
  APP_NAME: 'SkyCast',
  VERSION: '1.0.0'
};

// Make CONFIG accessible on window for browser scripts
if (typeof window !== 'undefined') {
  window.CONFIG = CONFIG;
}
