import React from 'react';
import { ScreenName, AppContextType } from '../types';
import { Header, Card } from '../components/UIComponents';
import { Phone, ExternalLink, Heart, BookOpen, MessageCircle } from 'lucide-react';

export const ResourcesScreen = ({ context }: { context: AppContextType }) => {
  const ResourceItem = ({ icon: Icon, title, subtitle, color }: any) => (
    <Card className="flex items-center space-x-5 mb-4 hover:shadow-md transition-all group cursor-pointer">
      <div className={`w-14 h-14 rounded-2xl flex items-center justify-center ${color} bg-opacity-10 shrink-0`}>
        <Icon size={28} className={color.replace('bg-', 'text-')} />
      </div>
      <div className="flex-1">
        <h3 className="font-bold text-slate-900 text-lg group-hover:text-[#0192BC] transition-colors">{title}</h3>
        <p className="text-sm text-slate-500 leading-tight mt-1">{subtitle}</p>
      </div>
      <div className="bg-slate-50 p-2 rounded-full group-hover:bg-[#0192BC]/10 transition-colors">
        <ExternalLink size={20} className="text-slate-300 group-hover:text-[#0192BC]" />
      </div>
    </Card>
  );

  return (
    <div className="bg-slate-50 min-h-full pb-20">
      <Header title="Resources" />
      
      <div className="p-4">
        {/* Crisis Section */}
        <div className="bg-rose-50 border border-rose-100 rounded-3xl p-6 mb-8 text-center shadow-sm">
          <div className="w-12 h-12 bg-rose-100 rounded-full flex items-center justify-center mx-auto mb-4 text-rose-500">
             <Phone size={24} />
          </div>
          <h3 className="text-rose-900 font-bold text-xl mb-2">Need help right now?</h3>
          <p className="text-rose-700 text-sm mb-6 max-w-xs mx-auto">If you are in danger or need urgent medical help, please do not wait.</p>
          <a 
            href="tel:111" 
            className="block w-full bg-rose-500 text-white py-4 rounded-xl font-bold shadow-lg shadow-rose-200 hover:bg-rose-600 transition-colors flex items-center justify-center text-lg active:scale-[0.98]"
          >
             Call 111
          </a>
        </div>

        <h3 className="font-bold text-slate-400 uppercase tracking-wider text-sm mb-4 px-1">Support Topics</h3>
        <ResourceItem 
          icon={Heart} 
          title="Coping Strategies" 
          subtitle="Grounding techniques & breathing exercises"
          color="bg-[#0192BC]"
        />
        <ResourceItem 
          icon={MessageCircle} 
          title="Advice for Parents" 
          subtitle="How to support your child effectively"
          color="bg-indigo-500"
        />
        <ResourceItem 
          icon={BookOpen} 
          title="Understand Diagnosis" 
          subtitle="Learn about anxiety & depression"
          color="bg-purple-500"
        />

        <div className="mt-12 text-center border-t border-slate-200 pt-8">
           <p className="font-bold text-slate-400 text-sm">Stepping Stones Clinic &copy; 2023</p>
           <p className="text-xs text-slate-400 mt-1">Version 1.0.2</p>
        </div>
      </div>
    </div>
  );
};