import {
  CATEGORY_LABELS,
  DIFFICULTY_LABELS,
} from "../../../entities/routine";
import type { LearningRoutine } from "../../../entities/routine";
import "./RoutineDetail.css";

type RoutineDetailProps = {
  routine: LearningRoutine | null;
  onToggleComplete: (id: string) => void;
};

export function RoutineDetail({ routine, onToggleComplete }: RoutineDetailProps) {
  if (!routine) {
    return (
      <section className="routine-detail routine-detail--empty">
        <p>루틴을 선택하면 상세 정보가 표시됩니다.</p>
      </section>
    );
  }

  return (
    <section className="routine-detail" aria-label="루틴 상세">
      <header className="routine-detail__header">
        <h2 className="routine-detail__title">{routine.title}</h2>
        <span
          className={`routine-detail__badge routine-detail__badge--${routine.completed ? "done" : "pending"}`}
        >
          {routine.completed ? "완료" : "미완료"}
        </span>
      </header>

      <dl className="routine-detail__info">
        <div>
          <dt>카테고리</dt>
          <dd>{CATEGORY_LABELS[routine.category]}</dd>
        </div>
        <div>
          <dt>난이도</dt>
          <dd>{DIFFICULTY_LABELS[routine.difficulty]}</dd>
        </div>
        <div>
          <dt>예상 시간</dt>
          <dd>{routine.estimatedMinutes}분</dd>
        </div>
      </dl>

      <p className="routine-detail__description">{routine.description}</p>

      <button
        type="button"
        className="routine-detail__toggle"
        onClick={() => onToggleComplete(routine.id)}
      >
        {routine.completed ? "복습 완료 취소" : "복습 완료"}
      </button>
    </section>
  );
}
