"use client";

import React, { useState } from "react";
import { Dropzone } from "./Dropzone";
import { getPdfMetadata, setPdfMetadata, PdfMetadataInfo } from "@/lib/client-engines/pdf-engine";
import { formatBytes, sanitizeFileName } from "@/lib/security-guard";
import { FileEdit, Trash2, Download, CheckCircle2, Loader2, RefreshCw } from "lucide-react";
import { useLanguage, type Language } from "@/lib/i18n/context";

const STRINGS: Record<Language, Record<string, string>> = {
  it: {
    readErr: "Errore durante la lettura dei metadati PDF.",
    saveErr: "Errore durante il salvataggio dei metadati.",
    drop: "Trascina qui il file PDF di cui visualizzare o modificare i metadati",
    reading: "Lettura dei metadati in corso...",
    pages: "pagine",
    change: "Cambia file",
    title: "Titolo del documento",
    titlePh: "Es. Bilancio d'esercizio 2026",
    author: "Autore",
    authorPh: "Es. Mario Rossi",
    subject: "Oggetto / argomento",
    subjectPh: "Es. Report finanziario trimestrale",
    keywords: "Parole chiave (keywords)",
    keywordsPh: "Es. finanza, bilancio, 2026",
    creator: "Creatore / applicazione (Creator)",
    producer: "Produttore PDF (Producer)",
    wipe: "Rimuovi tutti i metadati (pulizia privacy)",
    saving: "Salvataggio...",
    update: "Aggiorna metadati PDF",
    done: "Metadati aggiornati con successo!",
    finalSize: "Dimensione finale",
    clean: "File pulito in memoria",
    download: "Scarica PDF modificato",
    another: "Modifica un altro PDF",
  },
  en: {
    readErr: "Error while reading the PDF metadata.",
    saveErr: "Error while saving the metadata.",
    drop: "Drop the PDF file here to view or edit its metadata",
    reading: "Reading metadata...",
    pages: "pages",
    change: "Change file",
    title: "Document title",
    titlePh: "E.g. 2026 Annual Report",
    author: "Author",
    authorPh: "E.g. John Smith",
    subject: "Subject / topic",
    subjectPh: "E.g. Quarterly financial report",
    keywords: "Keywords",
    keywordsPh: "E.g. finance, budget, 2026",
    creator: "Creator / application",
    producer: "PDF producer",
    wipe: "Remove all metadata (privacy clean)",
    saving: "Saving...",
    update: "Update PDF metadata",
    done: "Metadata updated successfully!",
    finalSize: "Final size",
    clean: "File cleaned in memory",
    download: "Download edited PDF",
    another: "Edit another PDF",
  },
  es: {
    readErr: "Error al leer los metadatos del PDF.",
    saveErr: "Error al guardar los metadatos.",
    drop: "Arrastra aquí el archivo PDF para ver o editar sus metadatos",
    reading: "Leyendo los metadatos...",
    pages: "páginas",
    change: "Cambiar archivo",
    title: "Título del documento",
    titlePh: "Ej. Informe anual 2026",
    author: "Autor",
    authorPh: "Ej. Carlos García",
    subject: "Asunto / tema",
    subjectPh: "Ej. Informe financiero trimestral",
    keywords: "Palabras clave (keywords)",
    keywordsPh: "Ej. finanzas, balance, 2026",
    creator: "Creador / aplicación (Creator)",
    producer: "Productor PDF (Producer)",
    wipe: "Eliminar todos los metadatos (limpieza de privacidad)",
    saving: "Guardando...",
    update: "Actualizar metadatos del PDF",
    done: "¡Metadatos actualizados con éxito!",
    finalSize: "Tamaño final",
    clean: "Archivo limpiado en memoria",
    download: "Descargar PDF modificado",
    another: "Editar otro PDF",
  },
  fr: {
    readErr: "Erreur lors de la lecture des métadonnées du PDF.",
    saveErr: "Erreur lors de l'enregistrement des métadonnées.",
    drop: "Déposez ici le fichier PDF pour afficher ou modifier ses métadonnées",
    reading: "Lecture des métadonnées...",
    pages: "pages",
    change: "Changer de fichier",
    title: "Titre du document",
    titlePh: "Ex. Rapport annuel 2026",
    author: "Auteur",
    authorPh: "Ex. Pierre Martin",
    subject: "Objet / sujet",
    subjectPh: "Ex. Rapport financier trimestriel",
    keywords: "Mots-clés (keywords)",
    keywordsPh: "Ex. finance, bilan, 2026",
    creator: "Créateur / application (Creator)",
    producer: "Producteur PDF (Producer)",
    wipe: "Supprimer toutes les métadonnées (nettoyage confidentialité)",
    saving: "Enregistrement...",
    update: "Mettre à jour les métadonnées du PDF",
    done: "Métadonnées mises à jour avec succès !",
    finalSize: "Taille finale",
    clean: "Fichier nettoyé en mémoire",
    download: "Télécharger le PDF modifié",
    another: "Modifier un autre PDF",
  },
  de: {
    readErr: "Fehler beim Lesen der PDF-Metadaten.",
    saveErr: "Fehler beim Speichern der Metadaten.",
    drop: "PDF-Datei hierher ziehen, um ihre Metadaten anzuzeigen oder zu bearbeiten",
    reading: "Metadaten werden gelesen...",
    pages: "Seiten",
    change: "Datei ändern",
    title: "Dokumenttitel",
    titlePh: "z. B. Jahresbericht 2026",
    author: "Autor",
    authorPh: "z. B. Lukas Müller",
    subject: "Betreff / Thema",
    subjectPh: "z. B. Quartalsfinanzbericht",
    keywords: "Schlüsselwörter (Keywords)",
    keywordsPh: "z. B. Finanzen, Bilanz, 2026",
    creator: "Ersteller / Anwendung (Creator)",
    producer: "PDF-Produzent (Producer)",
    wipe: "Alle Metadaten entfernen (Datenschutz-Bereinigung)",
    saving: "Wird gespeichert...",
    update: "PDF-Metadaten aktualisieren",
    done: "Metadaten erfolgreich aktualisiert!",
    finalSize: "Endgröße",
    clean: "Datei im Speicher bereinigt",
    download: "Bearbeitetes PDF herunterladen",
    another: "Weiteres PDF bearbeiten",
  },
  pt: {
    readErr: "Erro ao ler os metadados do PDF.",
    saveErr: "Erro ao salvar os metadados.",
    drop: "Arraste aqui o arquivo PDF para ver ou editar seus metadados",
    reading: "Lendo os metadados...",
    pages: "páginas",
    change: "Trocar arquivo",
    title: "Título do documento",
    titlePh: "Ex. Relatório anual 2026",
    author: "Autor",
    authorPh: "Ex. João Silva",
    subject: "Assunto / tema",
    subjectPh: "Ex. Relatório financeiro trimestral",
    keywords: "Palavras-chave (keywords)",
    keywordsPh: "Ex. finanças, balanço, 2026",
    creator: "Criador / aplicativo (Creator)",
    producer: "Produtor do PDF (Producer)",
    wipe: "Remover todos os metadados (limpeza de privacidade)",
    saving: "Salvando...",
    update: "Atualizar metadados do PDF",
    done: "Metadados atualizados com sucesso!",
    finalSize: "Tamanho final",
    clean: "Arquivo limpo na memória",
    download: "Baixar PDF modificado",
    another: "Editar outro PDF",
  },
};

export const PdfMetadataTool: React.FC = () => {
  const { language } = useLanguage();
  const s = STRINGS[language] ?? STRINGS.en;
  const [file, setFile] = useState<File | null>(null);
  const [metadata, setMetadata] = useState<PdfMetadataInfo | null>(null);
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [subject, setSubject] = useState("");
  const [keywords, setKeywords] = useState("");
  const [creator, setCreator] = useState("");
  const [producer, setProducer] = useState("");

  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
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
      const meta = await getPdfMetadata(selected);
      setMetadata(meta);
      setTitle(meta.title || "");
      setAuthor(meta.author || "");
      setSubject(meta.subject || "");
      setKeywords(meta.keywords ? meta.keywords.join(", ") : "");
      setCreator(meta.creator || "");
      setProducer(meta.producer || "");
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : s.readErr;
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async (wipe: boolean = false) => {
    if (!file) return;

    try {
      setSaving(true);
      setError(null);

      const payload = wipe
        ? { title: "", author: "", subject: "", keywords: "", creator: "", producer: "" }
        : { title, author, subject, keywords, creator, producer };

      const modifiedBytes = await setPdfMetadata(file, payload);
      const blob = new Blob([modifiedBytes.buffer as ArrayBuffer], { type: "application/pdf" });
      const url = URL.createObjectURL(blob);

      setDownloadUrl(url);
      setResultSize(blob.size);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : s.saveErr;
      setError(msg);
    } finally {
      setSaving(false);
    }
  };

  const resetAll = () => {
    if (downloadUrl) URL.revokeObjectURL(downloadUrl);
    setFile(null);
    setMetadata(null);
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
              <p className="mt-4 font-semibold text-zinc-900 dark:text-white">{s.reading}</p>
            </div>
          ) : (
            <div className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
              <div className="flex items-center justify-between border-b border-zinc-100 pb-4 dark:border-zinc-800">
                <div>
                  <h3 className="font-semibold text-zinc-900 dark:text-white">{file.name}</h3>
                  <p className="text-xs text-zinc-500">
                    {formatBytes(file.size)} • {metadata?.pageCount} {s.pages}
                  </p>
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
                    {s.title}
                  </label>
                  <input
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder={s.titlePh}
                    className="mt-2 w-full rounded-xl border border-zinc-200 bg-zinc-50 p-3 text-sm text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-white"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                    {s.author}
                  </label>
                  <input
                    type="text"
                    value={author}
                    onChange={(e) => setAuthor(e.target.value)}
                    placeholder={s.authorPh}
                    className="mt-2 w-full rounded-xl border border-zinc-200 bg-zinc-50 p-3 text-sm text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-white"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                    {s.subject}
                  </label>
                  <input
                    type="text"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder={s.subjectPh}
                    className="mt-2 w-full rounded-xl border border-zinc-200 bg-zinc-50 p-3 text-sm text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-white"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                    {s.keywords}
                  </label>
                  <input
                    type="text"
                    value={keywords}
                    onChange={(e) => setKeywords(e.target.value)}
                    placeholder={s.keywordsPh}
                    className="mt-2 w-full rounded-xl border border-zinc-200 bg-zinc-50 p-3 text-sm text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-white"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                    {s.creator}
                  </label>
                  <input
                    type="text"
                    value={creator}
                    onChange={(e) => setCreator(e.target.value)}
                    placeholder="Es. FileOmniTool"
                    className="mt-2 w-full rounded-xl border border-zinc-200 bg-zinc-50 p-3 text-sm text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-white"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                    {s.producer}
                  </label>
                  <input
                    type="text"
                    value={producer}
                    onChange={(e) => setProducer(e.target.value)}
                    placeholder="Es. pdf-lib client engine"
                    className="mt-2 w-full rounded-xl border border-zinc-200 bg-zinc-50 p-3 text-sm text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-white"
                  />
                </div>
              </div>

              {error && (
                <div className="mt-4 rounded-xl bg-red-50 p-3 text-xs text-red-600 dark:bg-red-950/50 dark:text-red-400">
                  {error}
                </div>
              )}

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => handleSave(true)}
                  disabled={saving}
                  className="flex items-center gap-2 rounded-xl border border-rose-200 bg-rose-50 px-4 py-2.5 text-xs font-semibold text-rose-700 hover:bg-rose-100 dark:border-rose-900/50 dark:bg-rose-950/30 dark:text-rose-400"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  <span>{s.wipe}</span>
                </button>

                <button
                  onClick={() => handleSave(false)}
                  disabled={saving}
                  className="flex items-center gap-2 rounded-xl bg-emerald-600 px-6 py-2.5 font-semibold text-white shadow-sm hover:bg-emerald-500 disabled:opacity-50 text-sm"
                >
                  {saving ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      <span>{s.saving}</span>
                    </>
                  ) : (
                    <>
                      <FileEdit className="h-4 w-4" />
                      <span>{s.update}</span>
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
            {s.finalSize}: {resultSize ? formatBytes(resultSize) : ""} • {s.clean}
          </p>

          <div className="mt-6 flex flex-wrap justify-center gap-4">
            <a
              href={downloadUrl}
              download={sanitizeFileName(file?.name.replace(/\.pdf$/i, "-meta.pdf") || "documento.pdf")}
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
