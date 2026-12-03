// Build the OpenWeatherMap icon URL (https so it works on Vercel)
export const getIconUrl = (icon) =>
  `https://openweathermap.org/img/wn/${icon}@2x.png`;

// The API gives unix seconds + a timezone offset in seconds.
// Adding them and formatting as UTC gives the city's LOCAL time.
const toLocalDate = (unix, timezone = 0) => new Date((unix + timezone) * 1000);

export const formatTime = (unix, timezone) =>
  toLocalDate(unix, timezone).toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: '2-digit',
    timeZone: 'UTC',
  });

export const formatDay = (unix, timezone, style = 'long') =>
  toLocalDate(unix, timezone).toLocaleDateString('en-US', {
    weekday: style,
    timeZone: 'UTC',
  });

export const formatDate = (unix, timezone) =>
  toLocalDate(unix, timezone).toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC',
  });