import { connection } from "next/server";
import { links } from "@/data/profile";
import { getClickCounts, incrementClickCount } from "@/lib/clicks";

export async function GET() {
  // 빌드 시점이 아니라 요청할 때마다 조회한다.
  await connection();
  try {
    return Response.json(await getClickCounts(), {
      headers: { "Cache-Control": "no-store" },
    });
  } catch (error) {
    console.error("클릭 수 조회 실패:", error);
    return Response.json(
      { error: "클릭 수를 불러오지 못했습니다." },
      { status: 500 },
    );
  }
}

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  // 등록된 링크만 집계해 임의의 문서가 생기지 않게 한다.
  const link = links.find((item) => item.id === body?.id);
  if (!link) {
    return Response.json({ error: "알 수 없는 링크입니다." }, { status: 400 });
  }
  try {
    return Response.json({ count: await incrementClickCount(link.id) });
  } catch (error) {
    console.error("클릭 수 저장 실패:", error);
    return Response.json(
      { error: "클릭 수를 저장하지 못했습니다." },
      { status: 500 },
    );
  }
}
