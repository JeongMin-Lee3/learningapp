import "./RoutineStats.css";

type RoutineStatsProps = {
  totalCount: number;
  completedCount: number;
  completionRate: number;
};

export function RoutineStats({
  totalCount,
  completedCount,
  completionRate,
}: RoutineStatsProps) {
  return (
    <section className="routine-stats" aria-label="전체 진행률">
      <div className="routine-stats__header">
        <h2 className="routine-stats__title">오늘의 학습 진행률</h2>
        <span className="routine-stats__percent">{completionRate}%</span>
      </div>
      <div className="routine-stats__bar" role="progressbar" aria-valuenow={completionRate} aria-valuemin={0} aria-valuemax={100}>
        <div
          className="routine-stats__fill"
          style={{ width: `${completionRate}%` }}
        />
      </div>
      <p className="routine-stats__summary">
        {completedCount} / {totalCount} 루틴 완료
      </p>
    </section>
  );
}
