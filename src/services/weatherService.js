import axios from "axios";
import { defer } from "rxjs";

const BASE_URL = "https://api.openweathermap.org/data/2.5/weather";
const API_KEY = import.meta.env.VITE_WEATHER_API_KEY;

// Fetch current weather data for a given city
export const getWeather = (city) => {
  return defer(async () => {
    const response = await axios.get(BASE_URL, {
      params: {
        q: city,
        appid: API_KEY,
        units: "metric",
      },
    });

    return response.data;
  });
};
