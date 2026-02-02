import React, { useState, useRef } from 'react';
import { AppState, Gender, AnalysisResult } from './types';
import { analyzeOutfit } from './services/geminiService';
import { Radar } from './components/Radar';
import { Result } from './components/Result';

const App: React.FC = () => {
  const [gender, setGender] = useState<Gender>(Gender.MALE);
  const [appState, setAppState] = useState<AppState>(AppState.IDLE);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setPreviewUrl(url);
      setAppState(AppState.ANALYZING);
      
      // Trigger Analysis
      analyzeOutfit(file, gender)
        .then((data) => {
          setResult(data);
          setAppState(AppState.RESULT);
        })
        .catch((err) => {
          console.error(err);
          setAppState(AppState.ERROR);
        });
    }
  };

  const handleUploadClick = () => {
    fileInputRef.current?.click();
  };

  const handleRetry = () => {
    setAppState(AppState.IDLE);
    setPreviewUrl(null);
    setResult(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  return (
    <div className="min-h-screen bg-darkbg text-gray-200 font-tajawal p-5 flex items-center justify-center">
      <div className="w-full max-w-[500px] bg-cardbg p-6 sm:p-8 rounded-[20px] shadow-[0_0_60px_rgba(138,3,3,0.2)] border border-[#333] relative overflow-hidden">
        
        {/* Header */}
        <div className="text-center mb-6">
          <h1 className="font-amiri font-bold text-4xl text-danger mb-2 drop-shadow-[0_0_10px_rgba(255,0,0,0.5)]">
            <i className="fas fa-skull-crossbones mr-3"></i>
            جلاد الموضة
          </h1>
          <p className="text-gray-500 italic text-sm">النظام لا يجامل... استعد للصدمة</p>
        </div>

        {/* Gender Selection - Only show in IDLE state */}
        {appState === AppState.IDLE && (
          <div className="flex justify-center gap-4 mb-8">
            <button
              onClick={() => setGender(Gender.MALE)}
              className={`flex-1 py-3 px-6 rounded-xl border border-[#333] transition-all font-bold flex items-center justify-center gap-2
                ${gender === Gender.MALE 
                  ? 'bg-blood border-danger text-white shadow-[0_0_15px_rgba(138,3,3,0.6)]' 
                  : 'bg-[#1f1f1f] text-gray-500 hover:bg-[#252525]'}`}
            >
              <i className="fas fa-male text-lg"></i> رجل
            </button>
            <button
              onClick={() => setGender(Gender.FEMALE)}
              className={`flex-1 py-3 px-6 rounded-xl border border-[#333] transition-all font-bold flex items-center justify-center gap-2
                ${gender === Gender.FEMALE 
                  ? 'bg-blood border-danger text-white shadow-[0_0_15px_rgba(138,3,3,0.6)]' 
                  : 'bg-[#1f1f1f] text-gray-500 hover:bg-[#252525]'}`}
            >
              <i className="fas fa-female text-lg"></i> امرأة
            </button>
          </div>
        )}

        {/* Content Area */}
        <div className="min-h-[300px]">
          
          {/* Upload Area */}
          {appState === AppState.IDLE && (
            <div 
              onClick={handleUploadClick}
              className="border-2 border-dashed border-[#333] bg-[#0f0f0f] rounded-2xl p-10 text-center cursor-pointer transition-all duration-300 hover:border-danger hover:bg-[#1a0505] group"
            >
              <input 
                type="file" 
                ref={fileInputRef} 
                onChange={handleFileSelect} 
                className="hidden" 
                accept="image/*"
              />
              <div className="w-20 h-20 bg-[#1a1a1a] rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                <i className="fas fa-camera text-3xl text-gray-400 group-hover:text-danger"></i>
              </div>
              <p className="text-gray-400 font-medium">اضغط لرفع الصورة</p>
              <p className="text-gray-600 text-xs mt-2">نقبل JPG, PNG (على مسؤوليتك)</p>
            </div>
          )}

          {/* Analyzing State */}
          {appState === AppState.ANALYZING && (
            <div className="animate-fade-in">
              <div className="w-full h-64 rounded-xl overflow-hidden border border-[#333] mb-4 relative">
                 {/* Image with overlay to make it look processed */}
                 {previewUrl && (
                    <img 
                      src={previewUrl} 
                      alt="Analyzing" 
                      className="w-full h-full object-cover grayscale contrast-125 brightness-75" 
                    />
                 )}
                 <div className="absolute inset-0 bg-red-900/10 z-10"></div>
              </div>
              <Radar />
            </div>
          )}

          {/* Result State */}
          {appState === AppState.RESULT && result && (
            <Result result={result} onRetry={handleRetry} />
          )}

           {/* Error State */}
           {appState === AppState.ERROR && (
            <div className="text-center py-10">
              <div className="text-danger text-5xl mb-4"><i className="fas fa-exclamation-triangle"></i></div>
              <h2 className="text-2xl font-bold font-amiri text-white mb-2">خطأ في النظام</h2>
              <p className="text-gray-500 mb-6">يبدو أن ذوقك السيء قد عطل خوادمنا، أو ربما هناك مشكلة في الاتصال.</p>
              <button
                onClick={handleRetry}
                className="px-8 py-3 bg-gray-800 text-white rounded-lg hover:bg-gray-700 transition"
              >
                حاول مجدداً
              </button>
            </div>
          )}
        </div>

      </div>
    </div>
  );
};

export default App;