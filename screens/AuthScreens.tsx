import React, { useState } from 'react';
import { ScreenName, AppContextType } from '../types';
import { ALL_SYMPTOMS } from '../constants';
import { Button, Input, Card } from '../components/UIComponents';
import { ShieldCheck, User, Bell, CheckCircle, Baby, Users, Pill } from 'lucide-react';

export const LoginScreen = ({ context }: { context: AppContextType }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = () => {
    if (username && password) {
      context.login(username);
    }
  };

  return (
    <div className="flex flex-col h-full p-8 bg-white">
      <div className="flex-1 flex flex-col justify-center items-center">
        <div className="w-20 h-20 bg-[#0192BC]/10 rounded-3xl flex items-center justify-center mb-8">
          <ShieldCheck size={40} className="text-[#0192BC]" />
        </div>
        <h1 className="text-3xl font-extrabold text-slate-900 mb-2 tracking-tight">Stepping Stones</h1>
        <p className="text-slate-500 text-center mb-10 font-medium">Secure Patient Portal</p>
        
        <div className="w-full space-y-5">
          <Input 
            label="Username" 
            value={username} 
            onChange={(e) => setUsername(e.target.value)} 
            placeholder="Enter your username"
          />
          <Input 
            label="Password" 
            type="password"
            value={password} 
            onChange={(e) => setPassword(e.target.value)} 
            placeholder="Enter your password"
          />
          <div className="flex justify-end">
            <button 
              onClick={() => context.navigate(ScreenName.FORGOT_PASSWORD)}
              className="text-sm text-[#0192BC] font-semibold hover:text-[#017a9e]"
            >
              Forgot Password?
            </button>
          </div>
        </div>
      </div>
      
      <div className="mt-8 space-y-6">
        <Button onClick={handleLogin}>Log In</Button>
        <p className="text-xs text-center text-slate-400 leading-relaxed px-4">
          By logging in, you agree to our <span className="underline cursor-pointer hover:text-slate-600">Terms of Service</span> and <span className="underline cursor-pointer hover:text-slate-600">Privacy Policy</span>.
        </p>
      </div>
    </div>
  );
};

export const ForgotPasswordScreen = ({ navigate }: { navigate: (s: ScreenName) => void }) => (
  <div className="p-8 h-full bg-white flex flex-col">
    <div className="flex-1 pt-12">
      <h1 className="text-2xl font-bold mb-4 text-slate-900">Reset Password</h1>
      <p className="text-slate-500 mb-8 leading-relaxed">
        To ensure account security, please contact the clinic administration directly to request a password reset.
      </p>
      <div className="bg-[#0192BC]/5 border border-[#0192BC]/20 rounded-xl p-5 mb-8">
        <p className="text-sm font-semibold text-[#0192BC] uppercase mb-1">Clinic Help Line</p>
        <p className="text-2xl font-bold text-slate-900">0800 123 4567</p>
      </div>
    </div>
    <Button variant="outline" onClick={() => navigate(ScreenName.LOGIN)}>Back to Login</Button>
  </div>
);

// --- Onboarding Flow ---

export const OnboardingWelcome = ({ navigate }: { navigate: (s: ScreenName) => void }) => (
  <div className="p-8 h-full bg-white flex flex-col items-center justify-center text-center">
    <div className="w-24 h-24 bg-[#0192BC]/10 rounded-full flex items-center justify-center mb-10 animate-pulse">
      <User size={48} className="text-[#0192BC]" />
    </div>
    <h1 className="text-3xl font-bold mb-4 text-slate-900">Welcome to your space</h1>
    <p className="text-slate-500 mb-12 max-w-xs text-lg leading-relaxed">Let's set up your profile so the app works best for you. It will only take a minute.</p>
    <Button onClick={() => navigate(ScreenName.ONBOARDING_USER_TYPE)}>Get Started</Button>
  </div>
);

export const OnboardingUserType = ({ context }: { context: AppContextType }) => {
  const handleSelect = (type: 'patient' | 'parent') => {
    context.updateUser({ userType: type });
    context.navigate(ScreenName.ONBOARDING_PROFILE);
  };

  return (
    <div className="p-6 h-full bg-white flex flex-col">
      <h1 className="text-2xl font-bold mb-2 text-slate-900">Who is using this app?</h1>
      <p className="text-slate-500 mb-8">This helps us tailor the experience for you.</p>
      
      <div className="flex-1 space-y-4">
        <button 
          onClick={() => handleSelect('patient')}
          className="w-full p-6 rounded-2xl border-2 border-slate-100 bg-white hover:border-[#0192BC] hover:bg-[#0192BC]/5 transition-all text-left flex items-center space-x-4 group shadow-sm active:scale-[0.98]"
        >
          <div className="w-14 h-14 bg-slate-50 rounded-full flex items-center justify-center text-slate-400 group-hover:bg-[#0192BC]/20 group-hover:text-[#0192BC] transition-colors">
             <Baby size={28} />
          </div>
          <div>
            <span className="block font-bold text-slate-900 text-lg">I am the Patient</span>
            <span className="text-sm text-slate-500 group-hover:text-[#0192BC]">I am using this for myself</span>
          </div>
        </button>

        <button 
          onClick={() => handleSelect('parent')}
          className="w-full p-6 rounded-2xl border-2 border-slate-100 bg-white hover:border-[#0192BC] hover:bg-[#0192BC]/5 transition-all text-left flex items-center space-x-4 group shadow-sm active:scale-[0.98]"
        >
          <div className="w-14 h-14 bg-slate-50 rounded-full flex items-center justify-center text-slate-400 group-hover:bg-[#0192BC]/20 group-hover:text-[#0192BC] transition-colors">
             <Users size={28} />
          </div>
          <div>
            <span className="block font-bold text-slate-900 text-lg">I am a Parent / Carer</span>
            <span className="text-sm text-slate-500 group-hover:text-[#0192BC]">I am helping manage care</span>
          </div>
        </button>
      </div>
    </div>
  );
};

export const OnboardingProfile = ({ context }: { context: AppContextType }) => {
  const [nickname, setNickname] = useState('');
  const [email, setEmail] = useState('');

  const handleNext = () => {
    if (nickname) {
      context.updateUser({ nickname, email });
      context.navigate(ScreenName.ONBOARDING_SYMPTOMS);
    }
  };

  return (
    <div className="p-6 h-full bg-white flex flex-col">
      <h1 className="text-2xl font-bold mb-2 text-slate-900">About You</h1>
      <p className="text-slate-500 mb-8">How should we address you?</p>
      
      <div className="space-y-6 flex-1">
        <Input 
          label="Preferred Name / Nickname" 
          value={nickname} 
          onChange={(e) => setNickname(e.target.value)}
          placeholder="e.g. Alex"
        />
        <Input 
          label="Email Address (Optional)" 
          type="email"
          value={email} 
          onChange={(e) => setEmail(e.target.value)}
          placeholder="name@example.com"
        />
      </div>
      
      <Button onClick={handleNext} disabled={!nickname}>Next Step</Button>
    </div>
  );
};

export const OnboardingSymptoms = ({ context }: { context: AppContextType }) => {
  const [selected, setSelected] = useState<string[]>(context.user?.trackedSymptoms || []);

  const toggle = (s: string) => {
    if (selected.includes(s)) setSelected(selected.filter(i => i !== s));
    else setSelected([...selected, s]);
  };

  const handleNext = () => {
    context.updateUser({ trackedSymptoms: selected });
    context.navigate(ScreenName.ONBOARDING_TREATMENT);
  };

  return (
    <div className="p-6 h-full bg-white flex flex-col">
      <h1 className="text-2xl font-bold mb-2 text-slate-900">Track what matters</h1>
      <p className="text-slate-500 mb-6">Select the symptoms you want to track daily.</p>
      
      <div className="flex-1 grid grid-cols-2 gap-3 content-start overflow-y-auto pb-4 pr-1">
        {ALL_SYMPTOMS.map(sym => (
          <button
            key={sym}
            onClick={() => toggle(sym)}
            className={`p-4 rounded-2xl border-2 text-left transition-all duration-200 ${
              selected.includes(sym) 
                ? 'border-[#0192BC] bg-[#0192BC]/5 text-[#0192BC] shadow-md' 
                : 'border-slate-100 bg-white text-slate-600 hover:border-slate-200'
            }`}
          >
            <div className="flex justify-between items-start">
              <span className="font-bold">{sym}</span>
              {selected.includes(sym) && <CheckCircle size={18} className="text-[#0192BC]" />}
            </div>
          </button>
        ))}
      </div>
      
      <div className="pt-4">
        <Button onClick={handleNext} disabled={selected.length === 0}>Next Step</Button>
      </div>
    </div>
  );
};

export const OnboardingTreatment = ({ context }: { context: AppContextType }) => {
  const [hasMeds, setHasMeds] = useState<boolean | null>(null);

  const handleNext = () => {
    if (hasMeds) {
      // Logic for adding meds flow
    }
    context.navigate(ScreenName.ONBOARDING_NOTIFICATIONS);
  };

  return (
    <div className="p-6 h-full bg-white flex flex-col">
      <div className="flex-1 flex flex-col items-center justify-center text-center">
        <div className="w-20 h-20 bg-[#0192BC]/10 rounded-full flex items-center justify-center mb-8">
          <Pill size={40} className="text-[#0192BC]" />
        </div>
        <h1 className="text-2xl font-bold mb-4 text-slate-900">Medication</h1>
        <p className="text-slate-500 mb-8 max-w-xs">Do you want to set up medication tracking for reminders?</p>
        
        <div className="w-full space-y-3">
            <Button onClick={() => { setHasMeds(true); handleNext(); }}>Yes, Add Medications</Button>
            <Button variant="secondary" onClick={() => { setHasMeds(false); handleNext(); }}>No, Skip This</Button>
        </div>
      </div>
    </div>
  );
};

export const OnboardingNotifications = ({ context }: { context: AppContextType }) => {
  const handleFinish = () => {
    context.updateUser({ isFirstLogin: false });
    context.navigate(ScreenName.HOME);
  };

  return (
    <div className="p-6 h-full bg-white flex flex-col">
      <div className="flex-1 flex flex-col items-center justify-center text-center">
        <div className="w-20 h-20 bg-[#0192BC]/10 rounded-full flex items-center justify-center mb-8">
          <Bell size={40} className="text-[#0192BC]" />
        </div>
        <h1 className="text-2xl font-bold mb-4 text-slate-900">Stay on track</h1>
        <p className="text-slate-500 mb-8 max-w-xs">Would you like to turn on notifications for daily check-ins?</p>
        
        <div className="w-full space-y-3">
            <Button onClick={handleFinish}>Yes, Enable Notifications</Button>
            <Button variant="secondary" onClick={handleFinish}>Maybe Later</Button>
        </div>
      </div>
    </div>
  );
};