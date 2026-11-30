/**
 * 문의 양식이 호출하는 주소. 아직 구현 전이라 501 을 돌려준다.
 *
 * 요청: POST, JSON { name: string, email: string, message: string }
 * 응답: 성공하면 2xx, 입력이 잘못되면 400, 준비 중이면 501
 */
export async function POST() {
  return Response.json({ error: "not_implemented" }, { status: 501 });
}
