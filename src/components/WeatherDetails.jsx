import { formatTime } from '../utils/format';

function WeatherDetails({ weather }) {
  const { main, wind, visibility, clouds, sys, coord, timezone } = weather;

  const rows = [
    { label: 'Feels Like', value: `${Math.round(main.feels_like)} °C` },
    { label: 'Humidity', value: `${main.humidity} %` },
    { label: 'Wind', value: `${(wind.speed * 3.6).toFixed(1)} km/h (${wind.deg}°)` },
    { label: 'Air Pressure', value: `${main.pressure} mb` },
    { label: 'Max Temp', value: `${Math.round(main.temp_max)} °C` },
    { label: 'Min Temp', value: `${Math.round(main.temp_min)} °C` },
    { label: 'Visibility', value: `${(visibility / 1000).toFixed(1)} km` },
    { label: 'Cloudiness', value: `${clouds.all} %` },
    { label: 'Sunrise', value: formatTime(sys.sunrise, timezone) },
    { label: 'Sunset', value: formatTime(sys.sunset, timezone) },
    { label: 'Coordinates', value: `${coord.lat}, ${coord.lon}` },
  ];

  return (
    <ul className="details">
      {rows.map((row) => (
        <li key={row.label}>
          <span>{row.label}</span>
          <span>{row.value}</span>
        </li>
      ))}
    </ul>
  );
}

export default WeatherDetails;