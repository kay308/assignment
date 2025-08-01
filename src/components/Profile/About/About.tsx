import { Box, Typography } from "@mui/material";

const CONTENT = {
  title: "About Me",
  description:
    "I'm a passionate frontend software engineer with over 4 years of experience building modern web applications. I specialize in React, TypeScript, and modern JavaScript frameworks, with a strong focus on creating performant, accessible, and user-friendly interfaces.",
  content:
    "When I’m not coding, I’m usually playing games, hanging out at a coffee shop, or staring at my screen pretending to fix bugs while just moving divs around.",
};

const About = () => {
  return (
    <Box>
      <Typography
        variant="h3"
        component="h2"
        gutterBottom
        sx={{ fontWeight: "bold", mb: 3 }}
      >
        {CONTENT.title}
      </Typography>
      <Typography
        variant="body1"
        sx={{ fontSize: "1.1rem", lineHeight: 1.8, mb: 3 }}
      >
        {CONTENT.description}
      </Typography>
      <Typography variant="body1" sx={{ fontSize: "1.1rem", lineHeight: 1.8 }}>
        {CONTENT.content}
      </Typography>
    </Box>
  );
};

export default About;
