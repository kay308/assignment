export interface Achievement {
  id: string;
  title: string;
  description: string;
  dateAchieved: string;
  timeAchieved: string;
  tags: string[];
  createdAt: string;
  updatedAt: string;
  weather?: {
    temperature: number;
    humidity: number;
    timestamp: string;
    location: string;
  };
}
export interface AchievementFormData {
  title: string;
  description: string;
  dateAchieved: string;
  timeAchieved: string;
  tags: string[];
  weather?: {
    temperature: number;
    humidity: number;
    timestamp: string;
    location: string;
  };
}
export interface AchievementState {
  achievements: Achievement[];
  filteredAchievements: Achievement[];
  searchTerm: string;
  sortBy: 'date';
  sortOrder: 'asc' | 'desc';
  filterByTags: string[];
  loading: boolean;
  tags: string[];
} 

export interface WeatherData {
  temperature: number;
  humidity: number;
  timestamp: string;
  location: string;
}
export interface WeatherStation {
  id: string;
  deviceId: string;
  name: string;
  labelLocation: {
    latitude: number;
    longitude: number;
  };
}
export interface WeatherReading {
  stationId: string;
  value: number;
}
export interface WeatherStationsResponse {
  code: number;
  errorMsg: string;
  data: {
    stations: WeatherStation[];
    readings: Array<{
      timestamp: string;
      data: WeatherReading[];
    }>;
    readingType: string;
    readingUnit: string;
    paginationToken?: string;
  };
}