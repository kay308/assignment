import { Add } from "@mui/icons-material";
import {
  Box,
  Button,
  Chip,
  CircularProgress,
  FormControl,
  IconButton,
  InputLabel,
  MenuItem,
  Paper,
  Select,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import { DateTimePicker } from "@mui/x-date-pickers/DateTimePicker";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";
import React, { useEffect, useState, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  getWeatherData,
  getWeatherStations,
  type WeatherStation,
} from "../../services/weatherService";
import { addAchievement } from "../../store/action/achievement.action";
import type { AchievementFormData } from "../../types/achievement";
import {
  formatDateTimeForAPI,
  splitDateTime,
  createCallKey,
} from "../../utils/format";
import WeatherDisplay from "./WeatherDisplay";
import type { RootState } from "../../store";

const AchievementForm: React.FC = () => {
  const dispatch = useDispatch();
  const [formData, setFormData] = useState<AchievementFormData>({
    title: "",
    description: "",
    dateAchieved: "",
    timeAchieved: "",
    tags: [],
  });
  const [selectedDateTime, setSelectedDateTime] = useState<Date | null>(
    new Date()
  );
  const [newTag, setNewTag] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [currentWeather, setCurrentWeather] = useState<{
    temperature: number;
    humidity: number;
    timestamp: string;
    location: string;
  } | null>(null);
  const [isLoadingWeather, setIsLoadingWeather] = useState(false);
  const [weatherStations, setWeatherStations] = useState<WeatherStation[]>([]);
  const [selectedLocation, setSelectedLocation] = useState<string>("");
  const [isLoadingStations, setIsLoadingStations] = useState(false);
  const [isDateTimePickerOpen, setIsDateTimePickerOpen] = useState(false);

  const curTags = useSelector((state: RootState) => state.achievements.tags);

  const lastWeatherCall = useRef<string>("");

  const [tags, setTags] = useState<string[]>([]);

  useEffect(() => {
    if (selectedDateTime) {
      const { date, time } = splitDateTime(selectedDateTime);
      setFormData((prev) => ({
        ...prev,
        dateAchieved: date,
        timeAchieved: time,
      }));
    }
  }, [selectedDateTime]);

  useEffect(() => {
    const loadStations = async () => {
      if (selectedLocation?.length < 1) {
        setIsLoadingStations(true);
        try {
          const stations = await getWeatherStations();
          setWeatherStations(stations);
          if (stations.length > 0) {
            setSelectedLocation(stations[0].id);
          }
        } catch (_error) {
          console.error("Error:", _error);
        } finally {
          setIsLoadingStations(false);
        }
      }
    };
    loadStations();
  }, [selectedLocation]);

  useEffect(() => {
    if (
      selectedLocation &&
      selectedDateTime &&
      !isLoadingStations &&
      !isDateTimePickerOpen
    ) {
      const callKey = createCallKey(selectedLocation, selectedDateTime);
      if (lastWeatherCall.current !== callKey) {
        lastWeatherCall.current = callKey;
        loadWeatherData();
      }
    }
  }, [
    selectedLocation,
    selectedDateTime,
    isLoadingStations,
    isDateTimePickerOpen,
  ]);

  const loadWeatherData = async () => {
    if (!selectedLocation || !selectedDateTime) return;

    setIsLoadingWeather(true);
    try {
      const dateTimeStr = formatDateTimeForAPI(selectedDateTime);
      const weatherData = await getWeatherData(selectedLocation, dateTimeStr);
      setCurrentWeather(weatherData);
    } catch (_error) {
      console.error("Error:", _error);
    } finally {
      setIsLoadingWeather(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    setIsSubmitting(true);
    try {
      const selectedStation = weatherStations.find(
        (station) => station.id === selectedLocation
      );
      const locationName = selectedStation?.name || "Unknown Location";

      const weatherWithLocation = currentWeather
        ? {
            ...currentWeather,
            location: locationName,
          }
        : undefined;

      const achievementData = {
        ...formData,
        tags: tags,
        weather: weatherWithLocation,
      };

      dispatch(addAchievement(achievementData));

      setFormData({
        title: "",
        description: "",
        dateAchieved: "",
        timeAchieved: "",
        tags: [],
      });
      setSelectedDateTime(new Date());
      setNewTag("");
      setCurrentWeather(null);
      setTags([]);
    } catch (_error) {
      console.error("Error:", _error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleAddTag = () => {
    if (newTag.trim() && !tags.includes(newTag.trim())) {
      const updatedTags = [...tags, newTag.trim()];
      setTags(updatedTags);
      setNewTag("");
    }
  };

  const handleRemoveTag = (tagToRemove: string) => {
    setTags((prev) => prev.filter((tag) => tag !== tagToRemove));
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      e.preventDefault();
      handleAddTag();
    }
  };

  const isFormDisabled = isLoadingStations || isSubmitting;

  return (
    <LocalizationProvider dateAdapter={AdapterDateFns}>
      <Box component="form" onSubmit={handleSubmit}>
        <Stack spacing={3}>
          <TextField
            label="Title"
            value={formData.title}
            onChange={(e) =>
              setFormData((prev) => ({ ...prev, title: e.target.value }))
            }
            fullWidth
            disabled={isFormDisabled}
            required
          />

          <TextField
            label="Description"
            value={formData.description}
            onChange={(e) =>
              setFormData((prev) => ({ ...prev, description: e.target.value }))
            }
            fullWidth
            multiline
            rows={3}
            disabled={isFormDisabled}
            required
          />

          <DateTimePicker
            label="Date & Time"
            value={selectedDateTime}
            onChange={(newValue: Date | null) => setSelectedDateTime(newValue)}
            onOpen={() => setIsDateTimePickerOpen(true)}
            onClose={() => setIsDateTimePickerOpen(false)}
            disabled={isFormDisabled}
            slotProps={{
              textField: {
                fullWidth: true,
                required: true,
              },
            }}
          />

          <Box>
            <Typography
              variant="h6"
              sx={{ fontWeight: "bold", mb: 2, textAlign: "left" }}
            >
              Weather Conditions
            </Typography>
            <Box sx={{ mb: 2 }}>
              <FormControl fullWidth size="small" disabled={isFormDisabled}>
                <InputLabel>Weather Station</InputLabel>
                <Select
                  value={selectedLocation}
                  onChange={(e) => setSelectedLocation(e.target.value)}
                  disabled={weatherStations.length === 0 || isFormDisabled}
                  label="Weather Station"
                  sx={{ borderRadius: 2 }}
                >
                  {weatherStations.length === 0 ? (
                    <MenuItem disabled>
                      <Box
                        sx={{ display: "flex", alignItems: "center", gap: 1 }}
                      >
                        <CircularProgress size={16} />
                        Loading...
                      </Box>
                    </MenuItem>
                  ) : (
                    weatherStations.map((station) => (
                      <MenuItem key={station.id} value={station.id}>
                        {station.name}
                      </MenuItem>
                    ))
                  )}
                </Select>
              </FormControl>
            </Box>
            <Paper elevation={1} sx={{ p: 2, borderRadius: 2 }}>
              {isLoadingWeather ? (
                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    py: 2,
                  }}
                >
                  <CircularProgress size={20} sx={{ mr: 2 }} />
                  <Typography variant="body2" color="text.secondary">
                    Loading weather data...
                  </Typography>
                </Box>
              ) : currentWeather ? (
                <WeatherDisplay weather={currentWeather} compact={false} />
              ) : (
                <Box sx={{ textAlign: "center", py: 2 }}>
                  <Typography variant="body2" color="text.secondary">
                    Weather data will appear here
                  </Typography>
                </Box>
              )}
            </Paper>
          </Box>

          <Box>
            <Box>
              <Typography
                variant="h6"
                sx={{ fontWeight: "bold", mb: 2, textAlign: "left" }}
              >
                Tags
              </Typography>
              <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1, mb: 2 }}>
                {curTags?.map((tag) => (
                  <Chip
                    key={tag}
                    label={tag}
                    sx={{ cursor: "pointer", backgroundColor: "grey.200" }}
                    onClick={() => {
                      setTags((prev) => [...prev, tag]);
                    }}
                    disabled={isFormDisabled || tags.includes(tag)}
                  />
                ))}
              </Box>
            </Box>
            <Box sx={{ display: "flex", gap: 1, mb: 2 }}>
              <TextField
                label="Add tag"
                value={newTag}
                onChange={(e) => setNewTag(e.target.value)}
                onKeyPress={handleKeyPress}
                disabled={isFormDisabled}
                size="small"
                sx={{ flex: 1 }}
              />
              <IconButton
                onClick={handleAddTag}
                disabled={!newTag.trim() || isFormDisabled}
                color="primary"
              >
                <Add />
              </IconButton>
            </Box>
            <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1 }}>
              {tags.map((tag, index) => (
                <Chip
                  key={index}
                  label={tag}
                  onDelete={() => handleRemoveTag(tag)}
                  disabled={isFormDisabled}
                />
              ))}
            </Box>
          </Box>

          <Button
            type="submit"
            variant="contained"
            disabled={isFormDisabled || isLoadingWeather}
            sx={{ mt: 2 }}
          >
            {isSubmitting ? "Adding..." : "Add Achievement"}
          </Button>
        </Stack>
      </Box>
    </LocalizationProvider>
  );
};

export default AchievementForm;
