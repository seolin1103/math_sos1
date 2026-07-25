import { UnitCategory, MisconceptTemplate } from '../types';

export const COMMON_MATH_UNITS: UnitCategory[] = [
  {
    id: 'polynomials',
    name: 'I. 다항식',
    description: '다항식의 연산, 항등식과 나머지정리, 인수분해',
    standards: [
      {
        id: 'std-10-01-01',
        code: '[10공수1-01-01]',
        title: '다항식의 사칙연산',
        description: '다항식의 덧셈, 뺄셈, 곱셈, 나눗셈 등 사칙연산을 수행할 수 있다.',
      },
      {
        id: 'std-10-01-02',
        code: '[10공수1-01-02]',
        title: '항등식과 나머지정리',
        description: '항등식의 성질과 나머지정리의 의미를 이해하고 이를 활용하여 문제를 해결할 수 있다.',
      },
      {
        id: 'std-10-01-03',
        code: '[10공수1-01-03]',
        title: '인수분해',
        description: '다항식의 인수분해 공식을 이해하고 복잡한 다항식을 인수분해할 수 있다.',
      },
    ],
  },
  {
    id: 'equations',
    name: 'II. 방정식과 부등식',
    description: '복소수와 이차방정식, 이차방정식과 이차함수, 여러 가지 방정식과 부등식',
    standards: [
      {
        id: 'std-10-02-01',
        code: '[10공수1-02-01]',
        title: '복소수의 뜻과 연산',
        description: '복소수의 뜻과 성질을 이해하고, 복소수의 사칙연산을 할 수 있다.',
      },
      {
        id: 'std-10-02-02',
        code: '[10공수1-02-02]',
        title: '이차방정식의 판별식과 근과 계수의 관계',
        description: '이차방정식의 실근과 허근, 판별식을 이해하고 근과 계수의 관계를 활용할 수 있다.',
      },
      {
        id: 'std-10-02-03',
        code: '[10공수1-02-03]',
        title: '이차방정식과 이차함수의 관계',
        description: '이차방정식과 이차함수의 관계를 이해하고, 직선의 위치 관계를 판별할 수 있다.',
      },
      {
        id: 'std-10-02-04',
        code: '[10공수1-02-04]',
        title: '제한된 범위에서의 이차함수의 최대·최소',
        description: '제한된 범위(범주)에서 이차함수의 최댓값과 최솟값을 구할 수 있다.',
      },
      {
        id: 'std-10-02-05',
        code: '[10공수1-02-05]',
        title: '여러 가지 방정식과 부등식',
        description: '삼·사차방정식, 연립이차방정식, 절댓값 기호를 포함한 부등식을 풀 수 있다.',
      },
    ],
  },
  {
    id: 'matrices',
    name: 'III. 행렬 (2022 개정 신설)',
    description: '행렬의 뜻과 연산, 행렬의 곱셈 성질',
    standards: [
      {
        id: 'std-10-03-01',
        code: '[10공수1-03-01]',
        title: '행렬의 뜻과 덧셈·뺄셈·실수배',
        description: '행렬의 정의와 꼴을 알고, 행렬의 덧셈, 뺄셈, 실수배 연산을 수행할 수 있다.',
      },
      {
        id: 'std-10-03-02',
        code: '[10공수1-03-02]',
        title: '행렬의 곱셈과 성질',
        description: '행렬의 곱셈을 정의하고, 교환법칙이 성립하지 않음을 이해하며 실생활 상황에 적용할 수 있다.',
      },
    ],
  },
  {
    id: 'combinatorics',
    name: 'IV. 경우의 수',
    description: '합의 법칙, 곱의 법칙, 순열과 조합',
    standards: [
      {
        id: 'std-10-04-01',
        code: '[10공수1-04-01]',
        title: '합의 법칙과 곱의 법칙',
        description: '사건의 일어남에 따른 합의 법칙과 곱의 법칙을 이해하고 경우의 수를 구할 수 있다.',
      },
      {
        id: 'std-10-04-02',
        code: '[10공수1-04-02]',
        title: '순열과 조합',
        description: '순열과 조합의 의미를 이해하고, 실생활 및 수학 문제 상황에서 경우의 수를 구하는 공식을 적용할 수 있다.',
      },
    ],
  },
];

export const MISCONCEPT_TEMPLATES: MisconceptTemplate[] = [
  {
    id: 'poly-sub-sign',
    unitId: 'polynomials',
    title: '다항식 뺄셈 시 괄호 부호 처리 미숙',
    exampleError: 'A - (B + C) 계산 시 A - B + C 로 괄호 안 부호를 분배하지 않고 오답 산출',
    correctConcept: '다항식을 뺄 때 괄호 앞의 음수 기호는 괄호 안의 모든 항에 분배되어 부호가 반대로 바뀐다.',
  },
  {
    id: 'quadratic-range',
    unitId: 'equations',
    title: '이차함수 제한 범위(x값 범주) 고려 누락',
    exampleError: '제한된 x 범위 [a,b]가 주어졌으나 무조건 꼭짓점 y값만을 최댓값/최솟값으로 판별함',
    correctConcept: '꼭짓점의 x좌표가 제한된 범위 내에 존재하는지 먼저 확인하고, 꼭짓점과 제한 범위 양 끝점의 함숫값을 모두 비교해야 한다.',
  },
  {
    id: 'complex-i-condition',
    unitId: 'equations',
    title: '복소수 성질 적용 시 조건 누락',
    exampleError: '√(-3) × √(-12) = √36 = 6 으로 계산하여 음수 부호(-) 규칙 누락',
    correctConcept: 'a<0, b<0일 때 √(a)√(b) = -√(ab) 이며, 음수의 제곱근은 먼저 √a i 형태로 변환 후 연산해야 한다.',
  },
  {
    id: 'matrix-commute',
    unitId: 'matrices',
    title: '행렬 곱셈 교환법칙 오인 (AB = BA 착각)',
    exampleError: '(A+B)^2 = A^2 + 2AB + B^2 공식을 행렬에 그대로 적용함',
    correctConcept: '행렬의 곱셈은 일반적으로 교환법칙 AB = BA가 성립하지 않으므로 (A+B)^2 = A^2 + AB + BA + B^2 로 계산해야 한다.',
  },
  {
    id: 'quadratic-roots-coeff',
    unitId: 'equations',
    title: '근과 계수의 관계 최고차항 계수 미확인',
    exampleError: 'ax^2 + bx + c = 0 에서 두 근의 합을 -b, 곱을 c로만 간주 (a=1로 착각)',
    correctConcept: '이차방정식의 근과 계수의 관계에서 두 근의 합은 -b/a, 곱은 c/a 이므로 최고차항 계수 a로 나눠주어야 한다.',
  },
  {
    id: 'combinatorics-rule-mix',
    unitId: 'combinatorics',
    title: '합의 법칙과 곱의 법칙 적용 혼동',
    exampleError: '연속적으로 일어나는 사건에 합의 법칙을 적용하거나, 동시에 일어나지 않는 사건에 곱의 법칙을 적용함',
    correctConcept: '사건 A와 B가 동시에(연속하여) 일어나는 경우 곱의 법칙을, 동시에 일어나지 않는 별개의 경우 합의 법칙을 적용한다.',
  },
];
