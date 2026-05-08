import type { Metadata } from "next";
import "./globals.css";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://miguelacm.es/tools/pdf-to-images";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "PDF a Imágenes Online Gratis — Convertir PDF a JPG PNG",
    template: "%s | PDF to Images",
  },
  description:
    "Convierte cada página de un PDF en una imagen JPG o PNG. Elige la resolución (1x, 1.5x, 2x, 3x) y descarga todas las imágenes. 100% en el navegador, sin registro.",
  keywords: [
    "pdf a imagenes online gratis",
    "convertir pdf a jpg gratis",
    "pdf a png online",
    "pdf to jpg free",
    "pdf to image converter",
    "extraer imágenes de pdf",
    "pdf page to image",
    "convertir páginas pdf a imágenes",
    "pdf to jpg online",
    "exportar pdf como imagen",
  ],
  authors: [{ name: "Miguel Ángel Colorado Marin", url: "https://miguelacm.es" }],
  creator: "Miguel Ángel Colorado Marin",
  openGraph: {
    title: "PDF a Imágenes Online Gratis — JPG PNG",
    description:
      "Convierte cada página de un PDF a JPG o PNG. Elige resolución. Sin registro. Por MACM.",
    url: SITE_URL,
    siteName: "PDF to Images — MACM",
    type: "website",
    locale: "es_ES",
  },
  twitter: {
    card: "summary_large_image",
    title: "PDF a Imágenes Online Gratis",
    description: "Convierte PDF a JPG o PNG. Sin registro. Por MACM · miguelacm.es",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <head>
        <link rel="author" href="https://miguelacm.es" />
        <meta name="author" content="Miguel Ángel Colorado Marin" />
        <meta name="copyright" content="Miguel Ángel Colorado Marin — miguelacm.es" />
      </head>
      <body className="antialiased">
        {children}
        <footer className="pb-8 text-center text-xs text-text-muted/40">
          ⚡ por{" "}
          <a
            href="https://miguelacm.es"
            target="_blank"
            rel="noopener noreferrer"
            className="text-text-muted/60 transition-colors hover:text-text-muted underline-offset-2 hover:underline"
          >
            MACM · miguelacm.es
          </a>
          {" · "}
          <a
            href="https://github.com/m-a-c-m/PDFToImages"
            target="_blank"
            rel="noopener noreferrer"
            className="text-text-muted/60 transition-colors hover:text-text-muted underline-offset-2 hover:underline"
          >
            Código abierto
          </a>
        </footer>
      </body>
    </html>
  );
}
