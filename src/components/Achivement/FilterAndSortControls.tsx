import { Clear } from "@mui/icons-material";
import {
  Box,
  Chip,
  Fade,
  FormControl,
  IconButton,
  InputLabel,
  MenuItem,
  Select,
  Tooltip,
  useTheme,
} from "@mui/material";
import type { SelectChangeEvent } from "@mui/material";
import React, { useEffect, useState, useMemo } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  filterByTags,
  sortAchievements,
} from "../../store/action/achievement.action";
import type { RootState } from "../../store/index";

const FilterAndSortControls: React.FC = () => {
  const dispatch = useDispatch();
  const theme = useTheme();
  const achievements = useSelector(
    (state: RootState) => state.achievements.achievements
  );
  const currentSortOrder = useSelector(
    (state: RootState) => state.achievements.sortOrder
  );
  const currentFilterTags = useSelector(
    (state: RootState) => state.achievements.filterByTags
  );

  const [selectedTag, setSelectedTag] = useState<string>("all");

  const allTags = useMemo(() => {
    const tagsSet = new Set<string>();
    achievements.forEach((achievement) => {
      achievement.tags.forEach((tag) => tagsSet.add(tag));
    });
    return Array.from(tagsSet).sort();
  }, [achievements]);

  useEffect(() => {
    if (currentFilterTags.length === 0) {
      setSelectedTag("all");
    } else if (currentFilterTags.length === 1) {
      setSelectedTag(currentFilterTags[0]);
    }
  }, [currentFilterTags]);

  const handleSortChange = (sortBy: string, sortOrder: string = currentSortOrder) => {
    dispatch(sortAchievements(sortBy, sortOrder));
  };

  const handleTagChange = (event: SelectChangeEvent<string>) => {
    const newTag = event.target.value;
    setSelectedTag(newTag);

    if (newTag === "all") {
      dispatch(filterByTags([]));
    } else {
      dispatch(filterByTags([newTag]));
    }
  };

  const handleClearFilters = () => {
    setSelectedTag("all");
    dispatch(filterByTags([]));
  };

  return (
    <Fade in timeout={800}>
      <Box sx={{ display: "flex",  gap: 2 }}>
        <Box sx={{ display: "flex", gap: 2, flex: 1 }}>
          <FormControl fullWidth>
            <InputLabel id="tags-select-label">Tags</InputLabel>
            <Select
              labelId="tags-select-label"
              id="tags-select"
              value={selectedTag}
              onChange={handleTagChange}
              size="small"
              inputProps={{
                name: "tags",
                id: "tags-select",
              }}
              sx={{
                borderRadius: 1,
                fontSize: "0.875rem",
                "& .MuiOutlinedInput-notchedOutline": {
                  borderColor: theme.palette.divider,
                },
                "&:hover .MuiOutlinedInput-notchedOutline": {
                  borderColor: theme.palette.secondary.main,
                },
              }}
            >
              <MenuItem value="all">
                <Chip
                  label="All"
                  size="small"
                  sx={{
                    float: "left",
                    textAlign: "left",
                  }}
                />
              </MenuItem>
              {allTags.map((tag) => (
                <MenuItem key={tag} value={tag}>
                  <Chip
                    label={tag}
                    size="small"
                    sx={{
                      float: "left",
                      textAlign: "left",
                    }}
                  />
                </MenuItem>
              ))}
            </Select>
          </FormControl>
          {selectedTag !== "all" && (
            <Tooltip title="Clear filter">
              <IconButton
                onClick={handleClearFilters}
                size="small"
                sx={{
                  bgcolor: "error.light",
                  color: "error.contrastText",
                  "&:hover": {
                    bgcolor: "error.main",
                  },
                  width: 32,
                  height: 32,
                }}
              >
                <Clear sx={{ fontSize: 16 }} />
              </IconButton>
            </Tooltip>
          )}
        </Box>
        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
          <Chip
            label="Date: Asc"
            size="small"
            variant={currentSortOrder === "asc" ? "filled" : "outlined"}
            sx={{
              fontWeight: "bold",
              fontSize: "0.75em",
            }}
            onClick={() => {
              handleSortChange("date", "asc");
            }}
          />
          <Chip
            label="Date: Desc"
            size="small"
            variant={currentSortOrder === "desc" ? "filled" : "outlined"}
            sx={{
              fontWeight: "bold",
              fontSize: "0.75em",
            }}
            onClick={() => {
              handleSortChange("date", "desc");
            }}
          />
        </Box>
      </Box>
    </Fade>
  );
};

export default FilterAndSortControls;
