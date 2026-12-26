import LinkCard from "@/components/LinkCard";
import Profile from "@/components/Profile";
import { links, profile } from "@/data/profile";

export default function Home() {
  return (
    <div className="flex flex-1 justify-center sm:items-center sm:p-8">
      {/* 모바일은 전체 화면, 넓은 화면은 와이어프레임처럼 테두리 있는 카드 */}
      <main className="w-full max-w-sm px-8 py-12 sm:rounded-[2rem] sm:border sm:border-zinc-300 sm:dark:border-zinc-700">
        <Profile {...profile} />
        <ul className="mt-12 flex flex-col gap-5">
          {links.map((link) => (
            <li key={link.title}>
              <LinkCard {...link} />
            </li>
          ))}
        </ul>
      </main>
    </div>
  );
}
