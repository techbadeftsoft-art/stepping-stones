import React from 'react';
import { ChevronLeft } from 'lucide-react';

interface ButtonProps {
  children?: React.ReactNode;
  onClick?: () => void;
  variant?: 'primary' | 'secondary' | 'outline' | 'danger';
  className?: string;
  disabled?: boolean;
}

export const Button: React.FC<ButtonProps> = ({ 
  children, 
  onClick, 
  variant = 'primary', 
  className = '',
  disabled = false
}) => {
  const baseStyle = "w-full py-4 rounded-xl font-bold text-base transition-all duration-200 active:scale-[0.98] flex items-center justify-center";
  
  const variants = {
    primary: "bg-[#0192BC] text-white shadow-lg shadow-[#0192BC]/25 hover:bg-[#017a9e] disabled:bg-[#0192BC]/50 disabled:shadow-none",
    secondary: "bg-[#0192BC]/10 text-[#0192BC] hover:bg-[#0192BC]/20 disabled:bg-slate-100 disabled:text-slate-400",
    outline: "border-2 border-slate-200 text-slate-600 hover:border-[#0192BC] hover:text-[#0192BC] bg-transparent",
    danger: "bg-red-50 text-red-600 border border-red-100 hover:bg-red-100"
  };

  return (
    <button 
      onClick={onClick} 
      disabled={disabled}
      className={`${baseStyle} ${variants[variant]} ${className}`}
    >
      {children}
    </button>
  );
};

interface InputProps {
  label?: string;
  type?: string;
  placeholder?: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  className?: string;
}

export const Input: React.FC<InputProps> = ({ 
  label, 
  type = "text", 
  placeholder, 
  value, 
  onChange,
  className = ""
}) => (
  <div className={`w-full ${className}`}>
    {label && <label className="block text-sm font-semibold text-slate-700 mb-2 ml-1">{label}</label>}
    <input
      type={type}
      className="w-full px-4 py-4 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#0192BC]/20 focus:border-[#0192BC] transition-all placeholder:text-slate-400 font-medium"
      placeholder={placeholder}
      value={value}
      onChange={onChange}
    />
  </div>
);

interface CardProps {
  children?: React.ReactNode;
  className?: string;
  onClick?: () => void;
}

export const Card: React.FC<CardProps> = ({ children, className = "", onClick }) => (
  <div onClick={onClick} className={`bg-white rounded-2xl p-5 shadow-sm border border-slate-100 ${onClick ? 'cursor-pointer active:bg-slate-50 hover:border-[#0192BC]/30 transition-colors' : ''} ${className}`}>
    {children}
  </div>
);

interface HeaderProps {
  title: string;
  onBack?: () => void;
  rightAction?: React.ReactNode;
}

export const Header: React.FC<HeaderProps> = ({ title, onBack, rightAction }) => (
  <div className="flex items-center justify-between p-4 bg-white sticky top-0 z-10 border-b border-slate-50/50 backdrop-blur-sm bg-white/90">
    <div className="flex items-center">
      {onBack && (
        <button onClick={onBack} className="p-2 -ml-2 mr-2 text-slate-500 hover:bg-slate-50 hover:text-[#0192BC] rounded-full transition-colors">
          <ChevronLeft size={24} />
        </button>
      )}
      <h1 className="text-xl font-bold text-slate-900">{title}</h1>
    </div>
    {rightAction && <div>{rightAction}</div>}
  </div>
);