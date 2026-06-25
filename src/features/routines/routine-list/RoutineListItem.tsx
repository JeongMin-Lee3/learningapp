import {
  CATEGORY_LABELS,
  DIFFICULTY_LABELS,
} from "../../../entities/routine";
import type { LearningRoutine } from "../../../entities/routine";
import "./RoutineListItem.css";

type RoutineListItemProps = {
  routine: LearningRoutine;
  isSelected: boolean;
  onSelect: (id: string) => void;
  onToggleComplete: (id: string) => void;
};

export function RoutineListItem({
  routine,
  isSelected,
  onSelect,
  onToggleComplete,
}: RoutineListItemProps) {
  return (
    <li
      className={`routine-list-item ${isSelected ? "routine-list-item--selected" : ""} ${routine.completed ? "routine-list-item--completed" : ""}`}
    >
      <button
        type="button"
        className="routine-list-item__content"
        onClick={() => onSelect(routine.id)}
      >
        <span className="routine-list-item__title">{routine.title}</span>
        <span className="routine-list-item__meta">
          {CATEGORY_LABELS[routine.category]} · {DIFFICULTY_LABELS[routine.difficulty]} · {routine.estimatedMinutes}분
        </span>
      </button>
      <label className="routine-list-item__check">
        <input
          type="checkbox"
          checked={routine.completed}
          onChange={() => onToggleComplete(routine.id)}
          aria-label={`${routine.title} 완료`}
        />
        <span>완료</span>
      </label>
    </li>
  );
}
