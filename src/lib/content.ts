import { sourceLocale, type Locale } from "@/i18n/config";
import { hasBrokenLink, hasLink } from "./rich-text";
import {
  mediaSections,
  mediaTypes,
  sectorIds,
  translatableProjectKeys,
  type Profile,
  type ProfileTranslation,
  type Project,
  type ProjectTranslation,
  type SectorId,
} from "./types";

import projectsSource from "../../content/projects.json";
import profileSource from "../../content/profile.json";
import projectsEn from "../../content/translations/en/projects.json";
import projectsZh from "../../content/translations/zh/projects.json";
import projectsJa from "../../content/translations/ja/projects.json";
import profileEn from "../../content/translations/en/profile.json";
import profileZh from "../../content/translations/zh/profile.json";
import profileJa from "../../content/translations/ja/profile.json";

type TranslatedLocale = Exclude<Locale, typeof sourceLocale>;

const projectTranslations: Record<
  TranslatedLocale,
  Record<string, ProjectTranslation>
> = { en: projectsEn, zh: projectsZh, ja: projectsJa };

const profileTranslations: Record<TranslatedLocale, ProfileTranslation> = {
  en: profileEn,
  zh: profileZh,
  ja: profileJa,
};

const slugPattern = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const periodPattern = /^\d{4}-(0[1-9]|1[0-2])(-(0[1-9]|[12]\d|3[01]))?$/;
const datePattern = /^\d{4}-(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])$/;
const mediaPathPattern = /^\/projects\/[a-z0-9-]+\/[a-z0-9-]+\.(jpg|png|webp|mp4)$/;
const certificatePathPattern = /^\/certificates\/[a-z0-9-]+\.(jpg|png|webp)$/;

/** 글 속 링크(`[보이는 글](https://주소)`)를 쓸 수 있는 필드. 카드와 미리보기에 나오는 title, summary 는 뺀다. */
const linkableKeys = ["situation", "task", "actions", "results", "competency"] as const;

/**
 * 글 속 링크 문법을 검사한다. 원본과 번역 양쪽에 쓴다.
 * title 과 summary 에는 링크를 쓸 수 없고, 나머지 글의 링크는 https 주소여야 한다.
 */
function checkLinks(
  fields: Partial<Pick<Project, "title" | "summary" | (typeof linkableKeys)[number]>>,
  captions: string[],
  where: string,
) {
  for (const key of ["title", "summary"] as const) {
    const value = fields[key];
    if (value && (hasLink(value) || hasBrokenLink(value))) {
      throw new Error(`${where}: ${key} 에는 링크를 넣을 수 없습니다.`);
    }
  }
  const texts = [...linkableKeys.flatMap((key) => fields[key] ?? []), ...captions];
  for (const text of texts) {
    if (hasBrokenLink(text)) {
      throw new Error(
        `${where}: 링크는 "[보이는 글](https://주소)" 형태로 적습니다. 주소에는 공백과 괄호를 쓸 수 없습니다: ${text}`,
      );
    }
  }
}

/** 프로젝트의 media 를 검사하고, 번역 검사에 쓸 id 목록을 돌려준다. */
function checkMedia(project: Project, where: string): Set<string> {
  const ids = new Set<string>();
  for (const item of project.media ?? []) {
    const at = `${where} media "${item.id ?? "id 없음"}"`;
    if (!item.id || !slugPattern.test(item.id)) {
      throw new Error(`${at}: id 는 영문 소문자, 숫자, 하이픈만 쓸 수 있습니다.`);
    }
    if (ids.has(item.id)) {
      throw new Error(`${at}: id 가 중복되었습니다.`);
    }
    ids.add(item.id);
    if (!mediaTypes.includes(item.type)) {
      throw new Error(`${at}: type 은 ${mediaTypes.join(", ")} 중 하나여야 합니다.`);
    }
    if (!mediaSections.includes(item.section)) {
      throw new Error(`${at}: section 은 ${mediaSections.join(", ")} 중 하나여야 합니다.`);
    }
    for (const path of item.type === "clip" ? [item.src, item.poster] : [item.src]) {
      if (!path || !mediaPathPattern.test(path)) {
        throw new Error(`${at}: 파일 경로는 "/projects/<slug>/파일이름.확장자" 형태여야 합니다.`);
      }
    }
    if (item.type === "clip" !== item.src.endsWith(".mp4")) {
      throw new Error(`${at}: clip 은 mp4, image 는 jpg·png·webp 파일이어야 합니다.`);
    }
    if (!(item.width > 0) || !(item.height > 0)) {
      throw new Error(`${at}: width 와 height 는 원본 픽셀 수여야 합니다.`);
    }
    if (!item.caption) {
      throw new Error(`${at}: caption 이 비어 있습니다.`);
    }
  }
  return ids;
}

/** links.video 가 YouTube 주소나 public 안의 mp4 경로인지, videoPoster 가 그림 경로인지 검사한다. */
function checkVideo(project: Project, where: string) {
  const { video, videoPoster } = project.links ?? {};
  const file = videoFile(video);
  if (video && !youtubeId(video) && !file) {
    throw new Error(`${where}: links.video 는 YouTube 주소나 "/projects/<slug>/파일이름.mp4" 경로여야 합니다.`);
  }
  if (videoPoster && (!file || !mediaPathPattern.test(videoPoster) || videoPoster.endsWith(".mp4"))) {
    throw new Error(`${where}: links.videoPoster 는 video 가 mp4 경로일 때만 쓰고, jpg·png·webp 경로여야 합니다.`);
  }
}

/** content/projects.json 을 읽으면서 형식을 검사한다. 어긋나면 빌드가 멈춘다. */
function loadProjects(): Project[] {
  const seen = new Set<string>();
  const mediaIds = new Map<string, Set<string>>();
  const projects = (projectsSource as unknown[]).map((raw, index) => {
    const project = raw as Project;
    const where = `content/projects.json[${index}] (${project.slug ?? "slug 없음"})`;
    if (!project.slug || !slugPattern.test(project.slug)) {
      throw new Error(`${where}: slug 는 영문 소문자, 숫자, 하이픈만 쓸 수 있습니다.`);
    }
    if (seen.has(project.slug)) {
      throw new Error(`${where}: slug 가 중복되었습니다.`);
    }
    seen.add(project.slug);
    if (!sectorIds.includes(project.sector)) {
      throw new Error(`${where}: sector 는 ${sectorIds.join(", ")} 중 하나여야 합니다.`);
    }
    if (!project.title) {
      throw new Error(`${where}: title 이 비어 있습니다.`);
    }
    for (const key of ["periodStart", "periodEnd"] as const) {
      const value = project[key];
      if (value !== null && !periodPattern.test(value)) {
        throw new Error(`${where}: ${key} 는 "YYYY-MM" 또는 "YYYY-MM-DD" 형식이거나 null 이어야 합니다.`);
      }
    }
    if (project.thumbnail && (!mediaPathPattern.test(project.thumbnail) || project.thumbnail.endsWith(".mp4"))) {
      throw new Error(`${where}: thumbnail 은 "/projects/<slug>/파일이름.jpg" 같은 그림 경로여야 합니다.`);
    }
    checkVideo(project, where);
    mediaIds.set(project.slug, checkMedia(project, where));
    checkLinks(project, (project.media ?? []).map((item) => item.caption), where);
    return project;
  });
  for (const [locale, table] of Object.entries(projectTranslations)) {
    for (const [slug, translation] of Object.entries(table)) {
      const file = `content/translations/${locale}/projects.json`;
      if (!seen.has(slug)) {
        throw new Error(`${file}: "${slug}" 에 해당하는 프로젝트가 없습니다.`);
      }
      for (const id of Object.keys(translation.media ?? {})) {
        if (!mediaIds.get(slug)?.has(id)) {
          throw new Error(`${file}: "${slug}" 에 media "${id}" 가 없습니다.`);
        }
      }
      checkLinks(translation, Object.values(translation.media ?? {}), `${file} (${slug})`);
    }
  }
  return projects.sort((a, b) => a.no - b.no);
}

/** content/profile.json 을 읽으면서 자격증 항목의 형식을 검사한다. 어긋나면 빌드가 멈춘다. */
function loadProfile(): Profile {
  const profile = profileSource as Profile;
  const ids = new Set<string>();
  profile.certifications.forEach((item, index) => {
    const where = `content/profile.json certifications[${index}] (${item.id ?? "id 없음"})`;
    if (!item.id || !slugPattern.test(item.id)) {
      throw new Error(`${where}: id 는 영문 소문자, 숫자, 하이픈만 쓸 수 있습니다.`);
    }
    if (ids.has(item.id)) {
      throw new Error(`${where}: id 가 중복되었습니다.`);
    }
    ids.add(item.id);
    if (!item.name || !item.issuer) {
      throw new Error(`${where}: name 과 issuer 는 비워 둘 수 없습니다.`);
    }
    if (!datePattern.test(item.date)) {
      throw new Error(`${where}: date 는 "YYYY-MM-DD" 형식이어야 합니다.`);
    }
    if (!certificatePathPattern.test(item.image)) {
      throw new Error(`${where}: image 는 "/certificates/파일이름.jpg" 같은 그림 경로여야 합니다.`);
    }
    if (!(item.width > 0) || !(item.height > 0)) {
      throw new Error(`${where}: width 와 height 는 그림의 픽셀 수여야 합니다.`);
    }
  });
  for (const [locale, translation] of Object.entries(profileTranslations)) {
    for (const id of Object.keys(translation.certifications ?? {})) {
      if (!ids.has(id)) {
        throw new Error(`content/translations/${locale}/profile.json: certifications 에 "${id}" 가 없습니다.`);
      }
    }
  }
  return profile;
}

const projects = loadProjects();
const profile = loadProfile();

function hasValue(value: unknown): boolean {
  return Array.isArray(value) ? value.length > 0 : Boolean(value);
}

/** 번역이 있는 필드만 덮어쓰고, 없는 필드는 한국어 원문을 그대로 쓴다. */
function localizeProject(project: Project, locale: Locale): Project {
  if (locale === sourceLocale) return project;
  const translation = projectTranslations[locale][project.slug];
  if (!translation) return project;
  const overrides: Partial<Project> = {};
  for (const key of translatableProjectKeys) {
    const value = translation[key];
    if (hasValue(value)) Object.assign(overrides, { [key]: value });
  }
  const captions = translation.media;
  const media = project.media?.map((item) => ({
    ...item,
    caption: captions?.[item.id] || item.caption,
  }));
  return { ...project, ...overrides, ...(media && { media }) };
}

export function getProjects(locale: Locale): Project[] {
  return projects.map((project) => localizeProject(project, locale));
}

export function getProject(locale: Locale, slug: string): Project | undefined {
  const project = projects.find((item) => item.slug === slug);
  return project && localizeProject(project, locale);
}

export function getProjectSlugs(): string[] {
  return projects.map((project) => project.slug);
}

/** 한 분야의 프로젝트를 목록 순서대로 돌려준다. */
export function getSectorProjects(locale: Locale, sector: SectorId): Project[] {
  return getProjects(locale).filter((project) => project.sector === sector);
}

export function getFeaturedProjects(locale: Locale): Project[] {
  return getProjects(locale).filter((project) => project.featured);
}

/** 프로젝트가 한 건이라도 있는 분야만, 정해진 순서대로 돌려준다. */
export function getActiveSectors(): SectorId[] {
  return sectorIds.filter((id) => projects.some((project) => project.sector === id));
}

export function getProfile(locale: Locale): Profile {
  if (locale === sourceLocale) return profile;
  const { certifications, skills, ...fields } = profileTranslations[locale];
  const overrides = Object.fromEntries(
    Object.entries(fields).filter(([, value]) => hasValue(value)),
  );
  return {
    ...profile,
    ...overrides,
    certifications: profile.certifications.map((item) => ({ ...item, ...certifications?.[item.id] })),
    skills: profile.skills.map((group) => ({ ...group, ...skills?.[group.id] })),
  };
}

/** YouTube 주소에서 영상 id 를 꺼낸다. YouTube 주소가 아니면 undefined */
export function youtubeId(url: string | undefined): string | undefined {
  if (!url) return undefined;
  const match = url.match(
    /^https:\/\/(?:youtu\.be\/|(?:www\.)?youtube\.com\/(?:watch\?v=|embed\/|shorts\/))([\w-]{11})(?:[?&#]|$)/,
  );
  return match?.[1];
}

/** public 안의 mp4 경로면 그대로 돌려준다. 아니면 undefined */
export function videoFile(path: string | undefined): string | undefined {
  return path && mediaPathPattern.test(path) && path.endsWith(".mp4") ? path : undefined;
}

/** STAR 본문이 하나라도 채워졌는지 여부 */
export function hasStar(project: Project): boolean {
  return (
    hasValue(project.situation) ||
    hasValue(project.task) ||
    hasValue(project.actions) ||
    hasValue(project.results) ||
    hasValue(project.competency)
  );
}

/** "2025-03-05" 와 "2025-06-11" 을 "2025.03 – 2025.06" 처럼 월 단위로 보여 준다. */
export function formatPeriod(
  project: Pick<Project, "periodStart" | "periodEnd">,
  ongoingLabel: string,
): string {
  const { periodStart, periodEnd } = project;
  if (!periodStart && !periodEnd) return "";
  const show = (value: string) => value.slice(0, 7).replace("-", ".");
  if (!periodStart) return show(periodEnd!);
  if (!periodEnd) return `${show(periodStart)} – ${ongoingLabel}`;
  if (show(periodStart) === show(periodEnd)) return show(periodStart);
  return `${show(periodStart)} – ${show(periodEnd)}`;
}
