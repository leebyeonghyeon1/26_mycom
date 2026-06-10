# Database Schema

Supabase 프로젝트 ID: `rcefvoaukbtunrjgufxi` (ap-northeast-2)

---

## 테이블 목록

| 테이블 | 설명 | RLS |
|--------|------|-----|
| `profiles`  | 사용자 프로필 및 역할 | ✅ |
| `posts`     | 게시판 게시글 | ✅ |
| `products`  | 제품 소개 | ✅ |
| `inquiries` | 문의하기 | ✅ |
| `test`      | 테스트용 (실서비스 전 삭제) | ⚠️ |

---

## profiles

```sql
create table profiles (
  id         uuid primary key references auth.users(id) on delete cascade,
  nickname   text not null,
  role       text not null default 'user' check (role in ('admin', 'user')),
  created_at timestamptz default now()
);
```

| 컬럼 | 타입 | 제약 |
|------|------|------|
| id | uuid | PK, FK → auth.users |
| nickname | text | NOT NULL |
| role | text | `'admin'` \| `'user'`, default `'user'` |
| created_at | timestamptz | default now() |

**RLS 정책**

| 정책명 | 작업 | 조건 |
|--------|------|------|
| 본인 프로필 읽기 | SELECT | `true` (전체 공개) |
| 본인 프로필 수정 | UPDATE | `auth.uid() = id` |
| 본인 프로필 삽입 | INSERT | `auth.uid() = id` |

---

## posts

```sql
create table posts (
  id         uuid primary key default gen_random_uuid(),
  user_id    uuid references auth.users(id) on delete cascade,
  title      text not null,
  content    text,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);
```

| 컬럼 | 타입 | 제약 |
|------|------|------|
| id | uuid | PK, auto-generate |
| user_id | uuid | FK → auth.users |
| title | text | NOT NULL |
| content | text | nullable |
| created_at | timestamptz | default now() |
| updated_at | timestamptz | default now() |

**RLS 정책**

| 정책명 | 작업 | 조건 |
|--------|------|------|
| 누구나 읽기 | SELECT | `true` |
| 인증 사용자 작성 | INSERT | `auth.uid() = user_id` |
| 본인 게시글 수정 | UPDATE | `auth.uid() = user_id` |
| 본인 게시글 삭제 | DELETE | `auth.uid() = user_id` |

---

## products

```sql
create table products (
  id          uuid primary key default gen_random_uuid(),
  name        text not null,
  description text,
  detail      text,
  image_url   text,
  created_at  timestamptz default now(),
  updated_at  timestamptz default now()
);
```

| 컬럼 | 타입 | 제약 |
|------|------|------|
| id | uuid | PK, auto-generate |
| name | text | NOT NULL |
| description | text | nullable (카드 요약) |
| detail | text | nullable (상세 설명) |
| image_url | text | nullable |
| created_at | timestamptz | default now() |
| updated_at | timestamptz | default now() |

**RLS 정책**

| 정책명 | 작업 | 조건 |
|--------|------|------|
| 누구나 읽기 | SELECT | `true` |
| 관리자 등록 | INSERT | `profiles.role = 'admin'` |
| 관리자 수정 | UPDATE | `profiles.role = 'admin'` |
| 관리자 삭제 | DELETE | `profiles.role = 'admin'` |

---

## inquiries

```sql
create table inquiries (
  id         uuid primary key default gen_random_uuid(),
  name       text not null,
  email      text not null,
  content    text not null check (char_length(content) <= 5000),
  status     text not null default 'pending' check (status in ('pending', 'answered')),
  created_at timestamptz default now()
);
```

| 컬럼 | 타입 | 제약 |
|------|------|------|
| id | uuid | PK, auto-generate |
| name | text | NOT NULL |
| email | text | NOT NULL |
| content | text | NOT NULL, 최대 5000자 |
| status | text | `'pending'` \| `'answered'`, default `'pending'` |
| created_at | timestamptz | default now() |

**RLS 정책**

| 정책명 | 작업 | 조건 |
|--------|------|------|
| 누구나 문의 등록 | INSERT | `true` |
| 관리자 목록 조회 | SELECT | `profiles.role = 'admin'` |
| 관리자 상태 변경 | UPDATE | `profiles.role = 'admin'` |

---

## 관계도

```
auth.users
  ├── profiles (1:1)  role: admin | user
  ├── posts    (1:N)  user_id FK
  └── (products, inquiries는 auth.users 직접 참조 없음)
```
