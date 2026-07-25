import React from 'react';
import { SAMPLE_PROBLEMS } from '../data/sampleProblems';
import { SampleProblem } from '../types';
import { Sparkles, CheckCircle2 } from 'lucide-react';

interface PresetSelectorProps {
  onSelectPreset: (preset: SampleProblem) => void;
  activePresetId?: string;
}

export const PresetSelector: React.FC<PresetSelectorProps> = ({
  onSelectPreset,
  activePresetId,
}) => {
  return (
    <div className="bg-white border border-[#EEE7DE] p-5 rounded-2xl shadow-xs mb-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 mb-3.5">
        <div className="flex items-center space-x-2.5">
          <div className="w-7 h-7 bg-[#FF6B6B] rounded-lg flex items-center justify-center text-white shadow-xs">
            <Sparkles className="w-4 h-4 text-white" />
          </div>
          <div>
            <h2 className="text-sm font-extrabold text-[#2D2D2D] flex items-center gap-1.5">
              원클릭 대표 오답 사례 불러오기
            </h2>
            <p className="text-xs text-gray-500">
              공통수학1 주요 단원별 대표 기출 오답 예시를 원클릭으로 선택하여 진단해 보세요.
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {SAMPLE_PROBLEMS.map((preset) => {
          const isActive = activePresetId === preset.id;
          return (
            <button
              key={preset.id}
              onClick={() => onSelectPreset(preset)}
              className={`text-left p-3.5 rounded-xl border text-xs transition-all relative overflow-hidden group cursor-pointer ${
                isActive
                  ? 'bg-[#2D2D2D] border-[#2D2D2D] text-white shadow-sm ring-1 ring-[#2D2D2D]'
                  : 'bg-[#FAF9F7] hover:bg-[#F5F1EE] border-[#EEE7DE] text-[#2D2D2D] hover:border-[#FF6B6B]'
              }`}
            >
              <div className="flex items-start justify-between gap-1 mb-1">
                <span className={`font-bold truncate ${isActive ? 'text-[#FF6B6B]' : 'text-[#2D2D2D]'}`}>
                  {preset.title.split(' ')[0]} {preset.title.split(' ')[1]}
                </span>
                {isActive && (
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#FF6B6B] shrink-0 mt-0.5" />
                )}
              </div>
              <p className={`text-[11px] line-clamp-2 leading-relaxed ${isActive ? 'text-gray-300' : 'text-gray-500'}`}>
                {preset.summaryNote}
              </p>
            </button>
          );
        })}
      </div>
    </div>
  );
};
