# Design System

## Typography

| 역할 | 폰트 스택 | 용도 |
|------|----------|------|
| Primary   | `'Noto Sans KR', 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif` | 한국어 UI |
| Secondary | `'Roboto', 'Helvetica Neue', Arial, sans-serif` | 영문·숫자 |

---

## Breakpoints & Layout

| 이름 | 범위 | 컬럼 | 거터 |
|------|------|------|------|
| mobile  | ~ 767px   | 4  | 16px |
| tablet  | 768~1279px | 8  | 20px |
| wide    | 1280px ~  | 12 | 24px |

**Container:** max-width `1200px` · padding-x `20px(mobile) / 40px(desktop)` · margin `0 auto`

### Grid Presets

| 이름 | mobile | tablet | desktop |
|------|--------|--------|---------|
| `bookList`  | 2col / 16px | 3col / 20px | 4col / 24px |
| `brandGrid` | 3col / 12px | -           | 6col / 16px |

---

## Colors

### Brand (Primary)

| 토큰 | 값 | 용도 |
|------|----|------|
| `color-primary-50`  | `#EFF6FF` | 배경 강조 |
| `color-primary-100` | `#DBEAFE` | 호버 배경 |
| `color-primary-500` | `#3B82F6` | 기본 브랜드 |
| `color-primary-600` | `#2563EB` | 버튼 기본 |
| `color-primary-700` | `#1D4ED8` | 버튼 호버 |
| `color-primary-900` | `#1E3A8A` | 헤더·강조 텍스트 |

### Neutral (Gray)

| 토큰 | 값 | 용도 |
|------|----|------|
| `color-gray-50`  | `#F9FAFB` | 페이지 배경 |
| `color-gray-100` | `#F3F4F6` | 카드·섹션 배경 |
| `color-gray-200` | `#E5E7EB` | 구분선·테두리 |
| `color-gray-400` | `#9CA3AF` | 플레이스홀더·비활성 |
| `color-gray-600` | `#4B5563` | 보조 텍스트 |
| `color-gray-700` | `#374151` | 본문 텍스트 |
| `color-gray-900` | `#111827` | 제목 텍스트 |

### Semantic

| 토큰 | 값 | 용도 |
|------|----|------|
| `color-success` | `#10B981` | 성공·완료 |
| `color-warning` | `#F59E0B` | 경고 |
| `color-error`   | `#EF4444` | 에러·삭제 |
| `color-info`    | `#3B82F6` | 안내·정보 |

### Surface

| 토큰 | 값 | 용도 |
|------|----|------|
| `color-bg-base`      | `#FFFFFF` | 카드·모달 배경 |
| `color-bg-page`      | `#F9FAFB` | 전체 페이지 배경 |
| `color-border`       | `#E5E7EB` | 기본 테두리 |
| `color-border-focus` | `#3B82F6` | 포커스 링 |

---

## Spacing

기본 단위: **4px (0.25rem)**

| 토큰 | rem | px | 주요 용도 |
|------|-----|----|----------|
| `space-1`  | 0.25rem | 4px  | |
| `space-2`  | 0.5rem  | 8px  | 컴포넌트 내부 패딩 (sm) |
| `space-3`  | 0.75rem | 12px | 컴포넌트 내부 패딩 (sm) |
| `space-4`  | 1rem    | 16px | 컴포넌트 내부 패딩 (md) |
| `space-5`  | 1.25rem | 20px | |
| `space-6`  | 1.5rem  | 24px | 컴포넌트 내부 패딩 (md) |
| `space-8`  | 2rem    | 32px | |
| `space-10` | 2.5rem  | 40px | |
| `space-12` | 3rem    | 48px | 섹션 간격 (모바일) |
| `space-16` | 4rem    | 64px | 섹션 간격 (모바일) |
| `space-20` | 5rem    | 80px | 섹션 간격 (데스크톱) |
| `space-24` | 6rem    | 96px | 섹션 간격 (데스크톱) |

---

## Shadows

| 토큰 | 값 | 용도 |
|------|----|------|
| `shadow-xs`    | `0 1px 2px rgba(0,0,0,0.05)` | 인풋·배지 |
| `shadow-sm`    | `0 1px 3px rgba(0,0,0,0.10), 0 1px 2px rgba(0,0,0,0.06)` | 카드 기본 |
| `shadow-md`    | `0 4px 6px rgba(0,0,0,0.07), 0 2px 4px rgba(0,0,0,0.06)` | 드롭다운·팝오버 |
| `shadow-lg`    | `0 10px 15px rgba(0,0,0,0.10), 0 4px 6px rgba(0,0,0,0.05)` | 모달·사이드바 |
| `shadow-xl`    | `0 20px 25px rgba(0,0,0,0.10), 0 10px 10px rgba(0,0,0,0.04)` | 고정 헤더 |
| `shadow-focus` | `0 0 0 3px rgba(59,130,246,0.45)` | 포커스 링 |
