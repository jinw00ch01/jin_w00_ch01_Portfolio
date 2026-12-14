import type { IconName } from "./icons";
import type { SectorId } from "./types";

/** 분야 페이지의 머리말과 왼쪽 메뉴, 홈의 분야 제목에 쓰는 선 아이콘(src/lib/icons.ts) */
export const sectorIcons: Record<SectorId, IconName> = {
  "physical-ai": "robotArm",
  "ai-llm": "chat",
  "data-ml": "chart",
  web: "browser",
};
