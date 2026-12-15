import Image from "next/image";

export function Portada({ slug, sizes = "(max-width: 640px) 92vw, (max-width: 960px) 46vw, 32vw" }: {
  slug: string;
  sizes?: string;
}) {
  return (
    <Image
      className="portada"
      src={`/portadas/${slug}.webp`}
      alt=""
      width={1280}
      height={800}
      sizes={sizes}
    />
  );
}
