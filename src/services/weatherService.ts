export interface WeatherData {
  temperature: number;
  humidity: number;
  timestamp: string;
  location: string;
}

export interface WeatherStation {
  id: string;
  name: string;
}

const API_BASE = "https://api-open.data.gov.sg/v2/real-time/api";

interface APIStation {
  id: string;
  name: string;
}

interface APIReading {
  stationId: string;
  value: number;
}

interface APIResponse {
  stations: APIStation[];
  readings: Array<{
    timestamp: string;
    data: APIReading[];
  }>;
}

const fetchAPI = async (endpoint: string, dateTime?: string): Promise<APIResponse> => {
  const url = dateTime ? `${API_BASE}/${endpoint}?date=${dateTime}` : `${API_BASE}/${endpoint}`;
  const response = await fetch(url);
  
  if (!response.ok) {
    throw new Error(`API Error: ${response.status}`);
  }
  const data = await response.json();
  if (data.code !== 0) {
    throw new Error(data.errorMsg || "API request failed");
  }
  
  return data.data;
};

export const getWeatherStations = async (): Promise<WeatherStation[]> => {
  try {
    const data = await fetchAPI("air-temperature");
    return data.stations.map((station: APIStation) => ({
      id: station.id,
      name: station.name
    }));
  } catch (error) {
    console.error("Error:", error);
    throw new Error("Cannot get weather stations");
  }
};

export const getWeatherData = async (
  locationId: string, 
  dateTime?: string
): Promise<WeatherData> => {
  try {
    const [tempData, humidityData] = await Promise.all([
      fetchAPI("air-temperature", dateTime),
      fetchAPI("relative-humidity", dateTime)
    ]);

    const station = tempData.stations.find((s: APIStation) => s.id === locationId);
    const tempReading = tempData.readings[0]?.data.find((r: APIReading) => r.stationId === locationId);
    const humidityReading = humidityData.readings[0]?.data.find((r: APIReading) => r.stationId === locationId);

    if (!station || !tempReading || !humidityReading) {
      throw new Error("Cannot find weather data for this location");
    }

    return {
      temperature: tempReading.value,
      humidity: humidityReading.value,
      timestamp: tempData.readings[0].timestamp,
      location: station.name
    };
  } catch (error) {
    console.error("Error:", error);
    throw new Error("Cannot get weather data");
  }
}; 