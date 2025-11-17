
import React, { useState, useEffect } from 'react';
import type { PromptData } from './types';
import PromptInput from './components/PromptInput';
import { generateCompletePrompt } from './services/geminiService';

const SparklesIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path fillRule="evenodd" d="M9.315 7.584C12.195 3.883 16.695 1.5 21.75 1.5a.75.75 0 01.75.75c0 5.056-2.383 9.555-6.084 12.436A6.75 6.75 0 019.75 22.5a.75.75 0 01-.75-.75v-4.131A15.838 15.838 0 016.382 15H2.25a.75.75 0 01-.75-.75 6.75 6.75 0 017.815-6.666zM15 6.75a2.25 2.25 0 100 4.5 2.25 2.25 0 000-4.5z" clipRule="evenodd" />
    <path d="M5.26 17.242a.75.75 0 10-1.06-1.06 7.5 7.5 0 00-1.964 5.304a.75.75 0 00.75.75h3.105a7.5 7.5 0 005.304-1.964.75.75 0 10-1.06-1.06A5.996 5.996 0 015.26 17.242z" />
  </svg>
);

const ClipboardIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M15.666 3.888A2.25 2.25 0 0013.5 2.25h-3c-1.03 0-1.9.693-2.166 1.638m7.332 0c.055.194.084.4.084.612v0a2.25 2.25 0 01-2.25 2.25h-1.5a2.25 2.25 0 01-2.25-2.25V3.888c0-.212.03-.418.084-.612m7.332 0c.646.049 1.288.11 1.927.184 1.1.128 1.907 1.077 1.907 2.185V19.5a2.25 2.25 0 01-2.25 2.25H6.75A2.25 2.25 0 014.5 19.5V6.257c0-1.108.806-2.057 1.907-2.185a48.208 48.208 0 011.927-.184" />
    </svg>
);

const CheckIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
    </svg>
);


export default function App() {
  const [promptData, setPromptData] = useState<PromptData>({
    task: '',
    context: '',
    examples: '',
    persona: '',
    format: '',
    tone: '',
  });
  const [generatedPrompt, setGeneratedPrompt] = useState(() => localStorage.getItem('generatedPrompt') || '');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isCopied, setIsCopied] = useState(false);

  useEffect(() => {
    localStorage.setItem('generatedPrompt', generatedPrompt);
  }, [generatedPrompt]);

  const handleInputChange = (field: keyof PromptData, value: string) => {
    setPromptData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!promptData.task || !promptData.context) {
      setError('과업(Task)과 맥락(Context)은 필수 입력 항목입니다.');
      return;
    }
    setError('');
    setIsLoading(true);
    setGeneratedPrompt('');

    setTimeout(() => {
      const result = generateCompletePrompt(promptData);
      setGeneratedPrompt(result);
      setIsLoading(false);
    }, 500);
  };
  
  const handleCopy = () => {
    if (!generatedPrompt) return;
    navigator.clipboard.writeText(generatedPrompt).then(() => {
        setIsCopied(true);
        setTimeout(() => setIsCopied(false), 2000);
    });
  };

  const inputFields = [
    { id: 'task', label: '1. 과업 (Task)', description: 'AI에게 무엇을 해야 하는지 명확하고 구체적으로 지시하는 단계.', required: true, placeholder: '예: 초등학교 가을 현장체험학습 안내장 작성' },
    { id: 'context', label: '2. 맥락 (Context)', description: '상황·배경·대상·필요 조건 등을 설명하여 AI가 적절한 답변을 판단하도록 돕는 정보.', required: true, placeholder: '예: 5학년 120명, 장소는 "화담숲", 전세버스 3대 이용' },
    { id: 'examples', label: '3. 예시 (Examples)', description: '원하는 스타일, 구조, 톤을 보여주는 모델 제시. (선택)', required: false, placeholder: '예: "날짜/장소/준비물/안전지도/연락 안내" 포함' },
    { id: 'persona', label: '4. 페르소나 (Persona)', description: 'AI에게 특정 역할, 시선, 직업을 부여해 결과물의 전문도를 높입니다. (선택)', required: false, placeholder: '예: 초등학교 교무부장 교사의 시선으로 작성' },
    { id: 'format', label: '5. 형식 (Format)', description: '출력 형태를 지정하는 부분. 불릿, 표, 마크다운 등 원하는 형식을 명시. (선택)', required: false, placeholder: '예: 제목-개요-일정-준비물-안전지도 순으로 정리' },
    { id: 'tone', label: '6. 어조 (Tone)', description: '문서의 분위기·감정·목소리를 조절하는 요소. (선택)', required: false, placeholder: '예: 정중하지만 너무 딱딱하지 않은 안내문 톤' },
  ] as const;


  return (
    <div className="min-h-screen bg-gray-50 text-slate-900 font-sans p-4 sm:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto">
        <header className="text-center mb-10">
          <h1 className="text-4xl sm:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-cyan-500">
            프롬프트 작성 도우미
          </h1>
          <p className="mt-4 text-lg text-slate-600">
            6단계에 따라 간단히 입력하고 완성도 높은 AI 프롬프트를 만들어보세요.
          </p>
        </header>

        <main className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Input Section */}
          <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-200">
            <form onSubmit={handleSubmit} className="space-y-6">
              {inputFields.map(field => (
                <PromptInput
                  key={field.id}
                  id={field.id}
                  label={field.label}
                  description={field.description}
                  value={promptData[field.id]}
                  onChange={e => handleInputChange(field.id, e.target.value)}
                  placeholder={field.placeholder}
                  required={field.required}
                />
              ))}
              
              {error && <p className="text-red-500 text-sm">{error}</p>}

              <button
                type="submit"
                disabled={isLoading}
                className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-purple-500 to-cyan-500 text-white font-semibold py-3 px-4 rounded-lg shadow-md hover:scale-105 transform transition-all duration-300 ease-in-out disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <SparklesIcon className="w-5 h-5" />
                {isLoading ? '생성 중...' : '프롬프트 생성'}
              </button>
            </form>
          </div>

          {/* Output Section */}
          <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-200 flex flex-col h-full sticky top-8">
            <div className="flex justify-between items-center mb-4">
                <h2 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-cyan-500">
                완성된 프롬프트
                </h2>
                <button
                    onClick={handleCopy}
                    disabled={!generatedPrompt || isCopied}
                    className="flex items-center gap-2 text-sm bg-slate-200 hover:bg-slate-300 disabled:bg-slate-100 disabled:text-slate-400 text-slate-700 font-medium py-2 px-3 rounded-md transition-colors"
                >
                {isCopied ? <CheckIcon className="w-4 h-4 text-green-500"/> : <ClipboardIcon className="w-4 h-4"/>}
                {isCopied ? '복사됨!' : '복사'}
                </button>
            </div>
            <div className="bg-slate-100 rounded-lg p-4 flex-grow overflow-auto min-h-[300px] lg:min-h-0">
              {isLoading && (
                <div className="flex items-center justify-center h-full">
                    <div className="animate-pulse text-slate-500">프롬프트를 생성하고 있습니다...</div>
                </div>
              )}
              {!isLoading && !generatedPrompt && (
                  <div className="flex items-center justify-center h-full">
                      <p className="text-slate-500 text-center">왼쪽 양식을 채우고 버튼을 누르면<br />여기에 완성된 프롬프트가 표시됩니다.</p>
                  </div>
              )}
              {generatedPrompt && (
                <pre className="text-slate-800 whitespace-pre-wrap break-words text-sm leading-relaxed font-sans">
                  {generatedPrompt}
                </pre>
              )}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
