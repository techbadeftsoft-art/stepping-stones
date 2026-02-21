import React from 'react';
import { Home, Activity, Book, HeartPulse, User } from 'lucide-react';
import { ScreenName } from '../types';

interface LayoutProps {
  children: React.ReactNode;
  currentScreen: ScreenName;
  navigate: (screen: ScreenName) => void;
  showNav: boolean;
}

const NavButton = ({ 
  icon: Icon, 
  label, 
  isActive, 
  onClick 
}: { 
  icon: any, 
  label: string, 
  isActive: boolean, 
  onClick: () => void 
}) => (
  <button 
    onClick={onClick}
    className={`flex flex-col items-center justify-center w-full h-full space-y-1 transition-colors duration-200 ${isActive ? 'text-[#0192BC]' : 'text-slate-400 hover:text-slate-600'}`}
  >
    <Icon size={24} strokeWidth={isActive ? 2.5 : 2} />
    <span className="text-[10px] font-medium">{label}</span>
  </button>
);

export const Layout: React.FC<LayoutProps> = ({ children, currentScreen, navigate, showNav }) => {
  // Determine if a tab is active based on the current screen or its sub-screens
  const isHomeActive = currentScreen === ScreenName.HOME;
  const isTrackingActive = [ScreenName.SYMPTOM_LOG, ScreenName.HISTORY].includes(currentScreen);
  const isCarePlanActive = [
    ScreenName.CARE_PLAN_MENU, 
    ScreenName.CARE_PLAN_TRAFFIC_LIGHT, 
    ScreenName.CARE_PLAN_ENERGY,
    ScreenName.CARE_PLAN_GOALS,
    ScreenName.CARE_PLAN_GOAL_ADD,
    ScreenName.CARE_PLAN_OBSERVATIONS
  ].includes(currentScreen);
  const isResourcesActive = currentScreen === ScreenName.RESOURCES;
  const isTreatmentActive = [ScreenName.TREATMENT_LIST, ScreenName.TREATMENT_ADD].includes(currentScreen);

  return (
    <div className="flex justify-center min-h-screen bg-slate-100">
      <div className="w-full max-w-md bg-white shadow-2xl min-h-screen relative flex flex-col overflow-hidden">
        {/* Main Content Area */}
        <div className={`flex-1 overflow-y-auto no-scrollbar ${showNav ? 'pb-24' : ''}`}>
          {children}
        </div>

        {/* Bottom Navigation */}
        {showNav && (
          <div className="absolute bottom-0 left-0 right-0 bg-white/95 backdrop-blur-md border-t border-slate-100 h-20 flex items-center justify-around px-2 pb-safe z-50">
            <NavButton 
              icon={Home} 
              label="Home" 
              isActive={isHomeActive} 
              onClick={() => navigate(ScreenName.HOME)} 
            />
            <NavButton 
              icon={Activity} 
              label="Track" 
              isActive={isTrackingActive} 
              onClick={() => navigate(ScreenName.SYMPTOM_LOG)} 
            />
             <NavButton 
              icon={HeartPulse} 
              label="Meds" 
              isActive={isTreatmentActive} 
              onClick={() => navigate(ScreenName.TREATMENT_LIST)} 
            />
            <NavButton 
              icon={User} 
              label="Care Plan" 
              isActive={isCarePlanActive} 
              onClick={() => navigate(ScreenName.CARE_PLAN_MENU)} 
            />
            <NavButton 
              icon={Book} 
              label="Resources" 
              isActive={isResourcesActive} 
              onClick={() => navigate(ScreenName.RESOURCES)} 
            />
          </div>
        )}
      </div>
    </div>
  );
};