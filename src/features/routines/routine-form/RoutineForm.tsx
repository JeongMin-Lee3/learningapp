import { useState, type FormEvent } from "react";
import type {
  LearningRoutine,
  RoutineCategory,
  RoutineDifficulty,
} from "../../../entities/routine";
import { CATEGORY_LABELS } from "../../../entities/routine";
import "./RoutineForm.css";

type RoutineFormProps = {
  onAddRoutine: (routine: Omit<LearningRoutine, "id" | "completed">) => void;
};

const CATEGORIES = Object.entries(CATEGORY_LABELS) as [
  RoutineCategory,
  string,
][];

export function RoutineForm({ onAddRoutine }: RoutineFormProps) {
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState<RoutineCategory>("react");
  const [difficulty, setDifficulty] = useState<RoutineDifficulty>("normal");
  const [estimatedMinutes, setEstimatedMinutes] = useState(30);
  const [description, setDescription] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmedTitle = title.trim();

    if (!trimmedTitle) {
      setError("제목을 입력해 주세요.");
      return;
    }

    onAddRoutine({
      title: trimmedTitle,
      category,
      difficulty,
      estimatedMinutes,
      description: description.trim() || "설명 없음",
    });

    setTitle("");
    setCategory("react");
    setDifficulty("normal");
    setEstimatedMinutes(30);
    setDescription("");
    setError("");
  };

  return (
    <form className="routine-form" onSubmit={handleSubmit}>
      <h2 className="routine-form__title">새 루틴 추가</h2>

      <label className="routine-form__field">
        <span>제목 *</span>
        <input
          type="text"
          value={title}
          onChange={(e) => {
            setTitle(e.target.value);
            if (error) setError("");
          }}
          placeholder="학습 루틴 제목"
        />
      </label>

      <div className="routine-form__row">
        <label className="routine-form__field">
          <span>카테고리</span>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value as RoutineCategory)}
          >
            {CATEGORIES.map(([value, label]) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </select>
        </label>

        <label className="routine-form__field">
          <span>난이도</span>
          <select
            value={difficulty}
            onChange={(e) =>
              setDifficulty(e.target.value as RoutineDifficulty)
            }
          >
            <option value="easy">쉬움</option>
            <option value="normal">보통</option>
            <option value="hard">어려움</option>
          </select>
        </label>

        <label className="routine-form__field">
          <span>예상 시간 (분)</span>
          <input
            type="number"
            min={10}
            max={90}
            value={estimatedMinutes}
            onChange={(e) => setEstimatedMinutes(Number(e.target.value))}
          />
        </label>
      </div>

      <label className="routine-form__field">
        <span>설명</span>
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="학습 내용을 간단히 적어 주세요"
          rows={3}
        />
      </label>

      {error && <p className="routine-form__error">{error}</p>}

      <button type="submit" className="routine-form__submit">
        루틴 추가
      </button>
    </form>
  );
}
