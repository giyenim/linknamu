import type { LinkIconName } from "@/components/LinkIcon";

// TODO: 더미 값입니다. 실제 내용으로 교체하세요.
export const profile = {
  name: "김뫄뫄",
  bio: "코딩 애호가 | 웹사이트 만들기가 취미",
  // 화면 표시 크기(144px)의 2배 이상으로 받아 고해상도 화면에서도 선명하게 보입니다.
  image: "https://placehold.co/352x352/orange/white/png",
};

export const links: { title: string; url: string; icon: LinkIconName }[] = [
  {
    title: "Instagram",
    url: "https://www.instagram.com/gyeyeoong/",
    icon: "instagram",
  },
  {
    title: "Blog",
    url: "https://blog.naver.com/munsangfree",
    icon: "naverBlog",
  },
  { title: "Github", url: "https://github.com/giyenim", icon: "github" },
];
