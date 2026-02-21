import React, { useState, createContext, useContext } from 'react';
import { ScreenName, User, SymptomLog, Treatment, Goal, Assessment, AppContextType } from './types';
import { INITIAL_USER, MOCK_SYMPTOM_LOGS, MOCK_TREATMENTS, MOCK_GOALS, MOCK_ASSESSMENTS } from './constants';
import { Layout } from './components/Layout';

// Screens
import { 
  LoginScreen, 
  ForgotPasswordScreen, 
  OnboardingWelcome, 
  OnboardingUserType,
  OnboardingProfile, 
  OnboardingSymptoms, 
  OnboardingTreatment,
  OnboardingNotifications 
} from './screens/AuthScreens';

import { HomeDashboard } from './screens/HomeDashboard';
import { SymptomLogScreen, HistoryScreen } from './screens/SymptomTracking';
import { TreatmentListScreen, TreatmentAddScreen } from './screens/TreatmentScreens';
import { 
  CarePlanMenu, 
  TrafficLightScreen, 
  EnergyScreen, 
  GoalsScreen, 
  GoalAddScreen,
  ObservationsScreen 
} from './screens/CarePlan';
import { AssessmentListScreen, AssessmentRunnerScreen } from './screens/AssessmentScreens';
import { ResourcesScreen } from './screens/ResourcesScreen';

const AppContext = createContext<AppContextType | undefined>(undefined);

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<ScreenName>(ScreenName.LOGIN);
  const [user, setUser] = useState<User | null>(null);
  const [symptomLogs, setSymptomLogs] = useState<SymptomLog[]>(MOCK_SYMPTOM_LOGS);
  const [treatments, setTreatments] = useState<Treatment[]>(MOCK_TREATMENTS);
  const [goals, setGoals] = useState<Goal[]>(MOCK_GOALS);
  const [assessments, setAssessments] = useState<Assessment[]>(MOCK_ASSESSMENTS);

  const login = (username: string) => {
    // Mock login logic
    const newUser = { ...INITIAL_USER, username };
    setUser(newUser);
    if (newUser.isFirstLogin) {
      setCurrentScreen(ScreenName.ONBOARDING_WELCOME);
    } else {
      setCurrentScreen(ScreenName.HOME);
    }
  };

  const updateUser = (updates: Partial<User>) => {
    if (user) setUser({ ...user, ...updates });
  };

  const addSymptomLog = (log: SymptomLog) => {
    setSymptomLogs([...symptomLogs, log]);
  };

  const addTreatment = (t: Treatment) => {
    setTreatments([...treatments, t]);
  };

  const addGoal = (g: Goal) => {
    setGoals([...goals, g]);
  };

  const updateGoal = (id: string, updates: Partial<Goal>) => {
    setGoals(goals.map(g => g.id === id ? { ...g, ...updates } : g));
  };

  const completeAssessment = (id: string) => {
    setAssessments(assessments.map(a => a.id === id ? { ...a, status: 'completed' } : a));
  };

  const contextValue: AppContextType = {
    currentScreen,
    navigate: setCurrentScreen,
    user,
    login,
    updateUser,
    symptomLogs,
    addSymptomLog,
    treatments,
    addTreatment,
    goals,
    addGoal,
    updateGoal,
    assessments,
    completeAssessment
  };

  const renderScreen = () => {
    switch (currentScreen) {
      // Auth
      case ScreenName.LOGIN: return <LoginScreen context={contextValue} />;
      case ScreenName.FORGOT_PASSWORD: return <ForgotPasswordScreen navigate={setCurrentScreen} />;
      
      // Onboarding
      case ScreenName.ONBOARDING_WELCOME: return <OnboardingWelcome navigate={setCurrentScreen} />;
      case ScreenName.ONBOARDING_USER_TYPE: return <OnboardingUserType context={contextValue} />;
      case ScreenName.ONBOARDING_PROFILE: return <OnboardingProfile context={contextValue} />;
      case ScreenName.ONBOARDING_SYMPTOMS: return <OnboardingSymptoms context={contextValue} />;
      case ScreenName.ONBOARDING_TREATMENT: return <OnboardingTreatment context={contextValue} />;
      case ScreenName.ONBOARDING_NOTIFICATIONS: return <OnboardingNotifications context={contextValue} />;
      
      // Main
      case ScreenName.HOME: return <HomeDashboard context={contextValue} />;
      
      // Tracking
      case ScreenName.SYMPTOM_LOG: return <SymptomLogScreen context={contextValue} />;
      case ScreenName.HISTORY: return <HistoryScreen context={contextValue} />;
      
      // Treatment
      case ScreenName.TREATMENT_LIST: return <TreatmentListScreen context={contextValue} />;
      case ScreenName.TREATMENT_ADD: return <TreatmentAddScreen context={contextValue} />;
      
      // Care Plan
      case ScreenName.CARE_PLAN_MENU: return <CarePlanMenu navigate={setCurrentScreen} />;
      case ScreenName.CARE_PLAN_TRAFFIC_LIGHT: return <TrafficLightScreen context={contextValue} />;
      case ScreenName.CARE_PLAN_ENERGY: return <EnergyScreen context={contextValue} />;
      case ScreenName.CARE_PLAN_GOALS: return <GoalsScreen context={contextValue} />;
      case ScreenName.CARE_PLAN_GOAL_ADD: return <GoalAddScreen context={contextValue} />;
      case ScreenName.CARE_PLAN_OBSERVATIONS: return <ObservationsScreen context={contextValue} />;
      
      // Assessments
      case ScreenName.ASSESSMENTS_LIST: return <AssessmentListScreen context={contextValue} />;
      case ScreenName.ASSESSMENTS_RUNNER: return <AssessmentRunnerScreen context={contextValue} />;
      
      // Resources
      case ScreenName.RESOURCES: return <ResourcesScreen context={contextValue} />;
      
      default: return <LoginScreen context={contextValue} />;
    }
  };

  const shouldShowNav = user !== null && ![
    ScreenName.LOGIN, 
    ScreenName.FORGOT_PASSWORD, 
    ScreenName.ONBOARDING_WELCOME,
    ScreenName.ONBOARDING_USER_TYPE,
    ScreenName.ONBOARDING_PROFILE,
    ScreenName.ONBOARDING_SYMPTOMS,
    ScreenName.ONBOARDING_NOTIFICATIONS,
    ScreenName.ONBOARDING_TREATMENT,
    ScreenName.ASSESSMENTS_RUNNER
  ].includes(currentScreen);

  return (
    <AppContext.Provider value={contextValue}>
      <Layout currentScreen={currentScreen} navigate={setCurrentScreen} showNav={shouldShowNav}>
        {renderScreen()}
      </Layout>
    </AppContext.Provider>
  );
}