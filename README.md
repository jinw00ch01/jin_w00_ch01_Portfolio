# jinw00ch01 Portfolio

Notion 스타일의 취업용 포트폴리오 사이트입니다. 한국어, 영어, 중국어(간체), 일본어 네 가지 언어로 볼 수 있고, 내용은 GitHub 리포지토리를 분석해 만든 STAR 시트를 근거로 합니다.

## 실행

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # 배포용 빌드. 데이터 형식이 어긋나면 여기서 멈춥니다.
npm run lint
```

Node.js 20 이상이 필요합니다.

## 기술 스택

Next.js(App Router), TypeScript, Tailwind CSS v4. 모든 페이지는 빌드할 때 정적으로 만들어지고, 서버에서 도는 것은 문의 양식용 `/api/contact` 하나입니다.

## 폴더 구조

```
content/                     사이트에 실리는 내용 (콘텐츠 담당)
  projects.json              프로젝트 목록. 한국어 원본
  profile.json               소개, 학력, 링크, 기술 스택. 한국어 원본
  translations/{en,zh,ja}/   언어별 번역. 원본과 같은 파일 이름
src/
  app/[lang]/                페이지. 주소가 /ko, /en, /zh, /ja 로 시작
    page.tsx                 홈
    projects/page.tsx        프로젝트 데이터베이스 (갤러리·표, 분야 필터)
    projects/[slug]/page.tsx 프로젝트 상세 (속성 + STAR 본문)
    skills/page.tsx          기술 스택
    contact/page.tsx         연락처와 문의 양식
  app/api/contact/route.ts   문의 양식이 호출하는 주소 (백엔드 담당)
  app/globals.css            디자인 토큰
  components/                화면 부품
  i18n/                      언어 설정과 화면 고정 문구
  lib/types.ts               데이터 타입
  lib/content.ts             content/ 를 읽고 검사하고 번역을 입히는 곳
  proxy.ts                   언어 없는 주소를 브라우저 언어에 맞춰 보내는 곳
```

## 데이터 형식

### 프로젝트: `content/projects.json`

STAR 시트의 한 행이 배열의 한 항목입니다. 타입 정의는 `src/lib/types.ts` 의 `Project` 입니다.

| 필드 | 시트 열 | 형식 |
| --- | --- | --- |
| `no` | NO. | 숫자. 목록 정렬 순서 |
| `slug` | | 주소에 쓰는 식별자. 영문 소문자, 숫자, 하이픈. 중복 금지. 한 번 정하면 바꾸지 않음 |
| `sector` | | `physical-ai`, `ai-llm`, `web`, `data-ml` 중 하나 |
| `featured` | | `true` 면 홈의 주요 프로젝트에 노출 |
| `icon` | | 이모지 한 글자 |
| `category` | 구분 | 문자열 |
| `role` | 역할 | 문자열. 팀 프로젝트는 `""` 로 두며, 그러면 화면에 나오지 않음 |
| `title` | 활동명/과목명/프로젝트명 | 문자열. 필수 |
| `summary` | | 카드와 미리보기에 쓰는 한 문장 |
| `periodStart`, `periodEnd` | 기간_시작, 기간_종료 | `"YYYY-MM"` 또는 `"YYYY-MM-DD"`. 모르면 `null`. 종료가 `null` 이면 진행 중으로 표시 |
| `softSkills`, `hardSkills`, `competencies` | 키워드_소프트스킬, 키워드_하드스킬, 키워드_세부 역량 | 문자열 배열 |
| `situation`, `task` | 내용_상황(S), 내용_목표/문제/과업(T) | 문자열 |
| `actions`, `results` | 내용_행동(A), 내용_결과(R) | 문자열 배열. 글머리표 하나가 항목 하나 |
| `competency` | 내용_획득역량(C) | 문자열 |
| `links` | | `{ "repo": "...", "demo": "...", "video": "..." }`. 없는 것은 생략 |

STAR 다섯 칸이 모두 비어 있으면 상세 페이지에 "정리하는 중" 안내가 나옵니다.

### 번역: `content/translations/{en,zh,ja}/projects.json`

slug 를 키로 하고, 번역할 필드만 적습니다. 적지 않은 필드는 한국어 원문이 그대로 나옵니다.

```json
{
  "wind-road-ai-travel-platform": {
    "title": "Wind Road — AI Personalized Travel Planner",
    "summary": "..."
  }
}
```

번역할 수 있는 필드는 `category`, `role`, `title`, `summary`, `softSkills`, `hardSkills`, `competencies`, `situation`, `task`, `actions`, `results`, `competency` 입니다. 배열은 통째로 바뀝니다.

### 프로필: `content/profile.json`

소개, 학력, 링크, 기술 스택 묶음입니다. 번역 파일에서는 `name`, `headline`, `tagline`, `about`, `education` 을 덮어쓸 수 있고, 기술 묶음은 `skills.<id>.title` 과 `skills.<id>.items` 로 덮어씁니다.

### 분야를 늘릴 때

세 곳을 함께 고칩니다: `src/lib/types.ts` 의 `sectorIds`, `src/i18n/dictionaries/*.json` 네 파일의 `sectors`, `src/components/tag.tsx` 의 `sectorColors`.

## 다국어 규칙

- 지원 언어는 `src/i18n/config.ts` 의 `locales` 입니다. 기본 언어는 한국어입니다.
- 화면 고정 문구(메뉴, 버튼, 표 머리글)는 `src/i18n/dictionaries/{ko,en,zh,ja}.json` 에 둡니다. 네 파일은 키가 같아야 하며, `ko.json` 이 기준입니다.
- 컴포넌트에 사람이 읽는 문구를 직접 쓰지 않습니다. 서버 컴포넌트는 `getDictionary(locale)` 로 읽고, 클라이언트 컴포넌트는 필요한 문구를 props 로 받습니다.
- 내부 링크는 항상 `/${locale}/...` 로 만듭니다.
- 중국어는 간체를 기준으로 합니다.

## 디자인 규칙

Notion 페이지처럼 보이게 하는 기준입니다.

- **구조:** 왼쪽에 페이지 목록, 오른쪽에 본문. 본문은 가운데 정렬된 좁은 단(글 페이지는 `max-w-3xl`, 목록 페이지는 `max-w-5xl`)입니다. `PageBody` 와 `PageHeader` 를 씁니다.
- **페이지 머리말:** 큰 이모지 아이콘, 굵은 제목, 회색 한 줄 설명 순서입니다.
- **색:** `src/app/globals.css` 의 토큰만 씁니다. 클래스로는 `bg-bg`, `bg-surface`, `text-fg`, `text-muted`, `text-faint`, `border-line`, `bg-hover`, `bg-active`, `bg-callout`, `text-accent` 입니다. 색상 값을 컴포넌트에 직접 쓰지 않습니다.
- **태그:** 분야는 정해진 색, 기술 키워드는 회색입니다. `Tag` 컴포넌트를 씁니다.
- **카드:** 테두리 대신 옅은 그림자(`shadow-card`)를 쓰고, 모서리는 `rounded-lg` 입니다.
- **글꼴:** 기기 기본 글꼴을 씁니다. 네 언어를 모두 다뤄야 해서 웹폰트는 받지 않습니다.
- **다크 모드:** `<html data-theme="dark">` 로 켭니다. 토큰이 알아서 바뀌므로 `dark:` 접두사는 아이콘 전환 같은 예외에만 씁니다.
- **반응형:** 화면 폭 768px 미만에서는 페이지 목록이 서랍으로 바뀝니다. 가로 스크롤이 생기면 안 되고, 표만 자기 영역 안에서 가로로 넘깁니다.

## 문의 양식

`ContactForm` 이 `POST /api/contact` 로 `{ name, email, message }` 를 JSON 으로 보냅니다. 성공은 2xx, 입력 오류는 400 입니다. 지금은 구현 전이라 501 을 돌려주고, 화면에는 이메일로 보내 달라는 안내가 나옵니다.

## 환경 변수

| 이름 | 용도 |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | 배포 주소. 공유 미리보기와 언어별 대체 주소를 절대 경로로 만드는 데 씁니다. 없어도 빌드됩니다. |
