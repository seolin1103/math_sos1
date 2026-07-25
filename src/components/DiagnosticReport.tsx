import React, { useState } from 'react';
import { DiagnosticResult } from '../types';
import { MathRenderer } from './MathRenderer';
import {
  AlertTriangle,
  CheckCircle2,
  HelpCircle,
  Heart,
  Copy,
  Check,
  Printer,
  Save,
  Share2,
  Sparkles,
  BookOpen,
  ArrowRight,
  UserCheck,
  FileSpreadsheet,
} from 'lucide-react';

interface DiagnosticReportProps {
  result: DiagnosticResult;
  studentName: string;
  unit: string;
  achievementStandard: string;
  onSaveToHistory: () => void;
  isSaved?: boolean;
}

export const DiagnosticReport: React.FC<DiagnosticReportProps> = ({
  result,
  studentName,
  unit,
  achievementStandard,
  onSaveToHistory,
  isSaved = false,
}) => {
  const [copiedType, setCopiedType] = useState<string | null>(null);

  const handleCopy = (text: string, type: string) => {
    navigator.clipboard.writeText(text);
    setCopiedType(type);
    setTimeout(() => setCopiedType(null), 2000);
  };

  const handlePrint = () => {
    window.print();
  };

  // Generate full printable text
  const fullReportText = `
[수학 SOS 공통수학1 오개념 진단 처방전]
학생: ${studentName}
단원: ${unit} (${achievementStandard})
진단 요약: ${result.summary}
오류 유형: ${result.errorType}

■ 1. 오개념 핀포인트 분석
- 주요 오개념: ${result.misconceptDetails.title}
- 근본 원인: ${result.misconceptDetails.coreCause}
- 오개념 방지 팁: ${result.misconceptDetails.preventionTip}

■ 2. 학생 전달용 격려 피드백
${result.empathicFeedback.encouragement}
${result.empathicFeedback.gentleCorrection}
${result.empathicFeedback.mindsetTag}

■ 3. 재지도용 3단계 성취감 발문
1단계 (문항 조건 환기): ${result.threeStepQuestioning.step1_conditionCheck}
2단계 (오개념 점검): ${result.threeStepQuestioning.step2_misconceptSpot}
3단계 (변형/적용 유도): ${result.threeStepQuestioning.step3_applicationTransfer}
`;

  const studentMessageText = `[수학 SOS 1:1 맞춤 피드백]
안녕, ${studentName}! 이번 모의고사 문제 고생 많았어.

${result.empathicFeedback.encouragement}

💡 ${result.empathicFeedback.gentleCorrection}

함께 생각해 볼 3가지 포인트:
1) ${result.threeStepQuestioning.step1_conditionCheck}
2) ${result.threeStepQuestioning.step2_misconceptSpot}
3) ${result.threeStepQuestioning.step3_applicationTransfer}

${result.empathicFeedback.mindsetTag}`;

  // Error type badge style mapping
  const getErrorBadgeStyle = (errorType: string) => {
    if (errorType.includes('조건')) {
      return 'bg-[#FFF5F5] text-[#E55D5D] border-[#FFE4E4]';
    }
    if (errorType.includes('개념')) {
      return 'bg-[#FFF5F5] text-[#FF6B6B] border-[#FFE4E4]';
    }
    if (errorType.includes('계산') || errorType.includes('부호')) {
      return 'bg-sky-50 text-sky-700 border-sky-200';
    }
    return 'bg-[#F5F1EE] text-[#2D2D2D] border-[#EEE7DE]';
  };

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Printable Area Wrapper */}
      <div id="printable-report" className="space-y-6">
        {/* Top Summary Metric Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="bg-white p-5 rounded-2xl border border-[#EEE7DE] shadow-xs">
            <div className="text-[11px] text-gray-400 font-bold mb-1 uppercase tracking-wider">진단 대상</div>
            <div className="text-base font-extrabold text-[#2D2D2D] truncate">{studentName} 학생</div>
            <div className="text-xs text-gray-500 mt-0.5 truncate">{unit}</div>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-[#EEE7DE] shadow-xs">
            <div className="text-[11px] text-gray-400 font-bold mb-1 uppercase tracking-wider">오류 유형</div>
            <div className="text-base font-extrabold text-[#FF6B6B]">{result.errorType}</div>
            <div className="text-xs text-gray-500 mt-0.5 truncate">{result.summary}</div>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-[#EEE7DE] shadow-xs flex flex-col justify-between">
            <div className="text-[11px] text-gray-400 font-bold mb-1 uppercase tracking-wider">성취기준</div>
            <div className="text-xs font-bold text-[#2D2D2D] line-clamp-2">{achievementStandard}</div>
            <div className="flex items-center space-x-2 mt-2 print:hidden">
              <button
                onClick={onSaveToHistory}
                disabled={isSaved}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold flex items-center space-x-1 transition-all cursor-pointer ${
                  isSaved
                    ? 'bg-emerald-600 text-white'
                    : 'bg-[#FF6B6B] hover:bg-[#e05a5a] text-white shadow-xs'
                }`}
              >
                {isSaved ? <Check className="w-3.5 h-3.5" /> : <Save className="w-3.5 h-3.5" />}
                <span>{isSaved ? '저장됨' : '이력 저장'}</span>
              </button>
              <button
                onClick={handlePrint}
                className="px-3 py-1.5 rounded-xl text-xs font-bold bg-[#FAF9F7] text-[#2D2D2D] border border-[#EEE7DE] hover:bg-[#F5F1EE] transition-all flex items-center space-x-1 cursor-pointer"
              >
                <Printer className="w-3.5 h-3.5 text-gray-500" />
                <span>PDF/인쇄</span>
              </button>
            </div>
          </div>
        </div>

        {/* 1. 기출 문제 - 학생 풀이 단계별 대조 분석 표 (Table) */}
        <div className="bg-white rounded-3xl border border-[#EEE7DE] shadow-xs overflow-hidden">
          <div className="p-5 border-b border-[#EEE7DE] flex items-center justify-between">
            <h3 className="text-sm font-bold text-[#2D2D2D] flex items-center gap-2">
              <span className="w-1.5 h-4 bg-[#FF6B6B] rounded-full"></span>
              1. 표준 해설 vs 학생 풀이 단계별 대조 분석 표
            </h3>
            <span className="text-xs text-gray-400 font-medium hidden sm:inline">
              단계별 탈락 지점 핀포인트
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left text-gray-700">
              <thead className="bg-[#FAF9F7] text-gray-500 font-bold border-b border-[#EEE7DE]">
                <tr>
                  <th className="py-3.5 px-4 w-16 text-center">단계</th>
                  <th className="py-3.5 px-4 w-1/3">정석 표준 해설 단계</th>
                  <th className="py-3.5 px-4 w-1/3">학생 풀이 과정</th>
                  <th className="py-3.5 px-4">AI 진단 및 오류 원인</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EEE7DE]">
                {result.stepAnalysis.map((step) => {
                  const isErr = step.status === 'error';
                  const isWarn = step.status === 'warning';
                  return (
                    <tr
                      key={step.stepNumber}
                      className={`transition-colors ${
                        isErr
                          ? 'bg-[#FFF5F5] font-medium'
                          : isWarn
                          ? 'bg-[#FAF9F7]'
                          : 'hover:bg-[#FAF9F7]'
                      }`}
                    >
                      <td className="py-3.5 px-4 text-center font-bold text-gray-400">
                        {step.stepNumber}단계
                      </td>
                      <td className="py-3.5 px-4">
                        <div className="font-bold text-[#2D2D2D] mb-0.5">{step.stepTitle}</div>
                        <MathRenderer text={step.standardStep} className="text-gray-600" />
                      </td>
                      <td className="py-3.5 px-4">
                        <MathRenderer text={step.studentStep} className="text-[#2D2D2D] font-medium" />
                      </td>
                      <td className="py-3.5 px-4">
                        <div className="flex items-start space-x-1.5">
                          {isErr ? (
                            <AlertTriangle className="w-4 h-4 text-[#E55D5D] shrink-0 mt-0.5" />
                          ) : isWarn ? (
                            <AlertTriangle className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                          ) : (
                            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                          )}
                          <span
                            className={
                              isErr ? 'text-[#E55D5D] font-bold' : isWarn ? 'text-amber-800 font-semibold' : 'text-gray-600'
                            }
                          >
                            {step.analysisNote}
                          </span>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* 2. 오개념 상세 진단 카드 */}
        <div className="bg-white p-6 rounded-3xl border border-[#EEE7DE] shadow-xs space-y-4">
          <h3 className="text-sm font-bold text-[#2D2D2D] flex items-center gap-2">
            <span className="w-1.5 h-4 bg-[#FF6B6B] rounded-full"></span>
            2. 2022 개정 공통수학1 핀포인트 오개념 진단
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
            <div className="bg-[#FAF9F7] p-4 rounded-2xl border border-[#EEE7DE] space-y-2">
              <div className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">
                오개념 명칭 &amp; 핵심 근본 원인
              </div>
              <div className="font-extrabold text-[#2D2D2D] text-sm">
                {result.misconceptDetails.title}
              </div>
              <p className="text-gray-700 leading-relaxed">
                {result.misconceptDetails.coreCause}
              </p>
            </div>

            <div className="bg-[#FAF9F7] p-4 rounded-2xl border border-[#EEE7DE] space-y-2">
              <div className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">
                향후 오개념 방지를 위한 핵심 기억 팁
              </div>
              <p className="text-gray-800 leading-relaxed font-semibold">
                💡 {result.misconceptDetails.preventionTip}
              </p>
            </div>
          </div>
        </div>

        {/* 3 & 4. Warm Prescription & 3-Step Questioning Side-by-Side or Stack */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* 3. 학생 전달용 따뜻한 한마디 */}
          <div className="lg:col-span-5 bg-[#FFF5F5] rounded-3xl p-6 border border-[#FFE4E4] flex flex-col justify-between space-y-4">
            <div>
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-sm font-extrabold text-[#E55D5D] flex items-center gap-2">
                  <Heart className="w-4 h-4 fill-[#E55D5D] text-[#E55D5D]" />
                  <span>따뜻한 1:1 맞춤 피드백</span>
                </h3>
                <button
                  onClick={() => handleCopy(studentMessageText, 'studentMsg')}
                  className="p-1.5 bg-white text-[#E55D5D] rounded-lg hover:bg-rose-50 transition-colors cursor-pointer print:hidden"
                  title="학생 전달 멘트 복사"
                >
                  {copiedType === 'studentMsg' ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>

              <div className="text-xs text-[#7D4F4F] leading-relaxed space-y-3 font-medium">
                <p>"{result.empathicFeedback.encouragement}"</p>
                <div className="p-3 bg-white/80 rounded-xl border border-[#FFE4E4] text-[#E55D5D] font-bold">
                  {result.empathicFeedback.gentleCorrection}
                </div>
              </div>
            </div>

            <div className="pt-2">
              <span className="inline-block px-3 py-1 bg-[#2D2D2D] text-white rounded-full font-bold text-[11px]">
                {result.empathicFeedback.mindsetTag}
              </span>
            </div>
          </div>

          {/* 4. 재지도용 3단계 성장 발문 (Questioning) Dark Card */}
          <div className="lg:col-span-7 bg-[#2D2D2D] rounded-3xl p-6 text-white space-y-4 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-sm font-bold flex items-center gap-2">
                  <span>3단계 성장 발문</span>
                  <span className="text-[10px] bg-white/20 px-2 py-0.5 rounded text-gray-200">
                    Questioning
                  </span>
                </h3>
                <button
                  onClick={() =>
                    handleCopy(
                      `1단계: ${result.threeStepQuestioning.step1_conditionCheck}\n2단계: ${result.threeStepQuestioning.step2_misconceptSpot}\n3단계: ${result.threeStepQuestioning.step3_applicationTransfer}`,
                      'questions'
                    )
                  }
                  className="px-3 py-1 bg-white/10 hover:bg-white/20 text-gray-200 rounded-lg text-xs font-medium transition-colors flex items-center space-x-1 cursor-pointer print:hidden"
                >
                  {copiedType === 'questions' ? (
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" />
                  )}
                  <span>복사</span>
                </button>
              </div>

              <div className="space-y-3 text-xs">
                <div className="flex gap-3 items-start bg-white/5 p-3 rounded-2xl border border-white/10">
                  <span className="w-5 h-5 bg-[#FF6B6B] rounded-full flex items-center justify-center text-[11px] font-extrabold text-white shrink-0 mt-0.5">
                    1
                  </span>
                  <div>
                    <span className="text-[10px] font-bold text-[#FF6B6B] block mb-0.5">1단계: 문항 조건 환기</span>
                    <p className="text-gray-200 leading-relaxed">"{result.threeStepQuestioning.step1_conditionCheck}"</p>
                  </div>
                </div>

                <div className="flex gap-3 items-start bg-white/5 p-3 rounded-2xl border border-white/10">
                  <span className="w-5 h-5 bg-amber-400 rounded-full flex items-center justify-center text-[11px] font-extrabold text-slate-900 shrink-0 mt-0.5">
                    2
                  </span>
                  <div>
                    <span className="text-[10px] font-bold text-amber-300 block mb-0.5">2단계: 오개념 점검</span>
                    <p className="text-gray-200 leading-relaxed">"{result.threeStepQuestioning.step2_misconceptSpot}"</p>
                  </div>
                </div>

                <div className="flex gap-3 items-start bg-white/5 p-3 rounded-2xl border border-white/10">
                  <span className="w-5 h-5 bg-emerald-400 rounded-full flex items-center justify-center text-[11px] font-extrabold text-slate-900 shrink-0 mt-0.5">
                    3
                  </span>
                  <div>
                    <span className="text-[10px] font-bold text-emerald-300 block mb-0.5">3단계: 변형·적용 유도</span>
                    <p className="text-gray-200 leading-relaxed">"{result.threeStepQuestioning.step3_applicationTransfer}"</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 5. 교사를 위한 후속 수업 지도 처방 (Recommended Action Plan) */}
        <div className="bg-white p-5 rounded-3xl border border-[#EEE7DE] text-xs space-y-2.5">
          <h4 className="font-bold text-[#2D2D2D] flex items-center gap-2 text-sm">
            <span className="w-1.5 h-4 bg-[#FF6B6B] rounded-full"></span>
            <span>선생님/학부모 후속 재지도 가이드</span>
          </h4>
          <ul className="space-y-2 pl-5 list-disc text-gray-700 leading-relaxed">
            {result.recommendedActionPlan.map((plan, idx) => (
              <li key={idx}>{plan}</li>
            ))}
          </ul>
        </div>
      </div>

      {/* Toolbar for copies */}
      <div className="flex flex-wrap items-center justify-between gap-3 p-4 bg-white rounded-2xl border border-[#EEE7DE] shadow-xs print:hidden">
        <span className="text-xs font-bold text-gray-500">
          처방전 내보내기 &amp; 복사 옵션:
        </span>
        <div className="flex items-center space-x-2">
          <button
            onClick={() => handleCopy(fullReportText, 'full')}
            className="px-4 py-2 bg-[#FAF9F7] hover:bg-[#F5F1EE] text-[#2D2D2D] border border-[#EEE7DE] rounded-xl text-xs font-bold transition-all flex items-center space-x-1.5 cursor-pointer"
          >
            {copiedType === 'full' ? (
              <Check className="w-3.5 h-3.5 text-emerald-600" />
            ) : (
              <Copy className="w-3.5 h-3.5 text-gray-500" />
            )}
            <span>전체 텍스트 복사</span>
          </button>

          <button
            onClick={() => handleCopy(studentMessageText, 'studentMsg2')}
            className="px-4 py-2 bg-[#FF6B6B] hover:bg-[#e05a5a] text-white rounded-xl text-xs font-bold transition-all flex items-center space-x-1.5 cursor-pointer shadow-xs"
          >
            {copiedType === 'studentMsg2' ? (
              <Check className="w-3.5 h-3.5 text-white" />
            ) : (
              <Share2 className="w-3.5 h-3.5 text-white" />
            )}
            <span>피드백 문구 복사</span>
          </button>
        </div>
      </div>
    </div>
  );
};
