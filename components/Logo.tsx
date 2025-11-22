import React from 'react';

interface LogoProps {
  className?: string;
  textColor?: string;
}

const Logo: React.FC<LogoProps> = ({ className = "h-8", textColor = "text-slate-900" }) => {
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="h-full w-auto">
        {/* 
          Probetek Logo:
          - Left Vertical: Orange
          - Right Vertical: Teal
          - Diagonal: Red
          Forms a stylized 'N' shape.
        */}
        <path d="M25 15 V 85" stroke="#F59E0B" strokeWidth="12" strokeLinecap="round" />
        <path d="M75 15 V 85" stroke="#10B981" strokeWidth="12" strokeLinecap="round" />
        <path d="M25 15 L 75 85" stroke="#EF4444" strokeWidth="12" strokeLinecap="round" />
      </svg>
      <span className={`font-bold text-xl tracking-widest uppercase ${textColor}`}>
        Probetek
      </span>
    </div>
  );
};

export default Logo;