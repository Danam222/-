
import React, { useState } from 'react';
import { ART_STYLES, CHARACTER_CONCEPTS } from './constants.tsx';
import { ArtStyle, CharacterConcept, Step, GenerationResult } from './types.ts';
import { generateCharacterImage } from './services/geminiService.ts';

const App: React.FC = () => {
  const [step, setStep] = useState<Step>('style');
  const [selectedStyle, setSelectedStyle] = useState<ArtStyle | null>(null);
  const [selectedConcept, setSelectedConcept] = useState<CharacterConcept | null>(null);
  const [description, setDescription] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [result, setResult] = useState<GenerationResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleStyleSelect = (style: ArtStyle) => {
    setSelectedStyle(style);
    setStep('concept');
  };

  const handleConceptSelect = (concept: CharacterConcept) => {
    setSelectedConcept(concept);
    setStep('details');
  };

  const handleGenerate = async () => {
    if (!selectedStyle || !selectedConcept || !description.trim()) return;

    setIsGenerating(true);
    setError(null);
    try {
      const imageUrl = await generateCharacterImage(
        selectedStyle.promptSnippet,
        selectedConcept.promptSnippet,
        description
      );
      setResult({
        imageUrl,
        prompt: description
      });
      setStep('result');
    } catch (err: any) {
      setError("캐릭터를 생성하는 중 오류가 발생했습니다. 다시 시도해 주세요.");
      console.error(err);
    } finally {
      setIsGenerating(false);
    }
  };

  const reset = () => {
    setStep('style');
    setSelectedStyle(null);
    setSelectedConcept(null);
    setDescription('');
    setResult(null);
    setError(null);
  };

  const renderStep = () => {
    switch (step) {
      case 'style':
        return (
          <div className="animate-fadeIn">
            <h2 className="text-2xl font-bold mb-6 text-gray-800 text-center">🎨 어떤 화풍으로 그릴까요?</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {ART_STYLES.map((style) => (
                <button
                  key={style.id}
                  onClick={() => handleStyleSelect(style)}
                  className="group relative overflow-hidden rounded-2xl bg-white shadow-md hover:shadow-xl transition-all duration-300 border-2 border-transparent hover:border-indigo-400 text-left"
                >
                  <img src={style.imageUrl} alt={style.name} className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300" />
                  <div className="p-4">
                    <h3 className="text-lg font-bold text-gray-900">{style.name}</h3>
                    <p className="text-sm text-gray-600 mt-1">{style.description}</p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        );

      case 'concept':
        return (
          <div className="animate-fadeIn">
            <button 
              onClick={() => setStep('style')}
              className="mb-4 text-indigo-600 font-semibold flex items-center gap-2 hover:underline"
            >
              <i className="fa-solid fa-arrow-left"></i> 이전 단계로
            </button>
            <h2 className="text-2xl font-bold mb-6 text-gray-800 text-center">✨ 어떤 컨셉의 캐릭터인가요?</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {CHARACTER_CONCEPTS.map((concept) => (
                <button
                  key={concept.id}
                  onClick={() => handleConceptSelect(concept)}
                  className={`flex flex-col items-center p-6 rounded-2xl transition-all border-2 ${
                    selectedConcept?.id === concept.id 
                    ? 'border-indigo-500 bg-indigo-50' 
                    : 'border-gray-100 bg-white hover:border-indigo-300'
                  }`}
                >
                  <div className="w-16 h-16 bg-indigo-100 rounded-full flex items-center justify-center mb-4">
                    <i className={`fa-solid ${concept.icon} text-2xl text-indigo-600`}></i>
                  </div>
                  <h3 className="text-lg font-bold text-gray-900">{concept.name}</h3>
                  <p className="text-sm text-gray-600 text-center mt-2">{concept.description}</p>
                </button>
              ))}
            </div>
          </div>
        );

      case 'details':
        return (
          <div className="animate-fadeIn max-w-2xl mx-auto">
            <button 
              onClick={() => setStep('concept')}
              className="mb-4 text-indigo-600 font-semibold flex items-center gap-2 hover:underline"
            >
              <i className="fa-solid fa-arrow-left"></i> 이전 단계로
            </button>
            <h2 className="text-2xl font-bold mb-6 text-gray-800 text-center">📝 캐릭터를 설명해 주세요</h2>
            <div className="bg-white p-6 rounded-2xl shadow-lg">
              <div className="mb-6 flex gap-4 items-center p-4 bg-gray-50 rounded-xl border border-gray-100">
                <div className="flex-1">
                  <span className="text-xs font-bold text-indigo-600 uppercase tracking-wider">선택된 스타일:</span>
                  <p className="font-semibold text-gray-800">{selectedStyle?.name}</p>
                </div>
                <div className="flex-1">
                  <span className="text-xs font-bold text-indigo-600 uppercase tracking-wider">선택된 컨셉:</span>
                  <p className="font-semibold text-gray-800">{selectedConcept?.name}</p>
                </div>
              </div>
              
              <label className="block text-sm font-bold text-gray-700 mb-2">세부 묘사 (외모, 옷차림, 아이템 등)</label>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="예: 긴 은발 머리에 고양이를 안고 있는 파란 눈의 소녀, 반짝이는 망토를 걸치고 있음..."
                className="w-full h-40 p-4 rounded-xl border border-gray-300 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all resize-none text-gray-700"
              />
              
              <button
                onClick={handleGenerate}
                disabled={!description.trim() || isGenerating}
                className={`w-full mt-6 py-4 rounded-xl font-bold text-white transition-all transform active:scale-95 ${
                  !description.trim() || isGenerating 
                  ? 'bg-gray-400 cursor-not-allowed' 
                  : 'bg-gradient-to-r from-indigo-600 to-purple-600 hover:shadow-lg hover:-translate-y-1'
                }`}
              >
                {isGenerating ? (
                  <span className="flex items-center justify-center gap-2">
                    <i className="fa-solid fa-circle-notch animate-spin"></i>
                    마법으로 캐릭터를 그리는 중...
                  </span>
                ) : (
                  '캐릭터 소환하기!'
                )}
              </button>
              {error && <p className="mt-4 text-red-500 text-center text-sm font-medium">{error}</p>}
            </div>
          </div>
        );

      case 'result':
        return (
          <div className="animate-fadeIn max-w-2xl mx-auto">
             <h2 className="text-2xl font-bold mb-6 text-gray-800 text-center">🎉 캐릭터가 완성되었습니다!</h2>
             <div className="bg-white p-6 rounded-3xl shadow-2xl overflow-hidden border border-gray-100">
               <div className="relative group">
                 <img 
                   src={result?.imageUrl} 
                   alt="Generated Character" 
                   className="w-full aspect-square object-cover rounded-2xl shadow-inner mb-6"
                 />
                 <div className="absolute top-4 right-4 flex gap-2">
                   <a 
                     href={result?.imageUrl} 
                     download="my-character.png"
                     className="bg-white/90 backdrop-blur p-3 rounded-full shadow-lg hover:bg-white transition-colors text-indigo-600"
                   >
                     <i className="fa-solid fa-download"></i>
                   </a>
                 </div>
               </div>

               <div className="space-y-4">
                 <div className="grid grid-cols-2 gap-4">
                    <div className="p-3 bg-gray-50 rounded-xl">
                      <p className="text-xs text-gray-500 mb-1">화풍</p>
                      <p className="font-bold text-gray-800">{selectedStyle?.name}</p>
                    </div>
                    <div className="p-3 bg-gray-50 rounded-xl">
                      <p className="text-xs text-gray-500 mb-1">컨셉</p>
                      <p className="font-bold text-gray-800">{selectedConcept?.name}</p>
                    </div>
                 </div>
                 <div className="p-4 bg-indigo-50 rounded-xl border border-indigo-100">
                    <p className="text-xs text-indigo-500 font-bold mb-1 uppercase">나의 설명</p>
                    <p className="text-gray-800">{result?.prompt}</p>
                 </div>
               </div>

               <button
                 onClick={reset}
                 className="w-full mt-8 py-4 bg-gray-900 text-white rounded-xl font-bold hover:bg-gray-800 transition-colors"
               >
                 새로운 캐릭터 만들기
               </button>
             </div>
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2 cursor-pointer" onClick={reset}>
            <div className="w-10 h-10 bg-indigo-600 rounded-lg flex items-center justify-center">
              <i className="fa-solid fa-palette text-white text-xl"></i>
            </div>
            <h1 className="text-xl font-extrabold gradient-text">DreamStudio</h1>
          </div>
          <div className="flex items-center gap-4">
            <span className="hidden sm:inline text-sm font-medium text-gray-500">학생들을 위한 캐릭터 제작소</span>
            <div className="h-4 w-px bg-gray-300 hidden sm:block"></div>
            <div className="text-indigo-600 text-sm font-bold">
              {step === 'style' && '1 / 3 단계'}
              {step === 'concept' && '2 / 3 단계'}
              {step === 'details' && '3 / 3 단계'}
              {step === 'result' && '완성! ✨'}
            </div>
          </div>
        </div>
        {/* Progress Bar */}
        <div className="w-full h-1 bg-gray-100">
          <div 
            className="h-full bg-indigo-500 transition-all duration-500"
            style={{ 
              width: step === 'style' ? '25%' : 
                     step === 'concept' ? '50%' : 
                     step === 'details' ? '75%' : '100%' 
            }}
          ></div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-7xl mx-auto px-4 py-12 w-full">
        <div className="mb-12 text-center">
          <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 mb-4 tracking-tight">
            상상 속의 <span className="text-indigo-600 underline decoration-indigo-200 decoration-8 underline-offset-4">캐릭터</span>를 현실로
          </h1>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            원하는 스타일과 컨셉을 고르고 설명만 적어보세요. AI가 당신만을 위한 특별한 캐릭터를 그려드립니다.
          </p>
        </div>

        {renderStep()}
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 py-12 mt-20">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <div className="flex justify-center gap-6 mb-6">
            <i className="fa-brands fa-instagram text-2xl text-gray-400 hover:text-indigo-600 cursor-pointer transition-colors"></i>
            <i className="fa-brands fa-twitter text-2xl text-gray-400 hover:text-indigo-600 cursor-pointer transition-colors"></i>
            <i className="fa-brands fa-discord text-2xl text-gray-400 hover:text-indigo-600 cursor-pointer transition-colors"></i>
          </div>
          <p className="text-gray-500 text-sm mb-2">© 2024 Dream Character Studio. All rights reserved.</p>
          <p className="text-gray-400 text-xs uppercase tracking-widest font-bold">Powered by Gemini AI</p>
        </div>
      </footer>

      {/* Generation Overlay */}
      {isGenerating && (
        <div className="fixed inset-0 bg-white/90 backdrop-blur-sm z-[100] flex flex-col items-center justify-center p-6 text-center">
          <div className="relative w-24 h-24 mb-8">
            <div className="absolute inset-0 border-8 border-indigo-100 rounded-full"></div>
            <div className="absolute inset-0 border-8 border-indigo-600 rounded-full border-t-transparent animate-spin"></div>
            <i className="fa-solid fa-magic-wand-sparkles absolute inset-0 flex items-center justify-center text-3xl text-indigo-600"></i>
          </div>
          <h3 className="text-2xl font-bold text-gray-900 mb-2">꿈을 그리는 중입니다...</h3>
          <p className="text-gray-600 max-w-md">
            AI가 당신의 설명을 읽고 캔버스에 색을 입히고 있어요. 잠시만 기다려 주세요!
          </p>
          <div className="mt-8 space-y-2 w-full max-w-xs">
            <div className="h-1 bg-gray-100 rounded-full overflow-hidden">
              <div className="h-full bg-indigo-500 animate-pulse w-full"></div>
            </div>
            <p className="text-xs text-indigo-500 font-bold uppercase tracking-widest">Processing Image Data</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default App;
