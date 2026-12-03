import axios from 'axios';
import { from, forkJoin } from 'rxjs';
import { map } from 'rxjs/operators';

const API_KEY = import.meta.env.VITE_OWM_API_KEY;
const BASE_URL = 'https://api.openweathermap.org/data/2.5';

// Returns an Observable that emits { current, forecast } once both calls finish
export function getWeather$(city) {
  const params = { q: city, appid: API_KEY, units: 'metric' };

  const current$ = from(axios.get(`${BASE_URL}/weather`, { params })).pipe(
    map((res) => res.data)
  );

  // Free 5-day / 3-hour forecast: keep only the 12:00 reading for each day
  const forecast$ = from(axios.get(`${BASE_URL}/forecast`, { params })).pipe(
    map((res) => res.data.list.filter((item) => item.dt_txt.includes('12:00:00')))
  );

  return forkJoin({ current: current$, forecast: forecast$ });
}