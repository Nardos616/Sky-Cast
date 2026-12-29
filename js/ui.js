const WeatherUI = {
  // Cache DOM element references for fast repeated access
  elements: {
    // Top Nav
    currentDateEl: document.getElementById('currentDate'),
    unitToggleBtn: document.getElementById('unitToggleBtn'),
    themeToggleBtn: document.getElementById('themeToggleBtn'),
    settingsBtn: document.getElementById('settingsBtn'),
    apiKeyStatusBadge: document.getElementById('apiKeyStatusBadge'),

    // Search
    searchForm: document.getElementById('searchForm'),
    cityInput: document.getElementById('cityInput'),
    searchBtn: document.getElementById('searchBtn'),
    clearInputBtn: document.getElementById('clearInputBtn'),
    locateBtn: document.getElementById('locateBtn'),
    refreshBtn: document.getElementById('refreshBtn'),
    recentSearchesContainer: document.getElementById('recentSearchesContainer'),
    recentChipsList: document.getElementById('recentChipsList'),
    popularChipsList: document.getElementById('popularChipsList'),

    // Notification / Alert
    alertToast: document.getElementById('alertToast'),
    alertMessage: document.getElementById('alertMessage'),
    alertCloseBtn: document.getElementById('alertCloseBtn'),
    apiKeyBanner: document.getElementById('apiKeyBanner'),
    openKeyModalFromBanner: document.getElementById('openKeyModalFromBanner'),

    // Loading & Empty states
    loadingOverlay: document.getElementById('loadingOverlay'),
    loadingMessage: document.getElementById('loadingMessage'),
    welcomeState: document.getElementById('welcomeState'),
    weatherDashboard: document.getElementById('weatherDashboard'),

    // Current Weather Hero
    cityName: document.getElementById('cityName'),
    countryBadge: document.getElementById('countryBadge'),
    localTime: document.getElementById('localTime'),
    currentTemp: document.getElementById('currentTemp'),
    tempUnitLabel: document.getElementById('tempUnitLabel'),
    weatherCondition: document.getElementById('weatherCondition'),
    weatherDescription: document.getElementById('weatherDescription'),
    weatherIconHero: document.getElementById('weatherIconHero'),
    feelsLikeTemp: document.getElementById('feelsLikeTemp'),
    tempHigh: document.getElementById('tempHigh'),
    tempLow: document.getElementById('tempLow'),

    // Weather Details Grid
    humidityVal: document.getElementById('humidityVal'),
    humidityDesc: document.getElementById('humidityDesc'),
    windVal: document.getElementById('windVal'),
    windDir: document.getElementById('windDir'),
    pressureVal: document.getElementById('pressureVal'),
    pressureDesc: document.getElementById('pressureDesc'),
    visibilityVal: document.getElementById('visibilityVal'),
    visibilityDesc: document.getElementById('visibilityDesc'),
    cloudsVal: document.getElementById('cloudsVal'),
    cloudsBar: document.getElementById('cloudsBar'),
    sunriseVal: document.getElementById('sunriseVal'),
    sunsetVal: document.getElementById('sunsetVal'),

    // Hourly Forecast
    hourlyList: document.getElementById('hourlyList'),
    scrollLeftHourlyBtn: document.getElementById('scrollLeftHourlyBtn'),
    scrollRightHourlyBtn: document.getElementById('scrollRightHourlyBtn'),

    // 5-Day / 7-Day Forecast
    weeklyForecastTitle: document.getElementById('weeklyForecastTitle'),
    fiveDayList: document.getElementById('fiveDayList'),

    // API Key Modal
    apiKeyModal: document.getElementById('apiKeyModal'),
    apiKeyInput: document.getElementById('apiKeyInput'),
    toggleKeyVisibilityBtn: document.getElementById('toggleKeyVisibilityBtn'),
    saveApiKeyBtn: document.getElementById('saveApiKeyBtn'),
    clearApiKeyBtn: document.getElementById('clearApiKeyBtn'),
    closeApiKeyModalBtn: document.getElementById('closeApiKeyModalBtn'),
    apiKeyTestFeedback: document.getElementById('apiKeyTestFeedback')
  },

  init() {
    this.updateHeaderDate();
    // Update live clock every minute
    setInterval(() => this.updateHeaderDate(), 60000);
  },

  updateHeaderDate() {
    if (!this.elements.currentDateEl) return;
    const now = new Date();
    const options = {
      weekday: 'short',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    };
    this.elements.currentDateEl.textContent = now.toLocaleDateString('en-US', options);
  },

  getCityLocalDateTime(timezoneOffsetSeconds = 0) {
    // Current UTC timestamp in milliseconds plus city offset
    const cityNowMs = Date.now() + (timezoneOffsetSeconds * 1000);
    const cityDate = new Date(cityNowMs);

    const timeOptions = {
      timeZone: 'UTC',
      hour: 'numeric',
      minute: '2-digit',
      hour12: true
    };
    const dateOptions = {
      timeZone: 'UTC',
      weekday: 'long',
      month: 'short',
      day: 'numeric'
    };

    return {
      formattedTime: cityDate.toLocaleTimeString('en-US', timeOptions),
      formattedDate: cityDate.toLocaleDateString('en-US', dateOptions)
    };
  },

  formatUnixTime(unixTimestamp, timezoneOffsetSeconds = 0) {
    if (!unixTimestamp) return '--:--';
    // Shift timestamp by city timezone offset, then render in UTC
    const cityMs = (unixTimestamp + timezoneOffsetSeconds) * 1000;
    const cityDate = new Date(cityMs);
    return cityDate.toLocaleTimeString('en-US', {
      timeZone: 'UTC',
      hour: '2-digit',
      minute: '2-digit',
      hour12: true
    });
  },

  getWeatherIconSvg(iconCode = '01d', condition = '') {
    if (!iconCode || typeof iconCode !== 'string') iconCode = '01d';
    const isNight = iconCode.endsWith('n');
    const code = iconCode.substring(0, 2);
    const cond = (condition || '').toLowerCase();

    switch (code) {
      case '01': // Clear sky
        return isNight ? 'assets/icons/clear-night.svg' : 'assets/icons/clear-day.svg';
      case '02': // Few / partly clouds
        if (isNight) {
          return cond.includes('clear') ? 'assets/icons/clear-night.svg' : 'assets/icons/cloudy.svg';
        }
        return 'assets/icons/partly-cloudy.svg';
      case '03': // Scattered clouds
      case '04': // Broken / Overcast
        return 'assets/icons/cloudy.svg';
      case '09': // Shower rain
      case '10': // Rain
        return 'assets/icons/rain.svg';
      case '11': // Thunderstorm
        return 'assets/icons/thunderstorm.svg';
      case '13': // Snow
        return 'assets/icons/snow.svg';
      case '50': // Mist / Fog / Haze
        return 'assets/icons/mist.svg';
      default:
        // Fallback by condition text before external PNG
        if (cond.includes('thunder') || cond.includes('storm')) return 'assets/icons/thunderstorm.svg';
        if (cond.includes('rain') || cond.includes('drizzle')) return 'assets/icons/rain.svg';
        if (cond.includes('snow')) return 'assets/icons/snow.svg';
        if (cond.includes('mist') || cond.includes('fog') || cond.includes('haze')) return 'assets/icons/mist.svg';
        if (cond.includes('cloud')) return 'assets/icons/cloudy.svg';
        if (cond.includes('clear')) return isNight ? 'assets/icons/clear-night.svg' : 'assets/icons/clear-day.svg';
        return `https://openweathermap.org/img/wn/${iconCode}@4x.png`;
    }
  },

  getWindDirection(deg) {
    if (deg === undefined || deg === null) return 'N/A';
    const directions = ['N', 'NNE', 'NE', 'ENE', 'E', 'ESE', 'SE', 'SSE', 'S', 'SSW', 'SW', 'WSW', 'W', 'WNW', 'NW', 'NNW'];
    const index = Math.round((deg % 360) / 22.5) % 16;
    return directions[index];
  },

  updateAtmosphericBackground(weatherMain = 'Clear', isNight = false) {
    const root = document.documentElement;
    const condition = weatherMain.toLowerCase();

    // Sets custom CSS attribute to trigger smooth background shifts
    if (condition.includes('clear')) {
      root.setAttribute('data-weather-state', isNight ? 'clear-night' : 'clear-day');
    } else if (condition.includes('cloud')) {
      root.setAttribute('data-weather-state', 'cloudy');
    } else if (condition.includes('rain') || condition.includes('drizzle')) {
      root.setAttribute('data-weather-state', 'rain');
    } else if (condition.includes('thunder') || condition.includes('storm')) {
      root.setAttribute('data-weather-state', 'storm');
    } else if (condition.includes('snow')) {
      root.setAttribute('data-weather-state', 'snow');
    } else if (condition.includes('mist') || condition.includes('fog') || condition.includes('haze')) {
      root.setAttribute('data-weather-state', 'mist');
    } else {
      root.setAttribute('data-weather-state', 'default');
    }
  },

  displayCurrentWeather(data, unit = 'metric') {
    if (!data) return;

    const unitSymbol = unit === 'imperial' ? '°F' : '°C';
    const weather = data.weather && data.weather[0] ? data.weather[0] : {};
    const iconCode = weather.icon || '01d';
    const isNight = iconCode.endsWith('n');

    // 1. City and country name
    this.elements.cityName.textContent = data.name || 'Unknown City';
    if (data.sys?.country) {
      this.elements.countryBadge.textContent = data.sys.country;
      this.elements.countryBadge.classList.remove('hidden');
    } else {
      this.elements.countryBadge.textContent = '';
      this.elements.countryBadge.classList.add('hidden');
    }

    // 2. City local date & time
    const cityTimeInfo = this.getCityLocalDateTime(data.timezone);
    this.elements.localTime.textContent = `${cityTimeInfo.formattedDate} • ${cityTimeInfo.formattedTime} (Local)`;

    // 3. Current Temperature
    const currentTemp = Math.round(data.main.temp);
    this.elements.currentTemp.textContent = currentTemp;
    this.elements.tempUnitLabel.textContent = unitSymbol;

    // 4. Condition and description
    this.elements.weatherCondition.textContent = weather.main || 'Clear';
    // Capitalize first letter of description: "scattered clouds" -> "Scattered clouds"
    const desc = weather.description || '';
    this.elements.weatherDescription.textContent =
      desc.charAt(0).toUpperCase() + desc.slice(1);

    // 5. Weather Icon
    const iconSrc = this.getWeatherIconSvg(iconCode, weather.main);
    this.elements.weatherIconHero.src = iconSrc;
    this.elements.weatherIconHero.alt = weather.description || 'Weather Icon';

    // 6. Feels like & High/Low
    this.elements.feelsLikeTemp.textContent = `${Math.round(data.main.feels_like)}${unitSymbol}`;
    this.elements.tempHigh.textContent = `${Math.round(data.main.temp_max)}${unitSymbol}`;
    this.elements.tempLow.textContent = `${Math.round(data.main.temp_min)}${unitSymbol}`;

    // 7. Update atmospheric gradient
    this.updateAtmosphericBackground(weather.main, isNight);

    // Switch view from welcome state to dashboard
    this.elements.welcomeState.classList.add('hidden');
    this.elements.weatherDashboard.classList.remove('hidden');
  },

  displayWeatherDetails(data, unit = 'metric') {
    if (!data || !data.main) return;

    const speedUnit = unit === 'imperial' ? 'mph' : 'km/h';
    // OpenWeatherMap metric wind speed is m/s; convert to km/h (* 3.6)
    const rawSpeed = data.wind?.speed || 0;
    const displaySpeed = unit === 'imperial'
      ? Math.round(rawSpeed)
      : Math.round(rawSpeed * 3.6);

    // 1. Humidity
    const humidity = data.main.humidity ?? 0;
    this.elements.humidityVal.textContent = `${humidity}%`;
    let humidityTag = 'Comfortable';
    if (humidity < 30) humidityTag = 'Dry & Crisp';
    else if (humidity > 70) humidityTag = 'High Moisture';
    this.elements.humidityDesc.textContent = humidityTag;

    // 2. Wind Speed & Direction
    const windDirection = this.getWindDirection(data.wind?.deg);
    this.elements.windVal.textContent = `${displaySpeed} ${speedUnit}`;
    this.elements.windDir.textContent = `Direction: ${windDirection} (${data.wind?.deg ?? 0}°)`;

    // 3. Pressure
    const pressure = data.main.pressure ?? 1013;
    this.elements.pressureVal.textContent = `${pressure} hPa`;
    let pressureTag = 'Normal Pressure';
    if (pressure > 1020) pressureTag = 'High Pressure (Fair)';
    else if (pressure < 1005) pressureTag = 'Low Pressure (Stormy)';
    this.elements.pressureDesc.textContent = pressureTag;

    // 4. Visibility
    const visibilityMeters = data.visibility ?? 10000;
    const visibilityKm = (visibilityMeters / 1000).toFixed(1);
    const visibilityMiles = (visibilityMeters / 1609.34).toFixed(1);
    const displayVisibility = unit === 'imperial' ? `${visibilityMiles} mi` : `${visibilityKm} km`;
    this.elements.visibilityVal.textContent = displayVisibility;
    this.elements.visibilityDesc.textContent =
      visibilityMeters >= 9000 ? 'Clear Visibility' : 'Hazy / Reduced';

    // 5. Cloud Coverage
    const clouds = data.clouds?.all ?? 0;
    this.elements.cloudsVal.textContent = `${clouds}%`;
    if (this.elements.cloudsBar) {
      this.elements.cloudsBar.style.width = `${clouds}%`;
    }

    // 6. Sunrise & Sunset (formatted to city local time!)
    const sunriseStr = this.formatUnixTime(data.sys?.sunrise, data.timezone);
    const sunsetStr = this.formatUnixTime(data.sys?.sunset, data.timezone);
    this.elements.sunriseVal.textContent = sunriseStr;
    this.elements.sunsetVal.textContent = sunsetStr;
  },

  displayHourlyForecast(forecastData, unit = 'metric') {
    if (!forecastData || !forecastData.list) return;

    const unitSymbol = unit === 'imperial' ? '°F' : '°C';
    const cityOffset = forecastData.city?.timezone || 0;
    // Render up to 24 upcoming intervals (72 hours) so cards scroll smoothly on all screen sizes
    const list = forecastData.list.slice(0, 24);

    // Clear previous items
    this.elements.hourlyList.innerHTML = '';

    const todayKey = new Date(Date.now() + cityOffset * 1000).toISOString().split('T')[0];

    list.forEach((item, index) => {
      const weather = item.weather && item.weather[0] ? item.weather[0] : {};
      const temp = Math.round(item.main.temp);
      const iconSrc = this.getWeatherIconSvg(weather.icon, weather.main);
      const rainPop = Math.round((item.pop || 0) * 100);

      const cityDate = new Date((item.dt + cityOffset) * 1000);
      const itemDayKey = cityDate.toISOString().split('T')[0];

      // Format time label: "Now" for first item, otherwise "3 PM", or "Thu 12 AM" when into another day
      let timeLabel = '';
      if (index === 0) {
        timeLabel = 'Now';
      } else {
        const hourStr = cityDate.toLocaleTimeString('en-US', {
          timeZone: 'UTC',
          hour: 'numeric',
          hour12: true
        });
        if (itemDayKey === todayKey) {
          timeLabel = hourStr;
        } else {
          const weekday = cityDate.toLocaleDateString('en-US', {
            timeZone: 'UTC',
            weekday: 'short'
          });
          timeLabel = `${weekday} ${hourStr}`;
        }
      }

      // Create hourly card element and highlight current hour
      const card = document.createElement('div');
      card.className = index === 0 ? 'hourly-card glass-card is-current' : 'hourly-card glass-card';
      card.innerHTML = `
        <span class="hourly-time">${timeLabel}</span>
        <img class="hourly-icon" src="${iconSrc}" alt="${weather.description || 'Forecast'}" loading="lazy" />
        <span class="hourly-temp">${temp}${unitSymbol}</span>
        <div class="hourly-meta">
          ${rainPop > 15 ? `<span class="hourly-pop"><svg width="10" height="10" viewBox="0 0 24 24" fill="#38BDF8"><path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"/></svg> ${rainPop}%</span>` : `<span class="hourly-cond">${weather.main}</span>`}
        </div>
      `;

      this.elements.hourlyList.appendChild(card);
    });

    // Reset scroll position to start
    this.elements.hourlyList.scrollLeft = 0;

    // Update left/right scroll arrow button states
    setTimeout(() => {
      this.updateHourlyScrollButtons();
    }, 60);
  },

  updateHourlyScrollButtons() {
    const { scrollLeftHourlyBtn, scrollRightHourlyBtn, hourlyList } = this.elements;
    if (!hourlyList || !scrollLeftHourlyBtn || !scrollRightHourlyBtn) return;

    const maxScroll = hourlyList.scrollWidth - hourlyList.clientWidth;
    const currentScroll = hourlyList.scrollLeft;

    scrollLeftHourlyBtn.disabled = currentScroll <= 5;
    scrollRightHourlyBtn.disabled = currentScroll >= maxScroll - 5 || maxScroll <= 0;
  },

  displayFiveDayForecast(forecastData, unit = 'metric') {
    if (!forecastData) return;

    const unitSymbol = unit === 'imperial' ? '°F' : '°C';
    const cityOffset = forecastData.city?.timezone || 0;
    const todayKey = new Date(Date.now() + cityOffset * 1000).toISOString().split('T')[0];
    const tomorrowKey = new Date(Date.now() + 86400000 + cityOffset * 1000).toISOString().split('T')[0];

    // Normalize either Open-Meteo 7-day daily data or OpenWeatherMap 5-day 3-hour list
    let dailyRows = [];
    if (Array.isArray(forecastData.daily) && forecastData.daily.length > 0) {
      dailyRows = forecastData.daily.slice(0, 7).map(day => {
        const cityDate = new Date((day.dt + cityOffset) * 1000);
        const weather = day.weather?.[0] || {};
        return {
          dayKey: day.dateKey || cityDate.toISOString().split('T')[0],
          cityDate,
          minTemp: Math.round(day.temp_min),
          maxTemp: Math.round(day.temp_max),
          weather
        };
      });
    } else if (Array.isArray(forecastData.list)) {
      const daysMap = new Map();
      forecastData.list.forEach(item => {
        const cityDate = new Date((item.dt + cityOffset) * 1000);
        const dayKey = cityDate.toISOString().split('T')[0];
        if (!daysMap.has(dayKey)) daysMap.set(dayKey, []);
        daysMap.get(dayKey).push({ ...item, cityDate });
      });

      dailyRows = Array.from(daysMap.entries()).slice(0, 5).map(([dayKey, items]) => {
        const middayItem = items.find(i => {
          const hour = i.cityDate.getUTCHours();
          return hour >= 11 && hour <= 15;
        }) || items[Math.floor(items.length / 2)];
        return {
          dayKey,
          cityDate: middayItem.cityDate,
          minTemp: Math.round(Math.min(...items.map(i => i.main.temp_min))),
          maxTemp: Math.round(Math.max(...items.map(i => i.main.temp_max))),
          weather: middayItem.weather?.[0] || {}
        };
      });
    }

    if (dailyRows.length === 0) return;

    // Update heading to reflect the real number of forecast days returned
    if (this.elements.weeklyForecastTitle) {
      this.elements.weeklyForecastTitle.textContent =
        dailyRows.length >= 7 ? '7-Day Forecast' : `${dailyRows.length}-Day Forecast`;
    }

    // Scale temperature range bar across the full forecast span
    const globalMin = Math.min(...dailyRows.map(d => d.minTemp));
    const globalMax = Math.max(...dailyRows.map(d => d.maxTemp));
    const tempSpan = Math.max(1, globalMax - globalMin);

    this.elements.fiveDayList.innerHTML = '';

    dailyRows.forEach(day => {
      const iconSrc = this.getWeatherIconSvg(day.weather.icon, day.weather.main);

      let dayName = '';
      if (day.dayKey === todayKey) {
        dayName = 'Today';
      } else if (day.dayKey === tomorrowKey) {
        dayName = 'Tomorrow';
      } else {
        dayName = day.cityDate.toLocaleDateString('en-US', {
          timeZone: 'UTC',
          weekday: 'short'
        });
      }

      const dateLabel = day.cityDate.toLocaleDateString('en-US', {
        timeZone: 'UTC',
        month: 'short',
        day: 'numeric'
      });

      const barLeft = Math.max(0, Math.min(85, Math.round(((day.minTemp - globalMin) / tempSpan) * 100)));
      const barWidth = Math.max(12, Math.min(100 - barLeft, Math.round(((day.maxTemp - day.minTemp) / tempSpan) * 100)));

      const row = document.createElement('div');
      row.className = day.dayKey === todayKey ? 'daily-forecast-row glass-card is-today' : 'daily-forecast-row glass-card';
      row.innerHTML = `
        <div class="daily-col-day">
          <span class="daily-day-name">${dayName}</span>
          <span class="daily-date-label">${dateLabel}</span>
        </div>
        <div class="daily-col-cond">
          <img class="daily-icon" src="${iconSrc}" alt="${day.weather.description || 'Daily icon'}" loading="lazy" />
          <span class="daily-cond-desc">${day.weather.main || 'Clear'}</span>
        </div>
        <div class="daily-col-temps">
          <span class="daily-temp-min">${day.minTemp}${unitSymbol}</span>
          <div class="daily-temp-bar-track">
            <div class="daily-temp-bar-fill" style="margin-left: ${barLeft}%; width: ${barWidth}%;"></div>
          </div>
          <span class="daily-temp-max">${day.maxTemp}${unitSymbol}</span>
        </div>
      `;

      this.elements.fiveDayList.appendChild(row);
    });
  },

  renderRecentSearches(cities = [], onSelectCity, onRemoveCity) {
    if (!this.elements.recentChipsList) return;

    if (!cities || cities.length === 0) {
      this.elements.recentSearchesContainer.classList.add('hidden');
      return;
    }

    this.elements.recentSearchesContainer.classList.remove('hidden');
    this.elements.recentChipsList.innerHTML = '';

    cities.forEach(city => {
      const chip = document.createElement('div');
      chip.className = 'chip-pill';

      const cityText = document.createElement('span');
      cityText.className = 'chip-text';
      cityText.textContent = city;
      cityText.addEventListener('click', () => onSelectCity(city));

      const removeBtn = document.createElement('button');
      removeBtn.className = 'chip-remove-btn';
      removeBtn.setAttribute('type', 'button');
      removeBtn.setAttribute('aria-label', `Remove ${city} from recent searches`);
      removeBtn.innerHTML = '&times;';
      removeBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        onRemoveCity(city);
      });

      chip.appendChild(cityText);
      chip.appendChild(removeBtn);
      this.elements.recentChipsList.appendChild(chip);
    });
  },

  showLoading(message = 'Fetching weather information...') {
    if (this.elements.loadingOverlay) {
      this.elements.loadingMessage.textContent = message;
      this.elements.loadingOverlay.classList.remove('hidden');
    }
    if (this.elements.searchForm) {
      this.elements.searchForm.setAttribute('aria-busy', 'true');
    }
    if (this.elements.cityInput) this.elements.cityInput.disabled = true;
    if (this.elements.locateBtn) this.elements.locateBtn.disabled = true;
    if (this.elements.refreshBtn) this.elements.refreshBtn.disabled = true;
    if (this.elements.searchBtn) {
      this.elements.searchBtn.classList.add('loading');
      this.elements.searchBtn.disabled = true;
    }
  },

  hideLoading() {
    if (this.elements.loadingOverlay) {
      this.elements.loadingOverlay.classList.add('hidden');
    }
    if (this.elements.searchForm) {
      this.elements.searchForm.removeAttribute('aria-busy');
    }
    if (this.elements.cityInput) this.elements.cityInput.disabled = false;
    if (this.elements.locateBtn) this.elements.locateBtn.disabled = false;
    if (this.elements.refreshBtn) this.elements.refreshBtn.disabled = false;
    if (this.elements.searchBtn) {
      this.elements.searchBtn.classList.remove('loading');
      this.elements.searchBtn.disabled = false;
    }
  },

  formatErrorMessage(message) {
    const raw = String(message || '').trim();
    const lower = raw.toLowerCase();
    if (!raw) return 'Something went wrong while fetching weather data. Please try again.';
    if (lower.includes('not found')) return `${raw} Try entering a nearby major city or checking the spelling.`;
    if (lower.includes('geocoding service unavailable')) return 'City lookup service is temporarily unavailable. Please try again shortly.';
    if (lower.includes('failed to fetch') || lower.includes('network') || lower.includes('internet')) {
      return 'Connection lost. Check your internet connection and try again.';
    }
    if (lower.includes('rate limit') || lower.includes('429')) {
      return 'Too many requests in a short time. Please wait a few seconds and retry.';
    }
    return raw;
  },

  showError(message) {
    if (!this.elements.alertToast || !this.elements.alertMessage) return;

    this.elements.alertMessage.textContent = this.formatErrorMessage(message);
    this.elements.alertToast.classList.remove('hidden');

    // Auto-dismiss alert after 6.5 seconds
    if (this._alertTimeout) clearTimeout(this._alertTimeout);
    this._alertTimeout = setTimeout(() => {
      this.clearError();
    }, 6500);
  },

  clearError() {
    if (this.elements.alertToast) {
      this.elements.alertToast.classList.add('hidden');
    }
    if (this._alertTimeout) {
      clearTimeout(this._alertTimeout);
      this._alertTimeout = null;
    }
  },

  toggleApiKeyBanner(show) {
    if (this.elements.apiKeyBanner) {
      if (show) {
        this.elements.apiKeyBanner.classList.remove('hidden');
      } else {
        this.elements.apiKeyBanner.classList.add('hidden');
      }
    }
    if (this.elements.apiKeyStatusBadge) {
      if (show) {
        this.elements.apiKeyStatusBadge.className = 'status-badge status-warning';
        this.elements.apiKeyStatusBadge.title = 'API Key required';
      } else {
        this.elements.apiKeyStatusBadge.className = 'status-badge status-ok';
        this.elements.apiKeyStatusBadge.title = 'API Key connected';
      }
    }
  },

  updateUnitToggleUI(unit) {
    if (!this.elements.unitToggleBtn) return;
    const isCelsius = unit === 'metric';

    const cSpan = this.elements.unitToggleBtn.querySelector('.unit-c');
    const fSpan = this.elements.unitToggleBtn.querySelector('.unit-f');

    if (cSpan && fSpan) {
      cSpan.classList.toggle('active', isCelsius);
      fSpan.classList.toggle('active', !isCelsius);
    }
    this.elements.unitToggleBtn.setAttribute('aria-label', `Switch to ${isCelsius ? 'Fahrenheit' : 'Celsius'}`);
  },

  updateThemeUI(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    if (!this.elements.themeToggleBtn) return;

    const sunIcon = this.elements.themeToggleBtn.querySelector('.icon-sun');
    const moonIcon = this.elements.themeToggleBtn.querySelector('.icon-moon');

    if (sunIcon && moonIcon) {
      if (theme === 'dark') {
        sunIcon.classList.remove('hidden');
        moonIcon.classList.add('hidden');
        this.elements.themeToggleBtn.setAttribute('aria-label', 'Switch to light mode');
      } else {
        sunIcon.classList.add('hidden');
        moonIcon.classList.remove('hidden');
        this.elements.themeToggleBtn.setAttribute('aria-label', 'Switch to dark mode');
      }
    }
  },

  showApiKeyModal() {
    if (!this.elements.apiKeyModal) return;
    const currentKey = window.WeatherAPI?.getApiKey() || '';
    if (this.elements.apiKeyInput) {
      this.elements.apiKeyInput.value = currentKey;
    }
    if (this.elements.apiKeyTestFeedback) {
      this.elements.apiKeyTestFeedback.textContent = '';
      this.elements.apiKeyTestFeedback.className = 'modal-feedback';
    }
    this.elements.apiKeyModal.classList.remove('hidden');
  },

  hideApiKeyModal() {
    if (this.elements.apiKeyModal) {
      this.elements.apiKeyModal.classList.add('hidden');
    }
  }
};

// Expose on window object
if (typeof window !== 'undefined') {
  window.WeatherUI = WeatherUI;
}
