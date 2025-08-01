import { Code, Cloud, Storage } from "@mui/icons-material";
import { Box, Typography, Card, CardContent, Avatar } from "@mui/material";
import JavascriptIcon from "@mui/icons-material/Javascript";
import HtmlIcon from "@mui/icons-material/Html";

const Skills = () => {
  const skills = [
    { name: "React", color: "#61DAFB", icon: <Code /> },
    { name: "JavaScript", color: "#F7DF1E", icon: <JavascriptIcon /> },
    { name: "HTML/CSS", color: "#E34F26", icon: <HtmlIcon /> },
    { name: "Node.js", color: "#339933", icon: <Code /> },
    { name: "Go", color: "#00ADD8", icon: <Code /> },
    { name: "Docker", color: "#2496ED", icon: <Storage /> },
    { name: "AWS", color: "#FF9900", icon: <Cloud /> },
    { name: "GCP", color: "#4285F4", icon: <Cloud /> },
  ];

  return (
    <Box>
      <Typography
        variant="h3"
        component="h2"
        gutterBottom
        sx={{ fontWeight: "bold", mb: 3 }}
      >
        Skills & Technologies
      </Typography>
      <Box
        sx={{
          display: "flex",
          flexWrap: "wrap",
          gap: 3,
          justifyContent: { xs: "center", md: "flex-start" },
        }}
      >
        {skills.map((skill) => (
          <Card
            key={skill.name}
            sx={{
              minWidth: 180,
              maxWidth: 220,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              p: 2,
              boxShadow: 3,
              borderRadius: 3,
              transition: "transform 0.2s, box-shadow 0.2s",
              '&:hover': {
                transform: 'translateY(-6px) scale(1.04)',
                boxShadow: 6,
              },
              bgcolor: 'background.paper',
            }}
          >
            <Avatar
              sx={{
                bgcolor: skill.color,
                width: 56,
                height: 56,
                mb: 1.5,
                color: '#fff',
                fontSize: 32,
                boxShadow: 2,
              }}
            >
              {skill.icon}
            </Avatar>
            <CardContent sx={{ p: 0, textAlign: "center" }}>
              <Typography variant="h6" sx={{ fontWeight: "bold", mb: 0.5 }}>
                {skill.name}
              </Typography>
            </CardContent>
          </Card>
        ))}
      </Box>
    </Box>
  );
};

export default Skills;
