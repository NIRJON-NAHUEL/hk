
import React from 'react';
import { PopupData } from '../types';

interface PopupProps {
  data: PopupData;
  onClose: (id: string) => void;
}

const Popup: React.FC<PopupProps> = ({ data, onClose }) => {
  const colors = {
    warning: 'border-yellow-500 bg-yellow-950 text-yellow-400',
    danger: 'border-red-600 bg-red-950 text-red-500',
    info: 'border-blue-500 bg-blue-950 text-blue-400',
  };

  return (
    <div
      className={`fixed z-[100] border-2 shadow-[0_0_20px_rgba(0,0,0,0.8)] p-4 w-72 md:w-80 cursor-default animate-pulse ${colors[data.type]}`}
      style={{ top: `${data.y}%`, left: `${data.x}%` }}
    >
      <div className="flex justify-between items-center mb-2 border-b border-current pb-1">
        <span className="font-bold uppercase text-xs tracking-widest">{data.title}</span>
        <button onClick={() => onClose(data.id)} className="hover:opacity-70 font-bold">×</button>
      </div>
      <p className="text-sm font-mono leading-tight">{data.message}</p>
      <div className="mt-4 flex items-center gap-2">
        <div className="h-2 flex-1 bg-black/40 border border-current overflow-hidden">
          <div className="h-full bg-current w-3/4 animate-[shimmer_2s_infinite]"></div>
        </div>
        <span className="text-[10px]">75%</span>
      </div>
      <style>{`
        @keyframes shimmer {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }
      `}</style>
    </div>
  );
};

export default Popup;
