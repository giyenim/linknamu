import LinkIcon, { type LinkIconName } from "@/components/LinkIcon";

type LinkCardProps = {
  title: string;
  url: string;
  icon: LinkIconName;
};

export default function LinkCard({ title, url, icon }: LinkCardProps) {
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="glass grid min-h-15 w-full grid-cols-[1.5rem_1fr_1.5rem] items-center gap-3 rounded-2xl px-5 py-3 text-center font-semibold tracking-tight transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-foreground"
    >
      <LinkIcon name={icon} />
      {title}
    </a>
  );
}
