import React, { useState } from 'react';
import { ScreenName, AppContextType } from '../types';
import { Button, Header, Card, Input } from '../components/UIComponents';
import { Pill, Plus, CheckCircle2, Clock, Bell } from 'lucide-react';

export const TreatmentListScreen = ({ context }: { context: AppContextType }) => {
  const { treatments, navigate } = context;

  return (
    <div className="bg-slate-50 min-h-full flex flex-col">
      <Header title="Treatments & Meds" onBack={() => navigate(ScreenName.HOME)} />
      
      <div className="p-4 space-y-4 flex-1">
        {treatments.length === 0 && (
            <div className="text-center py-10 opacity-50">
                <Pill size={48} className="mx-auto mb-3 text-slate-400" />
                <p className="font-medium text-slate-500">No treatments added</p>
            </div>
        )}
        {treatments.map(t => (
          <Card key={t.id} className="relative overflow-hidden group">
             <div className="flex justify-between items-start mb-3">
               <div className="flex items-center space-x-4">
                 <div className="bg-[#0192BC]/10 p-3 rounded-2xl text-[#0192BC]">
                   <Pill size={28} />
                 </div>
                 <div>
                   <h3 className="font-bold text-lg text-slate-900">{t.name}</h3>
                   <p className="text-slate-500 font-medium">{t.dose}</p>
                 </div>
               </div>
               <div className="flex flex-col items-end space-y-1">
                 <span className="bg-slate-100 text-slate-600 text-xs font-bold px-3 py-1.5 rounded-lg flex items-center uppercase tracking-wider">
                    <Clock size={12} className="mr-1.5" />
                    {t.frequency}
                 </span>
                 {t.reminderTime && (
                    <span className="text-[#0192BC] text-xs font-bold flex items-center">
                        <Bell size={10} className="mr-1" />
                        Alarm: {t.reminderTime}
                    </span>
                 )}
               </div>
             </div>
             
             <div className="mt-5 pt-4 border-t border-slate-100 flex space-x-3">
               <button className="flex-1 bg-[#0192BC]/5 text-[#0192BC] py-3 rounded-xl text-sm font-bold hover:bg-[#0192BC]/10 transition-colors flex items-center justify-center">
                 <CheckCircle2 size={16} className="mr-2" /> Log Taken
               </button>
               <button className="flex-1 bg-slate-50 text-slate-600 py-3 rounded-xl text-sm font-bold hover:bg-slate-100 transition-colors">
                 Side Effects
               </button>
             </div>
          </Card>
        ))}

        <Button 
          variant="outline" 
          className="border-dashed mt-6 text-[#0192BC] border-[#0192BC]/30 hover:bg-[#0192BC]/5"
          onClick={() => navigate(ScreenName.TREATMENT_ADD)}
        >
          <Plus size={20} className="mr-2" /> Add Treatment
        </Button>
      </div>
    </div>
  );
};

export const TreatmentAddScreen = ({ context }: { context: AppContextType }) => {
  const [name, setName] = useState('');
  const [dose, setDose] = useState('');
  const [frequency, setFrequency] = useState('Daily');
  const [reminderTime, setReminderTime] = useState('');
  
  const handleSave = () => {
    if(name && dose) {
      context.addTreatment({
        id: Date.now().toString(),
        name,
        dose,
        frequency,
        reminderTime
      });
      context.navigate(ScreenName.TREATMENT_LIST);
    }
  };

  return (
    <div className="bg-white min-h-full flex flex-col">
       <Header title="Add Treatment" onBack={() => context.navigate(ScreenName.TREATMENT_LIST)} />
       <div className="p-6 space-y-6">
         <Input label="Medication Name" value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Fluoxetine" />
         <Input label="Dose" value={dose} onChange={(e) => setDose(e.target.value)} placeholder="e.g. 20mg" />
         
         <div>
            <label className="block text-sm font-bold text-slate-700 mb-2 ml-1">Frequency</label>
            <div className="flex space-x-3">
               <button 
                onClick={() => setFrequency('Daily')}
                className={`flex-1 py-4 border-2 font-bold rounded-xl shadow-sm transition-all ${frequency === 'Daily' ? 'border-[#0192BC] bg-[#0192BC]/5 text-[#0192BC]' : 'border-slate-100 text-slate-400'}`}
               >
                Daily
               </button>
               <button 
                onClick={() => setFrequency('As Needed')}
                className={`flex-1 py-4 border-2 font-bold rounded-xl shadow-sm transition-all ${frequency === 'As Needed' ? 'border-[#0192BC] bg-[#0192BC]/5 text-[#0192BC]' : 'border-slate-100 text-slate-400'}`}
               >
                As Needed
               </button>
            </div>
         </div>

         {frequency === 'Daily' && (
             <div>
                <label className="block text-sm font-bold text-slate-700 mb-2 ml-1">Daily Reminder Alarm</label>
                <div className="relative">
                    <input 
                        type="time" 
                        value={reminderTime}
                        onChange={(e) => setReminderTime(e.target.value)}
                        className="w-full px-4 py-4 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#0192BC]/20 focus:border-[#0192BC] font-medium appearance-none"
                    />
                    <Bell className="absolute right-4 top-1/2 transform -translate-y-1/2 text-slate-400" size={20} />
                </div>
                <p className="text-xs text-slate-400 mt-2 ml-1">We will send you a push notification at this time.</p>
             </div>
         )}
         
         <div className="pt-8">
           <Button onClick={handleSave} disabled={!name || !dose}>Save Treatment</Button>
         </div>
       </div>
    </div>
  );
};