import type { SectorId } from "@/lib/types";

export type TagColor = "gray" | "blue" | "purple" | "green" | "orange";

/** 분야마다 정해 둔 태그 색. 분야를 늘리면 여기에 색도 같이 정한다. */
export const sectorColors: Record<SectorId, TagColor> = {
  "physical-ai": "orange",
  "ai-llm": "purple",
  web: "blue",
  "data-ml": "green",
};

/** Notion 의 선택 속성처럼 보이는 작은 색 라벨 */
export function Tag({ children, color = "gray" }: { children: React.ReactNode; color?: TagColor }) {
  return (
    <span
      className="inline-flex max-w-full items-center rounded-[4px] px-1.5 py-0.5 text-xs leading-5"
      style={{
        backgroundColor: `var(--tag-${color}-bg)`,
        color: `var(--tag-${color}-fg)`,
      }}
    >
      <span className="truncate">{children}</span>
    </span>
  );
}
