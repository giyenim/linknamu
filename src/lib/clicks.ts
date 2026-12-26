import { links } from "@/data/profile";
import { getDb } from "@/lib/mongodb";

// 링크 id를 _id로 써서 링크마다 문서를 하나만 둔다.
type LinkClicks = { _id: string; count: number };

export type ClickCounts = Record<string, number>;

function clicksCollection() {
  return getDb().collection<LinkClicks>("link_clicks");
}

/** 모든 링크의 클릭 수를 한 번의 조회로 가져온다. */
export async function getClickCounts(): Promise<ClickCounts> {
  const ids = links.map((link) => link.id);
  const docs = await clicksCollection()
    .find({ _id: { $in: ids } })
    .toArray();
  return Object.fromEntries(docs.map((doc) => [doc._id, doc.count]));
}

/** 클릭 수를 1 늘리고 늘어난 값을 돌려준다. */
export async function incrementClickCount(id: string): Promise<number> {
  // $inc는 원자적이라 동시에 눌러도 누락되지 않는다.
  const doc = await clicksCollection().findOneAndUpdate(
    { _id: id },
    { $inc: { count: 1 } },
    { upsert: true, returnDocument: "after" },
  );
  if (!doc) {
    throw new Error(`클릭 수를 저장하지 못했습니다: ${id}`);
  }
  return doc.count;
}
