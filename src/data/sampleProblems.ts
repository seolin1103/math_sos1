import { SampleProblem } from '../types';

export const SAMPLE_PROBLEMS: SampleProblem[] = [
  {
    id: 'sample-quadratic-range',
    title: '[사례1] 이차함수 제한 범위 최댓값 누락 (고1 모의고사 기출)',
    unitId: 'equations',
    standardCode: '[10공수1-02-04]',
    problemText: `[고1 3월 모의고사 변형]
실수 x가 0 ≤ x ≤ 3 일 때, 이차함수 f(x) = -(x - 2)^2 + 5 의 최댓값 M과 최솟값 m에 대하여 M + m 의 값을 구하시오.`,
    standardSolution: `1단계: 이차함수 f(x) = -(x - 2)^2 + 5 의 위로 볼록한 포물선이며 꼭짓점의 좌표는 (2, 5)입니다.
2단계: 주어진 x의 제한된 범위 0 ≤ x ≤ 3 에 꼭짓점의 x좌표인 x = 2 가 포함됩니다.
   - 따라서 최댓값 M = f(2) = 5 입니다.
3단계: 제한된 범위의 양 끝점 x = 0 과 x = 3 에서의 함숫값을 비교합니다.
   - f(0) = -(0 - 2)^2 + 5 = -4 + 5 = 1
   - f(3) = -(3 - 2)^2 + 5 = -1 + 5 = 4
4단계: 범위 내에서 가장 작은 함숫값인 f(0) = 1 이 최솟값 m 입니다.
5단계: 따라서 M + m = 5 + 1 = 6 입니다.`,
    studentName: '김수현 (가명)',
    studentSolutionText: `f(x) = -(x - 2)^2 + 5 이므로 꼭짓점은 (2, 5)입니다.
x = 2 일 때 최댓값 M = 5 입니다.
그리고 양 끝점 중 x = 3 을 넣어서 계산했습니다.
f(3) = -(3 - 2)^2 + 5 = 4 이므로 최솟값 m = 4 입니다.
따라서 M + m = 5 + 4 = 9 입니다.`,
    misconceptTemplateId: 'quadratic-range',
    summaryNote: '꼭짓점(x=2)과 양 끝점(x=0, x=3)의 함숫값 전체 비교를 하지 않고 x=3만 확인하여 최솟값을 잘못 선택함',
  },
  {
    id: 'sample-poly-subtract',
    title: '[사례2] 다항식의 뺄셈 괄호 전개 부호 실수 (기출 유형)',
    unitId: 'polynomials',
    standardCode: '[10공수1-01-01]',
    problemText: `두 다항식 A = 2x^2 - 3x + 5, B = x^2 - 5x + 2 에 대하여 A - 2B 를 계산하여 정리하시오.`,
    standardSolution: `1단계: A - 2B = (2x^2 - 3x + 5) - 2(x^2 - 5x + 2)
2단계: -2를 다항식 B의 각 항에 분배합니다.
   - -2 × x^2 = -2x^2
   - -2 × (-5x) = +10x  (★ 음수 × 음수 = 양수)
   - -2 × 2 = -4
   따라서 2x^2 - 3x + 5 - 2x^2 + 10x - 4
3단계: 동류항끼리 모아서 정리합니다.
   - (2 - 2)x^2 + (-3 + 10)x + (5 - 4) = 0x^2 + 7x + 1 = 7x + 1 입니다.`,
    studentName: '이민아 (가명)',
    studentSolutionText: `A - 2B = (2x^2 - 3x + 5) - 2(x^2 - 5x + 2)
= 2x^2 - 3x + 5 - 2x^2 - 10x + 4
= -13x + 9 입니다.`,
    misconceptTemplateId: 'poly-sub-sign',
    summaryNote: '-2를 (x^2 - 5x + 2)에 전개할 때 -2*(-5x)를 -10x로, -2*2를 +4로 부호를 잘못 처리함',
  },
  {
    id: 'sample-matrix-commute',
    title: '[사례3] 행렬의 곱셈 교환법칙 오인 (2022 개정 신설)',
    unitId: 'matrices',
    standardCode: '[10공수1-03-02]',
    problemText: `두 2×2 이차정방행렬 A, B에 대하여 (A + B)^2 = A^2 + 2AB + B^2 이 성립하기 위한 필요충분조건을 구하고 이유를 설명하시오.`,
    standardSolution: `1단계: (A + B)^2 = (A + B)(A + B) = A^2 + AB + BA + B^2 입니다.
2단계: 문제에서 주어진 식은 A^2 + 2AB + B^2 이므로,
   A^2 + AB + BA + B^2 = A^2 + 2AB + B^2 이 성립해야 합니다.
3단계: 양변에서 A^2 과 B^2 을 빼고 정리하면 AB + BA = 2AB 
   즉, BA = AB (또는 AB = BA) 가 되어야 합니다.
4단계: 일반적으로 행렬의 곱셈에서는 교환법칙 AB = BA 가 성립하지 않으므로, 이 식이 성립하기 위한 조건은 'AB = BA' (두 행렬 A, B의 곱셈 교환법칙 성립) 입니다.`,
    studentName: '박지호 (가명)',
    studentSolutionText: `(A + B)^2 = (A + B)(A + B) = A^2 + AB + BA + B^2 입니다.
실수의 곱셈처럼 AB와 BA는 항상 같으므로 AB + BA = 2AB 입니다.
따라서 모든 행렬 A, B에 대해 무조건 성립합니다.`,
    misconceptTemplateId: 'matrix-commute',
    summaryNote: '실수 수체계의 곱셈 교환법칙을 행렬에 오적용하여 AB와 BA가 항상 같다고 착각함',
  },
  {
    id: 'sample-complex-i',
    title: '[사례4] 복소수 허수단위 i 연산 조건 누락',
    unitId: 'equations',
    standardCode: '[10공수1-02-01]',
    problemText: `다음 복소수의 식을 간단히 하시오: √( -3 ) × √( -12 ) + √( -18 ) / √( -2 )`,
    standardSolution: `1단계: 음수의 제곱근은 먼저 i를 이용하여 표현합니다.
   - √(-3) = √3 i,  √(-12) = √12 i = 2√3 i
   - √(-18) = 3√2 i,  √(-2) = √2 i
2단계: 첫 번째 항 계산:
   - √(-3) × √(-12) = (√3 i) × (2√3 i) = 6 i^2 = -6  (★ i^2 = -1)
3단계: 두 번째 항 계산:
   - √(-18) / √(-2) = (3√2 i) / (√2 i) = 3
4단계: 두 항을 더합니다:
   - (-6) + 3 = -3 입니다.`,
    studentName: '최동현 (가명)',
    studentSolutionText: `√(-3) × √(-12) = √((-3) × (-12)) = √36 = 6 입니다.
그리고 √(-18) / √(-2) = √((-18) / (-2)) = √9 = 3 입니다.
따라서 6 + 3 = 9 입니다.`,
    misconceptTemplateId: 'complex-i-condition',
    summaryNote: 'a<0, b<0일 때 √(a)√(b) = -√(ab) 규칙을 누락하고 일반 실수의 제곱근 성질을 그대로 적용함',
  },
];
