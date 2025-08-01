import {
  Box,
  Container,
  Divider,
  Fade,
  Paper,
  Typography,
  useTheme,
} from "@mui/material";
import React from "react";
import AchievementForm from "../components/Achivement/AchievementForm";
import AchievementList from "../components/Achivement/AchievementList";
import SearchInput from "../components/Achivement/SearchInput";
import { useSyncAchievements } from "../hooks/useAchievement";

const AchievementPage: React.FC = () => {
  const theme = useTheme();
  useSyncAchievements();

  return (
    <Box
      sx={{
        minHeight: "100vh",
        background: `linear-gradient(135deg, ${theme.palette.primary.light}15 0%, ${theme.palette.secondary.light}15 100%)`,
        py: 4,
      }}
    >
      <Container maxWidth="xl">
        <Fade in timeout={800}>
          <Box sx={{ textAlign: "center", mb: 6 }}>
            <Box sx={{ display: "flex", alignItems: "center", justifyContent: "center", mb: 2 }}>
              <Typography
                variant="h2"
                component="h1"
                sx={{
                  fontWeight: "bold",
                  color: "primary.main",
                }}
              >
                Achievement Tracker
              </Typography>
            </Box>
          </Box>
        </Fade>
        <Box sx={{ display: "flex", gap: 4, flexDirection: { xs: "column", lg: "row" } }}>
          <Box sx={{ flex: { xs: 1, lg: "0 0 50%" } }}>
            <Fade in timeout={1000}>
              <Paper
                elevation={8}
                sx={{
                  p: 4,
                  borderRadius: 3,
                  background: `linear-gradient(135deg, ${theme.palette.background.paper} 0%, ${theme.palette.grey[50]} 100%)`,
                  border: `1px solid ${theme.palette.divider}`,
                  height: "fit-content",
                  position: "sticky",
                  top: 24,
                }}
              >
                <AchievementForm />
              </Paper>
            </Fade>
          </Box>

          <Box sx={{ flex: { xs: 1, lg: "0 0 50%" } }}>
            <Fade in timeout={1200}>
              <Paper
                elevation={4}
                sx={{
                  p: 3,
                  borderRadius: 2,
                  background: theme.palette.background.paper,
                }}
              >
                <Box sx={{ mb: 3 }}>
                  <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", mb: 2 }}>
                    <Box sx={{ display: "flex", alignItems: "center" }}>
                      <Typography variant="h6" sx={{ fontWeight: "bold" }}>
                        Your Achievements
                      </Typography>
                    </Box>
                  </Box>
                  <SearchInput />
                </Box>
                <Divider sx={{ my: 2 }} />
                <AchievementList />
              </Paper>
            </Fade>
          </Box>
        </Box>
      </Container>
    </Box>
  );
};

export default AchievementPage; 