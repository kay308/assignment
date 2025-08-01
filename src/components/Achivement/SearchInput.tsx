import React from "react";
import { TextField, Box, InputAdornment, useTheme, Fade } from "@mui/material";
import { Search, Clear } from "@mui/icons-material";
import { useDispatch } from "react-redux";
import { searchAchievements } from "../../store/action/achievement.action";

const SearchInput: React.FC = () => {
  const dispatch = useDispatch();
  const theme = useTheme();
  const [searchValue, setSearchValue] = React.useState("");

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setSearchValue(value);
    dispatch(searchAchievements(value));
  };

  const handleClearSearch = () => {
    setSearchValue("");
    dispatch(searchAchievements(""));
  };

  return (
    <Fade in timeout={600}>
      <Box sx={{ mb: 2 }}>
        <TextField
          fullWidth
          size="small"
          placeholder="Search achievements..."
          value={searchValue}
          onChange={handleSearchChange}
          slotProps={{
            input: {
              sx: {
                backgroundColor: theme.palette.background.paper,
              },
              startAdornment: (
                <InputAdornment position="start">
                  <Search sx={{ color: "primary.main", fontSize: 18 }} />
                </InputAdornment>
              ),
              endAdornment: searchValue && (
                <InputAdornment position="end">
                  <Box
                    component="span"
                    onClick={handleClearSearch}
                    sx={{
                      cursor: "pointer",
                      display: "flex",
                      alignItems: "center",
                      color: "text.secondary",
                      "&:hover": {
                        color: "primary.main",
                      },
                      transition: "color 0.2s ease",
                    }}
                  >
                    <Clear fontSize="small" />
                  </Box>
                </InputAdornment>
              ),
            },
          }}
          variant="outlined"
          sx={{
            "& .MuiOutlinedInput-root": {
              borderRadius: 1,
              backgroundColor: theme.palette.background.paper,
              transition: "all 0.3s ease",
              fontSize: "0.875rem",
              "&:hover": {
                backgroundColor: theme.palette.grey[50],
                transform: "translateY(-1px)",
                boxShadow: 1,
              },
              "&.Mui-focused": {
                backgroundColor: theme.palette.background.paper,
                transform: "translateY(-1px)",
                boxShadow: 2,
              },
            },
            "& .MuiOutlinedInput-notchedOutline": {
              borderColor: theme.palette.divider,
              transition: "border-color 0.3s ease",
            },
            "&:hover .MuiOutlinedInput-notchedOutline": {
              borderColor: theme.palette.primary.main,
            },
            "& .Mui-focused .MuiOutlinedInput-notchedOutline": {
              borderColor: theme.palette.primary.main,
              borderWidth: 1,
            },
          }}
        />
      </Box>
    </Fade>
  );
};

export default SearchInput; 