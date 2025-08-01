import { useEffect } from "react";
import LocalStorageHandler from "../utils/storageHandler";
import type { RootState } from "../store";
import { useDispatch, useSelector } from "react-redux";
import {
  addTag,
  replaceAchievementsList,
} from "../store/action/achievement.action";
import { getTags } from "../utils/achievement";

export const useSyncAchievements = () => {
  const dispatch = useDispatch();
  const achievements = useSelector(
    (state: RootState) => state.achievements.achievements
  );

  useEffect(() => {
    const savedAchievements = LocalStorageHandler.getAchievements();

    if (savedAchievements.length > 0) {
      dispatch(replaceAchievementsList(savedAchievements));
    }
  }, []);

  useEffect(() => {
    if (achievements.length > 0) {
      LocalStorageHandler.setAchievements(achievements);
      const curTags = getTags(achievements);
      if (curTags.length > 0) {
        dispatch(addTag(curTags));
      }
    }
  }, [achievements]);
};
