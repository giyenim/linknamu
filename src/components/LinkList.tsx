"use client";

import { useEffect, useState } from "react";
import LinkCard from "@/components/LinkCard";
import type { LinkItem } from "@/data/profile";

type LinkListProps = {
  links: LinkItem[];
};

type Counts = Record<string, number>;

// 클릭 수는 줄지 않으므로 큰 값을 남기면 응답 순서가 뒤바뀌어도 안전하다.
function mergeCounts(current: Counts, incoming: Counts): Counts {
  const merged = { ...current };
  for (const [id, count] of Object.entries(incoming)) {
    merged[id] = Math.max(merged[id] ?? 0, count);
  }
  return merged;
}

export default function LinkList({ links }: LinkListProps) {
  const [counts, setCounts] = useState<Counts>({});

  useEffect(() => {
    const controller = new AbortController();
    fetch("/api/clicks", { signal: controller.signal })
      .then((res) => (res.ok ? res.json() : Promise.reject(res.status)))
      .then((data: Counts) => setCounts((prev) => mergeCounts(prev, data)))
      .catch((error) => {
        if (!controller.signal.aborted) {
          console.error("클릭 수를 불러오지 못했습니다:", error);
        }
      });
    return () => controller.abort();
  }, []);

  async function recordClick(id: string) {
    try {
      const res = await fetch("/api/clicks", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id }),
        // 다른 페이지로 넘어가도 요청이 끊기지 않게 한다.
        keepalive: true,
      });
      if (!res.ok) throw new Error(String(res.status));
      const { count } = (await res.json()) as { count: number };
      setCounts((prev) => mergeCounts(prev, { [id]: count }));
    } catch (error) {
      // 집계에 실패해도 링크 이동은 막지 않는다.
      console.error("클릭 수를 저장하지 못했습니다:", error);
    }
  }

  return (
    <ul className="mt-11 flex flex-col gap-3.5">
      {links.map((link) => (
        <li key={link.id}>
          <LinkCard
            title={link.title}
            url={link.url}
            icon={link.icon}
            clicks={counts[link.id] ?? 0}
            onOpen={() => recordClick(link.id)}
          />
        </li>
      ))}
    </ul>
  );
}
