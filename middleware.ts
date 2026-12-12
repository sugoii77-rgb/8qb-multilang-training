import { NextResponse, type NextRequest } from "next/server";

// 8QB 교육은 OneQ에 등록된 포레시아 직원만 봅니다.
// 이 사이트는 OneQ 서버가 비밀키(x-oneq-gate)를 붙여 중계한 요청에만 답하고, 주소로 직접 들어온 요청은 거절합니다.
// 비밀키(ONEQ_GATE_SECRET)가 설정되지 않았으면 모두 거절합니다.
export function middleware(req: NextRequest) {
  const secret = process.env.ONEQ_GATE_SECRET ?? "";
  const got = req.headers.get("x-oneq-gate") ?? "";
  if (secret.length >= 32 && got === secret) return NextResponse.next();
  const html = `<!doctype html><html lang="ko"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>8QB 교육</title></head>
<body style="font-family:sans-serif;padding:32px;line-height:1.7;max-width:560px;margin:auto">
<h2>8QB 교육은 OneQ에서 열어 주세요</h2>
<p>포레시아 직원 전용 교육입니다. OneQ에 로그인한 뒤 메뉴의 <b>8QB 교육</b>을 눌러 주세요.</p>
</body></html>`;
  return new NextResponse(html, { status: 403, headers: { "content-type": "text/html; charset=utf-8", "cache-control": "no-store" } });
}

export const config = { matcher: "/:path*" };
