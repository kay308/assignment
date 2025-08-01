import type { Achievement } from "../types/achievement";

class LocalStorageHandler {
  public static getAchievements(): Achievement[] {
    const achievements = localStorage.getItem('achievements');
    if (achievements) {
      return JSON.parse(achievements);
    }
    return [];
  }

  public static setAchievements(achievements: Achievement[]): void {
    localStorage.setItem('achievements', JSON.stringify(achievements));
  }

  public static removeAchievements(): void {  
    localStorage.removeItem('achievements');
  }
}

export default LocalStorageHandler;