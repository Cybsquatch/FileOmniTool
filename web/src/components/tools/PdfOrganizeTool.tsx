"use client";

import React, { useState } from "react";
import { Dropzone } from "./Dropzone";
import { PDFDocument } from "pdf-lib";
import { organizePdfPages } from "@/lib/client-engines/pdf-engine";
import { formatBytes, sanitizeFileName } from "@/lib/security-guard";
import { ArrowUp, ArrowDown, Trash2, Copy, Download, CheckCircle2, Loader2, RefreshCw, FileText } from "lucide-react";
import { useLanguage, type Language } from "@/lib/i18n/context";

const STRINGS: Record<Language, Record<string, string>> = {
  it: {
    readErr: "Errore durante la lettura delle pagine PDF.",
    minOne: "Il documento deve contenere almeno una pagina.",
    err: "Errore durante il riordino del PDF.",
    drop: "Trascina qui il file PDF per riordinare, eliminare o duplicare le pagine",
    analyzing: "Analisi delle pagine in corso...",
    selectedPages: "pagine selezionate",
    change: "Cambia file",
    generating: "Generazione...",
    save: "Salva nuovo PDF",
    page: "Pagina",
    position: "Posizione",
    before: "Sposta prima",
    after: "Sposta dopo",
    duplicate: "Duplica pagina",
    delete: "Elimina pagina",
    done: "Pagine riorganizzate con successo!",
    ready: "Nuovo file pronto",
    included: "pagine incluse",
    download: "Scarica nuovo PDF",
    another: "Riorganizza un altro PDF",
  },
  en: {
    readErr: "Error while reading the PDF pages.",
    minOne: "The document must contain at least one page.",
    err: "Error while reordering the PDF.",
    drop: "Drop the PDF file here to reorder, delete or duplicate pages",
    analyzing: "Analyzing pages...",
    selectedPages: "pages selected",
    change: "Change file",
    generating: "Generating...",
    save: "Save new PDF",
    page: "Page",
    position: "Position",
    before: "Move earlier",
    after: "Move later",
    duplicate: "Duplicate page",
    delete: "Delete page",
    done: "Pages reorganized successfully!",
    ready: "New file ready",
    included: "pages included",
    download: "Download new PDF",
    another: "Reorganize another PDF",
  },
  es: {
    readErr: "Error al leer las páginas del PDF.",
    minOne: "El documento debe contener al menos una página.",
    err: "Error al reordenar el PDF.",
    drop: "Arrastra aquí el archivo PDF para reordenar, eliminar o duplicar páginas",
    analyzing: "Analizando las páginas...",
    selectedPages: "páginas seleccionadas",
    change: "Cambiar archivo",
    generating: "Generando...",
    save: "Guardar nuevo PDF",
    page: "Página",
    position: "Posición",
    before: "Mover antes",
    after: "Mover después",
    duplicate: "Duplicar página",
    delete: "Eliminar página",
    done: "¡Páginas reorganizadas con éxito!",
    ready: "Nuevo archivo listo",
    included: "páginas incluidas",
    download: "Descargar nuevo PDF",
    another: "Reorganizar otro PDF",
  },
  fr: {
    readErr: "Erreur lors de la lecture des pages du PDF.",
    minOne: "Le document doit contenir au moins une page.",
    err: "Erreur lors de la réorganisation du PDF.",
    drop: "Déposez ici le fichier PDF pour réorganiser, supprimer ou dupliquer des pages",
    analyzing: "Analyse des pages en cours...",
    selectedPages: "pages sélectionnées",
    change: "Changer de fichier",
    generating: "Génération...",
    save: "Enregistrer le nouveau PDF",
    page: "Page",
    position: "Position",
    before: "Déplacer avant",
    after: "Déplacer après",
    duplicate: "Dupliquer la page",
    delete: "Supprimer la page",
    done: "Pages réorganisées avec succès !",
    ready: "Nouveau fichier prêt",
    included: "pages incluses",
    download: "Télécharger le nouveau PDF",
    another: "Réorganiser un autre PDF",
  },
  de: {
    readErr: "Fehler beim Lesen der PDF-Seiten.",
    minOne: "Das Dokument muss mindestens eine Seite enthalten.",
    err: "Fehler beim Neuordnen des PDFs.",
    drop: "PDF-Datei hierher ziehen, um Seiten neu anzuordnen, zu löschen oder zu duplizieren",
    analyzing: "Seiten werden analysiert...",
    selectedPages: "Seiten ausgewählt",
    change: "Datei ändern",
    generating: "Wird erstellt...",
    save: "Neues PDF speichern",
    page: "Seite",
    position: "Position",
    before: "Nach vorne",
    after: "Nach hinten",
    duplicate: "Seite duplizieren",
    delete: "Seite löschen",
    done: "Seiten erfolgreich neu angeordnet!",
    ready: "Neue Datei bereit",
    included: "Seiten enthalten",
    download: "Neues PDF herunterladen",
    another: "Weiteres PDF neu anordnen",
  },
  pt: {
    readErr: "Erro ao ler as páginas do PDF.",
    minOne: "O documento deve conter pelo menos uma página.",
    err: "Erro ao reordenar o PDF.",
    drop: "Arraste aqui o arquivo PDF para reordenar, excluir ou duplicar páginas",
    analyzing: "Analisando as páginas...",
    selectedPages: "páginas selecionadas",
    change: "Trocar arquivo",
    generating: "Gerando...",
    save: "Salvar novo PDF",
    page: "Página",
    position: "Posição",
    before: "Mover para antes",
    after: "Mover para depois",
    duplicate: "Duplicar página",
    delete: "Excluir página",
    done: "Páginas reorganizadas com sucesso!",
    ready: "Novo arquivo pronto",
    included: "páginas incluídas",
    download: "Baixar novo PDF",
    another: "Reorganizar outro PDF",
  },
};

interface PageItem {
  id: string;
  originalIndex: number; // 0-based
  label: number; // 1-based display
}

export const PdfOrganizeTool: React.FC = () => {
  const { language } = useLanguage();
  const s = STRINGS[language] ?? STRINGS.en;
  const [file, setFile] = useState<File | null>(null);
  const [pages, setPages] = useState<PageItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [processing, setProcessing] = useState(false);
  const [downloadUrl, setDownloadUrl] = useState<string | null>(null);
  const [resultSize, setResultSize] = useState<number | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleFilesSelected = async (files: File[]) => {
    if (files.length === 0) return;
    const selected = files[0];
    setFile(selected);
    setError(null);
    setLoading(true);

    try {
      const arrayBuffer = await selected.arrayBuffer();
      const pdfDoc = await PDFDocument.load(arrayBuffer);
      const count = pdfDoc.getPageCount();

      const items: PageItem[] = Array.from({ length: count }, (_, i) => ({
        id: `page-${i}-${Date.now()}`,
        originalIndex: i,
        label: i + 1,
      }));

      setPages(items);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : s.readErr;
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  const movePage = (index: number, direction: "up" | "down") => {
    const targetIndex = direction === "up" ? index - 1 : index + 1;
    if (targetIndex < 0 || targetIndex >= pages.length) return;

    const updated = [...pages];
    const temp = updated[index];
    updated[index] = updated[targetIndex];
    updated[targetIndex] = temp;
    setPages(updated);
  };

  const removePage = (index: number) => {
    if (pages.length <= 1) {
      setError(s.minOne);
      return;
    }
    const updated = pages.filter((_, i) => i !== index);
    setPages(updated);
  };

  const duplicatePage = (index: number) => {
    const item = pages[index];
    const newItem: PageItem = {
      id: `page-copy-${Date.now()}-${Math.random()}`,
      originalIndex: item.originalIndex,
      label: item.label,
    };
    const updated = [...pages];
    updated.splice(index + 1, 0, newItem);
    setPages(updated);
  };

  const handleSave = async () => {
    if (!file || pages.length === 0) return;

    try {
      setProcessing(true);
      setError(null);

      const indices = pages.map((p) => p.originalIndex);
      const modifiedBytes = await organizePdfPages(file, indices);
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
    setPages([]);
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
          ) : loading ? (
            <div className="flex flex-col items-center justify-center rounded-2xl border border-zinc-200 bg-white p-12 dark:border-zinc-800 dark:bg-zinc-900">
              <Loader2 className="h-8 w-8 animate-spin text-emerald-600" />
              <p className="mt-4 font-semibold text-zinc-900 dark:text-white">{s.analyzing}</p>
            </div>
          ) : (
            <div className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-zinc-100 pb-4 dark:border-zinc-800">
                <div>
                  <h3 className="font-semibold text-zinc-900 dark:text-white">{file.name}</h3>
                  <p className="text-xs text-zinc-500">
                    {formatBytes(file.size)} • {pages.length} {s.selectedPages}
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <button
                    onClick={resetAll}
                    className="rounded-lg border border-zinc-200 px-3 py-1.5 text-xs text-zinc-600 hover:bg-zinc-50 dark:border-zinc-700 dark:text-zinc-400 dark:hover:bg-zinc-800"
                  >
                    {s.change}
                  </button>
                  <button
                    onClick={handleSave}
                    disabled={processing || pages.length === 0}
                    className="flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-2 text-xs font-semibold text-white shadow-sm hover:bg-emerald-500 disabled:opacity-50"
                  >
                    {processing ? (
                      <>
                        <Loader2 className="h-3.5 w-3.5 animate-spin" />
                        <span>{s.generating}</span>
                      </>
                    ) : (
                      <>
                        <Download className="h-3.5 w-3.5" />
                        <span>{s.save}</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              {error && (
                <div className="mt-4 rounded-xl bg-red-50 p-3 text-xs text-red-600 dark:bg-red-950/50 dark:text-red-400">
                  {error}
                </div>
              )}

              <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
                {pages.map((page, index) => (
                  <div
                    key={page.id}
                    className="group relative flex flex-col items-center justify-between rounded-xl border border-zinc-200 bg-zinc-50 p-3 transition hover:border-emerald-500 dark:border-zinc-800 dark:bg-zinc-950"
                  >
                    <div className="flex h-28 w-full flex-col items-center justify-center rounded-lg border border-dashed border-zinc-300 bg-white dark:border-zinc-700 dark:bg-zinc-900">
                      <FileText className="h-7 w-7 text-zinc-400" />
                      <span className="mt-1 text-xs font-bold text-zinc-700 dark:text-zinc-300">
                        {s.page} {page.label}
                      </span>
                      <span className="text-[10px] text-zinc-400">{s.position} #{index + 1}</span>
                    </div>

                    <div className="mt-3 flex w-full items-center justify-between gap-1 pt-1">
                      <button
                        onClick={() => movePage(index, "up")}
                        disabled={index === 0}
                        title={s.before}
                        className="rounded p-1 text-zinc-500 hover:bg-zinc-200 disabled:opacity-30 dark:hover:bg-zinc-800"
                      >
                        <ArrowUp className="h-3.5 w-3.5" />
                      </button>

                      <button
                        onClick={() => movePage(index, "down")}
                        disabled={index === pages.length - 1}
                        title={s.after}
                        className="rounded p-1 text-zinc-500 hover:bg-zinc-200 disabled:opacity-30 dark:hover:bg-zinc-800"
                      >
                        <ArrowDown className="h-3.5 w-3.5" />
                      </button>

                      <button
                        onClick={() => duplicatePage(index)}
                        title={s.duplicate}
                        className="rounded p-1 text-zinc-500 hover:bg-zinc-200 dark:hover:bg-zinc-800"
                      >
                        <Copy className="h-3.5 w-3.5" />
                      </button>

                      <button
                        onClick={() => removePage(index)}
                        title={s.delete}
                        className="rounded p-1 text-red-500 hover:bg-red-100 dark:hover:bg-red-950/50"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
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
            {s.ready} • {pages.length} {s.included} • {resultSize ? formatBytes(resultSize) : ""}
          </p>

          <div className="mt-6 flex flex-wrap justify-center gap-4">
            <a
              href={downloadUrl}
              download={sanitizeFileName(file?.name.replace(/\.pdf$/i, "-organizzato.pdf") || "documento.pdf")}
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
