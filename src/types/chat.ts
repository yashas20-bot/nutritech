
export interface Message {
  id: string;
  content: string;
  sender: "user" | "assistant";
  timestamp: Date;
  imageUrl?: string;
}

export interface FAQ {
  question: string;
  answer: string;
}

export interface SensorData {
  moisture?: number;
  temperature?: number;
  ph?: number;
  nitrogen?: number;
  phosphorus?: number;
  potassium?: number;
}
