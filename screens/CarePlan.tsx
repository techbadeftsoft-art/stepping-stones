import React, { useState } from 'react';
import { ScreenName, AppContextType, TrafficLightZone, Goal } from '../types';
import { Button, Header, Card, Input } from '../components/UIComponents';
import { BatteryCharging, Shield, Target, Activity, Plus, Trash2, Save } from 'lucide-react';

export const CarePlanMenu = ({ navigate }: { navigate: (s: ScreenName) => void }) => {
  const MenuOption = ({ icon: Icon, title, desc, onClick, color }: any) => (
    <div 
      onClick={onClick}
      className="bg-white p-5 rounded-2xl shadow-sm border border-slate-100 flex items-center space-x-5 cursor-pointer active:scale-[0.98] transition-all hover:border-[#0192BC]/30 group"
    >
      <div className={`w-14 h-14 rounded-2xl flex items-center justify-center ${color} text-white shadow-md`}>
        <Icon size={28} />
      </div>
      <div>
        <h3 className="font-bold text-slate-900 text-lg group-hover:text-[#0192BC] transition-colors">{title}</h3>
        <p className="text-sm text-slate-500">{desc}</p>
      </div>
    </div>
  );

  return (
    <div className="bg-slate-50 min-h-full">
      <Header title="My Care Plan" />
      <div className="p-4 space-y-4">
        <MenuOption 
          icon={Shield} 
          title="Safety Plan" 
          desc="Traffic light system for safety." 
          color="bg-rose-500"
          onClick={() => navigate(ScreenName.CARE_PLAN_TRAFFIC_LIGHT)}
        />
        <MenuOption 
          icon={BatteryCharging} 
          title="Energy Accounting" 
          desc="Manage withdrawals and deposits." 
          color="bg-amber-500"
          onClick={() => navigate(ScreenName.CARE_PLAN_ENERGY)}
        />
        <MenuOption 
          icon={Target} 
          title="Goals" 
          desc="Track your personal targets." 
          color="bg-emerald-500"
          onClick={() => navigate(ScreenName.CARE_PLAN_GOALS)}
        />
        <MenuOption 
          icon={Activity} 
          title="Observations" 
          desc="Record physical health data." 
          color="bg-[#0192BC]"
          onClick={() => navigate(ScreenName.CARE_PLAN_OBSERVATIONS)}
        />
      </div>
    </div>
  );
};

export const TrafficLightScreen = ({ context }: { context: AppContextType }) => {
  const { user, updateUser, navigate } = context;
  const [data, setData] = useState(user?.trafficLight || {
    green: { feel: '', need: '' },
    amber: { feel: '', need: '' },
    red: { feel: '', need: '' }
  });

  const handleChange = (zone: 'green' | 'amber' | 'red', field: keyof TrafficLightZone, value: string) => {
    setData(prev => ({
      ...prev,
      [zone]: { ...prev[zone], [field]: value }
    }));
  };

  const handleSave = () => {
    updateUser({ trafficLight: data });
    navigate(ScreenName.CARE_PLAN_MENU);
  };

  const ZoneInput = ({ zoneName, color, border, bg }: any) => {
    const key = zoneName.toLowerCase() as 'green' | 'amber' | 'red';
    return (
      <div className={`border-l-4 ${border} pl-5 py-5 ${bg} rounded-r-2xl shadow-sm mb-4`}>
        <div className="flex items-center mb-4">
            <div className={`w-3 h-3 rounded-full ${border.replace('border-', 'bg-')} mr-2`}></div>
            <h3 className={`font-bold ${color} text-lg`}>{zoneName} Zone</h3>
        </div>
        
        <div className="space-y-4">
          <div>
            <label className={`text-xs font-bold ${color} uppercase block mb-1 opacity-80`}>How I feel / appear</label>
            <textarea 
              value={data[key].feel}
              onChange={(e) => handleChange(key, 'feel', e.target.value)}
              className="w-full p-3 rounded-xl text-sm bg-white border border-slate-200 focus:ring-2 focus:ring-[#0192BC] outline-none resize-none"
              rows={2}
              placeholder="E.g. Calm, sleeping well..."
            />
          </div>
          <div>
            <label className={`text-xs font-bold ${color} uppercase block mb-1 opacity-80`}>What I need from parents</label>
            <textarea 
              value={data[key].need}
              onChange={(e) => handleChange(key, 'need', e.target.value)}
              className="w-full p-3 rounded-xl text-sm bg-white border border-slate-200 focus:ring-2 focus:ring-[#0192BC] outline-none resize-none"
              rows={2}
              placeholder="E.g. Normal routine..."
            />
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="bg-white min-h-full pb-20">
      <Header title="Safety Plan" onBack={() => navigate(ScreenName.CARE_PLAN_MENU)} />
      <div className="p-4">
        <p className="text-slate-500 text-sm mb-6 bg-slate-50 p-3 rounded-lg border border-slate-100">
            Use the traffic light system to communicate how you're doing and what support helps in each zone.
        </p>
        <ZoneInput zoneName="Green" color="text-green-800" border="border-green-500" bg="bg-green-50" />
        <ZoneInput zoneName="Amber" color="text-amber-800" border="border-amber-500" bg="bg-amber-50" />
        <ZoneInput zoneName="Red" color="text-red-800" border="border-red-500" bg="bg-red-50" />
        
        <div className="pt-4">
            <Button onClick={handleSave}>
            <div className="flex items-center justify-center">
                <Save size={18} className="mr-2" /> Save Safety Plan
            </div>
            </Button>
        </div>
      </div>
    </div>
  );
};

export const EnergyScreen = ({ context }: { context: AppContextType }) => {
  const { user, updateUser, navigate } = context;
  const [drains, setDrains] = useState(user?.energy.drains || []);
  const [recharges, setRecharges] = useState(user?.energy.recharges || []);
  const [newItem, setNewItem] = useState('');
  const [activeTab, setActiveTab] = useState<'drains' | 'recharges'>('drains');

  const addItem = () => {
    if (!newItem.trim()) return;
    if (activeTab === 'drains') setDrains([...drains, newItem]);
    else setRecharges([...recharges, newItem]);
    setNewItem('');
  };

  const removeItem = (index: number, type: 'drains' | 'recharges') => {
    if (type === 'drains') setDrains(drains.filter((_, i) => i !== index));
    else setRecharges(recharges.filter((_, i) => i !== index));
  };

  const handleSave = () => {
    updateUser({ energy: { drains, recharges } });
    navigate(ScreenName.CARE_PLAN_MENU);
  };

  return (
    <div className="bg-slate-50 min-h-full flex flex-col">
       <Header title="Energy Accounting" onBack={() => navigate(ScreenName.CARE_PLAN_MENU)} />
       
       <div className="p-4 flex-1">
         <div className="flex p-1.5 bg-white rounded-xl shadow-sm mb-6 border border-slate-100">
           <button 
             onClick={() => setActiveTab('drains')}
             className={`flex-1 py-3 rounded-lg text-sm font-bold transition-all ${activeTab === 'drains' ? 'bg-red-50 text-red-600 shadow-sm' : 'text-slate-400 hover:text-slate-600'}`}
           >
             Withdrawals
           </button>
           <button 
             onClick={() => setActiveTab('recharges')}
             className={`flex-1 py-3 rounded-lg text-sm font-bold transition-all ${activeTab === 'recharges' ? 'bg-green-50 text-green-600 shadow-sm' : 'text-slate-400 hover:text-slate-600'}`}
           >
             Deposits
           </button>
         </div>

         <div className={`p-5 rounded-3xl border mb-4 bg-white shadow-sm min-h-[300px] flex flex-col ${activeTab === 'drains' ? 'border-red-100' : 'border-green-100'}`}>
           <h3 className={`font-bold flex items-center mb-4 text-lg ${activeTab === 'drains' ? 'text-red-600' : 'text-green-600'}`}>
             <div className={`w-8 h-8 rounded-full flex items-center justify-center mr-3 ${activeTab === 'drains' ? 'bg-red-100' : 'bg-green-100'}`}>
                {activeTab === 'drains' ? '-' : '+'}
             </div>
             {activeTab === 'drains' ? 'Energy Drains' : 'Energy Recharges'}
           </h3>
           
           <ul className="space-y-3 mb-6 flex-1">
             {(activeTab === 'drains' ? drains : recharges).map((item, idx) => (
               <li key={idx} className="flex justify-between items-center bg-slate-50 p-3 rounded-xl text-slate-800 font-medium text-sm border border-slate-100">
                 <span>{item}</span>
                 <button onClick={() => removeItem(idx, activeTab)} className="text-slate-300 hover:text-red-500 p-1">
                   <Trash2 size={16} />
                 </button>
               </li>
             ))}
             {(activeTab === 'drains' ? drains : recharges).length === 0 && (
               <div className="text-center py-10">
                   <p className="text-slate-300 text-sm font-medium">No items added yet.</p>
                   <p className="text-slate-300 text-xs">Add things that {activeTab === 'drains' ? 'drain' : 'recharge'} your battery.</p>
               </div>
             )}
           </ul>

           <div className="flex gap-3">
             <input 
                value={newItem}
                onChange={(e) => setNewItem(e.target.value)}
                placeholder={activeTab === 'drains' ? "E.g. Exams, Crowds..." : "E.g. Reading, Music..."}
                className="flex-1 p-3.5 rounded-xl bg-slate-50 border border-slate-200 focus:ring-2 focus:ring-[#0192BC] focus:border-[#0192BC] text-sm"
             />
             <button 
               onClick={addItem}
               disabled={!newItem}
               className={`px-5 rounded-xl font-bold text-white shadow-md transition-transform active:scale-95 ${activeTab === 'drains' ? 'bg-red-500 hover:bg-red-600' : 'bg-green-500 hover:bg-green-600'} disabled:opacity-50 disabled:shadow-none`}
             >
               Add
             </button>
           </div>
         </div>
       </div>
       
       <div className="p-4 bg-white border-t border-slate-100">
         <Button onClick={handleSave}>Save Updates</Button>
       </div>
    </div>
  );
};

export const GoalsScreen = ({ context }: { context: AppContextType }) => {
  const { goals, updateGoal } = context;

  return (
    <div className="bg-slate-50 min-h-full">
      <Header title="My Goals" onBack={() => context.navigate(ScreenName.CARE_PLAN_MENU)} />
      <div className="p-4 space-y-4">
        {goals.length === 0 && (
            <div className="text-center py-12 opacity-50">
                <Target size={48} className="mx-auto mb-3 text-slate-400" />
                <p className="font-medium text-slate-500">No goals set yet</p>
            </div>
        )}
        {goals.map(goal => (
           <Card key={goal.id} className="border-l-4 border-l-[#0192BC] overflow-visible">
             <div className="flex items-start space-x-4 mb-4">
                <div className="bg-[#0192BC]/10 text-[#0192BC] p-2 rounded-full mt-1">
                    <Target size={20} />
                </div>
                <div className="flex-1">
                    <p className="font-bold text-slate-900 text-lg leading-tight">{goal.text}</p>
                    <span className="inline-block mt-2 px-2.5 py-1 bg-emerald-100 text-emerald-700 text-xs font-bold rounded-lg capitalize tracking-wide">
                        {goal.status.replace('_', ' ')}
                    </span>
                </div>
             </div>
             
             {/* Progress Slider */}
             <div className="bg-slate-50 p-4 rounded-xl border border-slate-100">
                <div className="flex justify-between text-xs font-bold text-slate-500 mb-2">
                    <span>Progress Update</span>
                    <span>{goal.progress || 0}%</span>
                </div>
                <input 
                    type="range"
                    min="0"
                    max="100"
                    step="5"
                    value={goal.progress || 0}
                    onChange={(e) => updateGoal(goal.id, { progress: parseInt(e.target.value) })}
                    className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-[#0192BC]"
                />
             </div>
           </Card>
        ))}
        {goals.length < 3 ? (
          <Button 
            variant="outline" 
            className="border-dashed border-2 py-6 text-slate-400 hover:text-[#0192BC] hover:border-[#0192BC]" 
            onClick={() => context.navigate(ScreenName.CARE_PLAN_GOAL_ADD)}
          >
            <Plus size={24} className="mr-2" /> Set New Goal
          </Button>
        ) : (
          <p className="text-center text-xs font-semibold text-slate-400 bg-slate-100 py-2 rounded-lg">Maximum of 3 active goals reached.</p>
        )}
      </div>
    </div>
  );
};

export const GoalAddScreen = ({ context }: { context: AppContextType }) => {
  const [text, setText] = useState('');

  const handleSave = () => {
    if (text) {
      context.addGoal({
        id: Date.now().toString(),
        text,
        status: 'active',
        progress: 0
      });
      context.navigate(ScreenName.CARE_PLAN_GOALS);
    }
  };

  return (
    <div className="bg-white min-h-full flex flex-col">
       <Header title="Set a Goal" onBack={() => context.navigate(ScreenName.CARE_PLAN_GOALS)} />
       <div className="p-6 space-y-6">
         <div className="bg-emerald-50 p-4 rounded-xl border border-emerald-100 text-emerald-800 text-sm">
            <p className="font-bold mb-1">SMART Goals</p>
            Keep it small, realistic, and achievable. Focus on what you can do.
         </div>
         
         <div>
            <label className="block text-sm font-bold text-slate-700 mb-2">What would you like to achieve?</label>
            <Input 
                value={text} 
                onChange={(e) => setText(e.target.value)} 
                placeholder="E.g. Go for a 15 min walk daily" 
            />
         </div>
         
         <div className="pt-4">
           <Button onClick={handleSave} disabled={!text}>Save Goal</Button>
         </div>
       </div>
    </div>
  );
};

export const ObservationsScreen = ({ context }: { context: AppContextType }) => {
  const [obs, setObs] = useState({ weight: '', height: '', bp: '', pulse: '' });
  const [units, setUnits] = useState<'metric' | 'imperial'>('metric');
  
  return (
    <div className="bg-white min-h-full">
      <Header title="Observations" onBack={() => context.navigate(ScreenName.CARE_PLAN_MENU)} />
      <div className="p-6 space-y-6">
        <div className="flex items-start space-x-3 bg-blue-50 p-4 rounded-xl text-blue-900 text-sm">
            <Activity className="shrink-0 mt-0.5 text-blue-500" size={18} />
            <p>Please record your latest physical observations for your clinician to review.</p>
        </div>

        {/* Unit Toggle */}
        <div className="flex bg-slate-100 p-1 rounded-xl">
            <button 
                onClick={() => setUnits('metric')}
                className={`flex-1 py-2 rounded-lg text-sm font-bold transition-all ${units === 'metric' ? 'bg-white shadow-sm text-[#0192BC]' : 'text-slate-400'}`}
            >
                Metric (kg/cm)
            </button>
            <button 
                onClick={() => setUnits('imperial')}
                className={`flex-1 py-2 rounded-lg text-sm font-bold transition-all ${units === 'imperial' ? 'bg-white shadow-sm text-[#0192BC]' : 'text-slate-400'}`}
            >
                Imperial (lb/ft)
            </button>
        </div>
        
        <div className="space-y-4">
            <h3 className="font-bold text-slate-900 border-b pb-2">Measurements</h3>
            <div className="grid grid-cols-2 gap-5">
            <Input 
                label={units === 'metric' ? "Weight (kg)" : "Weight (lbs)"}
                value={obs.weight} 
                onChange={(e) => setObs({...obs, weight: e.target.value})} 
                type="number"
            />
            <Input 
                label={units === 'metric' ? "Height (cm)" : "Height (ft/in)"}
                value={obs.height} 
                onChange={(e) => setObs({...obs, height: e.target.value})} 
                type="text"
                placeholder={units === 'metric' ? "170" : "5'9\""}
            />
            </div>
        </div>

        <div className="space-y-4">
            <h3 className="font-bold text-slate-900 border-b pb-2">Vitals</h3>
            <div className="grid grid-cols-2 gap-5">
            <Input 
                label="Blood Pressure" 
                placeholder="120/80"
                value={obs.bp} 
                onChange={(e) => setObs({...obs, bp: e.target.value})} 
            />
            <Input 
                label="Pulse (bpm)" 
                value={obs.pulse} 
                onChange={(e) => setObs({...obs, pulse: e.target.value})} 
                type="number"
            />
            </div>
        </div>
        
        <div className="pt-6">
          <Button onClick={() => context.navigate(ScreenName.CARE_PLAN_MENU)}>Save Observations</Button>
        </div>
      </div>
    </div>
  );
};