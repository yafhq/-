import React, { useEffect, useState } from 'react';
import { AnalysisResult } from '../types';

interface ResultProps {
  result: AnalysisResult;
  onRetry: () => void;
}

export const Result: React.FC<ResultProps> = ({ result, onRetry }) => {
  const [animatedScore, setAnimatedScore] = useState(0);

  useEffect(() => {
    let start = 0;
    const end = result.score;
    const duration = 1000;
    const increment = end / (duration / 16);

    const timer = setInterval(() => {
      start += increment;
      if (start >= end) {
        setAnimatedScore(end);
        clearInterval(timer);
      } else {
        setAnimatedScore(Math.floor(start));
      }
    }, 16);

    return () => clearInterval(timer);
  }, [result.score]);

  // Calculate stroke dash offset for the circle
  const radius = 45;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (animatedScore / 100) * circumference;

  return (
    <div className="animate-fade-in-up mt-6">
      {/* Score Ring */}
      <div className="relative w-[120px] h-[120px] mx-auto mb-6">
        <svg className="w-full h-full -rotate-90">
          <circle
            cx="60"
            cy="60"
            r={radius}
            className="fill-none stroke-[#222] stroke-[6]"
          />
          <circle
            cx="60"
            cy="60"
            r={radius}
            className="fill-none stroke-danger stroke-[6] transition-all duration-1000 ease-out"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
          />
        </svg>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-3xl font-amiri font-bold text-danger">
          {animatedScore}
        </div>
      </div>

      <div className="text-center mb-8">
        <h2 className="text-3xl font-amiri font-bold text-danger drop-shadow-[0_0_10px_rgba(255,0,0,0.4)] mb-2">
          {result.verdict}
        </h2>
      </div>

      {/* Harsh Quote Box */}
      <div className="relative bg-gradient-to-br from-[#1a0505] to-black border-r-4 border-danger p-6 rounded-lg shadow-lg mb-8 text-right">
        <span className="absolute -top-6 left-2 text-6xl text-blood opacity-30 font-serif">❝</span>
        <p className="font-amiri text-xl leading-8 text-[#ffcfcf] relative z-10">
          {result.roast}
        </p>
      </div>

      {/* Criteria List */}
      <div className="space-y-3 mb-8 text-right">
        {result.criteria.map((item, idx) => (
          <div key={idx} className="bg-[#0f0f0f] p-3 rounded-md border-b border-[#333] flex items-center justify-between group hover:bg-[#1a1a1a] transition-colors">
             <span className="font-mono font-bold text-danger text-lg">{item.score}/10</span>
             <span className="text-gray-400 font-tajawal text-sm">{item.name}</span>
          </div>
        ))}
      </div>

      <button
        onClick={onRetry}
        className="w-full py-4 bg-danger text-black font-tajawal font-bold text-lg rounded-xl hover:bg-white hover:shadow-[0_0_20px_rgba(255,255,255,0.8)] transition-all duration-300 uppercase tracking-widest"
      >
        تجرأ وحاول مجدداً
      </button>
    </div>
  );
};