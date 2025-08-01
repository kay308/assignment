import { Box, Button, Container, Typography } from "@mui/material";

import Banner from "../components/Profile/Banner";
import About from "../components/Profile/About";
import Skills from "../components/Profile/Skills";
import Hobbies from "../components/Profile/Hobbies";
import { useNavigate } from "react-router-dom";
import { ArrowForward } from "@mui/icons-material";

const Landing = () => {
  const navigate = useNavigate();

  const goToAchievement = () => {
    navigate("/achievements");
  };

  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "background.default" }}>
      <Banner />
      <Container maxWidth="lg" sx={{ py: 6 }}>
        <Box sx={{ display: "flex", flexDirection: "column", gap: 6 }}>
          <About />
          <Skills />
          <Hobbies />
        </Box>
        <Box sx={{ display: "flex", flexDirection: "column", justifyContent: "center", mt: 8 }}>
          <Typography
            variant="h6"
            color="text.secondary"
            sx={{ mb: 2, textAlign: "center", fontWeight: "bold" }}
          >
            Now I'm working on my achievement page, stay tuned!
          </Typography>
          <Button
            onClick={goToAchievement}
            variant="contained"
            color="primary"
            sx={{ mt: 2, fontWeight: "bold", fontSize: "1.2rem", px: 4, py: 2, borderRadius: 2, color: "white"   }}
            endIcon={<ArrowForward />}
          >
            Let's go!
          </Button>
        </Box>
      </Container>
    </Box>
  );
};

export default Landing;
