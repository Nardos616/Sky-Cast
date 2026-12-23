const WeatherStorage = {
  // Storage keys (constants to prevent typos)
  KEYS: {
    RECENT_SEARCHES: 'skycast_recent_searches',
    TEMP_UNIT: 'skycast_temp_unit',
    THEME: 'skycast_theme',
    CUSTOM_API_KEY: 'skycast_custom_api_key',
    PROVIDER: 'skycast_provider'
  },

  // Maximum number of recent cities to remember
  MAX_RECENT_SEARCHES: 6,

  saveRecentSearch(city) {
    if (!city || typeof city !== 'string') return this.loadRecentSearches();

    const normalizedCity = city.trim();
    if (!normalizedCity) return this.loadRecentSearches();

    try {
      // 1. Retrieve the existing list from storage
      const existing = this.loadRecentSearches();

      // 2. Filter out duplicate entries (case-insensitive) to prevent duplicates
      const filtered = existing.filter(
        item => item.toLowerCase() !== normalizedCity.toLowerCase()
      );

      // 3. Add the new city at the beginning of the list
      filtered.unshift(normalizedCity);

      // 4. Cap list size to MAX_RECENT_SEARCHES
      const trimmedList = filtered.slice(0, this.MAX_RECENT_SEARCHES);

      // 5. Save array back into localStorage as a JSON string
      localStorage.setItem(this.KEYS.RECENT_SEARCHES, JSON.stringify(trimmedList));

      return trimmedList;
    } catch (error) {
      console.warn('Storage error: Unable to save recent search to localStorage', error);
      return [];
    }
  },

  loadRecentSearches() {
    try {
      const data = localStorage.getItem(this.KEYS.RECENT_SEARCHES);
      // JSON.parse turns the serialized string back into a JavaScript array
      return data ? JSON.parse(data) : [];
    } catch (error) {
      console.warn('Storage error: Unable to load recent searches', error);
      return [];
    }
  },

  removeRecentSearch(city) {
    try {
      const existing = this.loadRecentSearches();
      const updated = existing.filter(
        item => item.toLowerCase() !== city.trim().toLowerCase()
      );
      localStorage.setItem(this.KEYS.RECENT_SEARCHES, JSON.stringify(updated));
      return updated;
    } catch (error) {
      console.warn('Storage error: Unable to remove recent search', error);
      return [];
    }
  },

  clearRecentSearches() {
    try {
      localStorage.removeItem(this.KEYS.RECENT_SEARCHES);
    } catch (error) {
      console.warn('Storage error: Unable to clear recent searches', error);
    }
  },

  saveUnit(unit) {
    try {
      localStorage.setItem(this.KEYS.TEMP_UNIT, unit);
    } catch (error) {
      console.warn('Storage error: Unable to save unit preference', error);
    }
  },

  loadUnit(defaultUnit = 'metric') {
    try {
      const savedUnit = localStorage.getItem(this.KEYS.TEMP_UNIT);
      return savedUnit === 'imperial' || savedUnit === 'metric' ? savedUnit : defaultUnit;
    } catch (error) {
      return defaultUnit;
    }
  },

  saveTheme(theme) {
    try {
      localStorage.setItem(this.KEYS.THEME, theme);
    } catch (error) {
      console.warn('Storage error: Unable to save theme preference', error);
    }
  },

  loadTheme(defaultTheme = 'dark') {
    try {
      const savedTheme = localStorage.getItem(this.KEYS.THEME);
      return savedTheme === 'light' || savedTheme === 'dark' ? savedTheme : defaultTheme;
    } catch (error) {
      return defaultTheme;
    }
  },

  saveCustomApiKey(apiKey) {
    try {
      if (apiKey && apiKey.trim()) {
        localStorage.setItem(this.KEYS.CUSTOM_API_KEY, apiKey.trim());
      } else {
        localStorage.removeItem(this.KEYS.CUSTOM_API_KEY);
      }
    } catch (error) {
      console.warn('Storage error: Unable to save custom API key', error);
    }
  },

  loadCustomApiKey() {
    try {
      return localStorage.getItem(this.KEYS.CUSTOM_API_KEY) || null;
    } catch (error) {
      return null;
    }
  },

  saveProvider(provider = 'auto') {
    try {
      localStorage.setItem(this.KEYS.PROVIDER, provider);
    } catch (error) {
      console.warn('Storage error: Unable to save provider', error);
    }
  },

  loadProvider() {
    try {
      return localStorage.getItem(this.KEYS.PROVIDER) || 'auto';
    } catch (error) {
      return 'auto';
    }
  }
};

// Expose on window object
if (typeof window !== 'undefined') {
  window.WeatherStorage = WeatherStorage;
}
