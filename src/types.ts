export interface Message {
  id: string;
  content: string;
  sender: 'user' | 'ai';
  timestamp: Date;
  isLoading?: boolean;
}

export interface Emotion {
  name: string;
  color: string;
  textColor: string;
}