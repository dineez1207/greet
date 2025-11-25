export enum UserType {
  GUEST = 'GUEST',
  REGISTERED = 'REGISTERED',
  ADMIN = 'ADMIN'
}

export enum GreetingType {
  BIRTHDAY = 'Birthday',
  ANNIVERSARY = 'Anniversary',
  CONGRATULATIONS = 'Congratulations',
  OTHERS = 'Others',
  DETECTING = 'Detecting...'
}

export interface User {
  id: string;
  email: string;
  type: UserType;
}

export interface ScheduledTask {
  id: string;
  recipient: string;
  message: string;
  type: GreetingType;
  image: string;
  nextRun: number; // Timestamp
  frequency: 'once' | 'daily' | 'weekly' | 'monthly' | 'yearly';
}

export interface GreetingState {
  recipient: string;
  message: string;
  translatedMessage: string;
  targetLanguage: string;
  type: GreetingType | null;
  generatedImageUrl: string | null;
  isGenerating: boolean;
}