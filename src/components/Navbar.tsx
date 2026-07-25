import React from 'react';
import { Stethoscope, History, HelpCircle, RotateCcw, Sparkles } from 'lucide-react';

interface NavbarProps {
  onOpenHistory: () => void;
  onOpenGuide: () => void;
  onReset: () => void;
  historyCount: number;
}

export const Navbar: React.FC<NavbarProps> = ({
  onOpenHistory,
  onOpenGuide,
  onReset,
  historyCount,
}) => {
  return (
    <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-[#EEE7DE] shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Logo & Title */}
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-xl bg-[#FF6B6B] flex items-center justify-center text-white font-bold text-xl shadow-xs">
            S
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl font-extrabold text-[#2D2D2D] tracking-tight">
                수학 <span className="text-[#FF6B6B]">SOS</span>
              </h1>
              <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-[#F5F1EE] text-gray-600 border border-[#EEE7DE]">
                공통수학1 맞춤 처방전
              </span>
            </div>
            <p className="text-xs text-gray-400 hidden sm:block">
              2022 개정 교육과정 공통수학1 핀포인트 오개념 진단 &amp; 3단계 발문 생성기
            </p>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center space-x-2">
          <button
            onClick={onOpenHistory}
            className="relative inline-flex items-center space-x-1.5 px-3.5 py-2 rounded-xl text-xs font-bold text-[#2D2D2D] bg-[#F5F1EE] hover:bg-[#EEE7DE] transition-colors cursor-pointer"
            title="저장된 처방전 이력 보기"
          >
            <History className="w-3.5 h-3.5 text-[#2D2D2D]" />
            <span className="hidden md:inline">진단 이력</span>
            {historyCount > 0 && (
              <span className="ml-1 px-1.5 py-0.2 rounded-full text-[10px] font-bold bg-[#FF6B6B] text-white">
                {historyCount}
              </span>
            )}
          </button>

          <button
            onClick={onOpenGuide}
            className="inline-flex items-center space-x-1.5 px-3.5 py-2 rounded-xl text-xs font-bold text-[#2D2D2D] bg-[#F5F1EE] hover:bg-[#EEE7DE] transition-colors cursor-pointer"
            title="사용 방법 및 3단계 발문 안내"
          >
            <HelpCircle className="w-3.5 h-3.5 text-[#2D2D2D]" />
            <span className="hidden md:inline">도구 안내</span>
          </button>

          <button
            onClick={onReset}
            className="inline-flex items-center space-x-1.5 px-3.5 py-2 rounded-xl text-xs font-bold text-gray-600 bg-white border border-[#EEE7DE] hover:bg-[#FAF9F7] transition-colors cursor-pointer"
            title="새 진단 작성하기"
          >
            <RotateCcw className="w-3.5 h-3.5 text-gray-400" />
            <span className="hidden sm:inline">초기화</span>
          </button>
        </div>
      </div>
    </header>
  );
};
