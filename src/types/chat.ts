
export interface Message {
  id: string;
  content: string;
  sender: "user" | "assistant";
  timestamp: Date;
  imageUrl?: string;
  isRecommendation?: boolean;
}

export interface FAQ {
  question: string;
  answer: string;
}

export interface SensorData {
  soilMoisture: number;
  temperature: number;
  humidity: number;
  pH: number;
  nitrogen: number;
  phosphorus: number;
  potassium: number;
  fieldId?: string;
  timestamp?: Date;
}
