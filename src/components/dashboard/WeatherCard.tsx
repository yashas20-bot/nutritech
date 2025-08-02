import * as React from "react";
import { useEffect, useState } from "react";
import { WiDaySunny, WiCloudy, WiRain, WiStrongWind } from "react-icons/wi";
import { CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";

const API_KEY = "be390ea4a79bfaec0c00f8d29f8a5c29";
const DEFAULT_LOCATION = { lat: 12.9716, lon: 77.5946, name: "Bengaluru" };

function getWeatherIcon(main: string) {
  switch (main) {
    case "Clear":
      return <WiDaySunny className="text-yellow-400 animate-pulse" size={42} />;
    case "Clouds":
      return <WiCloudy className="text-blue-400 animate-fade" size={42} />;
    case "Rain":
      return <WiRain className="text-indigo-400 animate-bounce" size={42} />;
    default:
      return <WiDaySunny className="text-gray-400" size={42} />;
  }
}

const WeatherCard: React.FC = () => {
  const [weather, setWeather] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [fallback, setFallback] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    setLoading(true);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const { latitude, longitude } = pos.coords;
        fetchWeather(latitude, longitude);
      },
      () => {
        setFallback(true);
        fetchWeather(DEFAULT_LOCATION.lat, DEFAULT_LOCATION.lon);
      }
    );
  }, []);

  async function fetchWeather(lat: number, lon: number) {
    try {
      const url = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`;
      const res = await fetch(url);
      if (!res.ok) throw new Error();
      const data = await res.json();
      setWeather(data);
      setError("");
    } catch {
      setWeather(null);
      setError("⚠️ Weather unavailable");
    } finally {
      setLoading(false);
    }
  }

  const location = (fallback || !weather)
    ? `${DEFAULT_LOCATION.name} (default)`
    : weather?.name || "~";

  return (
    <>
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <div>
          <CardTitle>Weather</CardTitle>
          <CardDescription>
            <span>Location: {location}</span>
          </CardDescription>
        </div>
        <div>{weather && getWeatherIcon(weather.weather[0].main)}</div>
      </CardHeader>
      <CardContent className="space-y-2 flex flex-col items-center justify-center">
        {loading && <span className="text-sm text-muted-foreground">Loading...</span>}
        {!loading && error && (
          <span className="text-destructive text-sm">{error}</span>
        )}
        {!loading && weather && (
          <div className="flex flex-col items-center">
            <span className="text-4xl font-bold">{Math.round(weather.main.temp)}°C</span>
            <span className="capitalize">{weather.weather[0].description}</span>
            <span className="flex items-center gap-1 text-xs mt-2">
              <WiStrongWind size={20} /> {Math.round(weather.wind.speed)} m/s
            </span>
          </div>
        )}
      </CardContent>
    </>
  );
};

export default WeatherCard;
