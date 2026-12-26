import Image from "next/image";

type ProfileProps = {
  name: string;
  bio: string;
  image: string;
};

export default function Profile({ name, bio, image }: ProfileProps) {
  return (
    <header className="flex flex-col items-center text-center">
      <div className="photo-frame relative size-36 rounded-full">
        <Image
          src={image}
          alt={`${name} 프로필 사진`}
          width={144}
          height={144}
          loading="eager"
          className="size-full rounded-full object-cover"
        />
      </div>
      <h1 className="mt-7 text-[1.75rem] leading-tight font-bold tracking-tight">{name}</h1>
      <p className="mt-2 text-[0.9375rem] leading-relaxed text-muted">{bio}</p>
    </header>
  );
}
