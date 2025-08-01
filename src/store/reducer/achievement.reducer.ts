import type { AchievementState } from "../../types/achievement";
import type { AchievementAction } from "../action/achievement.action";
import {
  ADD_ACHIEVEMENT,
  REPLACE_ACHIEVEMENTS_LIST,
  EDIT_ACHIEVEMENT,
  DELETE_ACHIEVEMENT,
  SEARCH_ACHIEVEMENTS,
  SORT_ACHIEVEMENTS,
  FILTER_BY_TAGS,
  SET_LOADING,
  ADD_TAG,
} from "../action/achievement.action";
import {
  filterAndSortAchievements,
  createAchievement,
  updateFilteredAchievements,
  getCurrentTimestamp,
} from "../../utils/achievement";

const initialState: AchievementState = {
  achievements: [],
  filteredAchievements: [],
  searchTerm: "",
  sortBy: "date",
  tags: [],
  sortOrder: "desc",
  filterByTags: [],
  loading: false,
};

export const achievementReducer = (
  state: AchievementState = initialState,
  action: AchievementAction
): AchievementState => {
  switch (action.type) {
    case ADD_ACHIEVEMENT: {
      const newAchievement = createAchievement(action.payload);
      const updatedAchievements = [...state.achievements, newAchievement];

      return {
        ...state,
        achievements: updatedAchievements,
        filteredAchievements: updateFilteredAchievements(
          updatedAchievements,
          state
        ),
      };
    }

    case ADD_TAG: {
      const newTags = action.payload;
      const uniqueTags = [...new Set([...state.tags, ...newTags])];
      return {
        ...state,
        tags: uniqueTags,
      };
    }

    case REPLACE_ACHIEVEMENTS_LIST: {
      const newAchievements = action.payload;

      return {
        ...state,
        achievements: newAchievements,
        filteredAchievements: updateFilteredAchievements(
          newAchievements,
          state
        ),
      };
    }

    case EDIT_ACHIEVEMENT: {
      const { id, data } = action.payload;
      const updatedAchievements = state.achievements.map((achievement) =>
        achievement.id === id
          ? { ...achievement, ...data, updatedAt: getCurrentTimestamp() }
          : achievement
      );

      return {
        ...state,
        achievements: updatedAchievements,
        filteredAchievements: updateFilteredAchievements(
          updatedAchievements,
          state
        ),
      };
    }

    case DELETE_ACHIEVEMENT: {
      const updatedAchievements = state.achievements.filter(
        (achievement) => achievement.id !== action.payload
      );

      return {
        ...state,
        achievements: updatedAchievements,
        filteredAchievements: updateFilteredAchievements(
          updatedAchievements,
          state
        ),
      };
    }

    case SEARCH_ACHIEVEMENTS: {
      const searchTerm = action.payload;
      return {
        ...state,
        searchTerm,
        filteredAchievements: filterAndSortAchievements(
          state.achievements,
          searchTerm,
          state.sortBy,
          state.sortOrder,
          state.filterByTags
        ),
      };
    }

    case SORT_ACHIEVEMENTS: {
      const { sortBy, sortOrder } = action.payload as {
        sortBy: AchievementState["sortBy"];
        sortOrder: AchievementState["sortOrder"];
      };
      return {
        ...state,
        sortBy,
        sortOrder,
        filteredAchievements: filterAndSortAchievements(
          state.achievements,
          state.searchTerm,
          sortBy,
          sortOrder,
          state.filterByTags
        ),
      };
    }

    case FILTER_BY_TAGS: {
      const filterByTags = action.payload;
      return {
        ...state,
        filterByTags,
        filteredAchievements: filterAndSortAchievements(
          state.achievements,
          state.searchTerm,
          state.sortBy,
          state.sortOrder,
          filterByTags
        ),
      };
    }

    case SET_LOADING: {
      return {
        ...state,
        loading: action.payload,
      };
    }

    default:
      return state;
  }
};
