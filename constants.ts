import { Assessment, Goal, SymptomLog, Treatment, User } from "./types";

export const INITIAL_USER: User = {
  id: 'u1',
  username: 'patient01',
  isFirstLogin: true,
  trackedSymptoms: ['Anxiety', 'Low Mood', 'Sleep Quality', 'Irritability'],
  trafficLight: {
    green: { feel: 'Calm, talking normally, sleeping well.', need: 'Normal routine, space to relax.' },
    amber: { feel: 'Irritable, withdrawing to room.', need: 'Ask "How can I help?", suggest a walk.' },
    red: { feel: 'Shouting, crying uncontrollably.', need: 'Stay with me, keep me safe.' },
  },
  energy: {
    drains: ['Crowded places', 'Exams / Tests', 'Arguments'],
    recharges: ['Reading alone', 'Playing with dog', 'Music']
  }
};

export const MOCK_SYMPTOM_LOGS: SymptomLog[] = [
  { id: '1', date: '2023-10-20', symptoms: { 'Anxiety': 4, 'Low Mood': 3, 'Sleep Quality': 6 }, note: 'Okay day', dailyGoalStatus: 'Partially' },
  { id: '2', date: '2023-10-21', symptoms: { 'Anxiety': 6, 'Low Mood': 5, 'Sleep Quality': 4 }, note: 'School stress', dailyGoalStatus: 'No', sideEffects: 'Headache from meds' },
  { id: '3', date: '2023-10-22', symptoms: { 'Anxiety': 3, 'Low Mood': 2, 'Sleep Quality': 8 }, note: 'Weekend, felt better', dailyGoalStatus: 'Yes' },
  { id: '4', date: '2023-10-23', symptoms: { 'Anxiety': 5, 'Low Mood': 4, 'Sleep Quality': 5 }, dailyGoalStatus: 'Partially' },
  { id: '5', date: '2023-10-24', symptoms: { 'Anxiety': 7, 'Low Mood': 6, 'Sleep Quality': 3 }, note: 'Trouble sleeping', dailyGoalStatus: 'No' },
];

export const MOCK_TREATMENTS: Treatment[] = [
  { id: 't1', name: 'Sertraline', dose: '50mg', frequency: 'Daily AM', reminderTime: '08:00' },
];

export const MOCK_GOALS: Goal[] = [
  { id: 'g1', text: 'Go for a 15 min walk daily', status: 'active', progress: 60 },
  { id: 'g2', text: 'Practice breathing exercises when anxious', status: 'active', progress: 30 },
];

export const MOCK_ASSESSMENTS: Assessment[] = [
  { id: 'a1', title: 'RCADS - Anxiety & Depression', type: 'RCADS', status: 'due', dueDate: '2023-10-25', frequency: 'Monthly' },
  { id: 'a2', title: 'SNAP - Strengths & Weaknesses', type: 'SNAP', status: 'completed', frequency: 'Quarterly' },
];

export const ALL_SYMPTOMS = [
  'Anxiety', 'Low Mood', 'Sleep Quality', 'Appetite', 'Energy', 'Irritability', 'Focus', 'Hyperactivity'
];