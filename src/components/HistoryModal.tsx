import React from 'react';
import { HistoryItem } from '../types';
import { X, Trash2, ExternalLink, Calendar, User, BookOpen } from 'lucide-react';

interface HistoryModalProps {
  isOpen: boolean;
  onClose: () => void;
  history: HistoryItem[];
  onSelectHistory: (item: HistoryItem) => void;
  onClearHistory: () => void;
  onDeleteHistoryItem: (id: string) => void;
}

export const HistoryModal: React.FC<HistoryModalProps> = ({
  isOpen,
  onClose,
  history,
  onSelectHistory,
  onClearHistory,
  onDeleteHistoryItem,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-[#2D2D2D]/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[85vh] flex flex-col shadow-xl border border-[#EEE7DE] animate-scaleUp">
        {/* Header */}
        <div className="p-5 border-b border-[#EEE7DE] flex items-center justify-between">
          <div>
            <h3 className="text-base font-bold text-[#2D2D2D]">저장된 오개념 진단 이력</h3>
            <p className="text-xs text-gray-500">
              선생님께서 보관하신 공통수학1 맞춤 처방전 목록 ({history.length}건)
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-gray-400 hover:text-[#2D2D2D] rounded-full hover:bg-[#FAF9F7] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-5 overflow-y-auto flex-1 space-y-3">
          {history.length === 0 ? (
            <div className="text-center py-12 text-gray-400 text-xs">
              저장된 진단 이력이 없습니다. <br />
              오개념 진단을 수행한 후 '이력 저장' 버튼을 눌러보세요.
            </div>
          ) : (
            history.map((item) => (
              <div
                key={item.id}
                className="p-4 bg-[#FAF9F7] hover:bg-white rounded-2xl border border-[#EEE7DE] hover:border-[#2D2D2D] transition-all flex items-start justify-between gap-3 group shadow-2xs"
              >
                <div
                  onClick={() => {
                    onSelectHistory(item);
                    onClose();
                  }}
                  className="flex-1 cursor-pointer space-y-1.5"
                >
                  <div className="flex items-center space-x-2 text-xs">
                    <span className="px-2 py-0.5 rounded-md bg-[#FFF5F5] text-[#FF6B6B] border border-[#FFE4E4] font-bold text-[11px]">
                      {item.unit}
                    </span>
                    <span className="flex items-center space-x-1 text-gray-500 text-[11px]">
                      <User className="w-3 h-3 text-gray-400" />
                      <span>{item.studentName}</span>
                    </span>
                    <span className="flex items-center space-x-1 text-gray-400 text-[11px]">
                      <Calendar className="w-3 h-3" />
                      <span>{item.createdAt}</span>
                    </span>
                  </div>

                  <h4 className="font-bold text-[#2D2D2D] text-sm group-hover:text-[#FF6B6B] transition-colors">
                    {item.result.summary}
                  </h4>

                  <p className="text-xs text-gray-600 line-clamp-1">
                    오개념: {item.result.misconceptDetails.title}
                  </p>
                </div>

                <div className="flex items-center space-x-1 shrink-0 pt-1">
                  <button
                    onClick={() => {
                      onSelectHistory(item);
                      onClose();
                    }}
                    className="p-2 text-[#2D2D2D] hover:bg-[#F5F1EE] rounded-xl transition-colors cursor-pointer"
                    title="리포트 열기"
                  >
                    <ExternalLink className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => onDeleteHistoryItem(item.id)}
                    className="p-2 text-gray-400 hover:text-[#E55D5D] hover:bg-[#FFF5F5] rounded-xl transition-colors cursor-pointer"
                    title="이력 삭제"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        {history.length > 0 && (
          <div className="p-4 border-t border-[#EEE7DE] bg-[#FAF9F7] rounded-b-3xl flex justify-between items-center">
            <button
              onClick={onClearHistory}
              className="text-xs text-[#E55D5D] font-bold hover:underline flex items-center space-x-1 cursor-pointer"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>전체 이력 삭제</span>
            </button>
            <button
              onClick={onClose}
              className="px-4 py-2 bg-[#2D2D2D] text-white font-bold text-xs rounded-xl hover:bg-black cursor-pointer transition-colors"
            >
              닫기
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
