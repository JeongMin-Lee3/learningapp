import { useMemo, useState } from "react";
import {
  initialRoutines,
  type CategoryFilter,
  type LearningRoutine,
} from "../../entities/routine";
import { CategoryTabs } from "../../features/routines/category-tabs/CategoryTabs";
import { RoutineList } from "../../features/routines/routine-list/RoutineList";
import { RoutineDetail } from "../../features/routines/routine-detail/RoutineDetail";
import { RoutineForm } from "../../features/routines/routine-form/RoutineForm";
import { RoutineStats } from "../../features/routines/routine-stats/RoutineStats";
import "./RoutineDashboard.css";

export function RoutineDashboard() {
  const [routines, setRoutines] = useState<LearningRoutine[]>(initialRoutines);
  const [selectedCategory, setSelectedCategory] =
    useState<CategoryFilter>("all");
  const [selectedRoutineId, setSelectedRoutineId] = useState<string | null>(
    initialRoutines[0]?.id ?? null,
  );

  const filteredRoutines = useMemo(() => {
    if (selectedCategory === "all") return routines;
    return routines.filter((r) => r.category === selectedCategory);
  }, [routines, selectedCategory]);

  const selectedRoutine = useMemo(
    () => routines.find((r) => r.id === selectedRoutineId) ?? null,
    [routines, selectedRoutineId],
  );

  const completedCount = routines.filter((r) => r.completed).length;
  const completionRate =
    routines.length === 0
      ? 0
      : Math.round((completedCount / routines.length) * 100);

  const handleToggleComplete = (id: string) => {
    setRoutines((prev) =>
      prev.map((r) => (r.id === id ? { ...r, completed: !r.completed } : r)),
    );
  };

  const handleAddRoutine = (
    data: Omit<LearningRoutine, "id" | "completed">,
  ) => {
    const newRoutine: LearningRoutine = {
      ...data,
      id: crypto.randomUUID(),
      completed: false,
    };
    setRoutines((prev) => [...prev, newRoutine]);
    setSelectedRoutineId(newRoutine.id);
  };

  const handleSelectCategory = (category: CategoryFilter) => {
    setSelectedCategory(category);
    const nextList =
      category === "all"
        ? routines
        : routines.filter((r) => r.category === category);
    if (
      selectedRoutineId &&
      !nextList.some((r) => r.id === selectedRoutineId)
    ) {
      setSelectedRoutineId(nextList[0]?.id ?? null);
    }
  };

  return (
    <div className="routine-dashboard">
      <header className="routine-dashboard__header">
        <h1 className="routine-dashboard__title">하루 학습 루틴</h1>
        <p className="routine-dashboard__subtitle">
          카테고리별로 루틴을 확인하고 오늘의 학습을 완료해 보세요.
        </p>
      </header>

      <RoutineStats
        totalCount={routines.length}
        completedCount={completedCount}
        completionRate={completionRate}
      />

      <CategoryTabs
        selectedCategory={selectedCategory}
        onSelectCategory={handleSelectCategory}
      />

      <div className="routine-dashboard__main">
        <div className="routine-dashboard__list">
          <h2 className="routine-dashboard__section-title">루틴 목록</h2>
          <RoutineList
            routines={filteredRoutines}
            selectedRoutineId={selectedRoutineId}
            onSelectRoutine={setSelectedRoutineId}
            onToggleComplete={handleToggleComplete}
          />
        </div>

        <div className="routine-dashboard__side">
          <RoutineDetail
            routine={selectedRoutine}
            onToggleComplete={handleToggleComplete}
          />
          <RoutineForm onAddRoutine={handleAddRoutine} />
        </div>
      </div>
    </div>
  );
}
