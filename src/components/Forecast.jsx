import { getIconUrl, formatDay } from '../utils/format';

function Forecast({ days }) {
  if (!days.length) return null;

  return (
    <div className="forecast">
      {days.map((day) => (
        <div className="forecast-day" key={day.dt}>
          <p>{formatDay(day.dt, 0, 'short')}</p>
          <img src={getIconUrl(day.weather[0].icon)} alt={day.weather[0].description} />
          <p className="forecast-temp">{Math.round(day.main.temp)}°</p>
        </div>
      ))}
    </div>
  );
}

export default Forecast;