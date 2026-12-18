"use client";

import React, { useState } from "react";
import { Dropzone } from "./Dropzone";
import { AdBanner } from "../ads/AdBanner";
import { useLanguage, type Language } from "@/lib/i18n/context";
import { formatBytes } from "@/lib/security-guard";
import { AlertCircle, Check, Copy, Download, Loader2, RefreshCw, ScanLine, ShieldCheck, Trash2 } from "lucide-react";
import type { OcrLang } from "@/lib/client-engines/ocr-engine";

const OCR_LANGS: { id: OcrLang; label: string }[] = [
  { id: "ita", label: "Italiano" },
  { id: "eng", label: "English" },
  { id: "spa", label: "Español" },
  { id: "fra", label: "Français" },
  { id: "deu", label: "Deutsch" },
  { id: "por", label: "Português" },
];
const DEFAULT_LANG: Record<Language, OcrLang> = { it: "ita", en: "eng", es: "spa", fr: "fra", de: "deu", pt: "por" };
const MAX_PDF_PAGES = 30;

const STRINGS: Record<Language, Record<string, string>> = {
  it: {
    drop: "Trascina qui foto, screenshot o PDF scansionati (JPG, PNG, WebP, PDF)", privacy: "Il testo viene riconosciuto nel browser: foto e documenti non lasciano il dispositivo.",
    lang: "Lingua del testo (anche più di una)", start: "Estrai il testo", loading: "Preparazione...", reading: "Lettura del testo: {p}%", copy: "Copia", copied: "Copiato", download: "Scarica TXT", again: "Nuova immagine",
    result: "Testo riconosciuto", conf: "Affidabilità stimata", low: "Affidabilità bassa: prova una foto più nitida, dritta e ben illuminata.", empty: "Nessun testo trovato.", error: "Impossibile leggere il file.",
    note: "Rileggi sempre nomi, numeri e importi: il riconoscimento può sbagliare. La scrittura a mano non è supportata bene.", pages: "Il PDF ha più di 30 pagine: sono state lette le prime 30.",
  },
  en: {
    drop: "Drop photos, screenshots or scanned PDFs (JPG, PNG, WebP, PDF)", privacy: "Text is recognised in your browser: photos and documents never leave your device.",
    lang: "Language of the text (you can pick several)", start: "Extract text", loading: "Getting ready...", reading: "Reading text: {p}%", copy: "Copy", copied: "Copied", download: "Download TXT", again: "New image",
    result: "Recognised text", conf: "Estimated confidence", low: "Low confidence: try a sharper, straight and well-lit photo.", empty: "No text found.", error: "The file can't be read.",
    note: "Always double-check names, numbers and amounts: recognition can make mistakes. Handwriting isn't well supported.", pages: "The PDF has more than 30 pages: the first 30 were read.",
  },
  es: {
    drop: "Arrastra fotos, capturas o PDF escaneados (JPG, PNG, WebP, PDF)", privacy: "El texto se reconoce en el navegador: fotos y documentos no salen de tu dispositivo.",
    lang: "Idioma del texto (puedes elegir varios)", start: "Extraer texto", loading: "Preparando...", reading: "Leyendo el texto: {p}%", copy: "Copiar", copied: "Copiado", download: "Descargar TXT", again: "Nueva imagen",
    result: "Texto reconocido", conf: "Fiabilidad estimada", low: "Fiabilidad baja: prueba con una foto más nítida, recta y bien iluminada.", empty: "No se ha encontrado texto.", error: "No se puede leer el archivo.",
    note: "Revisa siempre nombres, números e importes: el reconocimiento puede fallar. La escritura a mano no funciona bien.", pages: "El PDF tiene más de 30 páginas: se han leído las 30 primeras.",
  },
  fr: {
    drop: "Déposez photos, captures ou PDF scannés (JPG, PNG, WebP, PDF)", privacy: "Le texte est reconnu dans le navigateur : photos et documents ne quittent pas votre appareil.",
    lang: "Langue du texte (plusieurs choix possibles)", start: "Extraire le texte", loading: "Préparation...", reading: "Lecture du texte : {p} %", copy: "Copier", copied: "Copié", download: "Télécharger en TXT", again: "Nouvelle image",
    result: "Texte reconnu", conf: "Fiabilité estimée", low: "Fiabilité faible : essayez une photo plus nette, droite et bien éclairée.", empty: "Aucun texte trouvé.", error: "Impossible de lire le fichier.",
    note: "Relisez toujours noms, chiffres et montants : la reconnaissance peut se tromper. L'écriture manuscrite est mal prise en charge.", pages: "Le PDF dépasse 30 pages : seules les 30 premières ont été lues.",
  },
  de: {
    drop: "Fotos, Screenshots oder gescannte PDFs ablegen (JPG, PNG, WebP, PDF)", privacy: "Der Text wird im Browser erkannt: Fotos und Dokumente verlassen Ihr Gerät nicht.",
    lang: "Sprache des Textes (mehrere möglich)", start: "Text extrahieren", loading: "Wird vorbereitet...", reading: "Text wird gelesen: {p} %", copy: "Kopieren", copied: "Kopiert", download: "TXT herunterladen", again: "Neues Bild",
    result: "Erkannter Text", conf: "Geschätzte Zuverlässigkeit", low: "Geringe Zuverlässigkeit: Versuchen Sie ein schärferes, gerades und gut beleuchtetes Foto.", empty: "Kein Text gefunden.", error: "Die Datei kann nicht gelesen werden.",
    note: "Prüfen Sie Namen, Zahlen und Beträge immer nach: Die Erkennung kann Fehler machen. Handschrift wird schlecht unterstützt.", pages: "Das PDF hat mehr als 30 Seiten: Die ersten 30 wurden gelesen.",
  },
  pt: {
    drop: "Arraste fotos, prints ou PDFs digitalizados (JPG, PNG, WebP, PDF)", privacy: "O texto é reconhecido no navegador: fotos e documentos não saem do seu dispositivo.",
    lang: "Idioma do texto (pode escolher vários)", start: "Extrair texto", loading: "Preparando...", reading: "Lendo o texto: {p}%", copy: "Copiar", copied: "Copiado", download: "Baixar TXT", again: "Nova imagem",
    result: "Texto reconhecido", conf: "Confiabilidade estimada", low: "Confiabilidade baixa: tente uma foto mais nítida, reta e bem iluminada.", empty: "Nenhum texto encontrado.", error: "Não foi possível ler o arquivo.",
    note: "Confira sempre nomes, números e valores: o reconhecimento pode errar. Escrita à mão não funciona bem.", pages: "O PDF tem mais de 30 páginas: foram lidas as 30 primeiras.",
  },
};

export const ImageToTextTool: React.FC = () => {
  const { language } = useLanguage();
  const s = STRINGS[language] ?? STRINGS.en;
  const [files, setFiles] = useState<File[]>([]);
  const [langs, setLangs] = useState<OcrLang[]>([DEFAULT_LANG[language] ?? "eng"]);
  const [busy, setBusy] = useState(false);
  const [progress, setProgress] = useState<number | null>(null);
  const [text, setText] = useState<string | null>(null);
  const [confidence, setConfidence] = useState(0);
  const [truncated, setTruncated] = useState(false);
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState("");

  const run = async () => {
    setBusy(true);
    setError("");
    setProgress(null);
    setTruncated(false);
    try {
      const images: Blob[] = [];
      for (const f of files) {
        if (!/\.pdf$/i.test(f.name)) {
          images.push(f);
          continue;
        }
        const pdf = await import("@/lib/client-engines/pdf-render-engine");
        const doc = await pdf.openPdf(f);
        if (doc.numPages > MAX_PDF_PAGES) setTruncated(true);
        for (let p = 1; p <= Math.min(doc.numPages, MAX_PDF_PAGES); p++) {
          images.push((await pdf.renderPage(doc, p, { dpi: 200, format: "image/jpeg", quality: 0.92 })).blob);
        }
        await doc.destroy();
      }
      const { recognizeImages } = await import("@/lib/client-engines/ocr-engine");
      const r = await recognizeImages(images, langs, setProgress);
      setText(r.texts.filter(Boolean).join("\n\n"));
      setConfidence(r.confidence);
    } catch (err) {
      console.error(err);
      setError(s.error);
    } finally {
      setBusy(false);
    }
  };

  const reset = () => {
    setFiles([]);
    setText(null);
    setError("");
  };

  const download = () => {
    const url = URL.createObjectURL(new Blob([text ?? ""], { type: "text/plain;charset=utf-8" }));
    const a = document.createElement("a");
    a.href = url;
    a.download = `${files[0]?.name.replace(/\.[a-z0-9]+$/i, "") || "text"}.txt`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 10000);
  };

  const ghost = "inline-flex items-center gap-1.5 rounded-xl border border-zinc-300 bg-white px-4 py-2.5 text-xs font-semibold text-zinc-700 hover:bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-200";

  return (
    <div className="space-y-6">
      <div className="flex items-start gap-2.5 rounded-xl border border-emerald-200 bg-emerald-50/60 p-3 text-xs text-emerald-800 dark:border-emerald-900/60 dark:bg-emerald-950/30 dark:text-emerald-300">
        <ShieldCheck className="h-4 w-4 shrink-0" /> <span>{s.privacy}</span>
      </div>
      {text === null && !busy && (
        <Dropzone accept="image/jpeg,image/png,image/webp,image/bmp,.pdf,application/pdf" multiple maxSizeMB={100} onFilesSelected={(f) => setFiles((prev) => [...prev, ...f])} helperText={s.drop} />
      )}
      {error && (
        <div role="alert" className="flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 p-3 text-xs text-red-700 dark:border-red-900/60 dark:bg-red-950/30 dark:text-red-300">
          <AlertCircle className="h-4 w-4 shrink-0" /> <span>{error}</span>
        </div>
      )}
      {files.length > 0 && text === null && (
        <div className="space-y-5 rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
          <ul className="max-h-40 divide-y divide-zinc-100 overflow-y-auto text-xs dark:divide-zinc-800">
            {files.map((f, i) => (
              <li key={i} className="flex items-center justify-between gap-2 py-2">
                <span className="truncate text-zinc-800 dark:text-zinc-200">
                  {f.name} <span className="text-zinc-400">({formatBytes(f.size)})</span>
                </span>
                <button disabled={busy} onClick={() => setFiles((p) => p.filter((_, j) => j !== i))} aria-label={`✕ ${f.name}`} className="p-1 text-zinc-400 hover:text-red-600">
                  <Trash2 className="h-4 w-4" />
                </button>
              </li>
            ))}
          </ul>
          <div>
            <div className="text-xs font-semibold text-zinc-700 dark:text-zinc-300">{s.lang}</div>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {OCR_LANGS.map((l) => {
                const on = langs.includes(l.id);
                return (
                  <button
                    key={l.id}
                    aria-pressed={on}
                    disabled={busy}
                    onClick={() => setLangs((p) => (on ? (p.length > 1 ? p.filter((x) => x !== l.id) : p) : [...p, l.id]))}
                    className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${on ? "bg-emerald-600 text-white" : "border border-zinc-200 text-zinc-600 hover:bg-zinc-100 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-800"}`}
                  >
                    {l.label}
                  </button>
                );
              })}
            </div>
          </div>
          <button onClick={run} disabled={busy} className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-700 disabled:opacity-70">
            {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : <ScanLine className="h-4 w-4" />}
            {busy ? (progress === null ? s.loading : s.reading.replace("{p}", String(Math.round(progress * 100)))) : s.start}
          </button>
        </div>
      )}
      {text !== null && (
        <div className="space-y-4 rounded-2xl border border-emerald-200 bg-emerald-50/40 p-5 dark:border-emerald-900/60 dark:bg-emerald-950/20">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <label htmlFor="ocr-text" className="font-bold text-zinc-900 dark:text-white">{s.result}</label>
            {text && <span className="text-xs text-zinc-500">{s.conf}: {confidence}%</span>}
          </div>
          {text ? (
            <textarea id="ocr-text" value={text} onChange={(e) => setText(e.target.value)} rows={14} className="w-full rounded-xl border border-zinc-200 bg-white p-3 text-sm dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100" />
          ) : (
            <p className="text-sm text-zinc-600 dark:text-zinc-400">{s.empty}</p>
          )}
          {(confidence < 65 || !text) && <p className="text-xs text-amber-700 dark:text-amber-400">{s.low}</p>}
          {truncated && <p className="text-xs text-amber-700 dark:text-amber-400">{s.pages}</p>}
          <p className="text-xs text-zinc-500">{s.note}</p>
          <div className="flex flex-wrap gap-2">
            {text && (
              <>
                <button
                  onClick={async () => {
                    await navigator.clipboard.writeText(text);
                    setCopied(true);
                    setTimeout(() => setCopied(false), 1500);
                  }}
                  className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-emerald-700"
                >
                  {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />} {copied ? s.copied : s.copy}
                </button>
                <button data-action="download" onClick={download} className={ghost}>
                  <Download className="h-3.5 w-3.5" /> {s.download}
                </button>
              </>
            )}
            <button onClick={reset} className={ghost}>
              <RefreshCw className="h-3.5 w-3.5" /> {s.again}
            </button>
          </div>
          <AdBanner slot="action-card" />
        </div>
      )}
    </div>
  );
};
