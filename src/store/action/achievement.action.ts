import type { Achievement, AchievementFormData } from '../../types/achievement';

export const ADD_ACHIEVEMENT = 'ADD_ACHIEVEMENT';
export const REPLACE_ACHIEVEMENTS_LIST = 'REPLACE_ACHIEVEMENTS_LIST';
export const EDIT_ACHIEVEMENT = 'EDIT_ACHIEVEMENT';
export const DELETE_ACHIEVEMENT = 'DELETE_ACHIEVEMENT';
export const SEARCH_ACHIEVEMENTS = 'SEARCH_ACHIEVEMENTS';
export const SORT_ACHIEVEMENTS = 'SORT_ACHIEVEMENTS';
export const ADD_TAG = 'ADD_TAG';
export const FILTER_BY_TAGS = 'FILTER_BY_TAGS';
export const SET_LOADING = 'SET_LOADING';

export type AchievementAction = 
  | { type: typeof ADD_ACHIEVEMENT; payload: AchievementFormData }
  | { type: typeof REPLACE_ACHIEVEMENTS_LIST; payload: Achievement[] }
  | { type: typeof EDIT_ACHIEVEMENT; payload: { id: string; data: AchievementFormData } }
  | { type: typeof DELETE_ACHIEVEMENT; payload: string }
  | { type: typeof SEARCH_ACHIEVEMENTS; payload: string }
  | { type: typeof ADD_TAG; payload: string[] }
  | { type: typeof SORT_ACHIEVEMENTS; payload: { sortBy: string; sortOrder: string } }
  | { type: typeof FILTER_BY_TAGS; payload: string[] }
  | { type: typeof SET_LOADING; payload: boolean };

export const addAchievement = (data: AchievementFormData): AchievementAction => ({
  type: ADD_ACHIEVEMENT,
  payload: data
});

export const replaceAchievementsList = (achievements: Achievement[]): AchievementAction => ({
  type: REPLACE_ACHIEVEMENTS_LIST,
  payload: achievements
});

export const editAchievement = (id: string, data: AchievementFormData): AchievementAction => ({
  type: EDIT_ACHIEVEMENT,
  payload: { id, data }
});

export const deleteAchievement = (id: string): AchievementAction => ({
  type: DELETE_ACHIEVEMENT,
  payload: id
});

export const searchAchievements = (searchTerm: string): AchievementAction => ({
  type: SEARCH_ACHIEVEMENTS,
  payload: searchTerm
});

export const sortAchievements = (sortBy: string, sortOrder: string): AchievementAction => ({
  type: SORT_ACHIEVEMENTS,
  payload: { sortBy, sortOrder }
});

export const filterByTags = (tags: string[]): AchievementAction => ({
  type: FILTER_BY_TAGS,
  payload: tags
});

export const addTag = (tags: string[]): AchievementAction => ({
  type: ADD_TAG,
  payload: tags
});

export const setLoading = (loading: boolean): AchievementAction => ({
  type: SET_LOADING,
  payload: loading
});

