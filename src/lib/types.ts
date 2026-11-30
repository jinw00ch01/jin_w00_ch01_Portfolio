/** 분야. 화면 이름과 설명은 src/i18n/dictionaries 의 sectors 에 있다. */
export const sectorIds = ["physical-ai", "ai-llm", "web", "data-ml"] as const;
export type SectorId = (typeof sectorIds)[number];

export type ProjectLinks = {
  repo?: string;
  demo?: string;
  video?: string;
};

/**
 * 프로젝트 한 건. STAR 시트의 한 행과 1:1로 대응한다.
 * 주석의 괄호 안은 시트의 열 이름이다.
 */
export type Project = {
  /** (NO.) 목록 정렬 순서 */
  no: number;
  /** 주소에 쓰는 영문 소문자·하이픈 식별자. 한 번 정하면 바꾸지 않는다. */
  slug: string;
  sector: SectorId;
  /** 홈의 주요 프로젝트에 노출할지 여부 */
  featured?: boolean;
  /** 페이지 아이콘으로 쓰는 이모지 한 글자 */
  icon?: string;
  /** (구분) */
  category: string;
  /** (역할) 개인 프로젝트에만 쓴다. 팀 프로젝트는 빈 문자열로 두면 화면에 나오지 않는다. */
  role: string;
  /** (활동명/과목명/프로젝트명) */
  title: string;
  /** 카드와 미리보기에 쓰는 한 문장 요약 */
  summary: string;
  /** (기간_시작) "YYYY-MM" 또는 "YYYY-MM-DD". 모르면 null */
  periodStart: string | null;
  /** (기간_종료) "YYYY-MM" 또는 "YYYY-MM-DD". 진행 중이면 null */
  periodEnd: string | null;
  /** (키워드_소프트스킬) */
  softSkills: string[];
  /** (키워드_하드스킬) */
  hardSkills: string[];
  /** (키워드_세부 역량) */
  competencies: string[];
  /** (내용_상황(S)) */
  situation: string;
  /** (내용_목표/문제/과업(T)) */
  task: string;
  /** (내용_행동(A)) 항목 하나가 글머리표 하나 */
  actions: string[];
  /** (내용_결과(R)) 항목 하나가 글머리표 하나 */
  results: string[];
  /** (내용_획득역량(C)) */
  competency: string;
  links: ProjectLinks;
};

/** 번역 파일에서 덮어쓸 수 있는 프로젝트 필드 */
export const translatableProjectKeys = [
  "category",
  "role",
  "title",
  "summary",
  "softSkills",
  "hardSkills",
  "competencies",
  "situation",
  "task",
  "actions",
  "results",
  "competency",
] as const;
export type ProjectTranslation = Partial<
  Pick<Project, (typeof translatableProjectKeys)[number]>
>;

export type SkillGroup = {
  id: string;
  icon?: string;
  title: string;
  items: string[];
};

export type Profile = {
  name: string;
  handle: string;
  avatar: string;
  icon?: string;
  headline: string;
  tagline: string;
  about: string[];
  education: string[];
  links: {
    github?: string;
    email?: string;
    linkedin?: string;
  };
  skills: SkillGroup[];
};

export type ProfileTranslation = Partial<
  Pick<Profile, "name" | "headline" | "tagline" | "about" | "education">
> & {
  /** 기술 묶음은 id 로 찾아 제목이나 항목을 덮어쓴다. */
  skills?: Record<string, Partial<Pick<SkillGroup, "title" | "items">>>;
};
