# jinw00ch01 Portfolio: 4개 언어 Notion 스타일 포트폴리오 사이트

![Next.js 16](https://img.shields.io/badge/Next.js-16-000000?logo=nextdotjs)
![React 19](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178C6?logo=typescript&logoColor=white)
![Tailwind CSS v4](https://img.shields.io/badge/Tailwind%20CSS-v4-06B6D4?logo=tailwindcss&logoColor=white)
![Vercel](https://img.shields.io/badge/Hosting-Vercel-000000?logo=vercel)
![Cloudflare DNS](https://img.shields.io/badge/DNS-Cloudflare-F38020?logo=cloudflare&logoColor=white)

> GitHub 리포지토리를 분석해 만든 STAR 시트를 근거로, 프로젝트를 분야별로 모아 영어, 한국어, 중국어, 일본어로 보여 주는 취업용 포트폴리오다.
> 페이지는 빌드할 때 정적으로 만들고, 서버 API 는 문의 양식이 호출하는 주소 하나다.

개인 프로젝트 · 2026-11-30 시작, 운영 중 · 공개 주소 **https://jinw00ch01.com**

**바로 가기** · [데이터 형식](docs/content-guide.md) · [디자인 규칙](docs/design-rules.md) · [다국어 규칙](#다국어-규칙) · [실행 방법](#12-개발-환경과-실행) · [작업 규칙](AGENTS.md)

<p align="center">
  <img src="docs/assets/screen-home-en.jpg" alt="영어 홈 화면. 왼쪽에 홈, 분야 네 곳, 기술 스택, 자격증, 연락처 메뉴와 언어 전환기가 있고, 오른쪽에 Physical AI · Robotics 분야의 주요 프로젝트 카드가 대표 그림과 함께 놓여 있다" width="900"><br>
  <sub>영어 홈 화면의 주요 프로젝트 구역. 왼쪽 메뉴 아래쪽에서 언어를 바꾸고, 메뉴 위쪽의 달 모양 버튼으로 테마를 바꾼다.</sub>
</p>

---

## 목차

1. [프로젝트 개요](#1-프로젝트-개요)
2. [요구사항과 설계 목표](#2-요구사항과-설계-목표)
3. [시스템 구성](#3-시스템-구성)
4. [기술 스택](#4-기술-스택)
5. [페이지와 라우팅](#5-페이지와-라우팅)
6. [콘텐츠 파이프라인](#6-콘텐츠-파이프라인)
7. [다국어(i18n) 구조](#7-다국어i18n-구조)
8. [화면 구성과 디자인 시스템](#8-화면-구성과-디자인-시스템)
9. [문의 폼 백엔드](#9-문의-폼-백엔드)
10. [검색과 공유 미리보기](#10-검색과-공유-미리보기)
11. [빌드와 배포](#11-빌드와-배포)
12. [개발 환경과 실행](#12-개발-환경과-실행)
13. [리포지토리 구조](#13-리포지토리-구조)
14. [주요 설계 결정](#14-주요-설계-결정)
15. [문제 해결 사례](#15-문제-해결-사례)
16. [검증](#16-검증)
17. [문서 지도](#17-문서-지도)
18. [한계와 다음 단계](#18-한계와-다음-단계)

---

## 1. 프로젝트 개요

| 항목 | 내용 |
|---|---|
| 한 줄 설명 | 프로젝트를 STAR 구조로 정리해 네 언어로 보여 주는 Notion 스타일 포트폴리오 사이트 |
| 공개 주소 | https://jinw00ch01.com (`www` 와 `jin-w00-ch01-portfolio.vercel.app` 도 같은 사이트로 열림) |
| 언어 | 영어(기본), 한국어, 중국어 간체, 일본어. 주소가 `/en`, `/ko`, `/zh`, `/ja` 로 시작 |
| 분야 | Physical AI · Robotics, 데이터 · ML, AI · LLM 서비스, 웹 풀스택 |
| 페이지 | 홈, 분야별 프로젝트 목록(갤러리·표), 프로젝트 상세, 기술 스택, 자격증, 연락처 |
| 콘텐츠 원본 | `content/` 의 JSON. 한국어 원본 하나와 언어별 번역 파일 |
| 소프트웨어 | Next.js 16(App Router), React 19, TypeScript, Tailwind CSS v4 |
| 서버 API | 문의 양식의 메일 전달(`POST /api/contact`) 하나. 데이터베이스 없음 |
| 운영 | Vercel 호스팅(서버 함수는 서울 리전), Cloudflare 도메인과 DNS, Resend 메일 전송 |

내용은 [GitHub 프로필](https://github.com/jinw00ch01)의 리포지토리를 하나씩 분석해 만든 STAR 시트에서 가져온다. 시트의 한 행이 프로젝트 한 건이고, 상세 페이지는 상황, 과제, 행동, 결과, 획득 역량 순서로 그 행을 풀어 보여 준다. 글을 고칠 때는 `content/` 의 JSON 만 고치면 되고, 형식이 어긋난 JSON 은 빌드가 걸러 낸다.

## 2. 요구사항과 설계 목표

사이트를 만들면서 정한 요구사항과, 각 요구를 구현한 위치다.

| 구분 | 요구사항 | 구현 |
|---|---|---|
| 기능 | Notion 처럼 왼쪽에 페이지 목록, 오른쪽에 본문을 둔다 | `Sidebar`, `PageBody`, `PageHeader` ([8장](#8-화면-구성과-디자인-시스템)) |
| 기능 | 프로젝트 목록을 갤러리와 표로 바꿔 본다 | `ProjectDatabase`, 주소의 `?view=table` ([5장](#5-페이지와-라우팅)) |
| 기능 | 프로젝트마다 STAR 본문, 그림, 영상, 코드 링크를 싣는다 | `content/projects.json`, 상세 페이지 ([6장](#6-콘텐츠-파이프라인)) |
| 기능 | 자격증 이름을 누르면 증명서가 상자로 열린다 | `Certifications`, `content/profile.json` ([데이터 형식](docs/content-guide.md#자격증-certifications)) |
| 기능 | 네 언어로 볼 수 있고, 기본은 영어다. 순서는 영어, 한국어, 중국어, 일본어 | `src/i18n/`, 주소의 언어 접두사 ([7장](#7-다국어i18n-구조)) |
| 기능 | Physical AI 외의 분야도 같은 비중으로 보인다 | 분야별 페이지와 홈의 분야별 묶음 ([5장](#5-페이지와-라우팅)) |
| 기능 | 방문자가 사이트에서 바로 문의를 보낸다. 백엔드는 이 기능 하나만 둔다 | `/api/contact`, Resend ([9장](#9-문의-폼-백엔드)) |
| 기능 | 누구나 볼 수 있게 호스팅과 도메인을 연결한다 | Vercel, `jinw00ch01.com` ([11장](#11-빌드와-배포)) |
| 품질 | 글을 고칠 때 코드를 건드리지 않는다 | 내용은 `content/`, 화면 고정 문구는 `src/i18n/dictionaries/` |
| 품질 | 형식이 틀린 데이터는 공개되기 전에 걸린다 | `src/lib/content.ts` 의 검사가 빌드를 멈춤 ([6장](#6-콘텐츠-파이프라인)) |
| 품질 | 링크를 공유하면 언어에 맞는 제목과 설명이 뜬다 | `pageMetadata`, 사이트맵 ([10장](#10-검색과-공유-미리보기)) |
| 품질 | 다른 사람의 얼굴과 이름이 그림에 나오지 않는다 | 그림 규칙 ([데이터 형식](docs/content-guide.md#대표-그림-thumbnail)) |
| 품질 | 증명서는 번호와 QR 코드, 바코드를 가린 그림만 싣는다 | 가리는 범위와 방법 ([데이터 형식](docs/content-guide.md#자격증-certifications)) |
| 품질 | 키와 수신 주소 같은 비밀값은 리포지토리에 올리지 않는다 | 환경 변수, `.env.example` 에는 이름만 ([11장](#환경-변수)) |

## 3. 시스템 구성

Vercel 이 리포지토리의 내용과 코드를 빌드해 정적 페이지와 서버 함수 하나를 만든다. 방문자가 페이지를 열면 Proxy 가 주소를 확인한 뒤 미리 만든 HTML 이 나가고, 문의를 보내면 서버 함수가 메일을 전달한다.

```mermaid
flowchart LR
  subgraph REPO["GitHub 리포지토리"]
    CONTENT["content/<br/>프로젝트 · 프로필 JSON<br/>한국어 원본 + 번역"]
    MEDIA["public/<br/>그림 · 영상 · 공유 이미지"]
    SRC["src/<br/>페이지 · 컴포넌트 · 검사"]
  end
  subgraph VERCEL["Vercel"]
    BUILD["next build<br/>형식 검사 후 정적 페이지 생성"]
    PROXY["Proxy<br/>언어 없는 주소를 /en 으로"]
    STATIC["정적 HTML · 그림 · 영상"]
    FN["서버 함수 · 서울 리전<br/>POST /api/contact"]
  end
  VISITOR(["방문자 브라우저"])
  DNS["Cloudflare DNS<br/>jinw00ch01.com"]
  RESEND["Resend API"]
  INBOX(["사이트 주인 메일함"])

  CONTENT --> BUILD
  MEDIA --> BUILD
  SRC --> BUILD
  BUILD --> STATIC
  BUILD --> FN
  VISITOR -. 주소 조회 .-> DNS
  VISITOR -->|페이지 요청| PROXY
  PROXY --> STATIC
  VISITOR -->|문의 양식 전송| FN
  FN -->|메일 전송 요청| RESEND
  RESEND --> INBOX
```

| 구성 요소 | 하는 일 | 위치 |
|---|---|---|
| 콘텐츠 | 프로젝트와 프로필의 원문과 번역 | `content/` |
| 콘텐츠 로더 | JSON 을 읽어 형식을 검사하고 언어별로 번역을 입힘 | `src/lib/content.ts` |
| 페이지 | 홈, 분야, 상세, 기술 스택, 자격증, 연락처 | `src/app/[lang]/` |
| Proxy | 언어 없는 주소와 예전 목록 주소를 옮겨 줌 | `src/proxy.ts` |
| 문의 API | 입력을 검사하고 Resend 로 메일을 전달 | `src/app/api/contact/route.ts` |
| 메타데이터 | 대표 주소, 언어별 대체 주소, 공유 미리보기, 사이트맵 | `src/lib/site.ts`, `src/app/sitemap.ts`, `src/app/robots.ts` |
| 호스팅 | 빌드, 정적 파일 제공, 서버 함수 실행, PR 미리보기 | Vercel (`vercel.json`) |
| 도메인 | 도메인 등록과 DNS | Cloudflare |

브라우저에서 상태를 갖고 도는 코드는 메뉴 서랍, 언어 전환기, 테마 전환, 갤러리·표 전환, 그림 보기 창, 증명서 상자, 문의 양식에만 있다. 나머지 화면은 빌드할 때 HTML 로 만들어진다.

## 4. 기술 스택

| 영역 | 기술 | 쓰는 곳 |
|---|---|---|
| 프레임워크 | Next.js 16 (App Router, Cache Components, Turbopack) | 라우팅, 정적 생성, 이미지 최적화, 메타데이터 |
| UI | React 19 | 서버 컴포넌트가 기본, 상호작용이 있는 부품만 클라이언트 컴포넌트 |
| 언어 | TypeScript (`strict`) | 콘텐츠 타입(`src/lib/types.ts`), 사전의 키 검사 |
| 스타일 | Tailwind CSS v4 | CSS 변수로 정의한 디자인 토큰(`src/app/globals.css`) |
| 정적 검사 | ESLint 9, `eslint-config-next` | `npm run lint` |
| 메일 | Resend HTTP API | 문의 양식 전달. SDK 없이 `fetch` 로 호출 |
| 호스팅 | Vercel | 운영 배포, PR 미리보기, 서버 함수 |
| 도메인 | Cloudflare Registrar, DNS | `jinw00ch01.com` |

실행에 필요한 패키지는 `next`, `react`, `react-dom` 셋이다. 콘텐츠 검사, 글 속 링크 해석, 다국어 처리, 테마 전환은 직접 짠 코드로 처리한다.

## 5. 페이지와 라우팅

| 주소 | 파일 | 내용 |
|---|---|---|
| `/<언어>` | `src/app/[lang]/page.tsx` | 홈. 소개, 분야별 주요 프로젝트, 학력, 자격증(`#certifications`) |
| `/<언어>/<분야>` | `src/app/[lang]/[sector]/page.tsx` | 한 분야의 프로젝트 목록. 갤러리가 기본이고 `?view=table` 이면 표 |
| `/<언어>/projects/<slug>` | `src/app/[lang]/projects/[slug]/page.tsx` | 프로젝트 상세. 영상, 속성, STAR 본문과 그림, 같은 분야 안의 이전·다음 |
| `/<언어>/skills` | `src/app/[lang]/skills/page.tsx` | 기술 스택 |
| `/<언어>/certifications` | `src/app/[lang]/certifications/page.tsx` | 자격증과 어학 성적. 홈의 목록과 같은 내용 |
| `/<언어>/contact` | `src/app/[lang]/contact/page.tsx` | 연락처와 문의 양식 |
| `/api/contact` | `src/app/api/contact/route.ts` | 문의 양식이 호출하는 주소. 요청이 올 때 실행 |
| `/sitemap.xml`, `/robots.txt` | `src/app/sitemap.ts`, `src/app/robots.ts` | 검색 엔진용 |

`<언어>` 는 `en`, `ko`, `zh`, `ja`, `<분야>` 는 `physical-ai`, `data-ml`, `ai-llm`, `web` 이다. 각 페이지의 `generateStaticParams` 가 언어, 분야, 프로젝트 slug 의 조합을 모두 넘겨서, 사이트에 있는 주소는 빌드할 때 HTML 이 만들어진다. 없는 분야나 slug 는 404 페이지로 간다.

갤러리와 표 가운데 무엇을 볼지는 주소의 `?view=` 에 남아서 링크로 공유할 수 있다. 미리 만든 HTML 에는 갤러리가 들어 있고, 브라우저가 주소를 읽어 표로 바꾼다.

언어 접두사가 없는 주소와 예전 주소는 `src/proxy.ts` 가 옮겨 준다. Next.js 16 에서 `middleware` 파일 규칙이 `proxy` 로 바뀌어 파일 이름이 `proxy.ts` 다.

```mermaid
flowchart TD
  REQ["요청"] --> SKIP{"/api, /_next 이거나<br/>확장자가 있는 파일인가"}
  SKIP -- 예 --> DIRECT["Proxy 를 거치지 않음"]
  SKIP -- 아니오 --> LEGACY{"예전 목록 주소인가<br/>/projects, /ko/projects ..."}
  LEGACY -- "예, ?sector=분야 있음" --> TOSECTOR["그 분야 페이지로 308"]
  LEGACY -- "예, 분야 없음" --> TOHOME["홈의 #projects 로 308"]
  LEGACY -- 아니오 --> HASLANG{"언어 접두사가 있는가"}
  HASLANG -- 예 --> PAGE["정적 페이지"]
  HASLANG -- 아니오 --> TOEN["/en/... 으로 이동"]
```

전체 목록 페이지(`/projects`)는 분야별 페이지로 나누면서 없앴다. 이미 공유된 링크가 끊기지 않도록 예전 주소를 분야 페이지나 홈으로 잇는다. 프로젝트 상세 주소(`/projects/<slug>`)는 바뀌지 않았다.

## 6. 콘텐츠 파이프라인

내용은 리포지토리 안의 JSON 파일에 있고, CMS 나 데이터베이스를 쓰지 않는다. 한국어 원본에 프로젝트의 모든 필드가 있고, 번역 파일에는 글자가 바뀌는 필드만 slug 별로 적는다.

```mermaid
flowchart LR
  STAR["STAR 시트<br/>리포지토리 분석 결과"] -. 옮겨 적음 .-> KO
  subgraph CONTENT["content/"]
    KO["projects.json · profile.json<br/>한국어 원본"]
    TR["translations/en, zh, ja<br/>필드별 번역"]
  end
  subgraph LOADER["src/lib/content.ts"]
    CHECK["loadProjects · loadProfile<br/>형식 검사"]
    LOCALIZE["localizeProject · getProfile<br/>번역 덮어쓰기"]
  end
  KO --> CHECK
  TR --> CHECK
  CHECK -- 어긋남 --> FAIL["오류를 던져 빌드 중단"]
  CHECK -- 통과 --> LOCALIZE
  LOCALIZE --> PAGES["홈 · 분야 · 상세 · 기술 스택 · 자격증 페이지"]
```

`content.ts` 는 모듈이 처음 읽힐 때 `content/projects.json`, `content/profile.json` 의 자격증, 번역 파일을 검사한다. 페이지가 모두 이 모듈을 거치므로 `next build` 를 돌리면 데이터 검사도 함께 된다. 오류 문구에는 파일 이름, 배열에서 몇 번째 항목인지, slug 가 함께 나온다. 사이트맵도 이 모듈에서 분야와 slug 목록을 받는다.

| 검사 대상 | 규칙 |
|---|---|
| `slug` | 영문 소문자, 숫자, 하이픈. 중복 없음 |
| `sector` | 정해진 분야 id 중 하나 |
| `title` | 비어 있지 않음 |
| `periodStart`, `periodEnd` | `YYYY-MM` 또는 `YYYY-MM-DD` 이거나 `null` |
| `thumbnail` | `/projects/<slug>/파일이름` 형태의 그림 경로 |
| `links.video`, `links.videoPoster` | YouTube 주소이거나 `public` 안의 mp4 경로. 재생 전 그림은 mp4 일 때만 |
| `media` | id 형식과 중복, 종류, 놓일 구역, 파일 경로와 확장자, 가로세로 크기, 설명 유무 |
| 글 속 링크 | `[보이는 글](https://주소)` 형태만. `title` 과 `summary` 에는 금지 |
| `certifications` | id 형식과 중복, 이름과 기관 유무, 날짜 `YYYY-MM-DD`, `/certificates/파일이름` 형태의 그림 경로, 가로세로 크기 |
| 번역 파일 | 원본에 없는 slug, 그림 id, 자격증 id 를 가리키면 안 됨. 글 속 링크 규칙은 원본과 같음 |

번역은 필드 단위로 덮어쓴다. 번역 파일에 없는 필드는 한국어 원문이 그대로 나오고, 기간, 링크, 그림 경로처럼 언어와 무관한 값은 원본 한 곳에만 있다. 그림 설명은 그림 id 로 찾아 바꾼다.

상세 페이지의 본문과 그림 설명에는 `[보이는 글](https://주소)` 로 링크를 넣을 수 있다. 설명한 기능을 해당 코드나 문서로 바로 잇는 데 쓴다. `src/lib/rich-text.ts` 가 이 문법 하나만 읽는다.

필드별 형식, 그림과 영상 넣는 법, 번역 파일 쓰는 법, 증명서를 가려서 올리는 법, 분야를 늘리는 순서는 [데이터 형식](docs/content-guide.md)에 있다.

## 7. 다국어(i18n) 구조

언어는 주소의 첫 칸으로 정한다. 쿠키나 브라우저 언어 설정을 읽지 않으므로 같은 주소는 누구에게나 같은 언어로 열리고, 언어별 페이지를 모두 정적으로 만들 수 있다.

| 층 | 무엇을 | 위치 | 번역이 빠지면 |
|---|---|---|---|
| 설정 | 지원 언어와 순서, 기본 언어, 원본 언어, `<html lang>` 값 | `src/i18n/config.ts` | |
| 화면 고정 문구 | 메뉴, 버튼, 표 머리글, 분야 이름과 설명 | `src/i18n/dictionaries/{ko,en,zh,ja}.json` | 타입 오류로 빌드가 멈춤 |
| 내용 | 프로젝트와 프로필의 글 | `content/`, `content/translations/{en,zh,ja}/` | 한국어 원문이 나옴 |
| 주소 | 언어 접두사, 언어 전환, 언어 없는 주소 처리 | `src/app/[lang]/`, `switchLocalePath`, `src/proxy.ts` | |
| 검색 | 언어별 대체 주소(hreflang), `og:locale` | `src/lib/site.ts` | |

방문자에게 처음 보여 주는 언어(`defaultLocale`)는 영어이고, 내용 원본을 쓰는 언어(`sourceLocale`)는 한국어다. 두 값은 `config.ts` 에 따로 있다.

사전의 타입은 `ko.json` 에서 뽑는다(`type Dictionary = typeof ko`). 다른 세 파일에 키가 빠지면 `src/i18n/dictionaries.ts` 에서 타입이 맞지 않아 빌드가 멈춘다.

언어 전환기는 지금 보는 주소의 첫 칸만 바꾼다(`switchLocalePath`). 프로젝트 상세를 보다가 언어를 바꾸면 같은 프로젝트의 다른 언어 페이지로 간다.

### 다국어 규칙

- 지원 언어는 `src/i18n/config.ts` 의 `locales` 이고, 영어, 한국어, 중국어, 일본어 순서다. 이 순서가 언어 전환기에 그대로 나온다.
- 언어 없는 주소는 브라우저 언어와 관계없이 `/en` 으로 간다.
- 번역이 빠진 필드는 한국어 원문이 나오므로, 영어 번역은 빠짐없이 채운다.
- 화면 고정 문구는 네 사전 파일에 같은 키로 넣는다. `ko.json` 이 기준이다.
- 컴포넌트에 사람이 읽는 문구를 직접 쓰지 않는다. 서버 컴포넌트는 `getDictionary(locale)` 로 읽고, 클라이언트 컴포넌트는 필요한 문구를 props 로 받는다.
- 내부 링크는 항상 `/${locale}/...` 로 만든다.
- 중국어는 간체를 기준으로 한다(`<html lang="zh-Hans">`).
- 한국어만 단어 단위로 줄을 바꾼다(`:lang(ko) { word-break: keep-all }`). 중국어와 일본어는 글자 단위로 둔다.

## 8. 화면 구성과 디자인 시스템

<table>
  <tr>
    <td width="50%" align="center"><img src="docs/assets/screen-sector-gallery-ko.jpg" alt="한국어 Physical AI · Robotics 분야 페이지의 갤러리 보기. 대표 그림, 제목, 요약, 과제 문단이 든 카드가 두 칸으로 놓여 있다"><br><sub>분야 페이지의 갤러리 보기 (한국어)</sub></td>
    <td width="50%" align="center"><img src="docs/assets/screen-sector-table-ja.jpg" alt="일본어 데이터 · ML 분야 페이지의 표 보기. 프로젝트명, 역할, 기간, 기술 열이 있다"><br><sub>같은 목록의 표 보기 (일본어, <code>?view=table</code>)</sub></td>
  </tr>
  <tr>
    <td align="center"><img src="docs/assets/screen-detail-dark-zh.jpg" alt="중국어 SuperDOGE 상세 페이지의 어두운 테마. 제목과 요약 아래에 시연 영상이 있다"><br><sub>프로젝트 상세 페이지 (중국어, 어두운 테마)</sub></td>
    <td align="center"><img src="docs/assets/screen-mobile-menu-ko.jpg" alt="좁은 화면에서 왼쪽 메뉴가 서랍으로 열린 모습" width="46%"> <img src="docs/assets/screen-mobile-detail-en.jpg" alt="좁은 화면의 영어 Wind Road 상세 페이지" width="46%"><br><sub>좁은 화면. 메뉴는 서랍으로 바뀐다 (한국어, 영어)</sub></td>
  </tr>
</table>

화면 틀은 `src/app/[lang]/layout.tsx` 하나다. 왼쪽에 `Sidebar`, 오른쪽에 페이지 본문을 놓는다. 메뉴에는 프로젝트가 있는 분야만 넣고, 자격증 목록이 비어 있으면 자격증 항목도 뺀다.

| 컴포넌트 | 역할 |
|---|---|
| `Sidebar` | 페이지 목록, 언어 전환기, 테마 버튼, GitHub 프로필 버튼. 열린 페이지 표시가 항목 사이를 미끄러져 옮겨 간다. 좁은 화면에서는 위쪽 막대와 서랍 |
| `PageBody`, `PageHeader`, `SectionHeading`, `Callout` | 본문 폭과 페이지 전환 움직임, 머리말, 구역 제목, 강조 상자 |
| `ProjectDatabase` | 갤러리와 표를 오가는 분야별 목록 |
| `ProjectCard`, `ProjectThumbnail`, `LockOn` | 프로젝트 카드와 대표 그림, 그림 위의 조준 표시. 그림이 없으면 분야 색 바탕에 아이콘 |
| `MediaGrid`, `CoverFigure`, `VideoEmbed`, `VideoFile` | 본문 그림과 짧은 영상의 배치, 맨 위 대표 화면과 시연 영상 |
| `ImageViewer` | 본문 그림을 누르면 열리는 그림 보기 창. 화살표 키와 화면 밀기로 넘긴다 |
| `ProjectKeys` | 프로젝트 상세에서 ←, → 키로 이전·다음 프로젝트 열기 |
| `Certifications` | 홈과 자격증 페이지의 목록, 이름을 누르면 열리는 증명서 상자 |
| `RichText` | 글 속 링크를 새 탭 링크로 그림 |
| `Tag` | 분야와 기술 키워드 라벨 |
| `Icon`, `PageIcon`, `GitHubMark` | `src/lib/icons.ts` 의 선 아이콘, 머리말 아이콘 타일, GitHub 마크 |
| `ContactForm`, `CopyButton` | 문의 양식, 이메일 주소 복사 버튼 |
| `LanguageSwitcher`, `ThemeToggle`, `ThemeKeeper` | 언어 전환, 테마 전환, 언어를 바꾼 뒤 테마 다시 적용 |
| `SiteSymbol` | 사이트 심볼 |

`"use client"` 로 표시한 컴포넌트는 `Sidebar`, `LanguageSwitcher`, `ThemeToggle`, `ThemeKeeper`, `ProjectDatabase`, `ContactForm`, `ImageViewer`, `ProjectKeys`, `Certifications`, `CopyButton` 열 개다.

색은 `src/app/globals.css` 에 CSS 변수로만 정의한다. 밝은 테마 값이 `:root` 에, 어두운 테마 값이 `[data-theme="dark"]` 에 있고, Tailwind 의 `@theme` 이 이 변수를 `bg-surface`, `text-muted` 같은 클래스로 이어 준다. 컴포넌트는 테마를 따로 확인하지 않는다.

테마는 방문자가 고른 값을 `localStorage` 에 저장한다. 고른 적이 없으면 기기 설정을 따른다. 첫 화면이 그려지기 전에 `<head>` 의 인라인 스크립트(`themeScript`)가 `<html data-theme>` 을 정한다. 어두운 테마를 고른 방문자에게 밝은 화면이 잠깐 비치는 일을 막으려는 것이다.

글꼴은 기기 기본 글꼴을 쓴다. 네 언어의 웹폰트를 내려받게 하지 않으려는 선택이다.

화면 틀(메뉴, 버튼, 속성 이름)의 아이콘은 `src/lib/icons.ts` 에 직접 그린 선 아이콘이다. 일부 아이콘의 관절 점은 사이트 심볼의 점과 같은 뜻이라, 열린 메뉴 항목에서 강조색으로 켜진다. 프로젝트 이모지처럼 글쓴이가 고른 이모지는 내용으로 보고 그대로 둔다.

움직임은 방문자의 행동에 답할 때만 쓴다. 페이지를 옮기면 본문이 겹쳐 바뀌고(React `ViewTransition`), 테마를 바꾸면 화면 전체가 겹쳐 바뀐다(`document.startViewTransition`). 프로젝트 그림에 마우스를 올리거나 키보드로 고르면 네 모서리에 조준 괄호가 맞물린다. 기기에서 움직임 줄이기를 켜면 모든 움직임이 바로 끝난다.

색 토큰 목록, 글꼴, 아이콘, 카드와 태그 규칙, 조준 표시, 움직임, 키보드 동작, 반응형 기준, 심볼 파일을 바꾸는 법은 [디자인 규칙](docs/design-rules.md)에 있다.

## 9. 문의 폼 백엔드

연락처 페이지의 `ContactForm` 이 `POST /api/contact` 로 JSON 을 보내면, `src/app/api/contact/route.ts` 가 입력을 검사한 뒤 [Resend](https://resend.com) API 로 사이트 주인의 메일함에 전달한다. 사이트는 문의 내용을 저장하지 않는다. 받은 메일에서 답장을 누르면 문의한 사람에게 바로 간다(`reply_to`).

```mermaid
sequenceDiagram
  actor V as 방문자
  participant F as ContactForm (브라우저)
  participant A as /api/contact (Vercel 서버 함수)
  participant R as Resend API
  participant M as 사이트 주인 메일함

  V->>F: 이름, 이메일, 내용 입력
  F->>A: POST JSON (name, email, message, topic)
  A->>A: 출처, 함정 칸, 입력 형식, 설정, 횟수 확인
  alt 모두 통과
    A->>R: 메일 전송 요청 (reply_to 는 방문자 이메일)
    R-->>A: 접수
    R->>M: 문의 메일
    A-->>F: 200
    F-->>V: 보냈다는 문구
  else 확인이나 전송에서 실패
    A-->>F: 400, 403, 429, 501, 502 중 하나
    F-->>V: 실패 또는 준비 중 문구
  end
```

요청 본문은 `{ name, email, message }` 이고, 서버는 아래 순서로 확인한다.

| 순서 | 확인 | 실패하면 |
|---|---|---|
| 1 | `Origin` 머리글이 있으면 사이트의 호스트와 같아야 함 | 403 |
| 2 | 본문이 JSON 객체여야 함 | 400 |
| 3 | 함정 칸 `topic` 이 비어 있어야 함 | 200 으로 답하고 메일은 보내지 않음 |
| 4 | 이름, 이메일, 내용이 비어 있지 않고 길이 제한 안이며 이메일 형식이 맞아야 함 | 400 |
| 5 | `RESEND_API_KEY` 와 `CONTACT_TO_EMAIL` 이 있어야 함 | 501 |
| 6 | 같은 IP 에서 정해진 시간 안에 보낸 횟수가 한도 안이어야 함 | 429 |
| 7 | Resend 가 요청을 받아야 함. 대기 시간을 넘기면 끊음 | 502 |

- 함정 칸은 화면 밖에 숨긴 입력 칸이다. 사람은 보지 못하고 자동 프로그램만 채운다. 채워진 요청에는 성공한 것처럼 답해서, 걸러졌다는 사실을 알려 주지 않는다.
- 메일 제목에 들어가는 이름에서는 줄바꿈을 지운다. 메일 머리글을 끼워 넣는 공격을 막기 위해서다.
- 횟수는 서버 인스턴스의 메모리에서 센다. 인스턴스가 여러 개면 따로 세므로 느슨한 제한이다. 길이 제한과 한도 값은 `route.ts` 위쪽의 `limits`, `rateLimit` 에 있다.
- `robots.txt` 는 `/api/` 를 수집 대상에서 뺀다.
- 두 환경 변수가 없으면 연락처 페이지에 양식 대신 이메일로 보내 달라는 안내가 나온다. 양식을 보일지는 빌드할 때 정해지므로, 값을 넣은 뒤에는 다시 배포해야 한다.

## 10. 검색과 공유 미리보기

- 페이지마다 대표 주소(canonical)와 네 언어의 대체 주소(hreflang)를 넣는다. `x-default` 는 언어 없는 주소다. `src/lib/site.ts` 의 `pageMetadata` 가 Open Graph 와 X 카드 값까지 한 번에 만든다. 페이지를 새로 만들면 `generateMetadata` 에서 이 함수를 쓴다.
- `/sitemap.xml` 은 모든 페이지를 언어별 주소와 함께 싣는다. 프로젝트를 추가하면 자동으로 들어간다. 최상위 페이지를 새로 만들면 `src/app/sitemap.ts` 의 `paths` 에 더한다.
- 사이트의 절대 주소는 `getSiteUrl` 이 정한다. `NEXT_PUBLIC_SITE_URL`, Vercel 이 빌드할 때 넣어 주는 `VERCEL_PROJECT_PRODUCTION_URL`, 로컬 주소 순서로 찾는다.
- 공유 미리보기의 제목과 설명은 페이지 언어를 따른다. 미리보기 이미지는 `public/og/` 의 정적 파일 한 장을 네 언어가 같이 쓰며, 이미지 안의 글자는 영어다. 주소는 `src/lib/site.ts` 의 `shareImage` 에 있다.
- 미리보기 이미지를 바꿀 때는 같은 이름으로 덮어쓰지 말고 파일 이름의 번호를 올려 새로 넣은 뒤 `shareImage` 를 고친다. 크기는 1200×630 이고, 사람 얼굴이나 이름이 보이는 그림은 쓰지 않는다.

## 11. 빌드와 배포

리포지토리가 Vercel 프로젝트에 연결되어 있다. `main` 에 올라간 내용은 운영 주소에 자동으로 배포되고, PR 마다 미리보기 주소가 생긴다.

```mermaid
flowchart LR
  WORK["작업 브랜치<br/>npm run lint · npm run build"] --> PR["Pull Request"]
  PR --> PREVIEW["Vercel 미리보기 배포<br/>PR 마다 주소 하나"]
  PR -->|병합| MAIN["main"]
  MAIN --> PROD["Vercel 운영 배포"]
  PROD --> ROOT["jinw00ch01.com"]
  PROD --> WWW["www.jinw00ch01.com<br/>jinw00ch01.com 으로 308"]
  PROD --> APP["jin-w00-ch01-portfolio.vercel.app"]
```

`vercel.json` 은 프레임워크, 서버 함수 리전, 응답 머리글을 정한다.

| 설정 | 값 |
|---|---|
| 프레임워크 | Next.js |
| 서버 함수 리전 | 서울(`icn1`) |
| 응답 머리글 | `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy: strict-origin-when-cross-origin`, 카메라·마이크·위치 권한 차단 |

### 도메인

`jinw00ch01.com` 은 Cloudflare 에서 구입했고 DNS 도 Cloudflare 에서 관리한다.

- Vercel 프로젝트의 Domains 에 `jinw00ch01.com`(Production)과 `www.jinw00ch01.com`(`jinw00ch01.com` 으로 308 리디렉션)을 등록했다.
- Cloudflare DNS 에는 `@` 와 `www` 두 이름 모두 Vercel 이 안내한 값으로 CNAME 을 넣었다. Proxy status 는 DNS only(회색)여야 한다. 주황색(Proxied)으로 바꾸면 Vercel 이 인증서를 받지 못한다.
- 사이트 주소는 `VERCEL_PROJECT_PRODUCTION_URL`(가장 짧은 커스텀 운영 도메인)을 쓰므로 `NEXT_PUBLIC_SITE_URL` 은 비워 둔다. 도메인을 바꾼 뒤에는 한 번 다시 배포해야 사이트맵과 대표 주소에 새 도메인이 들어간다.

### 환경 변수

Vercel 의 Project Settings → Environment Variables 에 넣는다. 로컬에서는 `.env.example` 을 `.env.local` 로 복사해 채운다. `.env.local` 은 커밋되지 않는다.

| 이름 | 용도 |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | 사이트 공개 주소. Vercel 에서는 비워 두면 운영 도메인이 자동으로 쓰인다. 다른 주소를 대표 주소로 쓰고 싶을 때만 넣는다 |
| `RESEND_API_KEY` | 문의 메일 전송용 Resend 키 |
| `CONTACT_TO_EMAIL` | 문의를 받을 주소. 도메인 인증 전에는 Resend 에 가입한 주소만 받을 수 있다 |
| `CONTACT_FROM_EMAIL` | (선택) 보내는 주소. 비워 두면 Resend 의 시험용 주소로 보낸다 |

### 처음 연결할 때

Vercel 에서 Add New → Project 로 이 리포지토리를 가져오고, 설정은 그대로 둔 채 Deploy 를 누른다. 문의 양식을 쓰려면 환경 변수를 넣고 한 번 더 배포한다.

## 12. 개발 환경과 실행

Node.js 20.9 이상이 필요하다.

```bash
npm install
npm run dev     # http://localhost:3000 (언어 없는 주소는 /en 으로 이동)
npm run lint    # ESLint
npm run build   # 배포용 빌드. 타입이나 콘텐츠 형식이 어긋나면 여기서 멈춘다
npm run start   # 빌드한 결과를 로컬에서 실행
```

환경 변수 없이도 사이트는 뜬다. 이때 연락처 페이지에는 양식 대신 안내가 나오고, 사이트맵과 대표 주소는 `http://localhost:3000` 을 쓴다. 문의 양식까지 확인하려면 `.env.example` 을 `.env.local` 로 복사해 Resend 키와 받을 주소를 채운다.

이 리포지토리의 Next.js 는 16 버전이라 예전 버전과 다른 곳이 있다. `middleware` 가 `proxy` 로 바뀌었고, 페이지의 `params` 는 `Promise` 이며, `next build` 가 lint 를 돌리지 않는다. 코드를 고치기 전에 `node_modules/next/dist/docs/` 의 해당 문서를 먼저 읽는다. 작업 규칙은 [`AGENTS.md`](AGENTS.md) 에 있다.

작업별로 고칠 파일은 아래와 같다.

| 작업 | 고칠 곳 |
|---|---|
| 프로젝트 글 수정 | `content/projects.json` 과 `content/translations/{en,zh,ja}/projects.json` |
| 프로젝트 추가 | 위 네 파일에 항목 추가, 그림은 `public/projects/<slug>/` |
| 소개, 기술 스택 수정 | `content/profile.json` 과 번역 파일 |
| 자격증 추가 | `content/profile.json` 의 `certifications` 와 번역 파일. 번호와 QR 코드를 가린 증명서 그림은 `public/certificates/` ([가리는 방법](docs/content-guide.md#자격증-certifications)) |
| 메뉴, 버튼 같은 화면 문구 수정 | `src/i18n/dictionaries/` 의 네 파일 |
| 분야 추가 | [데이터 형식의 "분야를 늘릴 때"](docs/content-guide.md#분야를-늘릴-때) |
| 색 수정 | `src/app/globals.css` 의 토큰 |

## 13. 리포지토리 구조

```
content/                      사이트에 실리는 내용
  projects.json               프로젝트 목록. 한국어 원본
  profile.json                소개, 학력, 자격증, 링크, 기술 스택. 한국어 원본
  translations/{en,zh,ja}/    언어별 번역. 원본과 같은 파일 이름
public/
  certificates/               번호와 QR 코드를 가린 증명서 그림
  og/                         링크를 공유할 때 미리보기에 뜨는 이미지
  projects/<slug>/            대표 그림(thumbnail.jpg), 상세 페이지의 그림과 영상
src/
  app/
    [lang]/                   페이지. 주소가 /en, /ko, /zh, /ja 로 시작
      layout.tsx              화면 틀. 왼쪽 메뉴, 테마 스크립트, 사이트 메타데이터
      page.tsx                홈
      [sector]/page.tsx       분야별 프로젝트 목록
      projects/[slug]/page.tsx  프로젝트 상세
      skills/page.tsx         기술 스택
      certifications/page.tsx 자격증과 어학 성적
      contact/page.tsx        연락처와 문의 양식
      not-found.tsx           404
    api/contact/route.ts      문의 양식이 호출하는 주소
    globals.css               디자인 토큰
    sitemap.ts, robots.ts     검색 엔진용 파일
    icon.svg, favicon.ico, apple-icon.png  탭 아이콘
  components/                 화면 부품
  i18n/
    config.ts                 지원 언어, 기본 언어, 원본 언어
    dictionaries/             화면 고정 문구 (ko, en, zh, ja)
    dictionaries.ts, server.ts  사전 읽기, 주소의 언어 값 확인
  lib/
    types.ts                  콘텐츠 타입과 분야 id
    content.ts                content/ 를 읽고 검사하고 번역을 입히는 곳
    rich-text.ts              글 속 링크 문법
    site.ts                   사이트 주소, 페이지 메타데이터
    icons.ts                  화면 틀의 선 아이콘 모양
    sectors.ts                분야별 아이콘 이름
    theme.ts                  테마 읽기, 적용, 저장
  proxy.ts                    언어 없는 주소와 예전 목록 주소를 옮기는 곳
docs/                         데이터 형식, 디자인 규칙, README 그림
AGENTS.md                     작업 규칙
vercel.json                   Vercel 설정
.env.example                  환경 변수 이름 견본
```

## 14. 주요 설계 결정

| 결정 | 버린 대안 | 얻은 것 | 치른 대가 |
|---|---|---|---|
| 내용을 리포지토리의 JSON 으로 둠 | CMS, 데이터베이스 | 변경 이력과 검토가 PR 에 남음. 서버 없이 정적 페이지로 만듦 | 글 한 줄을 고쳐도 커밋과 배포가 필요 |
| 번역은 필드별 덮어쓰기 | 언어마다 전체 사본 | 기간, 링크, 그림 경로는 한 곳에서 관리. 번역이 빠져도 페이지가 깨지지 않음 | 빠진 번역이 경고 없이 한국어로 나옴 |
| 형식 검사를 콘텐츠 로더 안에 둠 | 스키마 라이브러리, 별도 검사 스크립트 | 패키지를 늘리지 않고 빌드할 때 검사가 함께 됨 | 오류를 한 번에 하나씩만 알려 줌 |
| 언어를 주소 접두사로 정함 | 쿠키, 브라우저 언어 감지 | 언어별 페이지를 정적으로 만들고, 공유한 링크가 같은 언어로 열림 | 언어 없는 주소는 한국어 사용자에게도 영어로 열림 |
| 목록을 분야별 페이지로 나눔 | 전체 목록 하나와 분야 필터 | 분야마다 메뉴와 주소가 생겨 비중이 같아 보임 | 예전 목록 주소를 옮겨 주는 규칙을 유지해야 함 |
| 색을 CSS 변수 토큰으로만 씀 | 컴포넌트마다 `dark:` 클래스 | 컴포넌트가 테마를 몰라도 되고 색을 한 파일에서 바꿈 | 토큰에 없는 색은 쓸 수 없음 |
| 기기 기본 글꼴 | 언어별 웹폰트 | 네 언어의 글꼴 파일을 내려받지 않음 | 기기마다 글자 모양이 다름 |
| 화면 틀의 아이콘을 직접 그린 선 아이콘으로 씀 | 이모지, 아이콘 패키지 | 패키지가 늘지 않고, 기기마다 모양이 달라지지 않으며, 테마 색과 사이트 심볼의 관절 점을 따름 | 새 아이콘이 필요하면 `icons.ts` 에 직접 그려야 함 |
| 움직임을 브라우저의 View Transitions 와 CSS 로 만듦 | 애니메이션 라이브러리 | 패키지 없이 페이지 전환과 테마 전환을 겹쳐 보여 줌 | 지원하지 않는 브라우저에서는 움직임 없이 바로 바뀜 |
| 문의는 메일로 전달만 함 | 데이터베이스에 저장, 메일 SDK | 저장소와 추가 패키지 없이 `fetch` 한 번으로 끝남 | 보낸 기록이 사이트에 남지 않고, Resend 가 멈추면 문의도 멈춤 |
| 횟수 제한을 메모리에서 셈 | Redis 같은 외부 저장소 | 붙일 서비스가 없음 | 인스턴스마다 따로 세는 느슨한 제한 |
| 미리보기 이미지는 정적 파일 한 장 | 페이지마다 코드로 그리기 | 실제 프로젝트 그림을 골라 넣음. 빌드가 단순해짐 | 모든 페이지가 같은 그림을 쓰고, 그림 속 글자는 영어뿐 |
| 그림과 영상을 리포지토리 `public/` 에 둠 | 외부 저장소, 영상 호스팅 | 글과 그림이 같은 PR 로 바뀌고 주소가 고정됨 | 리포지토리가 커짐. 영상은 짧게 잘라 mp4 로 넣어야 함 |

## 15. 문제 해결 사례

고친 문제 두 건이다. 조치 칸의 링크는 고친 커밋이다.

| 증상 | 원인 | 조치 |
|---|---|---|
| 언어를 바꾸면 어두운 테마가 밝은 테마로 돌아감 | 루트 레이아웃이 `[lang]` 아래에 있어 언어가 바뀌면 `<html>` 이 새로 만들어지고 `data-theme` 이 사라짐 | 테마 읽기와 적용을 `src/lib/theme.ts` 로 모으고, `ThemeKeeper` 가 화면을 그리기 전에 저장된 테마를 다시 적용 ([68444c0](https://github.com/jinw00ch01/jin_w00_ch01_Portfolio/commit/68444c0)) |
| 중국어와 일본어 본문이 쉼표 뒤에서만 줄이 바뀜 | 단어 단위 줄바꿈(`word-break: keep-all`)이 모든 언어에 걸려 있었음 | 한국어(`:lang(ko)`)에만 적용 ([f51c261](https://github.com/jinw00ch01/jin_w00_ch01_Portfolio/commit/f51c261)) |

운영하면서 같은 곳에서 다시 헷갈리지 않도록 적어 둔 주의점이다.

| 상황 | 이유 | 할 일 |
|---|---|---|
| 미리보기 이미지를 바꿨는데 카카오톡에 예전 그림이 뜸 | 메신저가 이미지 주소를 기준으로 그림을 기억함 | 같은 이름으로 덮어쓰지 않고 파일 이름의 번호를 올려 새 주소로 넣음 |
| 새 페이지의 공유 미리보기에 사이트 이름이나 이미지가 빠짐 | Next.js 의 `openGraph` 는 상위 레이아웃 값과 합쳐지지 않고 통째로 바뀜 | 페이지마다 `pageMetadata` 로 전부 채움 |
| 환경 변수를 넣었는데 문의 양식이 안 보임 | 양식을 보일지가 빌드할 때 정해짐 | 값을 넣거나 바꾼 뒤 다시 배포 |
| 도메인을 바꿨는데 사이트맵에 예전 주소가 남음 | 사이트 주소도 빌드할 때 정해짐 | 도메인을 바꾼 뒤 한 번 다시 배포 |
| Cloudflare DNS 레코드의 Proxy status 를 바꾸려 할 때 | Proxied(주황색)로 두면 Vercel 이 인증서를 받지 못함 | `@` 와 `www` 모두 DNS only(회색)로 둠 |

## 16. 검증

자동 테스트는 없다. 빌드가 타입과 데이터 형식을 검사하고, 화면은 미리보기 배포에서 직접 본다.

| 단계 | 확인하는 것 | 실행 |
|---|---|---|
| 타입 검사 | TypeScript `strict`. 사전 파일에 키가 빠졌는지, 번역 JSON 의 필드 타입이 맞는지 | `npm run build` |
| 콘텐츠 형식 검사 | [6장](#6-콘텐츠-파이프라인)의 규칙 | `npm run build` |
| lint | `eslint-config-next` 의 core-web-vitals 와 TypeScript 규칙 | `npm run lint` |
| 정적 생성 | 언어, 분야, 프로젝트의 모든 조합이 HTML 로 만들어지는지 | `npm run build` |
| 화면 확인 | 네 언어, 두 테마, 좁은 화면 | PR 의 Vercel 미리보기 주소, 또는 `npm run build` 뒤 `npm run start` |

PR 을 올리기 전에 `npm run lint` 와 `npm run build` 를 통과시킨다. `next build` 는 lint 를 돌리지 않으므로 둘을 따로 실행한다. 이 README 를 고친 시점(2026-12-30)에 두 명령 모두 오류 없이 끝났다.

## 17. 문서 지도

| 문서 | 내용 |
|---|---|
| [`docs/content-guide.md`](docs/content-guide.md) | `content/` 의 필드별 형식, 글 속 링크, 대표 그림, 그림과 영상, 번역 파일, 자격증과 증명서 가리는 방법, 분야를 늘리는 순서 |
| [`docs/design-rules.md`](docs/design-rules.md) | 화면 구조, 색 토큰과 테마, 글꼴, 아이콘, 카드와 태그, 조준 표시, 움직임, 키보드 동작, 반응형 기준, 심볼 |
| [`AGENTS.md`](AGENTS.md) | 이 리포지토리에서 작업할 때 지키는 규칙 |
| [`.env.example`](.env.example) | 환경 변수 이름과 설명 |

## 18. 한계와 다음 단계

- 자동 테스트와 CI 가 없다. lint 는 사람이 직접 돌려야 하고, 화면이 깨졌는지는 미리보기 배포를 열어 봐야 안다. GitHub Actions 로 lint 와 빌드를 돌리고, 주요 페이지를 네 언어로 여는 화면 테스트를 붙일 수 있다.
- 번역이 빠진 필드는 빌드에서 걸리지 않고 한국어로 나온다. 번역 파일에 없는 필드를 빌드 때 목록으로 알려 주는 검사가 필요하다.
- 문의 횟수 제한은 인스턴스마다 따로 센다. 스팸이 실제로 늘면 외부 저장소나 Vercel 의 방화벽 규칙으로 옮긴다.
- 보내는 주소를 따로 넣지 않으면 문의 메일이 Resend 의 시험용 주소로 나간다. `jinw00ch01.com` 을 Resend 에 인증하면 이 도메인의 주소로 보낼 수 있다.
- 공유 미리보기 이미지는 모든 페이지가 한 장을 같이 쓴다. 프로젝트 상세는 대표 그림을 미리보기로 쓰게 바꿀 수 있다.
- 글 속 문법은 링크 하나뿐이다. 굵은 글씨나 코드 표기는 본문에 쓸 수 없다.
- 그림과 영상이 늘수록 리포지토리가 커진다. 영상이 더 많아지면 외부 저장소로 옮기는 것을 검토한다.
