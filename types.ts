export enum ScreenName {
  // Auth
  LOGIN = 'LOGIN',
  FORGOT_PASSWORD = 'FORGOT_PASSWORD',
  ONBOARDING_WELCOME = 'ONBOARDING_WELCOME',
  ONBOARDING_USER_TYPE = 'ONBOARDING_USER_TYPE',
  ONBOARDING_PROFILE = 'ONBOARDING_PROFILE',
  ONBOARDING_SYMPTOMS = 'ONBOARDING_SYMPTOMS',
  ONBOARDING_TREATMENT = 'ONBOARDING_TREATMENT',
  ONBOARDING_NOTIFICATIONS = 'ONBOARDING_NOTIFICATIONS',
  
  // Main
  HOME = 'HOME',
  
  // Tracking
  SYMPTOM_LOG = 'SYMPTOM_LOG',
  HISTORY = 'HISTORY',
  
  // Treatment
  TREATMENT_LIST = 'TREATMENT_LIST',
  TREATMENT_ADD = 'TREATMENT_ADD',
  
  // Care Plan
  CARE_PLAN_MENU = 'CARE_PLAN_MENU',
  CARE_PLAN_TRAFFIC_LIGHT = 'CARE_PLAN_TRAFFIC_LIGHT',
  CARE_PLAN_ENERGY = 'CARE_PLAN_ENERGY',
  CARE_PLAN_GOALS = 'CARE_PLAN_GOALS',
  CARE_PLAN_GOAL_ADD = 'CARE_PLAN_GOAL_ADD',
  CARE_PLAN_OBSERVATIONS = 'CARE_PLAN_OBSERVATIONS',
  
  // Assessments
  ASSESSMENTS_LIST = 'ASSESSMENTS_LIST',
  ASSESSMENTS_RUNNER = 'ASSESSMENTS_RUNNER',
  
  // Resources
  RESOURCES = 'RESOURCES',
}

export interface TrafficLightZone {
  feel: string;
  need: string;
}

export interface TrafficLightData {
  green: TrafficLightZone;
  amber: TrafficLightZone;
  red: TrafficLightZone;
}

export interface EnergyData {
  drains: string[];
  recharges: string[];
}

export interface User {
  id: string;
  username: string;
  nickname?: string;
  email?: string;
  userType?: 'patient' | 'parent';
  isFirstLogin: boolean;
  trackedSymptoms: string[];
  trafficLight: TrafficLightData;
  energy: EnergyData;
}

export interface SymptomLog {
  id: string;
  date: string; // ISO Date
  symptoms: Record<string, number>; // symptomId: score (0-10)
  note?: string;
  sideEffects?: string;
  dailyGoalStatus?: 'Yes' | 'Partially' | 'No';
}

export interface Treatment {
  id: string;
  name: string;
  dose: string;
  frequency: string;
  reminderTime?: string; // e.g., "08:00"
}

export interface Goal {
  id: string;
  text: string;
  status: 'active' | 'achieved';
  progress: number; // 0 to 100
}

export interface Assessment {
  id: string;
  title: string;
  type: 'RCADS' | 'SNAP';
  status: 'due' | 'completed';
  dueDate?: string;
  frequency: 'Monthly' | 'Quarterly' | 'Yearly' | 'Once';
}

export interface Observation {
  date: string;
  weight?: string;
  height?: string;
  bloodPressure?: string;
  pulse?: string;
}

// Simple Context Type
export interface AppContextType {
  currentScreen: ScreenName;
  navigate: (screen: ScreenName) => void;
  user: User | null;
  login: (username: string) => void;
  updateUser: (updates: Partial<User>) => void;
  symptomLogs: SymptomLog[];
  addSymptomLog: (log: SymptomLog) => void;
  treatments: Treatment[];
  addTreatment: (t: Treatment) => void;
  goals: Goal[];
  addGoal: (g: Goal) => void;
  updateGoal: (id: string, updates: Partial<Goal>) => void;
  assessments: Assessment[];
  completeAssessment: (id: string) => void;
}