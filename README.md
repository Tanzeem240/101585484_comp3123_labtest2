# 101585484_comp3123_labtest2 – Weather App

A React weather app that shows the current weather and a 5-day forecast for any city.

**Live demo:** https://101585484-comp3123-labtest2.vercel.app/ 

## API Used
[OpenWeatherMap](https://openweathermap.org/api)
- Current weather: `/data/2.5/weather`
- 5-day forecast: `/data/2.5/forecast`
- Icons: `https://openweathermap.org/img/wn/{icon}@2x.png`

## Tech
React (Vite), axios, RxJS, CSS (Montserrat font), Vercel hosting.

## Features
- Search any city, plus quick-select city buttons
- Temperature, condition, icon, feels like, humidity, wind, pressure, min/max, visibility, clouds, sunrise/sunset
- 5-day forecast
- Background theme changes with the weather (clear, clouds, rain, snow, etc.)
- Error message for invalid cities

## Setup
1. `git clone https://github.com/Tanzeem240/101585484_comp3123_labtest2.git`
2. `npm install`
3. Create `.env.local` with `VITE_OWM_API_KEY=your_key`
4. `npm run dev`

## Screenshots
### Home (Toronto)
![Home](screenshots/home.png)
### Search result
![Search](screenshots/search.png)
### Theme change
![Theme](screenshots/theme.png)
### Error state
![Error](screenshots/error.png)
### Postman
![Postman](screenshots/postman.png)

## Notes / Assumptions
- Temperatures are in °C (`units=metric`).
- The forecast uses the 12:00 reading from the free 3-hour forecast for each day.