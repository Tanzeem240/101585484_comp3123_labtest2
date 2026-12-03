import { getIconUrl, formatDay, formatDate } from '../utils/format';

function WeatherCard({ weather }) {
  const { name, sys, main, dt, timezone } = weather;
  const condition = weather.weather[0];

  return (
    <div className="weather-card">
      <h2>{formatDay(dt, timezone)}</h2>
      <p className="date">{formatDate(dt, timezone)}</p>
      <p className="location">📍 {name}, {sys.country}</p>

      <img className="main-icon" src={getIconUrl(condition.icon)} alt={condition.description} />

      <h3 className="temp">{Math.round(main.temp)}°C</h3>
      <p className="condition">{condition.main}</p>
      <p className="description">{condition.description}</p>
    </div>
  );
}

export default WeatherCard;