import React from 'react';
import { X, BookOpen, Heart, HelpCircle, Target, Sparkles, ShieldCheck } from 'lucide-react';

interface InfoGuideModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const InfoGuideModal: React.FC<InfoGuideModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-[#2D2D2D]/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[85vh] flex flex-col shadow-xl border border-[#EEE7DE] animate-scaleUp">
        {/* Header */}
        <div className="p-5 border-b border-[#EEE7DE] flex items-center justify-between">
          <div className="flex items-center space-x-2.5">
            <div className="p-2 bg-[#FFF5F5] text-[#FF6B6B] border border-[#FFE4E4] rounded-xl">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-[#2D2D2D]">
                수학 SOS (Sense of Success) 도구 활용 가이드
              </h3>
              <p className="text-xs text-gray-500">
                2022 개정 교육과정 공통수학1 오개념 핀포인트 진단 및 맞춤 처방전
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-gray-400 hover:text-[#2D2D2D] rounded-full hover:bg-[#FAF9F7] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto space-y-5 text-xs text-gray-700 leading-relaxed">
          {/* 1. 도구 개요 */}
          <div className="space-y-2">
            <h4 className="font-bold text-[#2D2D2D] text-sm flex items-center gap-1.5">
              <Target className="w-4 h-4 text-[#FF6B6B]" />
              <span>개발 목적 및 해결하고자 하는 문제</span>
            </h4>
            <p className="bg-[#FAF9F7] p-3.5 rounded-2xl border border-[#EEE7DE]">
              <strong className="text-[#2D2D2D]">개개인 맞춤 피드백의 부재:</strong> 무의미한 반복 문제 풀이보다, 자신이 모르는 오답의 원인을 정확히 점검해야 수학적 자신감과 성취도가 높아집니다.<br />
              <strong className="text-[#2D2D2D]">시간 절감:</strong> 교사 혼자 다수의 학생 오개념을 분석하고 따뜻한 피드백을 작성하는 시간을 50% 이상 단축해 줍니다.
            </p>
          </div>

          {/* 2. 학습자 페르소나 */}
          <div className="space-y-2">
            <h4 className="font-bold text-[#2D2D2D] text-sm flex items-center gap-1.5">
              <Heart className="w-4 h-4 text-[#E55D5D]" />
              <span>주요 대상 페르소나 (고등학교 1학년)</span>
            </h4>
            <ul className="bg-[#FFF5F5] p-3.5 rounded-2xl border border-[#FFE4E4] space-y-1 list-disc pl-5 text-[#7D4F4F]">
              <li>개념을 안다고 생각하지만, 조금만 변형되거나 과정이 복잡해지면 유사한 오개념으로 오답을 냄</li>
              <li>수학에 대한 불완전한 자신감과 불안감이 있어 정답률이 낮아지면 쉽게 흥미를 잃음</li>
              <li><strong className="text-[#E55D5D]">도달 기대:</strong> 단순히 "틀렸다"가 아니라 "내가 이 조건의 이 부분을 놓쳤구나!"를 스스로 인지</li>
            </ul>
          </div>

          {/* 3. 재지도용 3단계 발문 구조 */}
          <div className="space-y-2">
            <h4 className="font-bold text-[#2D2D2D] text-sm flex items-center gap-1.5">
              <HelpCircle className="w-4 h-4 text-[#FF6B6B]" />
              <span>성취감 극대화 3단계 발문(Questioning) 설계 원리</span>
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5">
              <div className="bg-[#FAF9F7] p-3 rounded-xl border border-[#EEE7DE]">
                <span className="font-bold text-[#FF6B6B]">1단계: 문항 조건 환기</span>
                <p className="mt-1 text-[11px] text-gray-600">
                  문제에서 가장 먼저 확인해야 했던 제한 범위나 조건(x값 범위 등)을 다시 스캔하도록 유도
                </p>
              </div>
              <div className="bg-[#FAF9F7] p-3 rounded-xl border border-[#EEE7DE]">
                <span className="font-bold text-[#2D2D2D]">2단계: 오개념 점검</span>
                <p className="mt-1 text-[11px] text-gray-600">
                  학생 풀이와 표준 해설을 줄 단위로 비교하며 어떤 성질 적용에 차이가 있는지 스스로 자각
                </p>
              </div>
              <div className="bg-[#FAF9F7] p-3 rounded-xl border border-[#EEE7DE]">
                <span className="font-bold text-emerald-700">3단계: 변형·적용 유도</span>
                <p className="mt-1 text-[11px] text-gray-600">
                  유사한 변형 기출문제를 풀 때 방금 교정한 개념을 어떻게 바로 적용해 볼 수 있을지 질문
                </p>
              </div>
            </div>
          </div>

          {/* 4. 개인정보 & 교사 검수 */}
          <div className="p-3.5 bg-[#FAF9F7] rounded-2xl border border-[#EEE7DE] text-gray-700 space-y-1">
            <span className="font-bold flex items-center gap-1 text-[#2D2D2D]">
              <ShieldCheck className="w-4 h-4 text-[#FF6B6B]" />
              개인정보 보호 &amp; 교사 최종 검수
            </span>
            <p className="text-[11px] text-gray-500">
              실명 입력 금지(가명 사용), AI 진단 결과 및 추천 피드백/발문은 교사/학부모의 전문적 판단을 보조하기 위한 참고용 자료이므로 학생 제공 전 확인 및 수정을 권장합니다.
            </p>
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-[#EEE7DE] bg-[#FAF9F7] rounded-b-3xl flex justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2.5 bg-[#2D2D2D] hover:bg-black text-white font-bold text-xs rounded-xl shadow-xs cursor-pointer transition-colors"
          >
            확인했습니다
          </button>
        </div>
      </div>
    </div>
  );
};
