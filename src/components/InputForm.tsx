import React, { useState } from 'react';
import { COMMON_MATH_UNITS, MISCONCEPT_TEMPLATES } from '../data/curriculumData';
import { SampleProblem } from '../types';
import {
  BookOpen,
  FileCode,
  User,
  Upload,
  X,
  Stethoscope,
  ShieldCheck,
  HelpCircle,
  Image as ImageIcon,
  CheckCircle,
  XCircle,
} from 'lucide-react';

interface InputFormProps {
  onSubmit: (formData: {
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
  }) => void;
  isLoading: boolean;
  selectedPreset?: SampleProblem | null;
}

export const InputForm: React.FC<InputFormProps> = ({
  onSubmit,
  isLoading,
  selectedPreset,
}) => {
  // Form States
  const [selectedUnitId, setSelectedUnitId] = useState<string>('equations');
  const [selectedStandardCode, setSelectedStandardCode] = useState<string>('[10공수1-02-04]');
  const [problemText, setProblemText] = useState<string>(
    selectedPreset?.problemText ||
      `[고1 3월 모의고사 변형]\n실수 x가 0 ≤ x ≤ 3 일 때, 이차함수 f(x) = -(x - 2)^2 + 5 의 최댓값 M과 최솟값 m에 대하여 M + m 의 값을 구하시오.`
  );
  const [problemImage, setProblemImage] = useState<string | null>(null);
  const [standardSolution, setStandardSolution] = useState<string>(
    selectedPreset?.standardSolution ||
      `1단계: 이차함수 f(x) = -(x - 2)^2 + 5 의 위로 볼록한 포물선이며 꼭짓점의 좌표는 (2, 5)입니다.\n2단계: 주어진 x의 제한된 범위 0 ≤ x ≤ 3 에 꼭짓점의 x좌표 x = 2 가 포함됩니다. (최댓값 M = 5)\n3단계: 제한된 범위 양 끝점 f(0) = 1, f(3) = 4 함숫값 비교.\n4단계: 최솟값 m = f(0) = 1 입니다.\n5단계: M + m = 5 + 1 = 6`
  );
  const [studentName, setStudentName] = useState<string>(selectedPreset?.studentName || '김수현 (가명)');
  const [studentSolutionText, setStudentSolutionText] = useState<string>(
    selectedPreset?.studentSolutionText ||
      `f(x) = -(x - 2)^2 + 5 이므로 꼭짓점은 (2, 5)입니다.\nx = 2 일 때 최댓값 M = 5 입니다.\n그리고 양 끝점 중 x = 3 을 넣어서 계산했습니다.\nf(3) = -(3 - 2)^2 + 5 = 4 이므로 최솟값 m = 4 입니다.\n따라서 M + m = 5 + 4 = 9 입니다.`
  );
  const [studentSolutionImage, setStudentSolutionImage] = useState<string | null>(null);
  const [isCorrect, setIsCorrect] = useState<boolean>(false);
  const [selectedMisconceptTemplate, setSelectedMisconceptTemplate] = useState<string>('quadratic-range');

  // React to preset change
  React.useEffect(() => {
    if (selectedPreset) {
      setSelectedUnitId(selectedPreset.unitId);
      setSelectedStandardCode(selectedPreset.standardCode);
      setProblemText(selectedPreset.problemText);
      setStandardSolution(selectedPreset.standardSolution);
      setStudentName(selectedPreset.studentName);
      setStudentSolutionText(selectedPreset.studentSolutionText);
      if (selectedPreset.misconceptTemplateId) {
        setSelectedMisconceptTemplate(selectedPreset.misconceptTemplateId);
      }
    }
  }, [selectedPreset]);

  // Current Unit & Standards
  const currentUnit = COMMON_MATH_UNITS.find((u) => u.id === selectedUnitId) || COMMON_MATH_UNITS[0];
  const currentMisconceptTemplates = MISCONCEPT_TEMPLATES.filter((m) => m.unitId === selectedUnitId);

  // Handle Image Uploads
  const handleImageUpload = (
    e: React.ChangeEvent<HTMLInputElement>,
    setImageState: (val: string | null) => void
  ) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImageState(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const activeStandard = currentUnit.standards.find((s) => s.code === selectedStandardCode);
    const standardTitle = activeStandard
      ? `${activeStandard.code} ${activeStandard.title}`
      : selectedStandardCode;

    onSubmit({
      unit: currentUnit.name,
      achievementStandard: standardTitle,
      problemText,
      problemImage,
      standardSolution,
      studentName,
      studentSolutionText,
      studentSolutionImage,
      isCorrect,
      selectedMisconceptTemplate:
        MISCONCEPT_TEMPLATES.find((t) => t.id === selectedMisconceptTemplate)?.title ||
        selectedMisconceptTemplate,
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* 1. 단원 및 성취기준 선택 */}
      <div className="bg-white p-5 rounded-2xl border border-[#EEE7DE] shadow-xs space-y-4">
        <div className="flex items-center space-x-2 border-b border-[#EEE7DE] pb-3">
          <span className="w-1.5 h-4 bg-[#FF6B6B] rounded-full"></span>
          <h3 className="text-xs font-bold uppercase tracking-wider text-gray-400">
            01. 2022 개정 [공통수학1] 단원 및 성취기준 선택
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* 단원 선택 */}
          <div>
            <label className="block text-xs font-semibold text-[#2D2D2D] mb-1">
              단원 선택 (4개 대단원)
            </label>
            <select
              value={selectedUnitId}
              onChange={(e) => {
                const newUnitId = e.target.value;
                setSelectedUnitId(newUnitId);
                const firstStd = COMMON_MATH_UNITS.find((u) => u.id === newUnitId)?.standards[0];
                if (firstStd) setSelectedStandardCode(firstStd.code);
              }}
              className="w-full px-3 py-2.5 bg-[#FAF9F7] border border-[#EEE7DE] rounded-xl text-xs font-medium text-[#2D2D2D] focus:outline-none focus:border-[#2D2D2D] focus:bg-white"
            >
              {COMMON_MATH_UNITS.map((unit) => (
                <option key={unit.id} value={unit.id}>
                  {unit.name} ({unit.description})
                </option>
              ))}
            </select>
          </div>

          {/* 성취기준 매핑 */}
          <div>
            <label className="block text-xs font-semibold text-[#2D2D2D] mb-1">
              핵심 성취기준 자동 매핑
            </label>
            <select
              value={selectedStandardCode}
              onChange={(e) => setSelectedStandardCode(e.target.value)}
              className="w-full px-3 py-2.5 bg-[#FAF9F7] border border-[#EEE7DE] rounded-xl text-xs font-medium text-[#2D2D2D] focus:outline-none focus:border-[#2D2D2D] focus:bg-white"
            >
              {currentUnit.standards.map((std) => (
                <option key={std.id} value={std.code}>
                  {std.code} {std.title}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* 선택한 성취기준 상세 설명 */}
        {currentUnit.standards.find((s) => s.code === selectedStandardCode) && (
          <div className="p-3 bg-[#FAF9F7] border border-[#EEE7DE] rounded-xl text-xs text-gray-700 flex items-start space-x-2">
            <span className="font-bold text-[#FF6B6B] shrink-0">성취기준 설명:</span>
            <span>
              {currentUnit.standards.find((s) => s.code === selectedStandardCode)?.description}
            </span>
          </div>
        )}
      </div>

      {/* 2. 기출 모의고사 문항 및 표준 해설 입력 */}
      <div className="bg-white p-5 rounded-2xl border border-[#EEE7DE] shadow-xs space-y-4">
        <div className="flex items-center justify-between border-b border-[#EEE7DE] pb-3">
          <div className="flex items-center space-x-2">
            <span className="w-1.5 h-4 bg-[#2D2D2D] rounded-full"></span>
            <h3 className="text-xs font-bold uppercase tracking-wider text-gray-400">
              02. 공통수학 모의고사/기출 문항 &amp; 정석 해설
            </h3>
          </div>
          <span className="text-[11px] text-gray-400">텍스트 및 이미지 첨부 가능</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* 문항 입력 */}
          <div className="space-y-2">
            <label className="block text-xs font-semibold text-[#2D2D2D]">
              기출 문항 지문 / 출처
            </label>
            <textarea
              rows={5}
              value={problemText}
              onChange={(e) => setProblemText(e.target.value)}
              placeholder="예: [고1 3월 모의고사 14번] 실수 x가 0 <= x <= 3 일 때..."
              className="w-full p-3 bg-[#FAF9F7] border border-[#EEE7DE] rounded-xl text-xs leading-relaxed text-[#2D2D2D] focus:outline-none focus:border-[#2D2D2D] focus:bg-white resize-y"
            />

            {/* 문항 이미지 첨부 */}
            <div>
              <label className="block text-[11px] font-medium text-gray-500 mb-1">
                문항 이미지 첨부 (선택)
              </label>
              {problemImage ? (
                <div className="relative inline-block border border-[#EEE7DE] rounded-xl overflow-hidden group">
                  <img src={problemImage} alt="Problem" className="h-24 object-contain bg-[#FAF9F7]" />
                  <button
                    type="button"
                    onClick={() => setProblemImage(null)}
                    className="absolute top-1 right-1 p-1 bg-[#FF6B6B] text-white rounded-full hover:bg-red-600 cursor-pointer"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </div>
              ) : (
                <label className="flex items-center space-x-2 px-3 py-2 bg-[#FAF9F7] border border-dashed border-[#EEE7DE] rounded-xl text-xs text-gray-600 cursor-pointer hover:bg-[#F5F1EE] transition-colors">
                  <Upload className="w-4 h-4 text-gray-400" />
                  <span>문항 시험지 이미지 첨부...</span>
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) => handleImageUpload(e, setProblemImage)}
                  />
                </label>
              )}
            </div>
          </div>

          {/* 표준 해설 및 출제 의도 */}
          <div className="space-y-2">
            <label className="block text-xs font-semibold text-[#2D2D2D]">
              정석 출제 의도 및 표준 해설지
            </label>
            <textarea
              rows={7}
              value={standardSolution}
              onChange={(e) => setStandardSolution(e.target.value)}
              placeholder="정석 해설의 단계별 풀이 과정 및 정답을 입력하세요..."
              className="w-full p-3 bg-[#FAF9F7] border border-[#EEE7DE] rounded-xl text-xs leading-relaxed text-[#2D2D2D] focus:outline-none focus:border-[#2D2D2D] focus:bg-white resize-y"
            />
          </div>
        </div>
      </div>

      {/* 3. 학생 답안 및 풀이 과정 입력 */}
      <div className="bg-white p-5 rounded-2xl border border-[#EEE7DE] shadow-xs space-y-4">
        <div className="flex items-center justify-between border-b border-[#EEE7DE] pb-3">
          <div className="flex items-center space-x-2">
            <span className="w-1.5 h-4 bg-[#FF6B6B] rounded-full"></span>
            <h3 className="text-xs font-bold uppercase tracking-wider text-gray-400">
              03. 학생 가명 &amp; 제출 답안 풀이 과정
            </h3>
          </div>
          <div className="flex items-center space-x-2">
            <span className="text-xs text-gray-400">채점 결과:</span>
            <button
              type="button"
              onClick={() => setIsCorrect(false)}
              className={`px-2.5 py-1 rounded-lg text-xs font-bold flex items-center space-x-1 transition-colors cursor-pointer ${
                !isCorrect
                  ? 'bg-[#FFF5F5] text-[#E55D5D] border border-[#FFE4E4]'
                  : 'bg-[#F5F1EE] text-gray-500'
              }`}
            >
              <XCircle className="w-3.5 h-3.5" />
              <span>오답 (권장)</span>
            </button>
            <button
              type="button"
              onClick={() => setIsCorrect(true)}
              className={`px-2.5 py-1 rounded-lg text-xs font-bold flex items-center space-x-1 transition-colors cursor-pointer ${
                isCorrect
                  ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                  : 'bg-[#F5F1EE] text-gray-500'
              }`}
            >
              <CheckCircle className="w-3.5 h-3.5" />
              <span>정답</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* 학생 가명 */}
          <div>
            <label className="block text-xs font-semibold text-[#2D2D2D] mb-1">
              학생 가명 (개인정보 보호)
            </label>
            <input
              type="text"
              value={studentName}
              onChange={(e) => setStudentName(e.target.value)}
              placeholder="예: 김수현 (가명)"
              className="w-full px-3 py-2 bg-[#FAF9F7] border border-[#EEE7DE] rounded-xl text-xs font-medium text-[#2D2D2D] focus:outline-none focus:border-[#2D2D2D] focus:bg-white"
            />
          </div>

          {/* 오개념 사전 DB 템플릿 선택 */}
          <div className="md:col-span-2">
            <label className="block text-xs font-semibold text-[#2D2D2D] mb-1">
              오개념 사전 DB 템플릿 지정 (선택/커스텀)
            </label>
            <select
              value={selectedMisconceptTemplate}
              onChange={(e) => setSelectedMisconceptTemplate(e.target.value)}
              className="w-full px-3 py-2 bg-[#FAF9F7] border border-[#EEE7DE] rounded-xl text-xs font-medium text-[#2D2D2D] focus:outline-none focus:border-[#2D2D2D] focus:bg-white"
            >
              <option value="">AI 자동 분류에 맡기기</option>
              {currentMisconceptTemplates.map((m) => (
                <option key={m.id} value={m.id}>
                  [{m.title}] - {m.exampleError}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* 학생 풀이 과정 입력 & 자필 풀이 이미지 */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-1">
          <div>
            <label className="block text-xs font-semibold text-[#2D2D2D] mb-1">
              학생 풀이 과정 (텍스트)
            </label>
            <textarea
              rows={5}
              value={studentSolutionText}
              onChange={(e) => setStudentSolutionText(e.target.value)}
              placeholder="학생이 실제로 시험지나 연습장에 작성한 풀이 과정을 입력하세요..."
              className="w-full p-3 bg-[#FAF9F7] border border-[#EEE7DE] rounded-xl text-xs leading-relaxed text-[#2D2D2D] focus:outline-none focus:border-[#2D2D2D] focus:bg-white resize-y"
            />
          </div>

          {/* 학생 자필 풀이 이미지 첨부 */}
          <div>
            <label className="block text-xs font-semibold text-[#2D2D2D] mb-1">
              자필 풀이 과정 이미지 첨부 (Multimodal AI 지원)
            </label>
            {studentSolutionImage ? (
              <div className="relative inline-block border border-[#EEE7DE] rounded-xl overflow-hidden group">
                <img
                  src={studentSolutionImage}
                  alt="Student Solution"
                  className="h-28 object-contain bg-[#FAF9F7]"
                />
                <button
                  type="button"
                  onClick={() => setStudentSolutionImage(null)}
                  className="absolute top-1 right-1 p-1 bg-[#FF6B6B] text-white rounded-full hover:bg-red-600 cursor-pointer"
                >
                  <X className="w-3 h-3" />
                </button>
              </div>
            ) : (
              <label className="flex flex-col items-center justify-center p-6 bg-[#FAF9F7] border-2 border-dashed border-[#EEE7DE] rounded-2xl text-xs text-gray-600 cursor-pointer hover:bg-[#F5F1EE] transition-colors h-28">
                <ImageIcon className="w-6 h-6 text-[#FF6B6B] mb-1" />
                <span className="font-semibold text-[#2D2D2D]">학생 자필 답안 이미지 업로드</span>
                <span className="text-[10px] text-gray-400">손글씨/시험지 촬영 사진</span>
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) => handleImageUpload(e, setStudentSolutionImage)}
                />
              </label>
            )}
          </div>
        </div>
      </div>

      {/* 개인정보 및 검수 안내 */}
      <div className="bg-[#FAF9F7] border border-[#EEE7DE] rounded-2xl p-4 text-xs text-gray-700 flex items-start space-x-2.5">
        <ShieldCheck className="w-4 h-4 text-[#FF6B6B] shrink-0 mt-0.5" />
        <div className="leading-relaxed">
          <p className="font-bold text-[#2D2D2D]">개인정보 보호 및 교사 전문성 검수 지침</p>
          <p className="text-[11px] text-gray-500 mt-0.5">
            학생 실명 대신 가명을 사용하며, 생성된 오개념 진단 결과 및 추천 피드백/발문은 교사의 전문적 판단을 돕는 참고용 자료입니다.
          </p>
        </div>
      </div>

      {/* Submit Button */}
      <button
        type="submit"
        disabled={isLoading}
        className="w-full py-4 px-6 bg-[#2D2D2D] hover:bg-black text-white font-bold text-sm rounded-xl shadow-sm transition-colors disabled:opacity-60 flex items-center justify-center space-x-2 cursor-pointer"
      >
        {isLoading ? (
          <>
            <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
            <span>AI가 공통수학1 오개념 분석 &amp; 3단계 발문 생성 중...</span>
          </>
        ) : (
          <>
            <Stethoscope className="w-5 h-5 text-[#FF6B6B]" />
            <span>공통수학1 핀포인트 오개념 진단 &amp; 맞춤 처방전 생성</span>
          </>
        )}
      </button>
    </form>
  );
};
