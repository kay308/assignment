import { createTheme } from "@mui/material";

export const theme = createTheme({
  palette: {
    primary: {
      main: "#ff9800",
    },
  },
  typography: {
    h1: {
      fontSize: "42px",
    },
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          margin: "16px",
          fontSize: "12px",
        },
      },
    },
  },
});