import { MobileNav } from "@/components/mobile-nav";
import { Inter, Space_Grotesk } from "next/font/google";
import Link from "next/link";
import { LangSwitch } from "@/components/lang-switch";
import { Logo } from "@/components/logo";
import { SiteFooter } from "@/components/site-footer";
import { ThemeToggle } from "@/components/theme-toggle";
import { getUi } from "@/content/ui";
import { homeAnchor, homePath, localeHtml, type Lang } from "@/lib/i18n";
import { SITE } from "@/lib/site";
import "@/app/globals.css";

/**
 * El documento HTML, compartido por los dos idiomas.
 *
 * Hay un layout raíz por idioma, como en plazoleta.dev, porque `<html lang>` solo
 * se puede fijar ahí: con un `lang="es"` en las páginas inglesas un lector de
 * pantalla las leería con fonética española. Esto evita tener dos copias del
 * mismo `<head>`, cabecera y pie. El precio es que cambiar de idioma recarga la
 * página entera, cosa esperable en un cambio de idioma.
 */

const inter = Inter({ variable: "--font-inter", subsets: ["latin"], display: "swap" });
const spaceGrotesk = Space_Grotesk({ variable: "--font-space-grotesk", subsets: ["latin"], display: "swap" });

// Resolvemos el tema antes del primer pintado para evitar destellos.
const themeScript = `
(function(){
  var theme;
  try { theme = localStorage.getItem('theme'); } catch {}
  var dark = theme !== 'light';
  if (theme !== 'light' && theme !== 'dark') {
    try { dark = !matchMedia('(prefers-color-scheme: light)').matches; } catch {}
  }
  if (dark) document.documentElement.classList.add('dark');
})();`;

export function RootDocument({ lang, children }: Readonly<{ lang: Lang; children: React.ReactNode }>) {
  const t = getUi(lang);
  const parent = SITE.parent[lang];

  const links = (
    <>
      <Link href={homeAnchor(lang, "proyectos")}>
        {t.header.projects}
      </Link>
      <a href={SITE.github}>
        GitHub
      </a>
      <a href={parent}>
        plazoleta.dev ↗
      </a>
    </>
  );

  return (
    <html lang={localeHtml[lang]} className={`${inter.variable} ${spaceGrotesk.variable}`} suppressHydrationWarning>
      {/* Es el layout raíz (vive fuera de app/ para compartirlo entre idiomas): aquí <head> es lo correcto. */}
      {/* eslint-disable-next-line @next/next/no-head-element */}
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <a className="skip" href="#contenido">
          {t.skip}
        </a>
        <header className="topbar">
          <div className="wrap">
            <Link className="brand" href={homePath(lang)} aria-label={t.header.home}>
              <Logo />
              Plazoleta <span className="labs">/ Labs</span>
            </Link>
            <nav className="topnav" aria-label={t.header.nav}>
              {links}
            </nav>
            <div className="controls">
              <ThemeToggle label={t.header.darkMode} />
              <LangSwitch lang={lang} />
              <MobileNav label={t.header.nav}>
                {links}
                <Link href={homeAnchor(lang, "participa")}>{t.footer.contribute}</Link>
              </MobileNav>
              <Link className="btn primary" href={homeAnchor(lang, "participa")}>{t.footer.contribute} ↗</Link>
            </div>
          </div>
        </header>
        <main id="contenido" className="wrap">
          {children}
        </main>
        <SiteFooter lang={lang} />
      </body>
    </html>
  );
}
