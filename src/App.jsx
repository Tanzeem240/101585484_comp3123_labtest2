import { useEffect, useState } from 'react';
import { getWeather$ } from './services/weatherService';
import SearchBar from './components/SearchBar';
import WeatherCard from './components/WeatherCard';
import WeatherDetails from './components/WeatherDetails';
import Forecast from './components/Forecast';

function App() {
  const [city, setCity] = useState('Toronto');
  const [weather, setWeather] = useState(null);
  const [forecast, setForecast] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Runs on first load AND every time `city` changes
  useEffect(() => {
    setLoading(true);
    setError('');

    const subscription = getWeather$(city).subscribe({
      next: ({ current, forecast }) => {
        setWeather(current);
        setForecast(forecast);
        setLoading(false);
      },
      error: (err) => {
        const status = err.response?.status;
        if (status === 404) setError(`City "${city}" not found. Try another name.`);
        else if (status === 401) setError('Invalid API key (new keys can take up to 2 hours to activate).');
        else setError('Could not load weather data. Please try again.');
        setLoading(false);
      },
    });

    return () => subscription.unsubscribe();
  }, [city]);

  // Theme changes with the weather condition: theme-clear, theme-rain, ...
  const theme = weather ? weather.weather[0].main.toLowerCase() : 'default';

  return (
    <div className={`app theme-${theme}`}>
      <div className="container">
        <h1 className="title">Weather <span>Forecast</span></h1>

        <SearchBar onSearch={setCity} />

        {loading && <p className="status">Loading weather...</p>}
        {error && <p className="status error">{error}</p>}

        {weather && !loading && !error && (
          <div className="dashboard">
            <WeatherCard weather={weather} />
            <div className="right-panel">
              <WeatherDetails weather={weather} />
              <Forecast days={forecast} />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;