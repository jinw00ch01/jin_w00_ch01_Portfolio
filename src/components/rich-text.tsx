import { parseRichText } from "@/lib/rich-text";

/**
 * 본문 글. `[보이는 글](https://주소)` 로 적은 부분은 새 탭에서 열리는 링크가 된다.
 * 글 속 링크는 색만으로 구분되지 않도록 밑줄을 긋는다.
 */
export function RichText({ text }: { text: string }) {
  return (
    <>
      {parseRichText(text).map((segment, index) =>
        segment.href ? (
          <a
            key={index}
            href={segment.href}
            target="_blank"
            rel="noreferrer"
            className="text-accent underline decoration-1 underline-offset-2 hover:decoration-2"
          >
            {segment.text}
          </a>
        ) : (
          segment.text
        ),
      )}
    </>
  );
}
