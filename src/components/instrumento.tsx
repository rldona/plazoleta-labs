import Image from "next/image";
import type { ReactNode } from "react";

/** Carcasa ilustrada. La pantalla conserva el osciloscopio interactivo de Labs. */
export function Instrumento({ children }: { children: ReactNode }) {
  return (
    <div className="instrumento" aria-hidden>
      <Image
        src="/osciloscopio.webp"
        alt=""
        width={1280}
        height={853}
        sizes="(max-width: 580px) 92vw, (max-width: 880px) 530px, (max-width: 1440px) 46vw, 680px"
        loading="eager"
      />
      <div className="pantalla">{children}</div>
    </div>
  );
}
