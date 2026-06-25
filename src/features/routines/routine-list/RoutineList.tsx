import type { LearningRoutine } from "../../../entities/routine";
import { RoutineListItem } from "./RoutineListItem";
import "./RoutineList.css";

type RoutineListProps = {
  routines: LearningRoutine[];
  selectedRoutineId: string | null;
  onSelectRoutine: (id: string) => void;
  onToggleComplete: (id: string) => void;
};

export function RoutineList({
  routines,
  selectedRoutineId,
  onSelectRoutine,
  onToggleComplete,
}: RoutineListProps) {
  if (routines.length === 0) {
    return (
      <p className="routine-list__empty">해당 카테고리에 루틴이 없습니다.</p>
    );
  }

  return (
    <ul className="routine-list">
      {routines.map((routine) => (
        <RoutineListItem
          key={routine.id}
          routine={routine}
          isSelected={routine.id === selectedRoutineId}
          onSelect={onSelectRoutine}
          onToggleComplete={onToggleComplete}
        />
      ))}
    </ul>
  );
}
