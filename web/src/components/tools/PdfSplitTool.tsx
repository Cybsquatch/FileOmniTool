"use client";

import React, { useState } from "react";
import { Dropzone } from "./Dropzone";
import { splitPdfFile } from "@/lib/client-engines/pdf-engine";
import { formatBytes, sanitizeFileName } from "@/lib/security-guard";
import { AdBanner } from "../ads/AdBanner";
import { Split, Download, CheckCircle2, Loader2, RefreshCw } from "lucide-react";
import { useLanguage, type Language } from "@/lib/i18n/context";

const STRINGS: Record<Language, Record<string, string>> = {
  it: {
    err: "Errore durante la divisione del PDF.",
    drop: "Trascina qui il file PDF da dividere",
    change: "Cambia file",
    range: "Intervallo di pagine da estrarre:",
    placeholder: "Es: 1-3, 5, 8",
    hint: "Usa i trattini per gli intervalli (es. 1-4) e le virgole per le pagine singole (es. 1, 3, 5).",
    extracting: "Estrazione in corso...",
    extract: "Estrai le pagine selezionate",
    done: "Pagine estratte con successo!",
    size: "Dimensione del file risultante",
    download: "Scarica le pagine estratte",
    another: "Dividi un altro PDF",
  },
  en: {
    err: "Error while splitting the PDF.",
    drop: "Drop the PDF file to split here",
    change: "Change file",
    range: "Page range to extract:",
    placeholder: "E.g. 1-3, 5, 8",
    hint: "Use hyphens for ranges (e.g. 1-4) and commas for single pages (e.g. 1, 3, 5).",
    extracting: "Extracting...",
    extract: "Extract selected pages",
    done: "Pages extracted successfully!",
    size: "Resulting file size",
    download: "Download extracted pages",
    another: "Split another PDF",
  },
  es: {
    err: "Error al dividir el PDF.",
    drop: "Arrastra aquí el archivo PDF que quieres dividir",
    change: "Cambiar archivo",
    range: "Rango de páginas a extraer:",
    placeholder: "Ej.: 1-3, 5, 8",
    hint: "Usa guiones para los rangos (p. ej. 1-4) y comas para páginas sueltas (p. ej. 1, 3, 5).",
    extracting: "Extrayendo...",
    extract: "Extraer páginas seleccionadas",
    done: "¡Páginas extraídas con éxito!",
    size: "Tamaño del archivo resultante",
    download: "Descargar páginas extraídas",
    another: "Dividir otro PDF",
  },
  fr: {
    err: "Erreur lors de la division du PDF.",
    drop: "Déposez ici le fichier PDF à diviser",
    change: "Changer de fichier",
    range: "Plage de pages à extraire :",
    placeholder: "Ex. : 1-3, 5, 8",
    hint: "Utilisez des tirets pour les plages (ex. 1-4) et des virgules pour les pages isolées (ex. 1, 3, 5).",
    extracting: "Extraction en cours...",
    extract: "Extraire les pages sélectionnées",
    done: "Pages extraites avec succès !",
    size: "Taille du fichier obtenu",
    download: "Télécharger les pages extraites",
    another: "Diviser un autre PDF",
  },
  de: {
    err: "Fehler beim Teilen des PDFs.",
    drop: "PDF-Datei zum Teilen hierher ziehen",
    change: "Datei ändern",
    range: "Zu extrahierende Seiten:",
    placeholder: "z. B. 1-3, 5, 8",
    hint: "Bindestriche für Bereiche (z. B. 1-4) und Kommas für einzelne Seiten (z. B. 1, 3, 5).",
    extracting: "Wird extrahiert...",
    extract: "Ausgewählte Seiten extrahieren",
    done: "Seiten erfolgreich extrahiert!",
    size: "Größe der erzeugten Datei",
    download: "Extrahierte Seiten herunterladen",
    another: "Weiteres PDF teilen",
  },
  pt: {
    err: "Erro ao dividir o PDF.",
    drop: "Arraste aqui o arquivo PDF que deseja dividir",
    change: "Trocar arquivo",
    range: "Intervalo de páginas a extrair:",
    placeholder: "Ex.: 1-3, 5, 8",
    hint: "Use hífens para intervalos (ex. 1-4) e vírgulas para páginas avulsas (ex. 1, 3, 5).",
    extracting: "Extraindo...",
    extract: "Extrair páginas selecionadas",
    done: "Páginas extraídas com sucesso!",
    size: "Tamanho do arquivo resultante",
    download: "Baixar páginas extraídas",
    another: "Dividir outro PDF",
  },
};

export const PdfSplitTool: React.FC = () => {
  const { language } = useLanguage();
  const s = STRINGS[language] ?? STRINGS.en;
  const [file, setFile] = useState<File | null>(null);
  const [pageRange, setPageRange] = useState("1");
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

  const handleSplit = async () => {
    if (!file) return;

    try {
      setProcessing(true);
      setError(null);

      const splitBytes = await splitPdfFile(file, pageRange);
      const blob = new Blob([splitBytes.buffer as ArrayBuffer], { type: "application/pdf" });
      const url = URL.createObjectURL(blob);

      setDownloadUrl(url);
      setResultSize(blob.size);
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
              accept=".pdf,application/pdf"
              multiple={false}
              maxSizeMB={150}
              onFilesSelected={handleFilesSelected}
              helperText={s.drop}
            />
          ) : (
            <div className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
              <div className="flex items-center justify-between border-b border-zinc-100 pb-4 dark:border-zinc-800">
                <div>
                  <h4 className="font-semibold text-zinc-900 dark:text-white">
                    {sanitizeFileName(file.name)}
                  </h4>
                  <p className="text-xs text-zinc-500">{formatBytes(file.size)}</p>
                </div>
                <button onClick={resetAll} className="text-xs text-red-600 hover:underline">
                  {s.change}
                </button>
              </div>

              <div className="mt-6 space-y-2">
                <label className="text-xs font-semibold text-zinc-700 dark:text-zinc-300">
                  {s.range}
                </label>
                <input
                  type="text"
                  value={pageRange}
                  onChange={(e) => setPageRange(e.target.value)}
                  placeholder={s.placeholder}
                  className="w-full rounded-xl border border-zinc-300 bg-zinc-50 px-4 py-2.5 text-sm text-zinc-900 focus:border-emerald-500 focus:bg-white focus:outline-none dark:border-zinc-700 dark:bg-zinc-800 dark:text-white"
                />
                <p className="text-[11px] text-zinc-500 dark:text-zinc-400">
                  {s.hint}
                </p>
              </div>

              {error && (
                <div className="mt-4 rounded-xl bg-red-50 p-3 text-xs text-red-700 dark:bg-red-950/40 dark:text-red-300">
                  {error}
                </div>
              )}

              <div className="mt-6 flex justify-end">
                <button
                  onClick={handleSplit}
                  disabled={processing || !pageRange.trim()}
                  className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-6 py-2.5 text-sm font-semibold text-white shadow-md shadow-emerald-600/20 transition hover:bg-emerald-700 disabled:opacity-50"
                >
                  {processing ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      <span>{s.extracting}</span>
                    </>
                  ) : (
                    <>
                      <Split className="h-4 w-4" />
                      <span>{s.extract}</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          )}
        </>
      ) : (
        <div className="rounded-2xl border border-emerald-200 bg-emerald-50/40 p-6 text-center dark:border-emerald-900/60 dark:bg-emerald-950/20">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-600 dark:bg-emerald-900 dark:text-emerald-300">
            <CheckCircle2 className="h-8 w-8" />
          </div>

          <h3 className="mt-4 text-lg font-bold text-zinc-900 dark:text-white">
            {s.done}
          </h3>
          <p className="mt-1 text-xs text-zinc-600 dark:text-zinc-400">
            {s.size}: {resultSize ? formatBytes(resultSize) : ""}
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <a
              href={downloadUrl}
              download={`estratto_${file?.name || "documento.pdf"}`}
              className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-7 py-3 text-sm font-bold text-white shadow-lg shadow-emerald-600/30 transition hover:bg-emerald-700 active:scale-95"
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
