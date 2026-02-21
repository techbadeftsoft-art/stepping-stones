import React, { useState } from 'react';
import { ScreenName, AppContextType } from '../types';
import { Button, Header, Card } from '../components/UIComponents';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, BarChart, Bar, Cell } from 'recharts';
import { ListFilter, Frown, Meh, Smile, Flame, Zap, Moon, CloudRain, AlertTriangle, Activity, Trophy, Pill } from 'lucide-react';

// Configuration for symptom visuals to match the screenshot design
const SYMPTOM_CONFIG: Record<string, { icon: any, leftLabel: string, rightLabel: string, thumbColor: string }> = {
  'General Mood': { 
    icon: Smile, 
    leftLabel: 'Low', 
    rightLabel: 'High', 
    thumbColor: '#0192BC' 
  },
  'Anxiety': { 
    icon: AlertTriangle, 
    leftLabel: 'Calm', 
    rightLabel: 'Anxious', 
    thumbColor: '#A855F7' // Purple
  }, 
  'Irritability': { 
    icon: Flame, 
    leftLabel: 'Patient', 
    rightLabel: 'Frustrated', 
    thumbColor: '#F97316' // Orange
  },
  'Focus': { 
    icon: Zap, 
    leftLabel: 'Distracted', 
    rightLabel: 'Sharp', 
    thumbColor: '#3B82F6' // Blue
  },
  'Focus & Concentration': { 
    icon: Zap, 
    leftLabel: 'Distracted', 
    rightLabel: 'Sharp', 
    thumbColor: '#3B82F6' // Blue
  },
  'Sleep Quality': { 
    icon: Moon, 
    leftLabel: 'Poor', 
    rightLabel: 'Rested', 
    thumbColor: '#6366f1' // Indigo
  },
  'Low Mood': { 
    icon: CloudRain, 
    leftLabel: 'Happy', 
    rightLabel: 'Sad', 
    thumbColor: '#64748b' // Slate
  },
  'default': { 
    icon: Activity, 
    leftLabel: 'Low', 
    rightLabel: 'High', 
    thumbColor: '#0192BC' 
  }
};

export const SymptomLogScreen = ({ context }: { context: AppContextType }) => {
  // Ensure General Mood is included in the state, plus any user-tracked symptoms
  const initialSymptoms = { 
    'General Mood': 5, 
    ...Object.fromEntries(context.user?.trackedSymptoms.map(s => [s, 5]) || []) 
  };
  
  const [scores, setScores] = useState<Record<string, number>>(initialSymptoms);
  const [note, setNote] = useState('');
  const [sideEffects, setSideEffects] = useState('');
  const [dailyGoalStatus, setDailyGoalStatus] = useState<'Yes' | 'Partially' | 'No' | undefined>(undefined);

  const handleSave = () => {
    context.addSymptomLog({
      id: Date.now().toString(),
      date: new Date().toISOString(),
      symptoms: scores,
      note,
      sideEffects,
      dailyGoalStatus
    });
    context.navigate(ScreenName.HOME);
  };

  const getSymptomConfig = (name: string) => {
    if (name.includes('Focus')) return SYMPTOM_CONFIG['Focus'];
    if (name.includes('Anxiety')) return SYMPTOM_CONFIG['Anxiety'];
    return SYMPTOM_CONFIG[name] || SYMPTOM_CONFIG['default'];
  };

  // Renderer for the main General Mood card (Hero)
  const renderMoodHero = (score: number, onChange: (val: number) => void) => {
    const getFace = (s: number) => {
       if (s <= 3) return <Frown size={64} strokeWidth={1.5} className="text-[#EAB308]" />; // Yellow
       if (s <= 7) return <Meh size={64} strokeWidth={1.5} className="text-[#EAB308]" />;
       return <Smile size={64} strokeWidth={1.5} className="text-[#EAB308]" />;
    };

    return (
      <div className="bg-white rounded-[32px] p-8 shadow-sm border border-slate-100 mb-6 text-center">
        <h2 className="text-lg font-bold text-slate-700 mb-6">General Mood: {score}/10</h2>
        
        <div className="flex justify-center mb-8">
            <div className="w-24 h-24 bg-yellow-50 rounded-full flex items-center justify-center border-[6px] border-white shadow-sm">
                {getFace(score)}
            </div>
        </div>

        <div className="relative h-2.5 bg-blue-50 rounded-full mb-8">
           {/* Track fill */}
           <div 
              className="absolute h-full rounded-full bg-blue-100" 
              style={{ width: `${score * 10}%` }}
           ></div>
           
           {/* Input */}
           <input 
              type="range" min="0" max="10" value={score}
              onChange={(e) => onChange(parseInt(e.target.value))}
              className="absolute w-full h-full opacity-0 cursor-pointer z-10 top-0 left-0"
           />
           
           {/* Thumb */}
           <div 
              className="absolute w-7 h-7 rounded-full shadow-md top-1/2 transform -translate-y-1/2 -translate-x-1/2 pointer-events-none border-[3px] border-white transition-all duration-75 ease-out"
              style={{
                  left: `${score * 10}%`,
                  backgroundColor: '#0192BC' // Brand Blue
              }}
           ></div>
        </div>

        <div className="flex justify-between text-xs font-bold text-slate-300 uppercase tracking-widest px-1">
          <span>Low</span>
          <span>Steady</span>
          <span>High</span>
        </div>
      </div>
    );
  };

  // Renderer for other symptom cards
  const renderSymptomCard = (name: string, score: number, onChange: (val: number) => void) => {
    const config = getSymptomConfig(name);
    const Icon = config.icon;

    return (
      <div key={name} className="bg-white rounded-[24px] p-5 shadow-sm border border-slate-100 mb-4">
        <div className="flex justify-between items-center mb-6">
          <div className="flex items-center space-x-3">
             <Icon size={20} style={{ color: config.thumbColor }} />
             <span className="font-bold text-slate-700 text-[15px]">{name}</span>
          </div>
          <span className="text-sm font-medium text-slate-400">{score}/10</span>
        </div>

        <div className="relative h-2 bg-slate-100 rounded-full mb-6 mx-1">
           {/* Track fill opacity */}
           <div 
              className="absolute h-full rounded-full opacity-20" 
              style={{
                width: `${score * 10}%`,
                backgroundColor: config.thumbColor
              }}
           ></div>
           
           {/* Input */}
           <input 
              type="range" min="0" max="10" value={score}
              onChange={(e) => onChange(parseInt(e.target.value))}
              className="absolute w-full h-full opacity-0 cursor-pointer z-10 top-0 left-0"
           />
           
           {/* Thumb */}
           <div 
              className="absolute w-5 h-5 rounded-full shadow-md top-1/2 transform -translate-y-1/2 -translate-x-1/2 pointer-events-none border-2 border-white transition-all duration-75 ease-out"
              style={{
                  left: `${score * 10}%`,
                  backgroundColor: config.thumbColor
              }}
           ></div>
        </div>

        <div className="flex justify-between text-[10px] font-bold text-slate-400 uppercase tracking-wider">
          <span>{config.leftLabel}</span>
          <span>{config.rightLabel}</span>
        </div>
      </div>
    );
  };

  const otherSymptoms = Object.keys(scores).filter(k => k !== 'General Mood');

  return (
    <div className="bg-[#F8FAFC] min-h-full flex flex-col pb-6">
      <Header title="Daily Check-in" onBack={() => context.navigate(ScreenName.HOME)} />
      
      <div className="p-5">
        <p className="text-slate-400 text-xs text-center mb-6 font-medium">Tracking your progress helps your care team.</p>

        {/* Hero General Mood */}
        {renderMoodHero(scores['General Mood'], (val) => setScores({...scores, 'General Mood': val}))}

        {/* Other Symptoms */}
        {otherSymptoms.map(sym => renderSymptomCard(sym, scores[sym], (val) => setScores({...scores, [sym]: val})))}

        {/* Goals Accomplishment */}
        <div className="bg-white p-5 rounded-[24px] shadow-sm border border-slate-100 mb-4">
           <div className="flex items-center space-x-2 mb-4">
              <Trophy size={20} className="text-amber-500" />
              <span className="font-bold text-slate-700 text-[15px]">Goals Accomplished Today?</span>
           </div>
           <div className="flex space-x-2">
              {['Yes', 'Partially', 'No'].map((status) => (
                <button
                  key={status}
                  onClick={() => setDailyGoalStatus(status as any)}
                  className={`flex-1 py-3 rounded-xl text-sm font-bold border-2 transition-all ${
                    dailyGoalStatus === status 
                      ? 'border-[#0192BC] bg-[#0192BC] text-white' 
                      : 'border-slate-100 bg-slate-50 text-slate-500 hover:bg-slate-100'
                  }`}
                >
                  {status}
                </button>
              ))}
           </div>
        </div>

        {/* Side Effects */}
        <div className="bg-white p-5 rounded-[24px] shadow-sm border border-slate-100 mb-4">
           <div className="flex items-center space-x-2 mb-3">
              <Pill size={20} className="text-rose-500" />
              <span className="font-bold text-slate-700 text-[15px]">Side Effects</span>
           </div>
           <textarea 
            className="w-full p-4 rounded-xl bg-slate-50 border border-slate-100 focus:ring-2 focus:ring-[#0192BC]/20 focus:border-[#0192BC] outline-none text-sm min-h-[80px] text-slate-700 placeholder:text-slate-400 font-medium"
            rows={2}
            placeholder="Any medication side effects? e.g. Headache, Nausea..."
            value={sideEffects}
            onChange={(e) => setSideEffects(e.target.value)}
          />
        </div>

        {/* Notes */}
        <div className="bg-white p-5 rounded-[24px] shadow-sm border border-slate-100 mt-2 mb-6">
          <label className="block text-sm font-bold text-slate-700 mb-3">Other Notes</label>
          <textarea 
            className="w-full p-4 rounded-xl bg-slate-50 border border-slate-100 focus:ring-2 focus:ring-[#0192BC]/20 focus:border-[#0192BC] outline-none text-sm min-h-[80px] text-slate-700 placeholder:text-slate-400 font-medium"
            rows={2}
            placeholder="Triggers, sleep notes, or small wins..."
            value={note}
            onChange={(e) => setNote(e.target.value)}
          />
        </div>

        <Button onClick={handleSave}>Save Check-in</Button>
      </div>
    </div>
  );
};

export const HistoryScreen = ({ context }: { context: AppContextType }) => {
  const { symptomLogs, user } = context;
  const [activeMetric, setActiveMetric] = useState(user?.trackedSymptoms[0] || 'Anxiety');
  const [viewMode, setViewMode] = useState<'symptoms' | 'goals'>('symptoms');

  // Format data for chart
  const data = symptomLogs.slice(-7).map(log => {
    let goalScore = 0;
    if (log.dailyGoalStatus === 'Yes') goalScore = 100;
    if (log.dailyGoalStatus === 'Partially') goalScore = 50;
    
    return {
      name: new Date(log.date).toLocaleDateString('en-GB', { weekday: 'short' }),
      score: log.symptoms[activeMetric] || 0,
      goalScore: goalScore,
      goalStatus: log.dailyGoalStatus
    };
  });

  return (
    <div className="bg-white min-h-full flex flex-col">
      <Header title="Your History" />
      
      <div className="p-4 flex-1">
        {/* View Switcher */}
        <div className="flex bg-slate-100 p-1 rounded-xl mb-6">
            <button 
                onClick={() => setViewMode('symptoms')}
                className={`flex-1 py-2 rounded-lg text-sm font-bold transition-all ${viewMode === 'symptoms' ? 'bg-white shadow-sm text-[#0192BC]' : 'text-slate-400'}`}
            >
                Symptoms
            </button>
            <button 
                onClick={() => setViewMode('goals')}
                className={`flex-1 py-2 rounded-lg text-sm font-bold transition-all ${viewMode === 'goals' ? 'bg-white shadow-sm text-[#0192BC]' : 'text-slate-400'}`}
            >
                Goals
            </button>
        </div>

        {viewMode === 'symptoms' ? (
            <>
                {/* Metric Switcher */}
                <div className="flex overflow-x-auto space-x-2 mb-6 pb-2 no-scrollbar">
                {user?.trackedSymptoms.map(sym => (
                    <button
                    key={sym}
                    onClick={() => setActiveMetric(sym)}
                    className={`px-4 py-2 rounded-full text-sm font-bold whitespace-nowrap transition-all duration-200 ${
                        activeMetric === sym 
                        ? 'bg-[#0192BC] text-white shadow-md shadow-[#0192BC]/20' 
                        : 'bg-slate-100 text-slate-500 hover:bg-slate-200'
                    }`}
                    >
                    {sym}
                    </button>
                ))}
                </div>

                {/* Symptom Chart */}
                <Card className="h-72 mb-8 pt-6 pr-4 shadow-md border-slate-100">
                <div className="flex justify-between items-center px-2 mb-4">
                    <h3 className="text-sm font-bold text-slate-700">7 Day Trend</h3>
                    <span className="text-xs font-semibold text-[#0192BC] bg-[#0192BC]/10 px-2 py-1 rounded-md">Severity</span>
                </div>
                
                <ResponsiveContainer width="100%" height="80%">
                    <LineChart data={data}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                    <XAxis dataKey="name" stroke="#94a3b8" fontSize={11} tickLine={false} axisLine={false} dy={10} />
                    <YAxis domain={[0, 10]} stroke="#94a3b8" fontSize={11} tickLine={false} axisLine={false} />
                    <Tooltip 
                        contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)', fontWeight: 'bold' }}
                        cursor={{ stroke: '#0192BC', strokeWidth: 1, strokeDasharray: '4 4' }}
                    />
                    <Line 
                        type="monotone" 
                        dataKey="score" 
                        stroke="#0192BC" 
                        strokeWidth={3} 
                        dot={{ fill: '#white', stroke: '#0192BC', strokeWidth: 3, r: 4 }} 
                        activeDot={{ r: 7, fill: '#0192BC', stroke: '#fff', strokeWidth: 2 }} 
                    />
                    </LineChart>
                </ResponsiveContainer>
                </Card>
            </>
        ) : (
            <>
               {/* Goals Chart */}
                <Card className="h-72 mb-8 pt-6 pr-4 shadow-md border-slate-100">
                <div className="flex justify-between items-center px-2 mb-4">
                    <h3 className="text-sm font-bold text-slate-700">Daily Accomplishment</h3>
                    <span className="text-xs font-semibold text-emerald-600 bg-emerald-50 px-2 py-1 rounded-md">Success %</span>
                </div>
                
                <ResponsiveContainer width="100%" height="80%">
                    <BarChart data={data}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                        <XAxis dataKey="name" stroke="#94a3b8" fontSize={11} tickLine={false} axisLine={false} dy={10} />
                        <YAxis domain={[0, 100]} stroke="#94a3b8" fontSize={11} tickLine={false} axisLine={false} />
                        <Tooltip 
                           cursor={{fill: '#f8fafc'}}
                           content={({ active, payload }) => {
                                if (active && payload && payload.length) {
                                return (
                                    <div className="bg-white p-3 border border-slate-100 shadow-xl rounded-xl">
                                    <p className="font-bold text-slate-800">{payload[0].payload.name}</p>
                                    <p className="text-emerald-600 font-medium text-sm">Status: {payload[0].payload.goalStatus || 'Not Logged'}</p>
                                    </div>
                                );
                                }
                                return null;
                            }}
                        />
                        <Bar dataKey="goalScore" radius={[4, 4, 0, 0]}>
                            {data.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={entry.goalScore === 100 ? '#10b981' : entry.goalScore === 50 ? '#f59e0b' : '#ef4444'} />
                            ))}
                        </Bar>
                    </BarChart>
                </ResponsiveContainer>
                </Card>
            </>
        )}

        {/* Recent Notes */}
        <h3 className="text-lg font-bold mb-4 flex items-center text-slate-900">
          <ListFilter size={20} className="mr-2 text-[#0192BC]" />
          Recent Log Details
        </h3>
        <div className="space-y-3">
          {symptomLogs.slice().reverse().filter(l => l.note || l.sideEffects).length === 0 && (
            <p className="text-slate-400 text-center italic py-4">No notes recorded yet.</p>
          )}
          {symptomLogs.slice().reverse().slice(0, 5).map(log => (
            <div key={log.id} className="bg-slate-50 p-4 rounded-xl border border-slate-100">
               <div className="flex justify-between items-center mb-2">
                 <div className="text-xs font-bold text-[#0192BC]">{new Date(log.date).toLocaleDateString(undefined, { weekday: 'long', month: 'short', day: 'numeric' })}</div>
                 {log.dailyGoalStatus && (
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${log.dailyGoalStatus === 'Yes' ? 'bg-emerald-100 text-emerald-700' : 'bg-orange-100 text-orange-700'}`}>
                        Goal: {log.dailyGoalStatus}
                    </span>
                 )}
               </div>
               {log.note && <p className="text-slate-700 text-sm leading-relaxed mb-1"><span className="font-semibold">Note:</span> {log.note}</p>}
               {log.sideEffects && <p className="text-rose-700 text-sm leading-relaxed"><span className="font-semibold">Side Effects:</span> {log.sideEffects}</p>}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};