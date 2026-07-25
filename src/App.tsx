import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { PresetSelector } from './components/PresetSelector';
import { InputForm } from './components/InputForm';
import { DiagnosticReport } from './components/DiagnosticReport';
import { HistoryModal } from './components/HistoryModal';
import { InfoGuideModal } from './components/InfoGuideModal';
import { SampleProblem, DiagnosticResult, HistoryItem } from './types';
import { Stethoscope, AlertCircle, ArrowRight, LayoutGrid, Sparkles } from 'lucide-react';

export default function App() {
  // State
  const [selectedPreset, setSelectedPreset] = useState<SampleProblem | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [diagnosticResult, setDiagnosticResult] = useState<DiagnosticResult | null>(null);
  const [currentRequestMeta, setCurrentRequestMeta] = useState<{
    studentName: string;
    unit: string;
    achievementStandard: string;
  } | null>(null);

  // History & Modals
  const [history, setHistory] = useState<HistoryItem[]>(() => {
    try {
      const saved = localStorage.getItem('math_sos_history');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [isSaved, setIsSaved] = useState<boolean>(false);
  const [isHistoryOpen, setIsHistoryOpen] = useState<boolean>(false);
  const [isGuideOpen, setIsGuideOpen] = useState<boolean>(false);

  // Sync History to LocalStorage
  useEffect(() => {
    try {
      localStorage.setItem('math_sos_history', JSON.stringify(history));
    } catch (e) {
      console.error('Failed to save history to local storage', e);
    }
  }, [history]);

  // Handle Preset Select
  const handleSelectPreset = (preset: SampleProblem) => {
    setSelectedPreset(preset);
    setErrorMessage(null);
  };

  // Reset Form
  const handleReset = () => {
    setSelectedPreset(null);
    setDiagnosticResult(null);
    setCurrentRequestMeta(null);
    setErrorMessage(null);
    setIsSaved(false);
  };

  // Handle Form Submission -> Call Server API /api/diagnose
  const handleSubmit = async (formData: {
    unit: string;
    achievementStandard: string;
    problemText: string;
    problemImage: string | null;
    standardSolution: string;
    studentName: string;
    studentSolutionText: string;
    studentSolutionImage: string | null;
    isCorrect: boolean;
    selectedMisconceptTemplate: string;
  }) => {
    setIsLoading(true);
    setErrorMessage(null);
    setIsSaved(false);

    try {
      const res = await fetch('/api/diagnose', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const contentType = res.headers.get('content-type');
      let data: any = null;

      if (contentType && contentType.includes('application/json')) {
        data = await res.json();
      } else {
        const text = await res.text();
        throw new Error(
          `서버 응답 오류 (${res.status}): ${
            text.startsWith('The page') || text.includes('<!DOCTYPE') || text.includes('<html')
              ? '서버 응답이 JSON 형식이 아닙니다. (API 엔드포인트 또는 GEMINI_API_KEY 설정을 확인하세요)'
              : text || res.statusText
          }`
        );
      }

      if (!res.ok || !data?.success) {
        throw new Error(data?.error || `진단 생성 실패 (상태 코드: ${res.status})`);
      }

      setDiagnosticResult(data.data as DiagnosticResult);
      setCurrentRequestMeta({
        studentName: formData.studentName,
        unit: formData.unit,
        achievementStandard: formData.achievementStandard,
      });

      // Scroll smoothly to diagnostic result section
      setTimeout(() => {
        const reportEl = document.getElementById('report-section');
        if (reportEl) {
          reportEl.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    } catch (err: any) {
      console.error('Diagnosis request error:', err);
      setErrorMessage(
        err?.message || '오개념 진단 중 오류가 발생했습니다. 잠시 후 다시 시도해 주세요.'
      );
    } finally {
      setIsLoading(false);
    }
  };

  // Save current result to LocalStorage History
  const handleSaveToHistory = () => {
    if (!diagnosticResult || !currentRequestMeta) return;

    const newItem: HistoryItem = {
      id: 'hist_' + Date.now(),
      createdAt: new Date().toLocaleString('ko-KR', {
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      }),
      unit: currentRequestMeta.unit,
      studentName: currentRequestMeta.studentName,
      problemSummary: diagnosticResult.summary,
      result: diagnosticResult,
    };

    setHistory((prev) => [newItem, ...prev]);
    setIsSaved(true);
  };

  // Select Item from History Modal
  const handleSelectHistoryItem = (item: HistoryItem) => {
    setDiagnosticResult(item.result);
    setCurrentRequestMeta({
      studentName: item.studentName,
      unit: item.unit,
      achievementStandard: item.result.misconceptDetails.curriculumStandard || '공통수학1',
    });
    setIsSaved(true);
  };

  // Clear History
  const handleClearHistory = () => {
    setHistory([]);
    try {
      localStorage.removeItem('math_sos_history');
    } catch {}
  };

  // Delete Single History Item
  const handleDeleteHistoryItem = (id: string) => {
    setHistory((prev) => prev.filter((item) => item.id !== id));
  };

  return (
    <div className="min-h-screen bg-[#FDFBF9] text-[#2D2D2D] font-sans antialiased pb-16">
      {/* Navigation Header */}
      <Navbar
        onOpenHistory={() => setIsHistoryOpen(true)}
        onOpenGuide={() => setIsGuideOpen(true)}
        onReset={handleReset}
        historyCount={history.length}
      />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
        {/* Preset Selector Banner */}
        <PresetSelector
          onSelectPreset={handleSelectPreset}
          activePresetId={selectedPreset?.id}
        />

        {/* Error Alert if any */}
        {errorMessage && (
          <div className="mb-6 p-4 bg-[#FFF5F5] border border-[#FFE4E4] rounded-2xl text-[#E55D5D] text-xs flex items-center space-x-2.5 animate-fadeIn">
            <AlertCircle className="w-5 h-5 text-[#E55D5D] shrink-0" />
            <span className="font-semibold">{errorMessage}</span>
          </div>
        )}

        {/* Main Content Grid: Form vs Result */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Input Form (5 cols on lg) */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-[#2D2D2D] text-white p-3.5 rounded-2xl flex items-center justify-between text-xs font-bold shadow-xs">
              <span className="flex items-center gap-2">
                <LayoutGrid className="w-4 h-4 text-[#FF6B6B]" />
                <span>진단 및 오답 풀이 입력</span>
              </span>
              <span className="text-[10px] text-gray-400 font-normal">
                공통수학1 맞춤 폼
              </span>
            </div>

            <InputForm
              onSubmit={handleSubmit}
              isLoading={isLoading}
              selectedPreset={selectedPreset}
            />
          </div>

          {/* Right Column: Diagnostic Report (7 cols on lg) */}
          <div id="report-section" className="lg:col-span-7 space-y-6">
            <div className="bg-[#2D2D2D] text-white p-3.5 rounded-2xl flex items-center justify-between text-xs font-bold shadow-xs">
              <span className="flex items-center gap-2">
                <Stethoscope className="w-4 h-4 text-[#FF6B6B]" />
                <span>공통수학1 맞춤 처방전 (결과 표 &amp; 카드)</span>
              </span>
              {diagnosticResult && (
                <span className="text-[10px] text-emerald-400 font-medium">
                  진단 완료
                </span>
              )}
            </div>

            {diagnosticResult && currentRequestMeta ? (
              <DiagnosticReport
                result={diagnosticResult}
                studentName={currentRequestMeta.studentName}
                unit={currentRequestMeta.unit}
                achievementStandard={currentRequestMeta.achievementStandard}
                onSaveToHistory={handleSaveToHistory}
                isSaved={isSaved}
              />
            ) : (
              /* Empty Placeholder State */
              <div className="bg-white rounded-3xl border border-[#EEE7DE] p-10 text-center space-y-4 shadow-xs">
                <div className="w-16 h-16 bg-[#FFF5F5] rounded-2xl flex items-center justify-center text-[#FF6B6B] border border-[#FFE4E4] mx-auto shadow-2xs">
                  <Sparkles className="w-8 h-8 text-[#FF6B6B]" />
                </div>
                <div className="max-w-md mx-auto space-y-2">
                  <h3 className="text-base font-bold text-[#2D2D2D]">
                    오개념 진단 결과가 여기에 나타납니다
                  </h3>
                  <p className="text-xs text-gray-500 leading-relaxed">
                    상단의 <strong className="text-[#FF6B6B] font-semibold">[원클릭 대표 오답 사례]</strong>를 선택하시거나, 왼쪽 입력칸에 학생의 풀이 과정을 입력한 후 <strong className="text-[#2D2D2D] font-semibold">[맞춤 처방전 생성]</strong> 버튼을 눌러주세요.
                  </p>
                </div>

                <div className="pt-4 grid grid-cols-1 sm:grid-cols-3 gap-3 text-left text-xs max-w-lg mx-auto">
                  <div className="p-3 bg-[#FAF9F7] rounded-xl border border-[#EEE7DE]">
                    <span className="font-bold text-[#2D2D2D] block mb-1">1. 오개념 핀포인트</span>
                    <span className="text-[11px] text-gray-500">2022 개정 공통수학1 단원별 정확한 탈락 위치 분석</span>
                  </div>
                  <div className="p-3 bg-[#FAF9F7] rounded-xl border border-[#EEE7DE]">
                    <span className="font-bold text-[#2D2D2D] block mb-1">2. 따뜻한 피드백</span>
                    <span className="text-[11px] text-gray-500">수학 불안감을 완화하는 자존감 상승 1:1 메시지</span>
                  </div>
                  <div className="p-3 bg-[#FAF9F7] rounded-xl border border-[#EEE7DE]">
                    <span className="font-bold text-[#2D2D2D] block mb-1">3. 3단계 발문</span>
                    <span className="text-[11px] text-gray-500">스스로 개념을 깨닫도록 인도하는 3단계 힌트 발문</span>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </main>

      {/* History Modal */}
      <HistoryModal
        isOpen={isHistoryOpen}
        onClose={() => setIsHistoryOpen(false)}
        history={history}
        onSelectHistory={handleSelectHistoryItem}
        onClearHistory={handleClearHistory}
        onDeleteHistoryItem={handleDeleteHistoryItem}
      />

      {/* Info Guide Modal */}
      <InfoGuideModal
        isOpen={isGuideOpen}
        onClose={() => setIsGuideOpen(false)}
      />
    </div>
  );
}
