import type { Achievement, AchievementFormData, AchievementState } from "../types/achievement";

export const filterAndSortAchievements = (
  achievements: Achievement[],
  searchTerm: string,
  sortBy: string,
  sortOrder: string,
  filterByTags: string[]
): Achievement[] => {
  let filtered = achievements;

  if (searchTerm) {
    filtered = filtered.filter(
      (achievement) =>
        achievement.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        achievement.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        achievement.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()))
    );
  }

  if (filterByTags.length > 0) {
    filtered = filtered.filter((achievement) =>
      filterByTags.some(tag => achievement.tags.includes(tag))
    );
  }

  filtered.sort((a, b) => {
    let aValue: string | number ;
    let bValue: string | number;

    switch (sortBy) {
      case "date":
        aValue = new Date(a.dateAchieved).getTime();
        bValue = new Date(b.dateAchieved).getTime();
        break;
      default:
        aValue = new Date(a.dateAchieved).getTime();
        bValue = new Date(b.dateAchieved).getTime();
    }

    if (sortOrder === "asc") {
      return aValue > bValue ? 1 : -1;
    } else {
      return aValue < bValue ? 1 : -1;
    }
  });

  return filtered;
}; 

const generateId = (): string => {
  return Date.now().toString() + Math.random().toString(36).substr(2, 9);
};

export const getCurrentTimestamp = (): string => {
  return new Date().toISOString();
};


export const createAchievement = (data: AchievementFormData): Achievement => ({
  id: generateId(),
  ...data,
  createdAt: getCurrentTimestamp(),
  updatedAt: getCurrentTimestamp(),
});

export const updateFilteredAchievements = (
  achievements: Achievement[],
  state: AchievementState
): Achievement[] => {
  const hasActiveFilters = 
    state.searchTerm || 
    state.filterByTags.length > 0 || 
    state.sortBy !== "date" || 
    state.sortOrder !== "desc";
  
  if (hasActiveFilters) {
    return filterAndSortAchievements(
      achievements,
      state.searchTerm,
      state.sortBy,
      state.sortOrder,
      state.filterByTags
    );
  }

  return achievements;
};

export const getTags = (achievements: Achievement[]): string[] => {
  const tags = new Set<string>();
  achievements.forEach((achievement) => {
    achievement.tags.forEach((tag) => tags.add(tag));
  });
  return Array.from(tags);
};