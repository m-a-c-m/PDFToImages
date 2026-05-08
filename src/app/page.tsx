import PDFToImages from "@/components/PDFToImages";
import { MdPictureAsPdf } from "react-icons/md";

const EMBED_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://miguelacm.es/tools/pdf-to-images";

export default function Home() {
  return (
    <main className="min-h-screen px-4 py-12 sm:px-6">
      <div className="mx-auto max-w-4xl">

        <div className="mb-10 text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-4 py-1.5 text-sm text-primary">
            <MdPictureAsPdf className="text-base" />
            Herramienta gratuita · Free tool
          </div>
          <h1 className="mb-4 text-4xl font-bold text-white sm:text-5xl">
            <span className="gradient-text">PDF a Imágenes</span>
            <br />
            <span className="text-2xl font-medium text-text-muted sm:text-3xl">Cada página → JPG o PNG</span>
          </h1>
          <p className="mx-auto max-w-2xl text-base text-text-muted">
            Convierte cada página de un PDF en una imagen JPG o PNG de alta resolución.
            Elige entre 1x, 1.5x, 2x o 3x y descarga todas las imágenes de una vez.
            100% en el navegador — tu PDF nunca sale de tu dispositivo.
          </p>
        </div>

        <div className="glass rounded-2xl border border-border/20 p-5 sm:p-8">
          <PDFToImages />
        </div>

        <div className="mt-12 glass rounded-2xl border border-border/20 p-6 sm:p-8">
          <h2 className="mb-6 text-2xl font-bold text-white">
            ¿Cómo convertir PDF a imágenes? / How to convert PDF to images?
          </h2>
          <ol className="space-y-5">
            {[
              {
                n: "1",
                t: "Carga tu PDF / Upload your PDF",
                d: "Arrastra el archivo PDF sobre la zona de carga o haz clic para seleccionarlo. Se detectará automáticamente el número de páginas. / Drag your PDF or click to select it. The page count is detected automatically.",
              },
              {
                n: "2",
                t: "Elige el formato y la resolución / Choose format and resolution",
                d: "Selecciona JPEG (más ligero, fondo blanco) o PNG (con transparencia). La resolución 1x corresponde al tamaño original del PDF; 2x lo duplica para mayor nitidez; 3x es ideal para impresión. / Choose JPEG or PNG and the scale factor (1x to 3x).",
              },
              {
                n: "3",
                t: "Convierte / Convert",
                d: "Haz clic en 'Convertir a imágenes'. La barra de progreso muestra el avance página a página. Cada página se renderiza usando el motor de PDF.js directamente en el navegador. / Click Convert. The progress bar shows page-by-page rendering using PDF.js.",
              },
              {
                n: "4",
                t: "Descarga las imágenes / Download the images",
                d: "Una vez completado, verás una galería con todas las imágenes. Haz clic en 'Descargar todo' para descargarlas todas, o en el icono de descarga de cada tarjeta para descargar páginas individuales. / Download all at once or individual pages from the gallery.",
              },
            ].map((s) => (
              <li key={s.n} className="flex gap-4">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary/10 text-sm font-bold text-primary">
                  {s.n}
                </span>
                <div>
                  <h3 className="mb-1 font-semibold text-white">{s.t}</h3>
                  <p className="text-sm leading-relaxed text-text-muted">{s.d}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <div className="mt-8 glass rounded-2xl border border-border/20 p-6 sm:p-8">
          <h2 className="mb-6 text-2xl font-bold text-white">
            Preguntas frecuentes / FAQ
          </h2>
          <div className="space-y-6">
            {[
              {
                q: "¿Cuál es la diferencia entre JPEG y PNG? / What is the difference between JPEG and PNG?",
                a: "JPEG produce imágenes más ligeras con calidad 90% y fondo blanco — ideal para la mayoría de documentos. PNG es sin pérdida y soporta transparencia — mejor para documentos con diagramas, texto nítido o fondos transparentes. / JPEG produces smaller files with a white background. PNG is lossless and supports transparency.",
              },
              {
                q: "¿Qué resolución debo elegir? / What resolution should I choose?",
                a: "1x es el tamaño de renderizado estándar del PDF. 2x duplica la resolución y es la mejor opción para la mayoría de usos (pantalla y web). 3x genera imágenes de alta resolución ideales para impresión o uso profesional, pero los archivos son significativamente más grandes. / 2x is the best choice for most uses. 3x is ideal for printing.",
              },
              {
                q: "¿Los PDFs con contraseña funcionan? / Do password-protected PDFs work?",
                a: "No. Los PDFs protegidos con contraseña no pueden ser procesados. Deberás eliminar la protección antes de subir el archivo. / No. Password-protected PDFs cannot be processed. Remove the protection first.",
              },
              {
                q: "¿Hay un límite de páginas? / Is there a page limit?",
                a: "No hay un límite de páginas impuesto. Con PDFs de muchas páginas a escala 3x puede necesitar varios minutos. Se recomienda usar escala 1x o 2x para documentos largos. / No page limit. For large PDFs at 3x scale, lower the resolution to avoid long processing times.",
              },
              {
                q: "¿Mi PDF se sube a algún servidor? / Is my PDF uploaded to any server?",
                a: "No. La renderización ocurre íntegramente en tu navegador usando PDF.js (Mozilla). Tu PDF nunca abandona tu dispositivo y no se envía nada a ningún servidor externo. / No. Rendering happens entirely in the browser using PDF.js. Your file never leaves your device.",
              },
            ].map((item) => (
              <div key={item.q}>
                <h3 className="mb-2 font-semibold text-white">{item.q}</h3>
                <p className="text-sm leading-relaxed text-text-muted">{item.a}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-8 glass rounded-2xl border border-border/20 p-6 sm:p-8">
          <h2 className="mb-4 text-xl font-bold text-white">
            Incrusta en tu web / Embed on your website
          </h2>
          <p className="mb-4 text-sm text-text-muted">
            Integra este conversor de PDF a imágenes en cualquier página web con un simple iframe:
          </p>
          <pre className="overflow-x-auto rounded-lg bg-surface/80 p-4 text-xs text-text-muted">
            <code>{`<iframe
  src="${EMBED_URL}"
  width="100%"
  height="700"
  frameborder="0"
  loading="lazy"
  style="border-radius:12px"
  title="PDF to Images — MACM"
></iframe>`}</code>
          </pre>
          <p className="mt-3 text-xs text-text-muted/60">
            Herramienta embebible gracias a <code className="text-primary/80">frame-ancestors *</code>.
            Sin cookies, sin tracking, 100% gratuita.
          </p>
        </div>

      </div>
    </main>
  );
}
