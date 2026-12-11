# 작업 규칙

이 리포지토리에서 작업하기 전에 데이터 형식(`docs/content-guide.md`), 다국어 규칙(`README.md` 7장), 디자인 규칙(`docs/design-rules.md`)을 읽고 따른다.

- 내용은 `content/` 만 고친다. 화면 문구는 `src/i18n/dictionaries/` 네 파일에 같은 키로 넣는다.
- 컴포넌트에 사람이 읽는 문구나 색상 값을 직접 쓰지 않는다.
- 팀 프로젝트에는 개인 역할(`role`)을 적지 않는다. 예외로 ReactionAI(`reaction-ai`)는 사용자가 정한 대로 "팀 과제, 사실상 단독 개발"을 적는다.
- 올리기 전에 `npm run lint` 와 `npm run build` 를 통과시킨다.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
