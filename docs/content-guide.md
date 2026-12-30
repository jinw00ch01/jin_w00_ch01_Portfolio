# 데이터 형식

사이트에 실리는 내용은 모두 `content/` 의 JSON 파일에 있다. 형식이 어긋나면 `src/lib/content.ts` 가 오류를 던져 `npm run build` 가 멈춘다. 검사 항목은 [README 6장](../README.md#6-콘텐츠-파이프라인)에 있다.

- [프로젝트: `content/projects.json`](#프로젝트-contentprojectsjson)
- [글 속 링크](#글-속-링크)
- [분야 페이지](#분야-페이지)
- [대표 그림: `thumbnail`](#대표-그림-thumbnail)
- [그림과 영상: `media`](#그림과-영상-media)
- [번역: `content/translations/{en,zh,ja}/projects.json`](#번역-contenttranslationsenzhjaprojectsjson)
- [프로필: `content/profile.json`](#프로필-contentprofilejson)
- [자격증: `certifications`](#자격증-certifications)
- [분야를 늘릴 때](#분야를-늘릴-때)

## 프로젝트: `content/projects.json`

STAR 시트의 한 행이 배열의 한 항목이다. 타입 정의는 `src/lib/types.ts` 의 `Project` 다.

| 필드 | 시트 열 | 형식 |
| --- | --- | --- |
| `no` | NO. | 숫자. 목록 정렬 순서 |
| `slug` | | 주소에 쓰는 식별자. 영문 소문자, 숫자, 하이픈. 중복 금지. 한 번 정하면 바꾸지 않음 |
| `sector` | | `physical-ai`, `data-ml`, `ai-llm`, `web` 중 하나. 이 값이 분야 페이지 주소가 됨 |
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

STAR 다섯 칸이 모두 비어 있으면 상세 페이지에 "정리하는 중" 안내가 나온다.

`featured` 가 `true` 인 프로젝트는 홈에서 분야별로 묶여 나온다. 분야마다 비중이 비슷해 보이도록 개수를 맞춘다.

팀 프로젝트의 `role` 을 비우는 규칙과 그 예외는 [`AGENTS.md`](../AGENTS.md) 에 있다.

## 글 속 링크

`situation`, `task`, `actions`, `results`, `competency` 와 그림 설명(`caption`)에는 마크다운 인라인 링크를 쓸 수 있다. 세부 기능을 코드나 README 의 해당 부분으로 이을 때 쓴다.

```json
"actions": [
  "한글 이름은 [공통 발음 키](https://github.com/<계정>/<리포>/blob/main/src/keys.py)로 바꿔 영문 이름과 비교"
]
```

- 형식은 `[보이는 글](https://주소)` 하나뿐이다. 화면에는 보이는 글만 밑줄 친 링크로 나오고 새 탭에서 열린다.
- 주소는 `https://` 로 시작해야 하고 공백과 괄호를 넣을 수 없다. 어긋나면 빌드가 멈춘다.
- `title` 과 `summary` 에는 쓰지 않는다. 카드, 검색 결과, 공유 미리보기에 글자 그대로 나오기 때문이다.
- 번역 파일에도 같은 문법으로 적는다. 주소는 언어마다 같게 둔다.
- 그림의 대체 텍스트에는 링크를 벗긴 글자만 들어간다. `src/lib/rich-text.ts` 가 문법을 읽고 `src/components/rich-text.tsx` 의 `RichText` 가 그린다.

## 분야 페이지

왼쪽 메뉴의 분야 항목은 `/<언어>/<분야 id>` 로 간다(예: `/en/physical-ai`). 그 분야의 프로젝트가 `no` 순서로 나오고, `?view=table` 을 붙이면 표로 보인다. 프로젝트 상세의 이전·다음도 같은 분야 안에서만 넘어간다.

전체 목록 페이지(`/projects`)는 없앴다. 예전 주소로 들어오면 `src/proxy.ts` 가 `/projects?sector=<분야>` 는 그 분야 페이지로, `/projects` 는 홈의 주요 프로젝트 자리(`#projects`)로 보낸다. 프로젝트 상세 주소(`/projects/<slug>`)는 그대로다.

## 대표 그림: `thumbnail`

카드 위쪽과 표의 제목 앞에 나오는 그림이다. 프로젝트에서 실제로 쓴 사진, 화면, 그래프 가운데 한눈에 들어오는 단순한 것을 고른다.

- 파일은 `public/projects/<slug>/thumbnail.jpg` 이고 가로세로 비율은 16:9, 가로는 960px 이하다. 원본을 잘라 따로 저장한다. 카드에서는 칸을 채우도록 잘려 보인다(`object-cover`).
- 사람 얼굴이나 이름이 보이는 그림은 쓰지 않는다.
- 그림이 없는 프로젝트는 `thumbnail` 을 생략한다. 그러면 분야 색 바탕에 `icon` 이 나온다.

## 그림과 영상: `media`

파일은 `public/projects/<slug>/` 에 두고, `content/projects.json` 의 `media` 에 한 장씩 적는다. 타입 정의는 `src/lib/types.ts` 의 `ProjectMedia` 다.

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
| `section` | `cover`, `situation`, `task`, `action`, `result` 중 하나. `cover` 는 제목과 속성 표 사이에 본문 폭으로 나오고, 나머지는 그 구역의 글 바로 아래에 나옴 |
| `wide` | `true` 면 본문 폭을 다 씀. 생략하면 넓은 화면에서 두 장씩 나란히 놓임 |
| `caption` | 그림 아래 설명. 대체 텍스트로도 쓰임 |

- `cover` 는 프로젝트를 한눈에 보여 주는 화면 한 장만 넣는다. 맨 위에 영상(`links.video`)이 있는 프로젝트에는 쓰지 않는다.
- 움직이는 장면은 GIF 대신 mp4 로 바꿔 `clip` 으로 넣는다. 용량이 훨씬 작다.
- 다른 사람 얼굴이 나온 사진은 그 부분을 잘라 내거나 쓰지 않는다.
- 설명에도 본문과 같은 규칙을 적용한다. 구체적인 수치는 넣지 않는다.

## 번역: `content/translations/{en,zh,ja}/projects.json`

slug 를 키로 하고, 번역할 필드만 적는다. 적지 않은 필드는 한국어 원문이 그대로 나온다.

```json
{
  "wind-road": {
    "title": "Wind Road: AI-Powered Personalized Travel Itinerary Platform",
    "summary": "..."
  }
}
```

번역할 수 있는 필드는 `category`, `role`, `title`, `summary`, `softSkills`, `hardSkills`, `competencies`, `situation`, `task`, `actions`, `results`, `competency` 다. 배열은 통째로 바뀐다.

그림 설명은 `"media": { "<id>": "번역한 설명" }` 으로 적는다. 빠진 id 는 한국어 설명이 그대로 나온다.

## 프로필: `content/profile.json`

소개, 학력, 자격증, 링크, 기술 스택 묶음이다. 번역 파일에서는 `name`, `headline`, `tagline`, `about`, `education` 을 덮어쓸 수 있고, 자격증은 `certifications.<id>.name` 과 `certifications.<id>.issuer`, 기술 묶음은 `skills.<id>.title` 과 `skills.<id>.items` 로 덮어쓴다.

## 자격증: `certifications`

홈 맨 아래와 자격증 페이지(`/<언어>/certifications`)에 나오는 목록이다. 항목이 하나도 없으면 홈의 목록과 왼쪽 메뉴의 자격증 항목이 함께 빠진다. 이름을 누르면 증명서 그림이 상자로 열린다. 최근에 받은 것부터 적고, 적은 순서대로 나온다. 타입 정의는 `src/lib/types.ts` 의 `Certification` 이다.

```json
{
  "id": "adsp",
  "name": "데이터분석준전문가(ADsP)",
  "issuer": "한국데이터산업진흥원",
  "date": "2024-09-06",
  "image": "/certificates/adsp-v2.jpg",
  "width": 1240,
  "height": 1754
}
```

| 필드 | 형식 |
| --- | --- |
| `id` | 영문 소문자, 숫자, 하이픈. 중복 금지. 번역 파일이 이 값으로 이름을 찾음 |
| `name` | 자격증 이름. 어학은 등급까지만 적고 점수는 적지 않음 |
| `issuer` | 시행 기관 |
| `date` | 합격일이나 시험일. `"YYYY-MM-DD"` |
| `image` | `/certificates/파일이름.jpg`. 파일 이름도 영문 소문자, 숫자, 하이픈 |
| `width`, `height` | 그림의 픽셀 수. 지금 있는 그림은 모두 1240×1754(A4)다 |

증명서는 번호와 진위 확인용 코드를 가린 그림만 올린다. 리포지토리에 한 번 올라간 파일은 지워도 기록에 남으므로, 원본은 작업 브랜치에도 커밋하지 않는다.

- 자격번호, 관리번호, 등록번호, 수험번호, 발급번호를 가린다.
- QR 코드와 바코드도 모두 가린다. 진위 확인 화면으로 이어져 가린 번호가 다시 나올 수 있다.
- 이름, 생년월일, 증명사진은 사용자가 정한 대로 남긴다. 자격 종목, 등급, 합격일과 발급일, 발급 기관과 직인도 남긴다.
- PDF 위에 상자를 얹으면 아래 글자가 파일에 그대로 남는다. 그림으로 바꾼 뒤 픽셀을 덮어 칠하고, 위치나 문서 정보 같은 메타데이터 없이 저장한다. 흐림이나 모자이크 대신 한 가지 색으로 채운다.
- 이미 올린 그림을 바꿀 때는 파일 이름도 바꾼다(`adsp-v2.jpg`). 이름이 같으면 방문자의 브라우저가 예전 그림을 몇 시간 더 보여 줄 수 있다.

## 분야를 늘릴 때

네 곳을 함께 고친다.

1. `src/lib/types.ts` 의 `sectorIds`. 이 순서가 왼쪽 메뉴와 홈의 순서다.
2. `src/i18n/dictionaries/*.json` 네 파일의 `sectors`. `name` 은 페이지 제목, `short` 는 왼쪽 메뉴에 쓰는 짧은 이름, `description` 은 한 줄 설명이다.
3. `src/components/tag.tsx` 의 `sectorColors`.
4. `src/lib/sectors.ts` 의 `sectorIcons`. 값은 `src/lib/icons.ts` 의 아이콘 이름이다. 맞는 아이콘이 없으면 같은 파일에 24 격자 선 아이콘을 하나 더 그린다([디자인 규칙](design-rules.md#아이콘)).

분야 id 는 `/en/<id>` 주소가 되므로 `projects`, `skills`, `certifications`, `contact` 와 겹치지 않게 짓는다.
