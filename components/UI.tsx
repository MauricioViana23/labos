import React from 'react';

// Use React.FC to properly handle children and standard props like key in JSX
export const Card: React.FC<{ children?: React.ReactNode; className?: string }> = ({ children, className = "" }) => (
  <div className={`bg-white rounded-xl shadow-sm border border-slate-200 p-6 ${className}`}>
    {children}
  </div>
);

export const Badge: React.FC<{ children?: React.ReactNode; variant?: 'default' | 'danger' | 'warning' | 'success' | 'outline' | 'info' }> = ({ children, variant = 'default' }) => {
  const styles = {
    default: 'bg-slate-100 text-slate-800',
    danger: 'bg-red-100 text-red-700 font-semibold',
    warning: 'bg-amber-100 text-amber-700 font-semibold',
    success: 'bg-emerald-100 text-emerald-700 font-semibold',
    info: 'bg-blue-100 text-blue-700 font-semibold',
    outline: 'border border-slate-200 text-slate-600',
  };
  return (
    <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium ${styles[variant]}`}>
      {children}
    </span>
  );
};

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger';
  size?: 'default' | 'icon';
}

export const Button: React.FC<ButtonProps> = ({ children, variant = 'primary', className = "", size = "default", ...props }) => {
  const styles = {
    primary: 'bg-blue-600 text-white hover:bg-blue-700',
    secondary: 'bg-slate-800 text-white hover:bg-slate-900',
    outline: 'border border-slate-200 bg-white hover:bg-slate-50 text-slate-700',
    ghost: 'hover:bg-slate-100 text-slate-600',
    danger: 'bg-red-600 text-white hover:bg-red-700',
  };
  
  const sizeStyles: Record<string, string> = {
    default: 'px-4 py-2',
    icon: 'p-2',
  };

  return (
    <button 
      type="button" 
      className={`${sizeStyles[size] || sizeStyles.default} rounded-lg text-sm font-medium transition-colors ${styles[variant]} ${className}`} 
      {...props}
    >
      {children}
    </button>
  );
};

export const Progress = ({ value, className = "" }: { value: number; className?: string }) => (
  <div className={`w-full bg-slate-100 rounded-full h-2.5 overflow-hidden ${className}`}>
    <div 
      className="bg-blue-600 h-full transition-all duration-500 ease-out" 
      style={{ width: `${Math.min(100, Math.max(0, value))}%` }}
    />
  </div>
);

export const TabsList: React.FC<{ children?: React.ReactNode }> = ({ children }) => (
  <div className="flex space-x-1 bg-slate-100 p-1 rounded-lg mb-6 overflow-x-auto">
    {children}
  </div>
);

export const TabTrigger: React.FC<{ active: boolean; onClick: () => void; children?: React.ReactNode }> = ({ active, onClick, children }) => (
  <button
    onClick={onClick}
    className={`px-4 py-2 rounded-md text-sm font-medium whitespace-nowrap transition-all ${
      active ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'
    }`}
  >
    {children}
  </button>
);