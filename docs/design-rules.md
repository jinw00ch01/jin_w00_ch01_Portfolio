# 디자인 규칙

Notion 페이지처럼 보이게 하는 기준이다. 화면 구성 요약과 컴포넌트 목록은 [README 8장](../README.md#8-화면-구성과-디자인-시스템)에 있다.

## 구조

- 왼쪽에 페이지 목록, 오른쪽에 본문을 둔다. 본문은 가운데 정렬된 좁은 단이다. 글 페이지는 `max-w-3xl`, 목록 페이지는 `max-w-5xl` 이다. `PageBody` 와 `PageHeader` 를 쓴다.
- 왼쪽 메뉴는 홈, 분야 네 곳, 기술 스택, 연락처 순서다. 분야 순서는 `src/lib/types.ts` 의 `sectorIds` 가 정하고(지금은 Physical AI · Robotics, 데이터 · ML, AI · LLM, 풀스택), 홈의 주요 프로젝트도 같은 순서로 나온다. 메뉴 목록 위에 "페이지" 같은 묶음 제목은 달지 않는다. 프로젝트 상세를 볼 때는 그 프로젝트의 분야가 켜진다. 맨 아래에는 GitHub 프로필로 가는 큰 버튼을 둔다. 주소는 `content/profile.json` 의 `links.github` 다.
- 페이지 머리말은 큰 이모지 아이콘, 굵은 제목, 회색 한 줄 설명 순서다. 홈만 이모지 대신 사이트 심볼을 쓴다.

## 색과 테마

- 색은 `src/app/globals.css` 의 토큰만 쓴다. 클래스로는 `bg-bg`, `bg-surface`, `text-fg`, `text-muted`, `text-faint`, `border-line`, `bg-hover`, `bg-active`, `bg-callout`, `text-accent` 다. 색상 값을 컴포넌트에 직접 쓰지 않는다.
- 다크 모드는 `<html data-theme="dark">` 로 켠다. 토큰이 알아서 바뀌므로 `dark:` 접두사는 아이콘 전환 같은 예외에만 쓴다.
- 고른 테마는 `localStorage` 의 `theme` 에 저장하고, `src/lib/theme.ts` 의 `themeScript`(첫 화면)와 `ThemeKeeper`(언어 전환 뒤)가 다시 적용한다. `<html>` 에 `data-theme` 을 직접 적지 않는다.

## 부품

- 태그는 `Tag` 컴포넌트를 쓴다. 분야는 정해진 색, 기술 키워드는 회색이다.
- 카드는 테두리 대신 옅은 그림자(`shadow-card`)를 쓰고, 모서리는 `rounded-lg` 다. 위쪽에 대표 그림(16:9)을 두고, 분야 페이지에서는 두 칸으로 넓게 놓아 설명을 길게 보여 준다. 홈에서는 세 칸으로 작게 놓는다.
- 글꼴은 기기 기본 글꼴을 쓴다. 네 언어를 모두 다뤄야 해서 웹폰트는 받지 않는다.

## 반응형

화면 폭 768px 미만에서는 페이지 목록이 서랍으로 바뀐다. 가로 스크롤이 생기면 안 되고, 표만 자기 영역 안에서 가로로 넘긴다.

## 심볼

아이디의 첫 글자 `j` 이고, 점은 로봇 관절(조인트)처럼 강조색으로 찍었다. 탭 아이콘, 왼쪽 메뉴의 사이트 이름 앞, 홈 머리말에 같은 모양을 쓴다.

- 화면 안에서는 `SiteSymbol` 컴포넌트(`src/components/site-symbol.tsx`)가 색 토큰으로 그려서 사이트 테마를 따른다.
- 탭 아이콘의 원본은 `src/app/icon.svg` 이고, 브라우저가 어두운 테마면 밝은 색으로 뒤집힌다.
- `src/app/favicon.ico`(16·32·48px)와 `src/app/apple-icon.png`(180px)은 이 SVG 를 그대로 구운 파일이다. 모양이나 색 토큰을 바꾸면 세 파일과 `SiteSymbol` 을 함께 바꾼다.
