"use client";

import { useState, useRef, useCallback } from "react";
import { FiUpload, FiDownload, FiX } from "react-icons/fi";
import { MdPictureAsPdf } from "react-icons/md";

interface Props {
  locale?: string;
}

type ImgFormat = "jpeg" | "png";

interface PageImage {
  pageNum: number;
  dataUrl: string;
}

export default function PDFToImages({ locale = "es" }: Props) {
  const isEs = locale === "es";

  const [pdfFile, setPdfFile] = useState<File | null>(null);
  const [pageCount, setPageCount] = useState(0);
  const [format, setFormat] = useState<ImgFormat>("jpeg");
  const [scale, setScale] = useState(2);
  const [converting, setConverting] = useState(false);
  const [progress, setProgress] = useState(0);
  const [images, setImages] = useState<PageImage[]>([]);
  const [error, setError] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const loadPdf = useCallback(async (file: File) => {
    setError(null);
    setPdfFile(null);
    setPageCount(0);
    setImages([]);
    setProgress(0);
    try {
      const { PDFDocument } = await import("pdf-lib");
      const bytes = await file.arrayBuffer();
      const doc = await PDFDocument.load(bytes);
      setPageCount(doc.getPageCount());
      setPdfFile(file);
    } catch {
      setError(isEs ? "No se pudo leer el PDF. Puede estar protegido o dañado." : "Could not read the PDF. It may be protected or corrupted.");
    }
  }, [isEs]);

  const convert = useCallback(async () => {
    if (!pdfFile) return;
    setConverting(true);
    setError(null);
    setImages([]);
    setProgress(0);

    try {
      const pdfjsLib = await import("pdfjs-dist");
      pdfjsLib.GlobalWorkerOptions.workerSrc = `https://unpkg.com/pdfjs-dist@${pdfjsLib.version}/build/pdf.worker.min.mjs`;

      const bytes = await pdfFile.arrayBuffer();
      const pdfDoc = await pdfjsLib.getDocument({ data: bytes }).promise;
      const count = pdfDoc.numPages;
      const result: PageImage[] = [];

      for (let i = 1; i <= count; i++) {
        const page = await pdfDoc.getPage(i);
        const viewport = page.getViewport({ scale });
        const canvas = document.createElement("canvas");
        canvas.width = Math.ceil(viewport.width);
        canvas.height = Math.ceil(viewport.height);
        await page.render({ canvas, viewport }).promise;

        let dataUrl: string;
        if (format === "jpeg") {
          const out = document.createElement("canvas");
          out.width = canvas.width;
          out.height = canvas.height;
          const ctx = out.getContext("2d")!;
          ctx.fillStyle = "#ffffff";
          ctx.fillRect(0, 0, out.width, out.height);
          ctx.drawImage(canvas, 0, 0);
          dataUrl = out.toDataURL("image/jpeg", 0.92);
        } else {
          dataUrl = canvas.toDataURL("image/png");
        }

        result.push({ pageNum: i, dataUrl });
        setProgress(Math.round((i / count) * 100));
      }

      setImages(result);
    } catch (err) {
      console.error(err);
      setError(isEs ? "Error al convertir el PDF. Intenta con otro archivo." : "Error converting the PDF. Try with another file.");
    } finally {
      setConverting(false);
    }
  }, [pdfFile, format, scale, isEs]);

  const downloadAll = useCallback(() => {
    images.forEach((img, i) => {
      setTimeout(() => {
        const a = document.createElement("a");
        a.href = img.dataUrl;
        a.download = `page_${img.pageNum}.${format}`;
        a.click();
      }, i * 80);
    });
  }, [images, format]);

  const downloadOne = (img: PageImage) => {
    const a = document.createElement("a");
    a.href = img.dataUrl;
    a.download = `page_${img.pageNum}.${format}`;
    a.click();
  };

  return (
    <div className="flex flex-col gap-4">
      {!pdfFile ? (
        <div
          onDrop={(e) => { e.preventDefault(); const f = e.dataTransfer.files[0]; if (f?.type === "application/pdf") loadPdf(f); }}
          onDragOver={(e) => e.preventDefault()}
          onClick={() => inputRef.current?.click()}
          className="flex cursor-pointer flex-col items-center justify-center gap-3 rounded-xl border-2 border-dashed border-border/40 bg-surface/20 p-10 transition-colors hover:border-primary/40 hover:bg-primary/5"
        >
          <MdPictureAsPdf className="text-4xl text-text-muted/60" />
          <div className="text-center">
            <p className="text-sm font-medium text-text-muted">
              {isEs ? "Arrastra tu PDF aquí o haz clic para seleccionarlo" : "Drag your PDF here or click to select it"}
            </p>
            <p className="mt-1 text-xs text-text-muted/50">PDF</p>
          </div>
        </div>
      ) : (
        <div className="flex items-center justify-between rounded-xl border border-border/30 bg-surface/40 px-4 py-3">
          <div className="flex items-center gap-3">
            <MdPictureAsPdf className="text-2xl text-primary" />
            <div>
              <p className="text-sm font-medium text-text">{pdfFile.name}</p>
              <p className="text-xs text-text-muted/60">
                {pageCount} {isEs ? "páginas" : "pages"} · {(pdfFile.size / 1024 / 1024).toFixed(2)} MB
              </p>
            </div>
          </div>
          <button
            onClick={() => { setPdfFile(null); setPageCount(0); setImages([]); setError(null); setProgress(0); }}
            className="rounded-lg border border-border/40 px-3 py-1.5 text-xs text-text-muted transition-colors hover:border-red-500/40 hover:text-red-400"
          >
            <FiX className="inline text-xs" /> {isEs ? "Cambiar" : "Change"}
          </button>
        </div>
      )}

      <input
        ref={inputRef}
        type="file"
        accept=".pdf,application/pdf"
        className="hidden"
        onChange={(e) => { const f = e.target.files?.[0]; if (f) loadPdf(f); e.target.value = ""; }}
      />

      {error && (
        <div className="rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-400">
          {error}
        </div>
      )}

      {pdfFile && pageCount > 0 && (
        <>
          <div className="flex flex-wrap gap-3">
            <div className="flex items-center rounded-lg border border-border/40 overflow-hidden text-xs">
              {(["jpeg", "png"] as ImgFormat[]).map((f) => (
                <button
                  key={f}
                  onClick={() => setFormat(f)}
                  className={`px-3 py-1.5 transition-colors uppercase ${
                    format === f ? "bg-primary/20 text-primary" : "bg-surface/60 text-text-muted hover:text-text"
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2 text-xs text-text-muted">
              <span>{isEs ? "Resolución:" : "Resolution:"}</span>
              <div className="flex items-center rounded-lg border border-border/40 overflow-hidden">
                {[1, 1.5, 2, 3].map((s) => (
                  <button
                    key={s}
                    onClick={() => setScale(s)}
                    className={`px-3 py-1.5 transition-colors ${
                      scale === s ? "bg-primary/20 text-primary" : "bg-surface/60 text-text-muted hover:text-text"
                    }`}
                  >
                    {s}x
                  </button>
                ))}
              </div>
            </div>
          </div>

          {converting && (
            <div className="space-y-1.5">
              <div className="flex justify-between text-xs text-text-muted/60">
                <span>{isEs ? "Convirtiendo…" : "Converting…"}</span>
                <span>{progress}%</span>
              </div>
              <div className="h-2 w-full rounded-full bg-surface/60">
                <div
                  className="h-2 rounded-full bg-primary transition-all duration-300"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>
          )}

          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="text-xs text-text-muted/60">
              {images.length > 0
                ? isEs ? `${images.length} imágenes generadas` : `${images.length} images generated`
                : isEs ? `${pageCount} páginas · ${format.toUpperCase()} · ${scale}x` : `${pageCount} pages · ${format.toUpperCase()} · ${scale}x`}
            </p>
            <div className="flex gap-2">
              {images.length > 0 && (
                <button
                  onClick={downloadAll}
                  className="flex items-center gap-2 rounded-xl border border-primary/40 bg-primary/10 px-4 py-2 text-sm font-medium text-primary transition-colors hover:bg-primary/20"
                >
                  <FiDownload />
                  {isEs ? `Descargar todo (${images.length} img)` : `Download all (${images.length} img)`}
                </button>
              )}
              <button
                onClick={convert}
                disabled={converting}
                className="flex items-center gap-2 rounded-xl bg-primary px-5 py-2 text-sm font-semibold text-background transition-opacity hover:opacity-90 disabled:opacity-40"
              >
                {converting ? (isEs ? "Convirtiendo…" : "Converting…") : images.length > 0 ? (isEs ? "Reconvertir" : "Reconvert") : (isEs ? "Convertir a imágenes" : "Convert to images")}
              </button>
            </div>
          </div>

          {images.length > 0 && (
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
              {images.map((img) => (
                <div key={img.pageNum} className="group relative overflow-hidden rounded-xl border border-border/30 bg-surface/40">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={img.dataUrl} alt={`Page ${img.pageNum}`} className="w-full object-cover" />
                  <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-black/50 opacity-0 transition-opacity group-hover:opacity-100">
                    <button
                      onClick={() => downloadOne(img)}
                      className="flex items-center gap-1.5 rounded-lg bg-primary px-3 py-1.5 text-xs font-semibold text-background"
                    >
                      <FiDownload className="text-xs" />
                      {isEs ? "Descargar" : "Download"}
                    </button>
                  </div>
                  <span className="absolute left-1.5 top-1.5 rounded bg-black/60 px-1.5 py-0.5 text-[10px] font-bold text-white">
                    {img.pageNum}
                  </span>
                </div>
              ))}
            </div>
          )}
        </>
      )}

      {!pdfFile && !error && (
        <p className="text-center text-sm text-text-muted/40">
          {isEs
            ? "Sube un PDF para convertir cada página en una imagen descargable."
            : "Upload a PDF to convert each page into a downloadable image."}
        </p>
      )}
    </div>
  );
}
