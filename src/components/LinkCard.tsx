import LinkIcon, { type LinkIconName } from "@/components/LinkIcon";

type LinkCardProps = {
  title: string;
  url: string;
  icon: LinkIconName;
  clicks: number;
  onOpen: () => void;
};

export default function LinkCard({
  title,
  url,
  icon,
  clicks,
  onOpen,
}: LinkCardProps) {
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      onClick={onOpen}
      // 마우스 가운데 버튼으로 새 탭을 여는 경우도 집계한다.
      onAuxClick={(event) => {
        if (event.button === 1) onOpen();
      }}
      className="glass grid min-h-15 w-full grid-cols-[4rem_1fr_4rem] items-center rounded-2xl px-5 py-3 text-center font-semibold tracking-tight transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-foreground"
    >
      <LinkIcon name={icon} />
      {title}
      <span className="text-right text-xs font-medium text-muted tabular-nums">
        {clicks.toLocaleString("ko-KR")}회
      </span>
    </a>
  );
}
