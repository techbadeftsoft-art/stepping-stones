import React from 'react';
import { ScreenName, AppContextType } from '../types';
import { Card } from '../components/UIComponents';
import { Sun, ArrowRight, AlertCircle, Calendar, Shield, Activity, ChevronRight, ClipboardList, Target } from 'lucide-react';

export const HomeDashboard = ({ context }: { context: AppContextType }) => {
  const { user, navigate, assessments, goals } = context;
  
  // Filter data
  const dueAssessments = assessments.filter(a => a.status === 'due');
  const activeGoals = goals.filter(g => g.status === 'active').slice(0, 3); // Show max 3

  return (
    <div className="p-4 space-y-8 pt-8 pb-24">
      {/* Header */}
      <div className="flex justify-between items-center px-1">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Hi, {user?.nickname || 'Friend'}</h1>
          <p className="text-slate-500 font-medium">Let's check in.</p>
        </div>
        <div className="w-11 h-11 bg-[#0192BC]/10 rounded-full flex items-center justify-center border border-[#0192BC]/20">
           <span className="text-[#0192BC] font-bold text-lg">{user?.nickname?.[0] || 'U'}</span>
        </div>
      </div>

      {/* Clinical Tasks Section - High Priority */}
      {dueAssessments.length > 0 && (
        <div className="animate-in slide-in-from-top-4 duration-500">
           <div className="flex items-center space-x-2 mb-3 px-1">
              <ClipboardList size={18} className="text-orange-500" />
              <h3 className="text-sm font-bold text-slate-700 uppercase tracking-wider">Clinical Tasks</h3>
              <span className="bg-orange-100 text-orange-600 text-[10px] font-bold px-2 py-0.5 rounded-full">{dueAssessments.length} New</span>
           </div>
           
           <div className="space-y-3">
             {dueAssessments.map(assessment => (
               <div 
                 key={assessment.id}
                 onClick={() => navigate(ScreenName.ASSESSMENTS_LIST)}
                 className="bg-white border-l-4 border-l-orange-500 rounded-xl p-4 shadow-sm hover:shadow-md transition-all cursor-pointer flex justify-between items-center group"
               >
                 <div>
                   <h4 className="font-bold text-slate-900 group-hover:text-orange-600 transition-colors">{assessment.title}</h4>
                   <p className="text-xs text-slate-500 mt-1 font-medium">Due by {new Date(assessment.dueDate!).toLocaleDateString()}</p>
                 </div>
                 <div className="bg-orange-50 text-orange-500 p-2 rounded-lg group-hover:bg-orange-500 group-hover:text-white transition-colors">
                   <ChevronRight size={18} />
                 </div>
               </div>
             ))}
           </div>
        </div>
      )}

      {/* Hero Check-in - Main Action */}
      <Card 
        onClick={() => navigate(ScreenName.SYMPTOM_LOG)}
        className="bg-gradient-to-br from-[#0192BC] to-[#007EA3] text-white border-none shadow-xl shadow-[#0192BC]/20 relative overflow-hidden group transform transition-all hover:scale-[1.01]"
      >
        <div className="absolute top-0 right-0 p-8 opacity-10 transform translate-x-4 -translate-y-4">
          <Sun size={120} />
        </div>
        
        <div className="relative z-10">
          <div className="flex justify-between items-start mb-4">
            <div className="bg-white/20 w-10 h-10 flex items-center justify-center rounded-xl backdrop-blur-sm border border-white/10">
              <Activity className="text-white" size={20} />
            </div>
            {/* Optional badge */}
            <span className="bg-[#000000]/20 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-bold border border-white/10">Daily Tracker</span>
          </div>
          
          <h2 className="text-2xl font-bold mb-2 tracking-tight">How are you feeling?</h2>
          <p className="text-blue-50 text-sm mb-6 opacity-90 font-medium max-w-[80%]">Take a moment to track your mood and symptoms.</p>
          
          <div className="flex items-center text-white font-bold bg-white/10 w-full p-3 rounded-xl backdrop-blur-md group-hover:bg-white/20 transition-all border border-white/10">
            <span className="flex-1">Log today's check-in</span>
            <div className="bg-white text-[#0192BC] rounded-lg p-1">
              <ArrowRight size={16} />
            </div>
          </div>
        </div>
      </Card>

      {/* Goals Section */}
      {activeGoals.length > 0 && (
        <div>
          <div className="flex justify-between items-end mb-3 px-1">
             <div className="flex items-center space-x-2">
                <Target size={18} className="text-emerald-600" />
                <h3 className="text-sm font-bold text-slate-700 uppercase tracking-wider">My Goals</h3>
             </div>
             <button onClick={() => navigate(ScreenName.CARE_PLAN_GOALS)} className="text-xs text-[#0192BC] font-bold hover:underline">View All</button>
          </div>
          
          <div className="grid gap-3">
             {activeGoals.map(goal => (
               <div key={goal.id} className="bg-white p-4 rounded-xl border border-slate-100 shadow-sm flex items-start space-x-3">
                  <div className="mt-0.5 text-emerald-500 bg-emerald-50 p-1 rounded-full">
                     <Target size={14} />
                  </div>
                  <div className="flex-1">
                     <p className="text-slate-800 font-semibold text-sm leading-snug">{goal.text}</p>
                     <div className="flex items-center mt-2">
                        <div className="h-1.5 flex-1 bg-slate-100 rounded-full overflow-hidden">
                           <div className="h-full bg-emerald-400 w-1/3 rounded-full"></div>
                        </div>
                        <span className="text-[10px] text-slate-400 font-bold ml-3 uppercase">Active</span>
                     </div>
                  </div>
               </div>
             ))}
          </div>
        </div>
      )}

      {/* Quick Actions Grid */}
      <div>
        <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-3 px-1">Quick Access</h3>
        <div className="grid grid-cols-2 gap-4">
          <Card onClick={() => navigate(ScreenName.HISTORY)} className="h-32 flex flex-col justify-between hover:shadow-md transition-shadow group">
             <div className="bg-blue-50 w-10 h-10 rounded-xl flex items-center justify-center text-blue-600 group-hover:scale-110 transition-transform">
               <Calendar size={20} />
             </div>
             <div>
               <span className="font-bold text-slate-900 block text-base">History</span>
               <span className="text-xs text-slate-500 font-medium">View trends</span>
             </div>
          </Card>
          
           <Card onClick={() => navigate(ScreenName.CARE_PLAN_TRAFFIC_LIGHT)} className="h-32 flex flex-col justify-between hover:shadow-md transition-shadow group">
             <div className="bg-emerald-50 w-10 h-10 rounded-xl flex items-center justify-center text-emerald-600 group-hover:scale-110 transition-transform">
               <Shield size={20} />
             </div>
             <div>
               <span className="font-bold text-slate-900 block text-base">Safety Plan</span>
               <span className="text-xs text-slate-500 font-medium">Traffic light system</span>
             </div>
          </Card>
        </div>
      </div>
      
      {/* Daily Quote */}
      <div className="bg-gradient-to-r from-slate-50 to-white p-6 rounded-2xl border border-slate-100 shadow-sm relative">
        <span className="absolute top-4 left-4 text-4xl text-slate-200 font-serif leading-none">"</span>
        <p className="italic text-slate-600 text-sm text-center font-medium leading-relaxed px-4">
          You are strong enough to handle your challenges, wise enough to find a solution, and capable enough to do whatever needs to be done.
        </p>
      </div>
    </div>
  );
};
