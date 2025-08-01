import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Container, CssBaseline, Box } from "@mui/material";
import "./App.css";
import LandingPage from "./pages/Landing";
import Page from "./pages/Page";
import AchievementPage from "./pages/Achievement";

function App() {
  return (
    <BrowserRouter>
      <CssBaseline />
      <Box sx={{ minHeight: "100vh", bgcolor: "background.default" }}>
        <Container maxWidth="lg" sx={{ py: 4 }}>
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/page/:pageId" element={<Page />} />
            <Route path="/achievements" element={<AchievementPage />} />
          </Routes>
        </Container>
      </Box>
    </BrowserRouter>
  );
}

export default App;
