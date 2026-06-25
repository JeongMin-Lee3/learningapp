# 하루 학습 루틴 (Learning Routine App)

## 선택한 주제

**하루 학습 루틴 관리** — React, Next.js, CSS, TypeScript 등 카테고리별 학습 루틴을 확인하고, 완료 상태와 전체 진행률을 관리하는 대시보드 앱입니다.

## 실행 방법

```bash
# 의존성 설치
npm install

# 개발 서버 실행
npm run dev

# 프로덕션 빌드
npm run build
```

개발 서버 실행 후 브라우저에서 `http://localhost:5173` 으로 접속합니다.

## 구현 기능 목록

| 기능 | 설명 |
|------|------|
| 학습 루틴 목록 | mock 데이터 10개의 루틴을 목록으로 표시 |
| 카테고리 필터 | 전체, React, Next.js, CSS, TypeScript 탭으로 필터링 |
| 완료 상태 토글 | 목록 체크박스 및 상세 패널의 "복습 완료" 버튼 |
| 전체 진행률 | 완료 루틴 수 / 전체 루틴 수로 백분율 계산 및 프로그레스 바 표시 |
| 루틴 상세 보기 | 목록 항목 클릭 시 우측 상세 패널에 정보 표시 |
| 새 루틴 추가 | 제목, 카테고리, 난이도, 예상 시간, 설명 입력 폼 |
| 빈 제목 방지 | 제목이 비어 있으면 추가되지 않고 에러 메시지 표시 |

## 폴더 구조

```
src/
├── app/                          # 앱 진입점
│   ├── App.tsx
│   └── App.css
├── widgets/
│   └── routine-dashboard/        # 대시보드 위젯 (상태 관리)
│       ├── RoutineDashboard.tsx
│       └── RoutineDashboard.css
├── features/
│   └── routines/
│       ├── category-tabs/        # 카테고리 필터 탭
│       ├── routine-list/         # 루틴 목록 + 항목
│       ├── routine-detail/       # 선택 루틴 상세
│       ├── routine-form/         # 새 루틴 추가 폼
│       └── routine-stats/        # 진행률 통계
├── entities/
│   └── routine/                  # 타입, mock 데이터, 라벨
│       ├── types.ts
│       ├── mock-data.ts
│       ├── category-labels.ts
│       └── index.ts
├── main.tsx
└── index.css
```

## 상태 설계표

| 상태 / 값 | 저장 위치 | 타입 | 설명 |
|-----------|-----------|------|------|
| `routines` | `RoutineDashboard` (useState) | `LearningRoutine[]` | 전체 학습 루틴 목록 |
| `selectedCategory` | `RoutineDashboard` (useState) | `CategoryFilter` | 현재 선택된 카테고리 필터 |
| `selectedRoutineId` | `RoutineDashboard` (useState) | `string \| null` | 현재 선택된 루틴 ID |
| `filteredRoutines` | 계산값 (useMemo) | `LearningRoutine[]` | 카테고리에 따라 필터링된 목록 |
| `selectedRoutine` | 계산값 (useMemo) | `LearningRoutine \| null` | 선택 ID로 찾은 루틴 객체 |
| `completionRate` | 계산값 | `number` | `완료 수 / 전체 수 × 100` (반올림) |
| 폼 입력값 | `RoutineForm` (local state) | 각 필드별 string/number | 제목, 카테고리, 난이도, 시간, 설명 |

### 상태 흐름

```
RoutineDashboard
  ├── routines ──────────────► RoutineList, RoutineStats, RoutineDetail
  ├── selectedCategory ──────► CategoryTabs, filteredRoutines (계산)
  ├── selectedRoutineId ─────► RoutineList (highlight), selectedRoutine (계산)
  └── handlers
        ├── handleToggleComplete → routines 업데이트
        ├── handleAddRoutine     → routines 추가 + 선택 ID 변경
        └── handleSelectCategory → selectedCategory 변경 + 목록 동기화
```

## 테스트 체크리스트 결과

| # | 테스트 항목 | 결과 |
|---|------------|------|
| 1 | 카테고리 클릭 시 목록이 바뀌는가? | ✅ 통과 — `filteredRoutines`가 `selectedCategory`에 따라 재계산됨 |
| 2 | 완료 버튼 클릭 시 진행률이 바뀌는가? | ✅ 통과 — 체크박스/상세 버튼 모두 `completionRate` 갱신 |
| 3 | 루틴 클릭 시 상세 정보가 바뀌는가? | ✅ 통과 — `selectedRoutineId` 변경 → `selectedRoutine` 반영 |
| 4 | 새 루틴 추가 시 목록에 나타나는가? | ✅ 통과 — `handleAddRoutine`으로 배열에 추가 후 자동 선택 |
| 5 | 빈 제목 입력 시 추가되지 않도록 처리했는가? | ✅ 통과 — `trim()` 검증 후 에러 메시지 표시 |

## 실행 화면 캡처

![하루 학습 루틴 앱 실행 화면](./docs/screenshot.png)
