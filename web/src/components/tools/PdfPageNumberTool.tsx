"use client";

import React, { useState } from "react";
import { Dropzone } from "./Dropzone";
import { addPageNumbersToPdf, PageNumberConfig } from "@/lib/client-engines/pdf-engine";
import { formatBytes, sanitizeFileName } from "@/lib/security-guard";
import { Hash, Download, CheckCircle2, Loader2, RefreshCw } from "lucide-react";
import { useLanguage, type Language } from "@/lib/i18n/context";

const STRINGS: Record<Language, Record<string, string>> = {
  it: {
    err: "Errore durante l'inserimento dei numeri di pagina.",
    drop: "Trascina qui il documento PDF da numerare",
    change: "Cambia file",
    position: "Posizione del numero",
    bc: "In basso al centro (standard)",
    br: "In basso a destra",
    bl: "In basso a sinistra",
    tc: "In alto al centro",
    tr: "In alto a destra",
    format: "Formato del testo",
    pageOf: "Pagina X di Y (es. Pagina 1 di 10)",
    slash: "X / Y (es. 1 / 10)",
    only: "Solo numero (es. 1)",
    start: "Inizia a numerare dalla pagina",
    startHint: "Imposta 2 per escludere la copertina",
    fontSize: "Dimensione carattere (pt)",
    numbering: "Numerazione in corso...",
    insert: "Inserisci numeri di pagina",
    done: "PDF numerato con successo!",
    finalSize: "Dimensione finale",
    ram: "100% elaborato in RAM",
    download: "Scarica PDF numerato",
    another: "Numera un altro PDF",
  },
  en: {
    err: "Error while adding page numbers.",
    drop: "Drop the PDF document to number here",
    change: "Change file",
    position: "Number position",
    bc: "Bottom center (default)",
    br: "Bottom right",
    bl: "Bottom left",
    tc: "Top center",
    tr: "Top right",
    format: "Text format",
    pageOf: "Page X of Y (e.g. Page 1 of 10)",
    slash: "X / Y (e.g. 1 / 10)",
    only: "Number only (e.g. 1)",
    start: "Start numbering from page",
    startHint: "Set 2 to skip the cover page",
    fontSize: "Font size (pt)",
    numbering: "Numbering...",
    insert: "Add page numbers",
    done: "PDF numbered successfully!",
    finalSize: "Final size",
    ram: "100% processed in RAM",
    download: "Download numbered PDF",
    another: "Number another PDF",
  },
  es: {
    err: "Error al añadir los números de página.",
    drop: "Arrastra aquí el documento PDF que quieres numerar",
    change: "Cambiar archivo",
    position: "Posición del número",
    bc: "Abajo en el centro (estándar)",
    br: "Abajo a la derecha",
    bl: "Abajo a la izquierda",
    tc: "Arriba en el centro",
    tr: "Arriba a la derecha",
    format: "Formato del texto",
    pageOf: "Página X de Y (p. ej. Página 1 de 10)",
    slash: "X / Y (p. ej. 1 / 10)",
    only: "Solo el número (p. ej. 1)",
    start: "Empezar a numerar desde la página",
    startHint: "Pon 2 para excluir la portada",
    fontSize: "Tamaño de fuente (pt)",
    numbering: "Numerando...",
    insert: "Añadir números de página",
    done: "¡PDF numerado con éxito!",
    finalSize: "Tamaño final",
    ram: "100% procesado en RAM",
    download: "Descargar PDF numerado",
    another: "Numerar otro PDF",
  },
  fr: {
    err: "Erreur lors de l'ajout des numéros de page.",
    drop: "Déposez ici le document PDF à numéroter",
    change: "Changer de fichier",
    position: "Position du numéro",
    bc: "En bas au centre (standard)",
    br: "En bas à droite",
    bl: "En bas à gauche",
    tc: "En haut au centre",
    tr: "En haut à droite",
    format: "Format du texte",
    pageOf: "Page X sur Y (ex. Page 1 sur 10)",
    slash: "X / Y (ex. 1 / 10)",
    only: "Numéro seul (ex. 1)",
    start: "Commencer la numérotation à la page",
    startHint: "Indiquez 2 pour exclure la couverture",
    fontSize: "Taille de police (pt)",
    numbering: "Numérotation en cours...",
    insert: "Ajouter les numéros de page",
    done: "PDF numéroté avec succès !",
    finalSize: "Taille finale",
    ram: "100 % traité en RAM",
    download: "Télécharger le PDF numéroté",
    another: "Numéroter un autre PDF",
  },
  de: {
    err: "Fehler beim Einfügen der Seitenzahlen.",
    drop: "PDF-Dokument zum Nummerieren hierher ziehen",
    change: "Datei ändern",
    position: "Position der Zahl",
    bc: "Unten mittig (Standard)",
    br: "Unten rechts",
    bl: "Unten links",
    tc: "Oben mittig",
    tr: "Oben rechts",
    format: "Textformat",
    pageOf: "Seite X von Y (z. B. Seite 1 von 10)",
    slash: "X / Y (z. B. 1 / 10)",
    only: "Nur Zahl (z. B. 1)",
    start: "Nummerierung beginnt ab Seite",
    startHint: "2 eingeben, um das Deckblatt auszulassen",
    fontSize: "Schriftgröße (pt)",
    numbering: "Wird nummeriert...",
    insert: "Seitenzahlen einfügen",
    done: "PDF erfolgreich nummeriert!",
    finalSize: "Endgröße",
    ram: "100 % im RAM verarbeitet",
    download: "Nummeriertes PDF herunterladen",
    another: "Weiteres PDF nummerieren",
  },
  pt: {
    err: "Erro ao inserir os números de página.",
    drop: "Arraste aqui o documento PDF que deseja numerar",
    change: "Trocar arquivo",
    position: "Posição do número",
    bc: "Embaixo no centro (padrão)",
    br: "Embaixo à direita",
    bl: "Embaixo à esquerda",
    tc: "Em cima no centro",
    tr: "Em cima à direita",
    format: "Formato do texto",
    pageOf: "Página X de Y (ex. Página 1 de 10)",
    slash: "X / Y (ex. 1 / 10)",
    only: "Só o número (ex. 1)",
    start: "Começar a numerar a partir da página",
    startHint: "Defina 2 para excluir a capa",
    fontSize: "Tamanho da fonte (pt)",
    numbering: "Numerando...",
    insert: "Inserir números de página",
    done: "PDF numerado com sucesso!",
    finalSize: "Tamanho final",
    ram: "100% processado na RAM",
    download: "Baixar PDF numerado",
    another: "Numerar outro PDF",
  },
};

export const PdfPageNumberTool: React.FC = () => {
  const { language } = useLanguage();
  const s = STRINGS[language] ?? STRINGS.en;
  const [file, setFile] = useState<File | null>(null);
  const [position, setPosition] = useState<PageNumberConfig["position"]>("bottom-center");
  const [format, setFormat] = useState<PageNumberConfig["format"]>("page-of-total");
  const [startPage, setStartPage] = useState<number>(1);
  const [fontSize, setFontSize] = useState<number>(10);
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

  const handleApply = async () => {
    if (!file) return;

    try {
      setProcessing(true);
      setError(null);

      const modifiedBytes = await addPageNumbersToPdf(file, {
        position,
        format,
        startPage,
        fontSize,
      });

      const blob = new Blob([modifiedBytes.buffer as ArrayBuffer], { type: "application/pdf" });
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
              onFilesSelected={handleFilesSelected}
              accept="application/pdf,.pdf"
              helperText={s.drop}
            />
          ) : (
            <div className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
              <div className="flex items-center justify-between border-b border-zinc-100 pb-4 dark:border-zinc-800">
                <div>
                  <h3 className="font-semibold text-zinc-900 dark:text-white">{file.name}</h3>
                  <p className="text-xs text-zinc-500">{formatBytes(file.size)}</p>
                </div>
                <button
                  onClick={resetAll}
                  className="rounded-lg border border-zinc-200 px-3 py-1.5 text-xs text-zinc-600 hover:bg-zinc-50 dark:border-zinc-700 dark:text-zinc-400 dark:hover:bg-zinc-800"
                >
                  {s.change}
                </button>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                    {s.position}
                  </label>
                  <select
                    value={position}
                    onChange={(e) => setPosition(e.target.value as PageNumberConfig["position"])}
                    className="mt-2 w-full rounded-xl border border-zinc-200 bg-zinc-50 p-3 text-sm text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-white"
                  >
                    <option value="bottom-center">{s.bc}</option>
                    <option value="bottom-right">{s.br}</option>
                    <option value="bottom-left">{s.bl}</option>
                    <option value="top-center">{s.tc}</option>
                    <option value="top-right">{s.tr}</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                    {s.format}
                  </label>
                  <select
                    value={format}
                    onChange={(e) => setFormat(e.target.value as PageNumberConfig["format"])}
                    className="mt-2 w-full rounded-xl border border-zinc-200 bg-zinc-50 p-3 text-sm text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-white"
                  >
                    <option value="page-of-total">{s.pageOf}</option>
                    <option value="page-slash-total">{s.slash}</option>
                    <option value="number-only">{s.only}</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                    {s.start}
                  </label>
                  <input
                    type="number"
                    min={1}
                    value={startPage}
                    onChange={(e) => setStartPage(Math.max(1, parseInt(e.target.value) || 1))}
                    className="mt-2 w-full rounded-xl border border-zinc-200 bg-zinc-50 p-3 text-sm text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-white"
                  />
                  <p className="mt-1 text-xs text-zinc-400">{s.startHint}</p>
                </div>

                <div>
                  <label className="text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                    {s.fontSize}
                  </label>
                  <input
                    type="number"
                    min={8}
                    max={20}
                    value={fontSize}
                    onChange={(e) => setFontSize(parseInt(e.target.value) || 10)}
                    className="mt-2 w-full rounded-xl border border-zinc-200 bg-zinc-50 p-3 text-sm text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-white"
                  />
                </div>
              </div>

              {error && (
                <div className="mt-4 rounded-xl bg-red-50 p-3 text-xs text-red-600 dark:bg-red-950/50 dark:text-red-400">
                  {error}
                </div>
              )}

              <div className="mt-6 flex justify-end">
                <button
                  onClick={handleApply}
                  disabled={processing}
                  className="flex items-center gap-2 rounded-xl bg-emerald-600 px-6 py-3 font-semibold text-white shadow-sm hover:bg-emerald-500 disabled:opacity-50"
                >
                  {processing ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      <span>{s.numbering}</span>
                    </>
                  ) : (
                    <>
                      <Hash className="h-4 w-4" />
                      <span>{s.insert}</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          )}
        </>
      ) : (
        <div className="rounded-2xl border border-emerald-200 bg-emerald-50/50 p-8 text-center dark:border-emerald-900/50 dark:bg-emerald-950/20">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-100 text-emerald-600 dark:bg-emerald-900/50 dark:text-emerald-400">
            <CheckCircle2 className="h-6 w-6" />
          </div>
          <h3 className="mt-4 text-xl font-bold text-zinc-900 dark:text-white">
            {s.done}
          </h3>
          <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
            {s.finalSize}: {resultSize ? formatBytes(resultSize) : ""} • {s.ram}
          </p>

          <div className="mt-6 flex flex-wrap justify-center gap-4">
            <a
              href={downloadUrl}
              download={sanitizeFileName(file?.name.replace(/\.pdf$/i, "-numerato.pdf") || "documento-numerato.pdf")}
              className="flex items-center gap-2 rounded-xl bg-emerald-600 px-6 py-3 font-semibold text-white shadow-md hover:bg-emerald-500"
            >
              <Download className="h-4 w-4" />
              <span>{s.download}</span>
            </a>
            <button
              onClick={resetAll}
              className="flex items-center gap-2 rounded-xl border border-zinc-200 bg-white px-5 py-3 font-semibold text-zinc-700 hover:bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800"
            >
              <RefreshCw className="h-4 w-4" />
              <span>{s.another}</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
