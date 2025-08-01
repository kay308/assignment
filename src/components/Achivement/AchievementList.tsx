import {
  Box,
  CircularProgress,
  Fade,
  Paper,
  Stack,
  Typography,
} from "@mui/material";
import React from "react";
import { useSelector } from "react-redux";
import type { RootState } from "../../store/index";
import type { Achievement } from "../../types/achievement";
import AchievementItem from "./AchievementItem";
import FilterAndSortControls from "./FilterAndSortControls";

const AchievementList: React.FC = () => {
  const { filteredAchievements = [], loading } = useSelector(
    (state: RootState) => state.achievements
  );

  if (loading) {
    return (
      <Fade in timeout={600}>
        <Box sx={{ display: "flex", justifyContent: "center", py: 8 }}>
          <Stack spacing={2} alignItems="center">
            <CircularProgress size={60} thickness={4} />
            <Typography variant="h6" color="text.secondary">
              Loading achievements...
            </Typography>
          </Stack>
        </Box>
      </Fade>
    );
  }

  if (filteredAchievements?.length === 0) {
    return (
      <Fade in timeout={800}>
        <Paper
          elevation={2}
          sx={{
            p: 6,
            textAlign: "center",
            borderRadius: 3,
            background: "primary.main",
          }}
        >
          <Stack spacing={3} alignItems="center">
            <Box>
              <Typography variant="h6" sx={{ fontWeight: "bold", mb: 2 }}>
                Nothing to show here yet
              </Typography>
            </Box>
          </Stack>
        </Paper>
      </Fade>
    );
  }

  return (
    <Fade in timeout={1000}>
      <Box>
        <Box sx={{ display: "flex", alignItems: "center", mb: 3, justifyContent: "space-between" }}>
          <Box
            sx={{
              px: 2,
              py: 0.5,
              bgcolor: "primary.main",
              color: "primary.contrastText",
              borderRadius: 2,
              fontSize: "0.875rem",
              fontWeight: "bold",
            }}
          >
            {filteredAchievements.length}{" "}
            {filteredAchievements.length === 1 ? "achievement" : "achievements"}
          </Box>
         <Box>
          <FilterAndSortControls />
         </Box>
        </Box>

        <Stack spacing={2}>
          {filteredAchievements.map(
            (achievement: Achievement, index: number) => (
              <Fade in timeout={600 + index * 100} key={achievement.id}>
                <Box>
                  <AchievementItem achievement={achievement} />
                </Box>
              </Fade>
            )
          )}
        </Stack>
      </Box>
    </Fade>
  );
};

export default AchievementList;
