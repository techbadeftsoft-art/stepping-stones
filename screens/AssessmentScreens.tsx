import React, { useState } from 'react';
import { ScreenName, AppContextType } from '../types';
import { Button, Header, Card } from '../components/UIComponents';
import { ClipboardList, CheckCircle, Clock, ChevronRight, CalendarClock } from 'lucide-react';

export const AssessmentListScreen = ({ context }: { context: AppContextType }) => {
  const { assessments, navigate } = context;

  return (
    <div className="bg-slate-50 min-h-full">
      <Header title="Assessments" onBack={() => navigate(ScreenName.HOME)} />
      <div className="p-4 space-y-6">
        
        {/* Active / Due */}
        <div className="space-y-3">
            <h3 className="font-bold text-slate-900 ml-1 text-lg">To Do</h3>
            {assessments.filter(a => a.status === 'due').length === 0 && (
                <div className="bg-white p-6 rounded-2xl text-center shadow-sm border border-slate-100">
                    <CheckCircle className="text-emerald-500 mx-auto mb-2" size={32} />
                    <p className="text-slate-600 font-medium">You're all caught up!</p>
                </div>
            )}
            {assessments.filter(a => a.status === 'due').map(a => (
            <Card 
                key={a.id} 
                onClick={() => navigate(ScreenName.ASSESSMENTS_RUNNER)}
                className="border-l-4 border-l-orange-500 shadow-md group"
            >
                <div className="flex justify-between items-center">
                <div>
                    <h4 className="font-bold text-slate-900 text-lg group-hover:text-[#0192BC] transition-colors">{a.title}</h4>
                    <div className="flex items-center space-x-3 mt-1.5">
                         <p className="text-xs text-orange-600 font-bold flex items-center bg-orange-50 w-fit px-2 py-1 rounded-md">
                            <Clock size={12} className="mr-1.5" /> Due {new Date(a.dueDate!).toLocaleDateString()}
                        </p>
                        <p className="text-xs text-slate-500 font-medium flex items-center">
                            <CalendarClock size={12} className="mr-1" /> {a.frequency}
                        </p>
                    </div>
                </div>
                <div className="bg-[#0192BC] text-white p-2 rounded-lg group-hover:bg-[#017a9e] transition-colors">
                    <ChevronRight size={24} />
                </div>
                </div>
            </Card>
            ))}
        </div>

        {/* History */}
        <div className="space-y-3 pt-4">
            <h3 className="font-bold text-slate-900 ml-1 text-lg">Completed</h3>
            {assessments.filter(a => a.status === 'completed').map(a => (
            <Card key={a.id} className="bg-slate-50/50">
                <div className="flex items-center space-x-4">
                <div className="bg-emerald-100 text-emerald-600 p-2 rounded-full">
                    <CheckCircle size={20} />
                </div>
                <div className="flex-1 opacity-70">
                    <h4 className="font-semibold text-slate-700">{a.title}</h4>
                    <div className="flex items-center space-x-2">
                        <p className="text-xs text-slate-500 font-medium">Submitted on Oct 15, 2023</p>
                        <span className="text-[10px] bg-slate-200 px-1.5 rounded text-slate-500">{a.frequency}</span>
                    </div>
                </div>
                </div>
            </Card>
            ))}
        </div>
      </div>
    </div>
  );
};

export const AssessmentRunnerScreen = ({ context }: { context: AppContextType }) => {
  const [step, setStep] = useState(1);
  const totalSteps = 5; 
  
  // Identify the active assessment
  const activeAssessment = context.assessments.find(a => a.status === 'due');
  const title = activeAssessment?.title || 'Assessment';
  const type = activeAssessment?.type || 'RCADS';

  // Mock questions based on type
  const getQuestion = (idx: number) => {
    if (type === 'RCADS') {
      const q = [
        "I feel worried when I am at school.",
        "I feel sad or empty.",
        "I have trouble sleeping.",
        "I worry about what others think of me.",
        "I feel afraid of being alone."
      ];
      return q[idx-1] || "Question text...";
    } else {
      // SNAP
      const q = [
        "Often loses temper.",
        "Often argues with adults.",
        "Often actively defies or refuses to comply with requests.",
        "Often deliberately annoys people.",
        "Often blames others for his/her mistakes."
      ];
      return q[idx-1] || "Question text...";
    }
  };

  const getOptions = () => {
    if (type === 'RCADS') return ['Never', 'Sometimes', 'Often', 'Always'];
    return ['Not at all', 'Just a little', 'Quite a bit', 'Very much'];
  };

  const handleNext = () => {
    if (step < totalSteps) {
      setStep(step + 1);
    } else {
      if (activeAssessment) context.completeAssessment(activeAssessment.id);
      context.navigate(ScreenName.ASSESSMENTS_LIST);
    }
  };

  return (
    <div className="bg-white min-h-full flex flex-col">
      <div className="px-4 py-3 border-b border-slate-100 flex items-center justify-between sticky top-0 bg-white z-20">
         <span className="font-bold text-slate-900 truncate max-w-[200px] text-sm">{title}</span>
         <span className="text-xs font-bold bg-slate-100 px-2 py-1 rounded-md text-slate-500">Step {step}/{totalSteps}</span>
      </div>
      
      {/* Progress Bar */}
      <div className="w-full bg-slate-100 h-1.5">
        <div 
          className="bg-[#0192BC] h-full transition-all duration-500 ease-out rounded-r-full" 
          style={{ width: `${(step / totalSteps) * 100}%` }}
        ></div>
      </div>

      <div className="flex-1 p-6 flex flex-col justify-center max-w-lg mx-auto w-full">
         <h2 className="text-2xl font-bold mb-10 text-center leading-snug text-slate-900">{getQuestion(step)}</h2>
         
         <div className="space-y-4">
           {getOptions().map((opt) => (
             <button 
                key={opt}
                onClick={handleNext}
                className="w-full p-5 rounded-2xl border-2 border-slate-100 text-left hover:border-[#0192BC] hover:bg-[#0192BC]/5 hover:text-[#0192BC] transition-all font-bold text-lg flex justify-between items-center group shadow-sm active:scale-[0.98]"
             >
               {opt}
               <div className="w-6 h-6 rounded-full border-2 border-slate-200 group-hover:border-[#0192BC] group-hover:bg-[#0192BC] transition-colors flex items-center justify-center">
                    <div className="w-2 h-2 bg-white rounded-full opacity-0 group-hover:opacity-100"></div>
               </div>
             </button>
           ))}
         </div>
      </div>
      
      <div className="p-6">
        <button onClick={() => context.navigate(ScreenName.ASSESSMENTS_LIST)} className="text-slate-400 font-semibold text-sm mx-auto block hover:text-slate-600 transition-colors">Save & Exit</button>
      </div>
    </div>
  );
};