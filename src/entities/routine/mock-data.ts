import type { LearningRoutine } from "./types";

export const initialRoutines: LearningRoutine[] = [
  {
    id: "1",
    title: "React Hooks 심화",
    category: "react",
    difficulty: "normal",
    estimatedMinutes: 45,
    description:
      "useEffect, useMemo, useCallback의 의존성 배열과 클로저 동작을 복습합니다.",
    completed: true,
  },
  {
    id: "2",
    title: "React Context API",
    category: "react",
    difficulty: "easy",
    estimatedMinutes: 30,
    description:
      "Context Provider와 Consumer 패턴으로 전역 상태를 공유하는 방법을 학습합니다.",
    completed: false,
  },
  {
    id: "3",
    title: "Next.js App Router",
    category: "nextjs",
    difficulty: "hard",
    estimatedMinutes: 60,
    description:
      "app 디렉터리 기반 라우팅, 레이아웃, 로딩 UI를 실습합니다.",
    completed: true,
  },
  {
    id: "4",
    title: "Next.js Server Actions",
    category: "nextjs",
    difficulty: "normal",
    estimatedMinutes: 45,
    description:
      "서버 액션으로 폼 제출과 데이터 변경을 처리하는 패턴을 익힙니다.",
    completed: false,
  },
  {
    id: "5",
    title: "CSS Grid 레이아웃",
    category: "css",
    difficulty: "normal",
    estimatedMinutes: 40,
    description:
      "grid-template, gap, area를 활용한 반응형 페이지 레이아웃을 만듭니다.",
    completed: true,
  },
  {
    id: "6",
    title: "CSS Flexbox 복습",
    category: "css",
    difficulty: "easy",
    estimatedMinutes: 20,
    description:
      "flex-direction, justify-content, align-items로 컴포넌트 정렬을 연습합니다.",
    completed: false,
  },
  {
    id: "7",
    title: "TypeScript 제네릭",
    category: "typescript",
    difficulty: "hard",
    estimatedMinutes: 50,
    description:
      "제네릭 함수와 제네릭 인터페이스로 재사용 가능한 타입을 설계합니다.",
    completed: false,
  },
  {
    id: "8",
    title: "TypeScript 유틸리티 타입",
    category: "typescript",
    difficulty: "normal",
    estimatedMinutes: 35,
    description:
      "Partial, Pick, Omit, Record 등 내장 유틸리티 타입 활용법을 학습합니다.",
    completed: true,
  },
  {
    id: "9",
    title: "주간 복습 퀴즈",
    category: "review",
    difficulty: "easy",
    estimatedMinutes: 25,
    description:
      "이번 주 학습한 React와 TypeScript 핵심 개념을 퀴즈로 점검합니다.",
    completed: false,
  },
  {
    id: "10",
    title: "React 성능 최적화",
    category: "react",
    difficulty: "hard",
    estimatedMinutes: 90,
    description:
      "React.memo, lazy, Suspense를 활용한 렌더링 최적화 전략을 실습합니다.",
    completed: false,
  },
];
