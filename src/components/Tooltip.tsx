import React, { useState } from 'react';
import { HelpCircle } from 'lucide-react';

interface TooltipProps {
  text: string;
  title?: string;
  children?: React.ReactNode;
}

export default function Tooltip({ text, title, children }: TooltipProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="relative inline-block">
      <div
        className="inline-flex items-center gap-1 cursor-pointer select-none group"
        onMouseEnter={() => setIsOpen(true)}
        onMouseLeave={() => setIsOpen(false)}
        onClick={() => setIsOpen(!isOpen)}
        aria-haspopup="true"
      >
        {children ? (
          <span className="border-b border-dotted border-blue-400 hover:text-blue-600 transition-colors">
            {children}
          </span>
        ) : (
          <HelpCircle size={15} className="text-slate-400 hover:text-blue-500 transition-colors" />
        )}
      </div>

      {isOpen && (
        <div className="absolute z-50 bottom-full left-1/2 -translate-x-1/2 mb-2 w-72 p-3 bg-slate-900 text-white text-xs rounded-xl shadow-xl border border-slate-700/50 animate-in fade-in slide-in-from-bottom-1 duration-150">
          <div className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-slate-900" />
          {title && (
            <p className="font-bold text-sky-400 mb-1 flex items-center gap-1">
              ✨ {title}
            </p>
          )}
          <p className="leading-relaxed font-sans text-slate-200">{text}</p>
          <p className="text-[10px] text-slate-400 mt-1.5 border-t border-slate-800 pt-1">
            * 텍스버디 쉬운 용어 사전
          </p>
        </div>
      )}
    </div>
  );
}
