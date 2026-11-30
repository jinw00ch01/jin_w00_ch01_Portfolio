import { defaultLocale, type Locale } from "@/i18n/config";
import {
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

type TranslatedLocale = Exclude<Locale, typeof defaultLocale>;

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

/** content/projects.json 을 읽으면서 형식을 검사한다. 어긋나면 빌드가 멈춘다. */
function loadProjects(): Project[] {
  const seen = new Set<string>();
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
    return project;
  });
  for (const [locale, table] of Object.entries(projectTranslations)) {
    for (const slug of Object.keys(table)) {
      if (!seen.has(slug)) {
        throw new Error(
          `content/translations/${locale}/projects.json: "${slug}" 에 해당하는 프로젝트가 없습니다.`,
        );
      }
    }
  }
  return projects.sort((a, b) => a.no - b.no);
}

const projects = loadProjects();
const profile = profileSource as Profile;

function hasValue(value: unknown): boolean {
  return Array.isArray(value) ? value.length > 0 : Boolean(value);
}

/** 번역이 있는 필드만 덮어쓰고, 없는 필드는 한국어 원문을 그대로 쓴다. */
function localizeProject(project: Project, locale: Locale): Project {
  if (locale === defaultLocale) return project;
  const translation = projectTranslations[locale][project.slug];
  if (!translation) return project;
  const overrides: ProjectTranslation = {};
  for (const key of translatableProjectKeys) {
    const value = translation[key];
    if (hasValue(value)) Object.assign(overrides, { [key]: value });
  }
  return { ...project, ...overrides };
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

export function getFeaturedProjects(locale: Locale): Project[] {
  return getProjects(locale).filter((project) => project.featured);
}

/** 프로젝트가 한 건이라도 있는 분야만, 정해진 순서대로 돌려준다. */
export function getActiveSectors(): SectorId[] {
  return sectorIds.filter((id) => projects.some((project) => project.sector === id));
}

export function getProfile(locale: Locale): Profile {
  if (locale === defaultLocale) return profile;
  const { skills, ...fields } = profileTranslations[locale];
  const overrides = Object.fromEntries(
    Object.entries(fields).filter(([, value]) => hasValue(value)),
  );
  return {
    ...profile,
    ...overrides,
    skills: profile.skills.map((group) => ({ ...group, ...skills?.[group.id] })),
  };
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
