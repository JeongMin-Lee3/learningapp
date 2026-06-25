import type { CategoryFilter, RoutineCategory } from "./types";

export const CATEGORY_LABELS: Record<RoutineCategory, string> = {
  react: "React",
  nextjs: "Next.js",
  css: "CSS",
  typescript: "TypeScript",
  review: "복습",
};

export const FILTER_TABS: { value: CategoryFilter; label: string }[] = [
  { value: "all", label: "전체" },
  { value: "react", label: "React" },
  { value: "nextjs", label: "Next.js" },
  { value: "css", label: "CSS" },
  { value: "typescript", label: "TypeScript" },
];

export const DIFFICULTY_LABELS: Record<
  import("./types").RoutineDifficulty,
  string
> = {
  easy: "쉬움",
  normal: "보통",
  hard: "어려움",
};
