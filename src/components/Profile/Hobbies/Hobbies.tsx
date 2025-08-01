import { 
  Box, 
  Card, 
  CardContent, 
  Typography, 
  Avatar,
} from "@mui/material";
import { 
  LocalCafe, 
  SportsEsports, 
  Hiking, 
  Smartphone 
} from "@mui/icons-material";

const Hobbies = () => {
  const hobbies = [
    {
      title: "Coffee",
      description: "I love drinking coffee, especially black coffee.",
      icon: <LocalCafe />,
      color: "#6F4E37",
    },
    {
      title: "Games",
      description: "I love playing games, especially strategy and puzzle games.",
      icon: <SportsEsports />,
      color: "#FF6B35",
    },
    {
      title: "Trekking",
      description: "I love traveling, especially to new places and experiencing different cultures.",
      icon: <Hiking />,
      color: "#2E8B57",
    },
    {
      title: "Scrolling",
      description: "I love scrolling social media, especially TikTok and Instagram.",
      icon: <Smartphone />,
      color: "#9C27B0",
    },
  ];

  return (
    <Box>
      <Typography
        variant="h3"
        component="h2"
        gutterBottom
        sx={{ fontWeight: "bold", mb: 3 }}
      >
        Hobbies
      </Typography>
      <Box 
        sx={{ 
          display: "grid", 
          gridTemplateColumns: { xs: "1fr", sm: "repeat(2, 1fr)", md: "repeat(2, 1fr)" },
          gap: 3 
        }}
      >
        {hobbies.map((hobby) => (
          <Card
            key={hobby.title}
            sx={{
              height: "100%",
              display: "flex",
              flexDirection: "column",
              boxShadow: 3,
              borderRadius: 3,
              transition: "all 0.3s ease",
              '&:hover': {
                transform: 'translateY(-8px) scale(1.02)',
                boxShadow: 8,
              },
              bgcolor: 'background.paper',
              overflow: 'hidden',
            }}
          >
            <Box
              sx={{
                bgcolor: hobby.color,
                p: 2,
                display: 'flex',
                alignItems: 'center',
                gap: 2,
              }}
            >
              <Avatar
                sx={{
                  bgcolor: 'rgba(255,255,255,0.2)',
                  color: 'white',
                  width: 48,
                  height: 48,
                }}
              >
                {hobby.icon}
              </Avatar>
              <Typography 
                variant="h5" 
                component="h3"
                sx={{ 
                  color: 'white',
                  fontWeight: 'bold',
                  flex: 1
                }}
              >
                {hobby.title}
              </Typography>
            </Box>
            <CardContent sx={{ flex: 1, p: 3 }}>
              <Typography 
                variant="body1" 
                color="text.secondary"
                sx={{ mb: 2, lineHeight: 1.6 }}
              >
                {hobby.description}
              </Typography>
            </CardContent>
          </Card>
        ))}
      </Box>
    </Box>
  );
};

export default Hobbies;
