/**
 * 본문 안에 적는 링크. content/ 의 글에 `[보이는 글](https://주소)` 로 쓰면
 * 화면에서는 "보이는 글" 만 링크로 나온다. 주소는 https 만 받는다.
 */

/** 글 한 조각. href 가 있으면 링크, 없으면 일반 글자 */
export type TextSegment = { text: string; href?: string };

// 보이는 글에는 대괄호와 줄바꿈을, 주소에는 공백과 괄호를 쓸 수 없다.
const linkSource = String.raw`\[([^\[\]\n]+)\]\((https:\/\/[^\s()]+)\)`;

/** 글을 일반 글자와 링크 조각으로 나눈다. */
export function parseRichText(text: string): TextSegment[] {
  const segments: TextSegment[] = [];
  let last = 0;
  for (const match of text.matchAll(new RegExp(linkSource, "g"))) {
    if (match.index > last) segments.push({ text: text.slice(last, match.index) });
    segments.push({ text: match[1], href: match[2] });
    last = match.index + match[0].length;
  }
  if (last < text.length) segments.push({ text: text.slice(last) });
  return segments;
}

/** 링크 문법을 벗기고 보이는 글만 남긴다. 대체 텍스트처럼 링크를 걸 수 없는 자리에 쓴다. */
export function plainText(text: string): string {
  return text.replace(new RegExp(linkSource, "g"), "$1");
}

/** 글에 링크가 하나라도 있는지 여부 */
export function hasLink(text: string): boolean {
  return new RegExp(linkSource).test(text);
}

/**
 * 링크로 읽히지 않은 `](` 가 남아 있으면 true.
 * 주소가 https 가 아니거나 괄호를 닫지 않은 경우다.
 */
export function hasBrokenLink(text: string): boolean {
  return plainText(text).includes("](");
}
