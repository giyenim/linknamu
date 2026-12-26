import LinkCard from "@/components/LinkCard";
import Profile from "@/components/Profile";
import { links, profile } from "@/data/profile";

export default function Home() {
  return (
    <div className="flex flex-1 justify-center sm:items-center">
      <main className="w-full max-w-md px-6 pt-20 pb-12 sm:py-16">
        <Profile {...profile} />
        <ul className="mt-11 flex flex-col gap-3.5">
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
