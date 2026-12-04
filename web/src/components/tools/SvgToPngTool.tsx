"use client";

import React, { useState } from "react";
import { Dropzone } from "./Dropzone";
import { convertSvgToPng } from "@/lib/client-engines/vector-engine";
import { formatBytes, sanitizeFileName } from "@/lib/security-guard";
import { AdBanner } from "../ads/AdBanner";
import { Image as ImageIcon, Download, CheckCircle2, Loader2, RefreshCw } from "lucide-react";
import { useLanguage, type Language } from "@/lib/i18n/context";

const STRINGS: Record<Language, Record<string, string>> = {
  it: {
    err: "Errore durante il rendering dell'SVG.",
    drop: "Trascina il file vettoriale SVG da convertire in PNG",
    change: "Cambia file",
    scaleLabel: "Risoluzione / fattore di scala PNG:",
    x1: "1x (standard)",
    x2: "2x (HD Retina)",
    x4: "4x (Ultra HD)",
    x8: "8x (stampa/poster)",
    rendering: "Rendering vettoriale in corso...",
    convertTo: "Converti in PNG",
    done: "PNG ad alta risoluzione pronto!",
    scale: "Scala",
    transparency: "Trasparenza preservata",
    size: "Dimensione",
    alt: "Anteprima PNG",
    download: "Scarica file PNG trasparente",
    another: "Converti un altro SVG",
  },
  en: {
    err: "Error while rendering the SVG.",
    drop: "Drop the SVG vector file to convert to PNG",
    change: "Change file",
    scaleLabel: "PNG resolution / scale factor:",
    x1: "1x (standard)",
    x2: "2x (HD Retina)",
    x4: "4x (Ultra HD)",
    x8: "8x (print/poster)",
    rendering: "Rendering vector...",
    convertTo: "Convert to PNG",
    done: "High-resolution PNG ready!",
    scale: "Scale",
    transparency: "Transparency preserved",
    size: "Size",
    alt: "PNG preview",
    download: "Download transparent PNG file",
    another: "Convert another SVG",
  },
  es: {
    err: "Error al renderizar el SVG.",
    drop: "Arrastra el archivo vectorial SVG que quieres convertir a PNG",
    change: "Cambiar archivo",
    scaleLabel: "Resolución / factor de escala PNG:",
    x1: "1x (estándar)",
    x2: "2x (HD Retina)",
    x4: "4x (Ultra HD)",
    x8: "8x (impresión/póster)",
    rendering: "Renderizando el vector...",
    convertTo: "Convertir a PNG",
    done: "¡PNG en alta resolución listo!",
    scale: "Escala",
    transparency: "Transparencia conservada",
    size: "Tamaño",
    alt: "Vista previa PNG",
    download: "Descargar PNG transparente",
    another: "Convertir otro SVG",
  },
  fr: {
    err: "Erreur lors du rendu du SVG.",
    drop: "Déposez le fichier vectoriel SVG à convertir en PNG",
    change: "Changer de fichier",
    scaleLabel: "Résolution / facteur d'échelle PNG :",
    x1: "1x (standard)",
    x2: "2x (HD Retina)",
    x4: "4x (Ultra HD)",
    x8: "8x (impression/affiche)",
    rendering: "Rendu vectoriel en cours...",
    convertTo: "Convertir en PNG",
    done: "PNG haute résolution prêt !",
    scale: "Échelle",
    transparency: "Transparence conservée",
    size: "Taille",
    alt: "Aperçu PNG",
    download: "Télécharger le PNG transparent",
    another: "Convertir un autre SVG",
  },
  de: {
    err: "Fehler beim Rendern des SVG.",
    drop: "SVG-Vektordatei zum Umwandeln in PNG hierher ziehen",
    change: "Datei ändern",
    scaleLabel: "PNG-Auflösung / Skalierungsfaktor:",
    x1: "1x (Standard)",
    x2: "2x (HD Retina)",
    x4: "4x (Ultra HD)",
    x8: "8x (Druck/Poster)",
    rendering: "Vektor wird gerendert...",
    convertTo: "In PNG umwandeln",
    done: "Hochauflösendes PNG fertig!",
    scale: "Skalierung",
    transparency: "Transparenz erhalten",
    size: "Größe",
    alt: "PNG-Vorschau",
    download: "Transparente PNG-Datei herunterladen",
    another: "Weiteres SVG umwandeln",
  },
  pt: {
    err: "Erro ao renderizar o SVG.",
    drop: "Arraste o arquivo vetorial SVG que deseja converter em PNG",
    change: "Trocar arquivo",
    scaleLabel: "Resolução / fator de escala PNG:",
    x1: "1x (padrão)",
    x2: "2x (HD Retina)",
    x4: "4x (Ultra HD)",
    x8: "8x (impressão/pôster)",
    rendering: "Renderizando o vetor...",
    convertTo: "Converter em PNG",
    done: "PNG em alta resolução pronto!",
    scale: "Escala",
    transparency: "Transparência preservada",
    size: "Tamanho",
    alt: "Prévia do PNG",
    download: "Baixar arquivo PNG transparente",
    another: "Converter outro SVG",
  },
};

export const SvgToPngTool: React.FC = () => {
  const { language } = useLanguage();
  const s = STRINGS[language] ?? STRINGS.en;
  const [file, setFile] = useState<File | null>(null);
  const [scale, setScale] = useState<number>(2);
  const [processing, setProcessing] = useState(false);
  const [downloadUrl, setDownloadUrl] = useState<string | null>(null);
  const [resultSize, setResultSize] = useState<number | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleFilesSelected = (files: File[]) => {
    if (files.length > 0) {
      setFile(files[0]);
      setDownloadUrl(null);
      setError(null);
    }
  };

  const handleConvert = async () => {
    if (!file) return;

    try {
      setProcessing(true);
      setError(null);

      const pngBlob = await convertSvgToPng(file, scale);
      const url = URL.createObjectURL(pngBlob);

      setDownloadUrl(url);
      setResultSize(pngBlob.size);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : s.err;
      setError(msg);
    } finally {
      setProcessing(false);
    }
  };

  const resetAll = () => {
    if (downloadUrl) URL.revokeObjectURL(downloadUrl);
    setFile(null);
    setDownloadUrl(null);
    setResultSize(null);
    setError(null);
  };

  return (
    <div className="space-y-6">
      {!downloadUrl ? (
        <>
          {!file ? (
            <Dropzone
              accept=".svg,image/svg+xml"
              multiple={false}
              maxSizeMB={20}
              onFilesSelected={handleFilesSelected}
              helperText={s.drop}
            />
          ) : (
            <div className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
              <div className="flex items-center justify-between border-b border-zinc-100 pb-4 dark:border-zinc-800">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-orange-50 text-orange-600 dark:bg-orange-950 dark:text-orange-400">
                    <ImageIcon className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-zinc-900 dark:text-white">
                      {sanitizeFileName(file.name)}
                    </h4>
                    <p className="text-xs text-zinc-500">{formatBytes(file.size)}</p>
                  </div>
                </div>
                <button onClick={resetAll} className="text-xs text-red-600 hover:underline">
                  {s.change}
                </button>
              </div>

              <div className="mt-6">
                <label className="text-xs font-semibold text-zinc-700 dark:text-zinc-300">
                  {s.scaleLabel}
                </label>
                <div className="mt-2 grid grid-cols-4 gap-2">
                  {[
                    { val: 1, label: s.x1 },
                    { val: 2, label: s.x2 },
                    { val: 4, label: s.x4 },
                    { val: 8, label: s.x8 }
                  ].map((s) => (
                    <button
                      key={s.val}
                      type="button"
                      onClick={() => setScale(s.val)}
                      className={`rounded-xl border py-2.5 text-xs font-bold transition ${
                        scale === s.val
                          ? "border-orange-500 bg-orange-50 text-orange-700 dark:border-orange-400 dark:bg-orange-950/60 dark:text-orange-300"
                          : "border-zinc-200 bg-zinc-50/50 text-zinc-600 hover:bg-zinc-100 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-300"
                      }`}
                    >
                      {s.label}
                    </button>
                  ))}
                </div>
              </div>

              {error && (
                <div className="mt-4 rounded-xl bg-red-50 p-3 text-xs text-red-700 dark:bg-red-950/40 dark:text-red-300">
                  {error}
                </div>
              )}

              <div className="mt-6 flex justify-end">
                <button
                  onClick={handleConvert}
                  disabled={processing}
                  className="inline-flex items-center gap-2 rounded-xl bg-orange-600 px-6 py-2.5 text-sm font-semibold text-white shadow-md shadow-orange-600/20 transition hover:bg-orange-700 disabled:opacity-50"
                >
                  {processing ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      <span>{s.rendering}</span>
                    </>
                  ) : (
                    <>
                      <ImageIcon className="h-4 w-4" />
                      <span>{s.convertTo} {scale}x</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          )}
        </>
      ) : (
        <div className="rounded-2xl border border-orange-200 bg-orange-50/40 p-6 text-center dark:border-orange-900/60 dark:bg-orange-950/20">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-orange-100 text-orange-600 dark:bg-orange-900 dark:text-orange-300">
            <CheckCircle2 className="h-8 w-8" />
          </div>

          <h3 className="mt-4 text-lg font-bold text-zinc-900 dark:text-white">
            {s.done}
          </h3>
          <p className="mt-1 text-xs text-zinc-600 dark:text-zinc-400">
            {s.scale}: {scale}x • {s.transparency} • {s.size}: {resultSize ? formatBytes(resultSize) : ""}
          </p>

          <div className="mt-4 mx-auto max-w-xs rounded-xl border border-dashed border-zinc-300 bg-white/70 p-3 dark:border-zinc-700 dark:bg-zinc-900">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={downloadUrl} alt={s.alt} className="mx-auto max-h-48 object-contain" />
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <a
              href={downloadUrl}
              download={`${file?.name.replace(/\.svg$/i, "") || "grafica"}_${scale}x.png`}
              className="inline-flex items-center gap-2 rounded-xl bg-orange-600 px-7 py-3 text-sm font-bold text-white shadow-lg shadow-orange-600/30 transition hover:bg-orange-700 active:scale-95"
            >
              <Download className="h-4 w-4" />
              <span>{s.download}</span>
            </a>
            <button
              onClick={resetAll}
              className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-300 bg-white px-4 py-3 text-xs font-semibold text-zinc-700 shadow-sm hover:bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-200"
            >
              <RefreshCw className="h-3.5 w-3.5" />
              <span>{s.another}</span>
            </button>
          </div>

          <div className="mt-6">
            <AdBanner slot="action-card" />
          </div>
        </div>
      )}
    </div>
  );
};
