# AGENTS.md

## 프로젝트 목표

React + Tailwind CSS + Supabase 기반 회사 홈페이지.
기능: 회원관리(admin/user), 제품소개, 게시판, 문의하기.

> 상세 요구사항 → `spec/spec-fixed.md` | 디자인 시스템 → `docs/design/design-system.md` | DB 스키마 → `docs/database/schema.md`

---

## 기술 스택

| 역할 | 기술 |
|------|------|
| UI 프레임워크 | React 18 + Vite |
| 스타일링 | Tailwind CSS v3 |
| 라우팅 | React Router v6 |
| 백엔드/DB/Auth | Supabase |
| 언어 | JavaScript (JSX) |
| 패키지 매니저 | npm |

---

## 폴더 구조

```
src/
├── lib/
│   └── supabase.js           # Supabase 클라이언트 싱글턴
├── contexts/
│   └── AuthContext.jsx       # 전역 인증 상태 (onAuthStateChange)
├── hooks/
│   ├── useAuth.js            # AuthContext 소비 훅
│   ├── usePosts.js           # 게시글 CRUD
│   ├── useProducts.js        # 제품 CRUD
│   └── useInquiries.js       # 문의 CRUD
├── pages/
│   ├── auth/                 # LoginPage, SignupPage
│   ├── board/                # BoardListPage, BoardDetailPage, BoardWritePage
│   ├── product/              # ProductListPage, ProductDetailPage
│   ├── inquiry/              # InquiryPage
│   └── admin/                # AdminDashboard, AdminUsers, AdminInquiries
├── components/
│   ├── auth/
│   ├── board/
│   ├── product/
│   ├── inquiry/
│   └── common/               # Button, Input, Modal, Navbar, Spinner
├── router/
│   └── index.jsx             # ProtectedRoute, AdminRoute
└── main.jsx
```

---

## 실행 명령어

```bash
npm install           # 의존성 설치
npm run dev           # 개발 서버 (http://127.0.0.1:8080)
npm run build         # 프로덕션 빌드
npm run preview       # 빌드 결과 미리보기
npm run lint          # 린트 검사
npm run lint:fix      # 린트 자동 수정
```

### 환경 변수 (`.env.local`)

```
VITE_SUPABASE_URL=https://<project-ref>.supabase.co
VITE_SUPABASE_ANON_KEY=<anon-public-key>
```

---

## 라우팅 정책

| 경로 | 페이지 | 인증 | 역할 |
|------|--------|------|------|
| `/login` | 로그인 | No | - |
| `/signup` | 회원가입 | No | - |
| `/board` | 게시글 목록 | No | - |
| `/board/:id` | 게시글 상세 | No | - |
| `/board/write` | 게시글 작성 | Yes | user+ |
| `/board/:id/edit` | 게시글 수정 | Yes | 본인 |
| `/products` | 제품 목록 | No | - |
| `/products/:id` | 제품 상세 | No | - |
| `/inquiry` | 문의하기 | No | - |
| `/admin/*` | 관리자 페이지 | Yes | admin |

---

## 개발 규칙

- 모든 Supabase 호출은 `src/lib/supabase.js` 싱글턴을 통해서만 수행
- 인증 상태는 `AuthContext` → `useAuth` 훅을 통해서만 접근
- 페이지 컴포넌트는 레이아웃·데이터 페칭만, UI는 `components/`로 분리
- 모든 CRUD 로직은 커스텀 훅(`use*.js`)에 캡슐화
- RLS 정책 항상 활성화 — 클라이언트에서 권한 우회 불가
- 환경 변수는 `VITE_` 접두사, `.env.local`에 보관 (커밋 금지)
- admin 권한 체크는 `profiles.role` 컬럼 기준, DB RLS + 프론트 `AdminRoute` 이중 적용

---

## 코드 작성 규칙

- 컴포넌트 파일명: PascalCase (`BoardListPage.jsx`)
- 훅 파일명: camelCase + `use` 접두사 (`usePosts.js`)
- Tailwind 클래스가 길면 `cn()` 유틸(clsx + tailwind-merge) 사용
- `async/await` 사용, `.then()` 체이닝 지양
- 불필요한 `useEffect` 최소화 — 데이터 페칭은 커스텀 훅으로 분리
- 컴포넌트당 한 파일, default export 사용
- 에러 발생 시 반드시 UI에 에러 메시지 표시
