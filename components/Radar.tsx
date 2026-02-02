import React from 'react';

export const Radar: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center my-8 h-[180px]">
      <div className="relative w-[140px] h-[140px] rounded-full overflow-hidden border-2 border-danger shadow-[0_0_30px_rgba(255,0,0,0.2)] bg-black">
        {/* Grid lines for aesthetic */}
        <div className="absolute inset-0 border border-danger/20 rounded-full scale-50"></div>
        <div className="absolute inset-0 border border-danger/10 rounded-full scale-75"></div>
        
        {/* The scanning line */}
        <div className="absolute w-full h-[3px] bg-danger shadow-[0_0_15px_#ff0000] animate-scan-fast"></div>
      </div>
      <div className="mt-4 text-danger font-amiri text-xl animate-pulse">جاري الفحص الدقيق...</div>
    </div>
  );
};