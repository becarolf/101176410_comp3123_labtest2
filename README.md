# COMP3123 – Lab Test 2 | Beatriz Ferreira

## Weather Forecast

A responsive weather application developed using React for COMP3123 Lab Test 2. The app retrieves real-time weather information from the OpenWeatherMap API and allows users to search for different cities.

## Technologies Used

- React
- Vite
- JavaScript
- Axios
- RxJS
- CSS
- OpenWeatherMap API
- Postman
- Vercel

## Features

- Toronto as the default city
- Dynamic city search
- Current temperature and weather conditions
- Minimum and maximum temperatures
- Humidity, pressure, wind speed and visibility
- Sunrise and sunset times
- Latitude and longitude
- Loading states and error handling

## React Concepts

- useState for managing application state
- useEffect for fetching weather data
- Props for passing data between components
- RxJS Observables for asynchronous API requests
- Component-based architecture

## Installation and Setup

1. Clone the repository.
2. Install dependencies using `npm install`.
3. Create a `.env.local` file in the project root.
4. Add your OpenWeatherMap API key:

   `VITE_WEATHER_API_KEY=your_api_key`

5. Start the application using `npm run dev`.

## API Integration

The application uses the OpenWeatherMap Current Weather API.

Endpoint: `https://api.openweathermap.org/data/2.5/weather`

Weather temperatures are displayed in Celsius using metric units.

## API Testing

API requests were tested using Postman, including successful city searches, invalid cities, missing API keys, and missing city parameters.

## Screenshots

### Default City – Toronto

![Default City](screenshots/toronto.png)

### City Search

![City Search](screenshots/city_search.png)

### Error Handling

![Error Handling Message](screenshots/error_message.png)

## Deployment

Live application: [INSERT_VERCEL_URL](https://101176410-comp3123-labtest2.vercel.app/)