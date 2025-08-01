import { legacy_createStore as createStore, combineReducers } from 'redux';
import { achievementReducer } from './reducer/achievement.reducer';
import type { AchievementState } from '../types/achievement';


export interface RootState {
  achievements: AchievementState;
}

const rootReducer = combineReducers({
  achievements: achievementReducer
});

export const store = createStore(rootReducer);

export type AppState = RootState;