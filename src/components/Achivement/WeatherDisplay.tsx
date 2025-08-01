import React from "react";
import { Box, Typography, Chip } from "@mui/material";
import { WbSunny, Opacity } from "@mui/icons-material";

interface WeatherData {
  temperature: number;
  humidity: number;
  timestamp: string;
}

interface WeatherDisplayProps {
  weather: WeatherData;
  compact?: boolean;
}

const WeatherDisplay: React.FC<WeatherDisplayProps> = ({
  weather,
  compact = false,
}) => {
  const getTemperatureColor = (temp: number) => {
    if (temp >= 30) return "error.main";
    if (temp >= 25) return "warning.main";
    return "info.main";
  };

  const getHumidityColor = (humidity: number) => {
    if (humidity >= 80) return "info.main";
    if (humidity >= 60) return "success.main";
    return "warning.main";
  };

  if (compact) {
    return (
      <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 1 }}>
        <WbSunny
          sx={{ fontSize: 14, color: getTemperatureColor(weather.temperature) }}
        />
        <Typography
          variant="caption"
          color="text.secondary"
          sx={{ fontSize: "0.625rem" }}
        >
          {weather.temperature}°C
        </Typography>
        <Opacity
          sx={{ fontSize: 14, color: getHumidityColor(weather.humidity) }}
        />
        <Typography
          variant="caption"
          color="text.secondary"
          sx={{ fontSize: "0.625rem" }}
        >
          {weather.humidity}%
        </Typography>
      </Box>
    );
  }

  return (
    <Box sx={{ display: "flex", flexDirection: "column", gap: 1, p: 1 }}>
      <Typography
        variant="caption"
        color="text.secondary"
        sx={{ fontWeight: "bold", textAlign: "left" }}
      >
        Weather Conditions
      </Typography>
      <Box sx={{ display: "flex", gap: 1, flexWrap: "wrap", py: 2 }}>
        <Chip
          icon={<WbSunny color="inherit" />}
          label={`${weather.temperature}°C`}
          size="small"
          sx={{
            bgcolor: getTemperatureColor(weather.temperature),
            color: "white",
            fontSize: "0.75rem",
            height: 24,
          }}
        />
        <Chip
          icon={<Opacity color="inherit" />}
          label={`${weather.humidity}%`}
          size="small"
          sx={{
            bgcolor: getHumidityColor(weather.humidity),
            color: "white",
            fontSize: "0.75rem",
            height: 24,
          }}
        />
      </Box>
      <Typography
        variant="caption"
        color="text.secondary"
        sx={{ fontSize: "0.625rem", textAlign: "left" }}
      >
        {new Date(weather.timestamp).toLocaleString()}
      </Typography>
    </Box>
  );
};

export default WeatherDisplay;
