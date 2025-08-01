import { AccessTime, Delete, Edit, LocationOn } from "@mui/icons-material";
import {
  Box,
  Button,
  Chip,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Fade,
  IconButton,
  Paper,
  Stack,
  TextField,
  Tooltip,
  Typography,
  useTheme,
} from "@mui/material";
import { DateTimePicker } from "@mui/x-date-pickers/DateTimePicker";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";
import React, { useState } from "react";
import { useDispatch } from "react-redux";
import {
  deleteAchievement,
  editAchievement,
} from "../../store/action/achievement.action";
import { splitDateTime } from "../../utils/format";
import type { Achievement } from "../../types/achievement";
import WeatherDisplay from "./WeatherDisplay";

interface AchievementItemProps {
  achievement: Achievement;
}

const AchievementItem: React.FC<AchievementItemProps> = ({ achievement }) => {
  const theme = useTheme();
  const dispatch = useDispatch();
  const [isEditing, setIsEditing] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [editData, setEditData] = useState({
    title: achievement.title,
    description: achievement.description,
    dateTime: new Date(
      `${achievement.dateAchieved}T${achievement.timeAchieved}`
    ) as Date | null,
    tags: achievement.tags.join(", "),
  });

  const handleEdit = () => {
    setIsEditing(true);
  };

  const handleSave = async () => {
    setIsSaving(true);

    try {
      const { date, time } = splitDateTime(editData.dateTime!);

      const updatedData = {
        title: editData.title,
        description: editData.description,
        dateAchieved: date,
        timeAchieved: time,
        tags: editData.tags
          .split(",")
          .map((tag) => tag.trim())
          .filter(Boolean),
        weather: achievement.weather,
      };

      dispatch(editAchievement(achievement.id, updatedData));
      setIsEditing(false);
    } catch (error) {
      console.error("Error:", error);
    } finally {
      setIsSaving(false);
    }
  };

  const handleCancel = () => {
    setEditData({
      title: achievement.title,
      description: achievement.description,
      dateTime: new Date(
        `${achievement.dateAchieved}T${achievement.timeAchieved}`
      ) as Date | null,
      tags: achievement.tags.join(", "),
    });
    setIsEditing(false);
  };

  const handleDelete = () => {
    if (window.confirm("Are you sure you want to delete this achievement?")) {
      dispatch(deleteAchievement(achievement.id));
    }
  };

  return (
    <Fade in timeout={600}>
      <Paper
        elevation={1}
        sx={{
          p: 2,
          borderRadius: 1,
          border: `1px solid ${theme.palette.divider}`,
          transition: "all 0.2s ease",
          "&:hover": {
            elevation: 2,
            borderColor: theme.palette.primary.main,
          },
          position: "relative",
          minHeight: 80,
        }}
      >
        <Box sx={{ display: "flex", flexDirection: "column", height: "100%" }}>
          <Typography
            variant="subtitle2"
            sx={{
              fontWeight: "bold",
              fontSize: "0.875rem",
              color: "text.primary",
              mb: 0.5,
              lineHeight: 1.2,
              textAlign: "left",
            }}
          >
            {achievement.title}
          </Typography>

          <Typography
            variant="body2"
            color="text.secondary"
            sx={{
              fontSize: "0.75rem",
              lineHeight: 1.3,
              mb: 1,
              flex: 1,
              textAlign: "left",
            }}
          >
            {achievement.description}
          </Typography>

          <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 1 }}>
            <AccessTime sx={{ fontSize: 14, color: "text.secondary" }} />
            <Typography
              variant="caption"
              color="text.secondary"
              sx={{ fontSize: "0.625rem" }}
            >
              {new Date(achievement.dateAchieved).toLocaleDateString()}
            </Typography>
            <Typography
              variant="caption"
              color="text.secondary"
              sx={{ fontSize: "0.625rem" }}
            >
              {achievement.timeAchieved}
            </Typography>
          </Box>

          {achievement.weather?.location && (
            <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 1 }}>
              <LocationOn sx={{ fontSize: 14, color: "primary.main" }} />
              <Typography
                variant="caption"
                color="text.secondary"
                sx={{ fontSize: "0.625rem" }}
              >
                {achievement.weather.location}
              </Typography>
            </Box>
          )}

          {achievement.weather && (
            <WeatherDisplay weather={achievement.weather} compact={true} />
          )}

          {achievement.tags.length > 0 && (
            <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.5, mb: 1 }}>
              {achievement.tags.map((tag, index) => (
                <Chip
                  key={index}
                  label={tag}
                  size="small"
                  sx={{
                    fontSize: "0.5rem",
                    height: 16,
                    "& .MuiChip-label": {
                      px: 1,
                    },
                  }}
                />
              ))}
            </Box>
          )}
        </Box>

        <Box
          sx={{
            position: "absolute",
            top: 8,
            right: 8,
            display: "flex",
            gap: 0.5,
          }}
        >
          <Tooltip title="Edit">
            <IconButton
              size="small"
              onClick={handleEdit}
              sx={{
                width: 24,
                height: 24,
                color: "primary.main",
                "&:hover": { bgcolor: "primary.light" },
              }}
            >
              <Edit sx={{ fontSize: 14 }} />
            </IconButton>
          </Tooltip>
          <Tooltip title="Delete">
            <IconButton
              size="small"
              onClick={handleDelete}
              sx={{
                width: 24,
                height: 24,
                color: "error.main",
                "&:hover": { bgcolor: "error.light" },
              }}
            >
              <Delete sx={{ fontSize: 14 }} />
            </IconButton>
          </Tooltip>
        </Box>

        <Dialog
          open={isEditing}
          onClose={handleCancel}
          maxWidth="sm"
          fullWidth
          PaperProps={{
            sx: {
              borderRadius: 3,
              background: `linear-gradient(135deg, ${theme.palette.background.paper} 0%, ${theme.palette.grey[50]} 100%)`,
            },
          }}
        >
          <DialogTitle sx={{ pb: 2, pt: 3 }}>
            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
              <Typography
                variant="h6"
                sx={{ fontWeight: "bold", color: "text.primary" }}
              >
                Edit Achievement
              </Typography>
            </Box>
          </DialogTitle>

          <DialogContent
            sx={{
              pt: 1,
              pb: 3,
              "&.MuiDialogContent-root": {
                paddingTop: "16px !important",
                paddingBottom: "24px !important",
              },
              "&.css-fo8lcr-MuiDialogContent-root": {
                paddingTop: "16px !important",
                paddingBottom: "24px !important",
              },
            }}
          >
            <Stack spacing={3}>
              <TextField
                fullWidth
                label="Title"
                value={editData.title}
                onChange={(e) =>
                  setEditData({ ...editData, title: e.target.value })
                }
                size="small"
                sx={{
                  "& .MuiOutlinedInput-root": {
                    borderRadius: 2,
                  },
                }}
              />
              <TextField
                fullWidth
                label="Description"
                value={editData.description}
                onChange={(e) =>
                  setEditData({ ...editData, description: e.target.value })
                }
                multiline
                rows={3}
                size="small"
                sx={{
                  "& .MuiOutlinedInput-root": {
                    borderRadius: 2,
                  },
                }}
              />
              <LocalizationProvider dateAdapter={AdapterDateFns}>
                <DateTimePicker
                  label="Date and Time"
                  value={editData.dateTime}
                  onChange={(newValue: Date | null) =>
                    setEditData({ ...editData, dateTime: newValue })
                  }
                  slotProps={{
                    textField: {
                      fullWidth: true,
                      size: "small",
                      sx: {
                        "& .MuiOutlinedInput-root": {
                          borderRadius: 2,
                        },
                      },
                    },
                  }}
                />
              </LocalizationProvider>
              <TextField
                fullWidth
                label="Tags (comma-separated)"
                value={editData.tags}
                onChange={(e) =>
                  setEditData({ ...editData, tags: e.target.value })
                }
                size="small"
                placeholder="work, personal, milestone"
                sx={{
                  "& .MuiOutlinedInput-root": {
                    borderRadius: 2,
                  },
                }}
              />

              {achievement.weather && (
                <Box>
                  <Typography
                    variant="subtitle2"
                    sx={{ fontWeight: "bold", mb: 1 }}
                  >
                    Weather Information
                  </Typography>
                  <Box
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      gap: 1,
                      mb: 1,
                    }}
                  >
                    <LocationOn sx={{ fontSize: 16, color: "primary.main" }} />
                    <Typography variant="body2" sx={{ fontWeight: "bold" }}>
                      {achievement.weather.location}
                    </Typography>
                  </Box>
                  <WeatherDisplay
                    weather={achievement.weather}
                    compact={false}
                  />
                </Box>
              )}
            </Stack>
          </DialogContent>

          <DialogActions sx={{ p: 3, pt: 1 }}>
            <Button
              onClick={handleCancel}
              variant="outlined"
              color="primary"
              disabled={isSaving}
            >
              Cancel
            </Button>
            <Button
              onClick={handleSave}
              variant="contained"
              disabled={isSaving}
              sx={{
                background: "primary.main",
                color: "white",
                "&:hover": {
                  background: "primary.dark",
                },
              }}
            >
              {isSaving ? "Saving..." : "Save Changes"}
            </Button>
          </DialogActions>
        </Dialog>
      </Paper>
    </Fade>
  );
};

export default AchievementItem;
