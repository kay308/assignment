import { Avatar, Box, Container, Typography } from "@mui/material";

const Banner = () => {
  return (
    <Container maxWidth="lg">
      <Box
        sx={{
          bgcolor: "primary.main",
          color: "white",
          display: "flex",
          flexDirection: { xs: "column", md: "row" },
          alignItems: "center",
          gap: 4,
          position: "relative",
          overflow: "hidden",
          p: 8,
          borderRadius: 4,
        }}
      >
        <Box sx={{ flex: 1 }}>
          <Avatar
            sx={{
              width: 200,
              height: 200,
              mx: "auto",
              border: "4px solid white",
              boxShadow: 3,
            }}
            alt="Kay, Le"
            src="https://ca.slack-edge.com/T08158HRNUA-U0980PLR8LR-5c8dec119ec9-512"
          />
        </Box>
        <Box sx={{ flex: 2, textAlign: "left" }}>
          <Typography
            variant="h2"
            component="h1"
            gutterBottom
            sx={{ fontWeight: "bold" }}
          >
            Hi, I'm Kay (Khánh)
          </Typography>
          <Typography variant="h4" gutterBottom sx={{ opacity: 0.9 }}>
            Frontend Engineer
          </Typography>
          <Typography variant="h6" sx={{ opacity: 0.8, mb: 3 }}>
            Ho Chi Minh City, Vietnam
          </Typography>
          <Typography variant="h6" sx={{ opacity: 0.8, mb: 3 }}>
            Passionate about creating beautiful, functional, and user-friendly
            web experiences
          </Typography>
        </Box>
      </Box>
    </Container>
  );
};

export default Banner;
