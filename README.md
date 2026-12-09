# jinw00ch01 Portfolio

Notion 스타일의 취업용 포트폴리오 사이트입니다. 영어, 한국어, 중국어(간체), 일본어 네 가지 언어로 볼 수 있고 기본 언어는 영어입니다. 내용은 GitHub 리포지토리를 분석해 만든 STAR 시트를 근거로 합니다.

공개 주소: https://jinw00ch01.com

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
public/og/                   링크를 공유할 때 미리보기에 뜨는 이미지
public/projects/<slug>/      프로젝트 카드의 대표 그림(thumbnail.jpg)과 상세 페이지에 넣는 그림, 짧은 영상
content/                     사이트에 실리는 내용 (콘텐츠 담당)
  projects.json              프로젝트 목록. 한국어 원본
  profile.json               소개, 학력, 링크, 기술 스택. 한국어 원본
  translations/{en,zh,ja}/   언어별 번역. 원본과 같은 파일 이름
src/
  app/[lang]/                페이지. 주소가 /en, /ko, /zh, /ja 로 시작
    page.tsx                 홈
    [sector]/page.tsx        분야별 프로젝트 목록 (갤러리·표). 주소는 /en/physical-ai 처럼 분야 id
    projects/[slug]/page.tsx 프로젝트 상세 (영상 + 속성 + STAR 본문과 그림)
    skills/page.tsx          기술 스택
    contact/page.tsx         연락처와 문의 양식
  app/api/contact/route.ts   문의 양식이 호출하는 주소 (백엔드 담당)
  app/globals.css            디자인 토큰
  components/                화면 부품
  i18n/                      언어 설정과 화면 고정 문구
  lib/types.ts               데이터 타입
  lib/content.ts             content/ 를 읽고 검사하고 번역을 입히는 곳
  lib/sectors.ts             분야별 아이콘
  proxy.ts                   언어 없는 주소를 기본 언어(영어) 주소로, 예전 /projects 주소를 분야 페이지로 보내는 곳
```

## 데이터 형식

### 프로젝트: `content/projects.json`

STAR 시트의 한 행이 배열의 한 항목입니다. 타입 정의는 `src/lib/types.ts` 의 `Project` 입니다.

| 필드 | 시트 열 | 형식 |
| --- | --- | --- |
| `no` | NO. | 숫자. 목록 정렬 순서 |
| `slug` | | 주소에 쓰는 식별자. 영문 소문자, 숫자, 하이픈. 중복 금지. 한 번 정하면 바꾸지 않음 |
| `sector` | | `physical-ai`, `ai-llm`, `data-ml`, `web` 중 하나. 이 값이 분야 페이지 주소가 됨 |
| `featured` | | `true` 면 홈의 주요 프로젝트에 노출 |
| `icon` | | 이모지 한 글자. 상세 페이지 머리말에 나오고, `thumbnail` 이 없으면 카드에도 나옴 |
| `thumbnail` | | 카드와 표에 나오는 대표 그림. `/projects/<slug>/thumbnail.jpg`. 아래 "대표 그림" 참고 |
| `category` | 구분 | 문자열 |
| `role` | 역할 | 문자열. 팀 프로젝트는 `""` 로 두며, 그러면 화면에 나오지 않음 |
| `title` | 활동명/과목명/프로젝트명 | 문자열. 필수 |
| `summary` | | 카드와 미리보기에 쓰는 한 문장. 분야 페이지 카드에는 이 문장 전체와 `task` 문단이 함께 나옴 |
| `periodStart`, `periodEnd` | 기간_시작, 기간_종료 | `"YYYY-MM"` 또는 `"YYYY-MM-DD"`. 모르면 `null`. 종료가 `null` 이면 진행 중으로 표시 |
| `softSkills`, `hardSkills`, `competencies` | 키워드_소프트스킬, 키워드_하드스킬, 키워드_세부 역량 | 문자열 배열 |
| `situation`, `task` | 내용_상황(S), 내용_목표/문제/과업(T) | 문자열 |
| `actions`, `results` | 내용_행동(A), 내용_결과(R) | 문자열 배열. 글머리표 하나가 항목 하나 |
| `competency` | 내용_획득역량(C) | 문자열 |
| `links` | | `{ "repo": "...", "demo": "...", "video": "...", "videoPoster": "..." }`. 없는 것은 생략. `video` 에 YouTube 주소나 `public` 안의 mp4 경로(`/projects/<slug>/demo.mp4`)를 넣으면 상세 페이지 맨 위에 영상이 들어감. mp4 일 때는 `videoPoster` 에 재생 전 그림 경로를 넣을 수 있음 |
| `media` | | 본문에 넣는 사진, 도식, 짧은 영상의 배열. 없으면 생략. 아래 "그림과 영상" 참고 |

STAR 다섯 칸이 모두 비어 있으면 상세 페이지에 "정리하는 중" 안내가 나옵니다.

### 글 속 링크

`situation`, `task`, `actions`, `results`, `competency` 와 그림 설명(`caption`)에는 마크다운 인라인 링크를 쓸 수 있습니다. 세부 기능을 코드나 README 의 해당 부분으로 이을 때 씁니다.

```json
"actions": [
  "한글 이름은 [공통 발음 키](https://github.com/<계정>/<리포>/blob/main/src/keys.py)로 바꿔 영문 이름과 비교"
]
```

- 형식은 `[보이는 글](https://주소)` 하나뿐입니다. 화면에는 보이는 글만 밑줄 친 링크로 나오고 새 탭에서 열립니다.
- 주소는 `https://` 로 시작해야 하고 공백과 괄호를 넣을 수 없습니다. 어긋나면 빌드가 멈춥니다.
- `title` 과 `summary` 에는 쓰지 않습니다. 카드, 검색 결과, 공유 미리보기에 글자 그대로 나오기 때문입니다.
- 번역 파일에도 같은 문법으로 적습니다. 주소는 언어마다 같게 둡니다.
- 그림의 대체 텍스트에는 링크를 벗긴 글자만 들어갑니다. `src/lib/rich-text.ts` 가 문법을 읽고 `src/components/rich-text.tsx` 의 `RichText` 가 그립니다.

`featured` 가 `true` 인 프로젝트는 홈에서 분야별로 묶여 나옵니다. 분야마다 비중이 비슷해 보이도록 개수를 맞춰 주세요.

### 분야 페이지

왼쪽 메뉴의 분야 항목은 `/<언어>/<분야 id>` 로 갑니다(예: `/en/physical-ai`). 그 분야의 프로젝트가 `no` 순서로 나오고, `?view=table` 을 붙이면 표로 보입니다. 프로젝트 상세의 이전·다음도 같은 분야 안에서만 넘어갑니다.

전체 목록 페이지(`/projects`)는 없앴습니다. 예전 주소로 들어오면 `src/proxy.ts` 가 `/projects?sector=<분야>` 는 그 분야 페이지로, `/projects` 는 홈의 주요 프로젝트 자리(`#projects`)로 보냅니다. 프로젝트 상세 주소(`/projects/<slug>`)는 그대로입니다.

### 대표 그림: `thumbnail`

카드 위쪽과 표의 제목 앞에 나오는 그림입니다. 프로젝트에서 실제로 쓴 사진, 화면, 그래프 가운데 한눈에 들어오는 단순한 것을 고릅니다.

- 파일은 `public/projects/<slug>/thumbnail.jpg` 이고 가로세로 비율은 16:9, 가로는 960px 이하입니다. 원본을 잘라 따로 저장합니다. 카드에서는 칸을 채우도록 잘려 보입니다(`object-cover`).
- 사람 얼굴이나 이름이 보이는 그림은 쓰지 않습니다.
- 그림이 없는 프로젝트는 `thumbnail` 을 생략합니다. 그러면 분야 색 바탕에 `icon` 이 나옵니다.

### 그림과 영상: `media`

파일은 `public/projects/<slug>/` 에 두고, `content/projects.json` 의 `media` 에 한 장씩 적습니다. 타입 정의는 `src/lib/types.ts` 의 `ProjectMedia` 입니다.

```json
{
  "id": "system-architecture",
  "type": "image",
  "src": "/projects/fairy-pancake-workshop/system-architecture.jpg",
  "width": 852,
  "height": 375,
  "section": "task",
  "wide": true,
  "caption": "시스템 구성도. ..."
}
```

| 필드 | 형식 |
| --- | --- |
| `id` | 영문 소문자, 숫자, 하이픈. 한 프로젝트 안에서 중복 금지. 번역 파일이 이 값으로 설명을 찾음 |
| `type` | `image`(jpg, png, webp) 또는 `clip`(mp4). `clip` 은 소리 없이 되풀이해 재생됨 |
| `src` | `/projects/<slug>/파일이름`. 파일 이름도 영문 소문자, 숫자, 하이픈 |
| `poster` | `clip` 이 재생되기 전에 보이는 그림. `clip` 에는 필수 |
| `width`, `height` | 원본 픽셀 수 |
| `section` | `situation`, `task`, `action`, `result` 중 하나. 그 구역의 글 바로 아래에 나옴 |
| `wide` | `true` 면 본문 폭을 다 씀. 생략하면 넓은 화면에서 두 장씩 나란히 놓임 |
| `caption` | 그림 아래 설명. 대체 텍스트로도 쓰임 |

- 움직이는 장면은 GIF 대신 mp4 로 바꿔 `clip` 으로 넣습니다. 용량이 훨씬 작습니다.
- 다른 사람 얼굴이 나온 사진은 그 부분을 잘라 내거나 쓰지 않습니다.
- 설명에도 본문과 같은 규칙을 적용합니다. 구체적인 수치는 넣지 않습니다.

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

그림 설명은 `"media": { "<id>": "번역한 설명" }` 으로 적습니다. 빠진 id 는 한국어 설명이 그대로 나옵니다.

### 프로필: `content/profile.json`

소개, 학력, 링크, 기술 스택 묶음입니다. 번역 파일에서는 `name`, `headline`, `tagline`, `about`, `education` 을 덮어쓸 수 있고, 기술 묶음은 `skills.<id>.title` 과 `skills.<id>.items` 로 덮어씁니다.

### 분야를 늘릴 때

네 곳을 함께 고칩니다: `src/lib/types.ts` 의 `sectorIds`(이 순서가 왼쪽 메뉴와 홈의 순서), `src/i18n/dictionaries/*.json` 네 파일의 `sectors`(`name` 은 페이지 제목, `short` 는 왼쪽 메뉴에 쓰는 짧은 이름, `description` 은 한 줄 설명), `src/components/tag.tsx` 의 `sectorColors`, `src/lib/sectors.ts` 의 `sectorIcons`. 분야 id 는 `/en/<id>` 주소가 되므로 `projects`, `skills`, `contact` 와 겹치지 않게 짓습니다.

## 다국어 규칙

- 지원 언어는 `src/i18n/config.ts` 의 `locales` 이고, 영어, 한국어, 중국어, 일본어 순서입니다. 이 순서가 언어 전환기에 그대로 나옵니다.
- 방문자에게 처음 보여 주는 언어(`defaultLocale`)는 영어입니다. 언어 없는 주소는 `/en` 으로 갑니다.
- 내용 원본을 쓰는 언어(`sourceLocale`)는 한국어입니다. 번역이 빠진 필드는 한국어 원문이 나오므로, 영어 번역은 빠짐없이 채웁니다.
- 화면 고정 문구(메뉴, 버튼, 표 머리글)는 `src/i18n/dictionaries/{ko,en,zh,ja}.json` 에 둡니다. 네 파일은 키가 같아야 하며, `ko.json` 이 기준입니다.
- 컴포넌트에 사람이 읽는 문구를 직접 쓰지 않습니다. 서버 컴포넌트는 `getDictionary(locale)` 로 읽고, 클라이언트 컴포넌트는 필요한 문구를 props 로 받습니다.
- 내부 링크는 항상 `/${locale}/...` 로 만듭니다.
- 중국어는 간체를 기준으로 합니다.

## 디자인 규칙

Notion 페이지처럼 보이게 하는 기준입니다.

- **왼쪽 메뉴:** 홈, 분야 네 곳, 기술 스택, 연락처 순서입니다. 프로젝트 상세를 볼 때는 그 프로젝트의 분야가 켜집니다. 맨 아래에는 GitHub 프로필로 가는 큰 버튼을 둡니다. 주소는 `content/profile.json` 의 `links.github` 입니다.
- **구조:** 왼쪽에 페이지 목록, 오른쪽에 본문. 본문은 가운데 정렬된 좁은 단(글 페이지는 `max-w-3xl`, 목록 페이지는 `max-w-5xl`)입니다. `PageBody` 와 `PageHeader` 를 씁니다.
- **페이지 머리말:** 큰 이모지 아이콘, 굵은 제목, 회색 한 줄 설명 순서입니다. 홈만 이모지 대신 사이트 심볼을 씁니다.
- **색:** `src/app/globals.css` 의 토큰만 씁니다. 클래스로는 `bg-bg`, `bg-surface`, `text-fg`, `text-muted`, `text-faint`, `border-line`, `bg-hover`, `bg-active`, `bg-callout`, `text-accent` 입니다. 색상 값을 컴포넌트에 직접 쓰지 않습니다.
- **태그:** 분야는 정해진 색, 기술 키워드는 회색입니다. `Tag` 컴포넌트를 씁니다.
- **카드:** 테두리 대신 옅은 그림자(`shadow-card`)를 쓰고, 모서리는 `rounded-lg` 입니다. 위쪽에 대표 그림(16:9)을 두고, 분야 페이지에서는 두 칸으로 넓게 놓아 설명을 길게 보여 줍니다. 홈에서는 세 칸으로 작게 놓습니다.
- **글꼴:** 기기 기본 글꼴을 씁니다. 네 언어를 모두 다뤄야 해서 웹폰트는 받지 않습니다.
- **다크 모드:** `<html data-theme="dark">` 로 켭니다. 토큰이 알아서 바뀌므로 `dark:` 접두사는 아이콘 전환 같은 예외에만 씁니다. 고른 테마는 `localStorage` 의 `theme` 에 저장하고, `src/lib/theme.ts` 의 `themeScript`(첫 화면)와 `ThemeKeeper`(언어 전환 뒤)가 다시 적용합니다. `<html>` 에 `data-theme` 을 직접 적지 않습니다.
- **반응형:** 화면 폭 768px 미만에서는 페이지 목록이 서랍으로 바뀝니다. 가로 스크롤이 생기면 안 되고, 표만 자기 영역 안에서 가로로 넘깁니다.
- **심볼:** 아이디의 첫 글자 `j` 이고, 점은 로봇 관절(조인트)처럼 강조색으로 찍었습니다. 탭 아이콘, 왼쪽 메뉴의 사이트 이름 앞, 홈 머리말에 같은 모양을 씁니다. 화면 안에서는 `SiteSymbol` 컴포넌트(`src/components/site-symbol.tsx`)가 색 토큰으로 그려서 사이트 테마를 따릅니다. 탭 아이콘의 원본은 `src/app/icon.svg` 이고, 브라우저가 어두운 테마면 밝은 색으로 뒤집힙니다. `src/app/favicon.ico`(16·32·48px)와 `src/app/apple-icon.png`(180px)은 이 SVG 를 그대로 구운 파일이라, 모양이나 색 토큰을 바꾸면 세 파일과 `SiteSymbol` 을 함께 바꿉니다.

## 문의 양식

`ContactForm` 이 `POST /api/contact` 로 `{ name, email, message }` 를 JSON 으로 보내면, `src/app/api/contact/route.ts` 가 [Resend](https://resend.com) 로 사이트 주인의 메일함에 전달합니다. 답장을 누르면 문의한 사람에게 바로 갑니다.

| 응답 | 뜻 |
| --- | --- |
| 200 | 전송 성공 |
| 400 | 입력 오류 (빈 칸, 길이 초과, 이메일 형식) |
| 403 | 다른 사이트에서 보낸 요청 |
| 429 | 같은 주소에서 짧은 시간에 너무 많이 보냄 |
| 501 | 환경 변수가 없어 준비 중 |
| 502 | 메일 서비스 오류 |

- 스팸 대책: 사람에게 보이지 않는 함정 칸(`topic`), 출처 확인, 주소별 횟수 제한을 둡니다.
- `RESEND_API_KEY` 와 `CONTACT_TO_EMAIL` 이 없으면 연락처 페이지에 양식 대신 이메일로 보내 달라는 안내가 나옵니다. 양식이 보일지는 빌드할 때 정해지므로, 값을 넣은 뒤에는 다시 배포해야 합니다.
- 키와 주소는 리포지토리에 올리지 않습니다. 이름만 `.env.example` 에 있습니다.

## 검색과 공유 미리보기

- 페이지마다 대표 주소(canonical)와 네 언어의 대체 주소(hreflang)를 넣습니다. `src/lib/site.ts` 의 `pageMetadata` 가 한 번에 만듭니다. 페이지를 새로 만들면 `generateMetadata` 에서 이 함수를 씁니다.
- `/sitemap.xml` 과 `/robots.txt` 는 `src/app/sitemap.ts`, `src/app/robots.ts` 가 만듭니다. 프로젝트를 추가하면 사이트맵에 자동으로 들어갑니다. 최상위 페이지를 새로 만들면 `sitemap.ts` 의 `paths` 에 더합니다.
- 공유 미리보기의 제목과 설명은 페이지 언어를 따릅니다. 미리보기 이미지는 `public/og/` 의 정적 파일 한 장을 네 언어가 같이 쓰며, 이미지 안의 글자는 영어입니다. 주소는 `src/lib/site.ts` 의 `shareImage` 에 있습니다.
- 미리보기 이미지를 바꿀 때는 같은 이름으로 덮어쓰지 말고 파일 이름의 번호를 올려 새로 넣은 뒤 `shareImage` 를 고칩니다. 카카오톡은 이미지 주소가 같으면 예전 그림을 계속 보여 줍니다. 크기는 1200×630, 사람 얼굴이나 이름이 보이는 그림은 쓰지 않습니다.

## 배포

Vercel 에 배포합니다. 리포지토리를 Vercel 프로젝트에 연결해 두면 기본 브랜치에 올라간 내용이 운영 주소에 자동으로 배포되고, PR 마다 미리보기 주소가 생깁니다.

- `vercel.json`: 프레임워크(Next.js), 서버 함수 지역(서울 `icn1`), 보안 응답 헤더.
- 처음 연결할 때: Vercel 에서 **Add New → Project** 로 이 리포지토리를 가져오고, 설정은 그대로 둔 채 **Deploy** 를 누릅니다.
- 도메인: `jinw00ch01.com` 을 Cloudflare 에서 구입해 DNS 도 Cloudflare 에서 관리합니다.
  - Vercel 프로젝트의 **Domains** 에 `jinw00ch01.com`(Production)과 `www.jinw00ch01.com`(`jinw00ch01.com` 으로 308 리디렉션)을 등록했습니다. `jin-w00-ch01-portfolio.vercel.app` 주소도 그대로 열립니다.
  - Cloudflare DNS 에는 `@` 와 `www` 두 이름 모두 Vercel 이 안내한 값으로 CNAME 을 넣었습니다. Proxy status 는 **DNS only**(회색) 여야 합니다. 주황색(Proxied)으로 바꾸면 Vercel 이 인증서를 받지 못합니다.
  - 사이트 주소는 Vercel 이 빌드 때 넣어 주는 `VERCEL_PROJECT_PRODUCTION_URL`(가장 짧은 커스텀 운영 도메인)을 쓰므로 `NEXT_PUBLIC_SITE_URL` 은 비워 둡니다. 도메인을 바꾼 뒤에는 한 번 다시 배포해야 사이트맵과 대표 주소에 새 도메인이 반영됩니다.

## 환경 변수

Vercel 의 **Project Settings → Environment Variables** 에 넣습니다. 로컬에서는 `.env.example` 을 `.env.local` 로 복사해 채웁니다.

| 이름 | 용도 |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | 사이트 공개 주소. 공유 미리보기, 언어별 대체 주소, 사이트맵을 절대 주소로 만드는 데 씁니다. Vercel 에서는 비워 두면 운영 도메인(지금은 `jinw00ch01.com`)이 자동으로 쓰입니다. 다른 주소를 대표 주소로 쓰고 싶을 때만 넣습니다. |
| `RESEND_API_KEY` | 문의 메일 전송용 Resend 키. |
| `CONTACT_TO_EMAIL` | 문의를 받을 주소. 도메인 인증 전에는 Resend 에 가입한 주소만 받을 수 있습니다. |
| `CONTACT_FROM_EMAIL` | (선택) 보내는 주소. 비워 두면 Resend 의 시험용 주소로 보냅니다. |
