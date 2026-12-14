import Image from "next/image";

export function Portada({ slug }: { slug: string }) {
  return <Image className="portada" src={`/portadas/${slug}.svg`} alt="" width={720} height={450} unoptimized />;
}
