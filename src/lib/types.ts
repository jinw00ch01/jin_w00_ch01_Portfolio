/**
 * 분야. 화면 이름과 설명은 src/i18n/dictionaries 의 sectors 에 있다.
 * 이 순서가 왼쪽 메뉴와 홈의 분야 순서가 되고, 값은 분야 페이지의 주소("/en/physical-ai")가 된다.
 */
export const sectorIds = ["physical-ai", "data-ml", "ai-llm", "web"] as const;
export type SectorId = (typeof sectorIds)[number];

export type ProjectLinks = {
  repo?: string;
  demo?: string;
  /**
   * 상세 페이지 맨 위에 들어가는 영상. YouTube 주소나
   * public 안의 mp4 경로("/projects/<slug>/파일이름.mp4")를 넣는다.
   */
  video?: string;
  /** video 가 mp4 경로일 때 재생 전에 보일 그림. 같은 형태의 jpg·png·webp 경로 */
  videoPoster?: string;
};

/** 그림을 놓을 수 있는 자리. cover 는 제목과 속성 표 사이, 나머지는 그 구역의 글 바로 아래다. */
export const mediaSections = ["cover", "situation", "task", "action", "result"] as const;
export type MediaSection = (typeof mediaSections)[number];

/** image 는 사진이나 도식, clip 은 소리 없이 되풀이해 재생하는 짧은 영상(mp4) */
export const mediaTypes = ["image", "clip"] as const;
export type MediaType = (typeof mediaTypes)[number];

/** 상세 페이지 본문에 넣는 그림 한 장 */
export type ProjectMedia = {
  /** 번역 파일에서 설명을 찾는 키. 한 프로젝트 안에서 겹치면 안 된다. */
  id: string;
  type: MediaType;
  /** public/ 아래 경로. "/projects/<slug>/파일" 형태 */
  src: string;
  /** clip 이 재생되기 전에 보이는 그림. clip 에는 꼭 넣는다. */
  poster?: string;
  /** 원본의 가로·세로 픽셀 수. 자리를 미리 잡는 데 쓴다. */
  width: number;
  height: number;
  section: MediaSection;
  /** true 면 본문 폭을 다 쓰고, 아니면 넓은 화면에서 두 장씩 나란히 놓인다. */
  wide?: boolean;
  /** 그림 아래 설명. 대체 텍스트로도 쓴다. */
  caption: string;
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
  /**
   * 카드와 목록에 쓰는 대표 그림. "/projects/<slug>/thumbnail.jpg" 형태의 16:9 그림이다.
   * 없으면 카드에 icon 이 대신 나온다.
   */
  thumbnail?: string;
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
  /** 본문에 넣는 사진, 도식, 짧은 영상. 없으면 생략 */
  media?: ProjectMedia[];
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
> & {
  /** 그림 설명은 그림의 id 로 찾아 덮어쓴다. */
  media?: Record<string, string>;
};

export type SkillGroup = {
  id: string;
  icon?: string;
  title: string;
  items: string[];
};

/** 자격증이나 어학 성적 한 건. 홈에서 이름을 누르면 증명서 그림이 상자로 열린다. */
export type Certification = {
  /** 번역 파일에서 이름을 찾는 키. 영문 소문자, 숫자, 하이픈 */
  id: string;
  name: string;
  /** 시험을 시행하고 증명서를 내준 기관 */
  issuer: string;
  /** 합격일이나 시험일. "YYYY-MM-DD" */
  date: string;
  /** 번호와 QR 코드를 가린 증명서 그림. "/certificates/파일이름.jpg" 형태 */
  image: string;
  /** 그림의 가로·세로 픽셀 수 */
  width: number;
  height: number;
};

export type Profile = {
  name: string;
  handle: string;
  avatar: string;
  headline: string;
  tagline: string;
  about: string[];
  education: string[];
  /** 최근에 받은 것부터 적는다. 적은 순서대로 화면에 나온다. */
  certifications: Certification[];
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
  /** 자격증은 id 로 찾아 이름이나 기관을 덮어쓴다. */
  certifications?: Record<string, Partial<Pick<Certification, "name" | "issuer">>>;
  /** 기술 묶음은 id 로 찾아 제목이나 항목을 덮어쓴다. */
  skills?: Record<string, Partial<Pick<SkillGroup, "title" | "items">>>;
};
