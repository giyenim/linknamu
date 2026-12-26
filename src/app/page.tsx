import LinkList from "@/components/LinkList";
import Profile from "@/components/Profile";
import { links, profile } from "@/data/profile";

export default function Home() {
  return (
    <div className="flex flex-1 justify-center sm:items-center">
      <main className="w-full max-w-md px-6 pt-20 pb-12 sm:py-16">
        <Profile {...profile} />
        <LinkList links={links} />
      </main>
    </div>
  );
}
