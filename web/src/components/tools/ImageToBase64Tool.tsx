"use client";

import React, { useState } from "react";
import { Dropzone } from "./Dropzone";
import { formatBytes } from "@/lib/security-guard";
import { Code, Copy, Check, RefreshCw } from "lucide-react";
import { useLanguage, type Language } from "@/lib/i18n/context";

const STRINGS: Record<Language, Record<string, string>> = {
  it: {
    drop: "Trascina qui l'immagine da convertire in codice Base64 Data URI",
    alt: "Anteprima",
    original: "Originale",
    chars: "caratteri",
    another: "Converti un'altra immagine",
    fullUri: "Data URI completo (data:image/...;base64,...)",
    copied: "Copiato!",
    copyUri: "Copia Data URI",
    htmlTag: "Tag HTML <img>",
    copyHtml: "Copia HTML",
    copyCss: "Copia CSS",
    raw: "Stringa Base64 pura (senza prefisso)",
    copyRaw: "Copia Base64 puro",
  },
  en: {
    drop: "Drop the image here to convert it to a Base64 Data URI",
    alt: "Preview",
    original: "Original",
    chars: "characters",
    another: "Convert another image",
    fullUri: "Full Data URI (data:image/...;base64,...)",
    copied: "Copied!",
    copyUri: "Copy Data URI",
    htmlTag: "HTML <img> tag",
    copyHtml: "Copy HTML",
    copyCss: "Copy CSS",
    raw: "Raw Base64 string (no prefix)",
    copyRaw: "Copy raw Base64",
  },
  es: {
    drop: "Arrastra aquí la imagen para convertirla en un Data URI Base64",
    alt: "Vista previa",
    original: "Original",
    chars: "caracteres",
    another: "Convertir otra imagen",
    fullUri: "Data URI completo (data:image/...;base64,...)",
    copied: "¡Copiado!",
    copyUri: "Copiar Data URI",
    htmlTag: "Etiqueta HTML <img>",
    copyHtml: "Copiar HTML",
    copyCss: "Copiar CSS",
    raw: "Cadena Base64 pura (sin prefijo)",
    copyRaw: "Copiar Base64 puro",
  },
  fr: {
    drop: "Déposez ici l'image à convertir en Data URI Base64",
    alt: "Aperçu",
    original: "Original",
    chars: "caractères",
    another: "Convertir une autre image",
    fullUri: "Data URI complet (data:image/...;base64,...)",
    copied: "Copié !",
    copyUri: "Copier le Data URI",
    htmlTag: "Balise HTML <img>",
    copyHtml: "Copier le HTML",
    copyCss: "Copier le CSS",
    raw: "Chaîne Base64 brute (sans préfixe)",
    copyRaw: "Copier le Base64 brut",
  },
  de: {
    drop: "Bild hierher ziehen, um es in eine Base64-Data-URI umzuwandeln",
    alt: "Vorschau",
    original: "Original",
    chars: "Zeichen",
    another: "Weiteres Bild umwandeln",
    fullUri: "Vollständige Data-URI (data:image/...;base64,...)",
    copied: "Kopiert!",
    copyUri: "Data-URI kopieren",
    htmlTag: "HTML-<img>-Tag",
    copyHtml: "HTML kopieren",
    copyCss: "CSS kopieren",
    raw: "Reiner Base64-String (ohne Präfix)",
    copyRaw: "Reines Base64 kopieren",
  },
  pt: {
    drop: "Arraste aqui a imagem para convertê-la em um Data URI Base64",
    alt: "Prévia",
    original: "Original",
    chars: "caracteres",
    another: "Converter outra imagem",
    fullUri: "Data URI completo (data:image/...;base64,...)",
    copied: "Copiado!",
    copyUri: "Copiar Data URI",
    htmlTag: "Tag HTML <img>",
    copyHtml: "Copiar HTML",
    copyCss: "Copiar CSS",
    raw: "String Base64 pura (sem prefixo)",
    copyRaw: "Copiar Base64 puro",
  },
};

export const ImageToBase64Tool: React.FC = () => {
  const { language } = useLanguage();
  const s = STRINGS[language] ?? STRINGS.en;
  const [file, setFile] = useState<File | null>(null);
  const [dataUri, setDataUri] = useState<string | null>(null);
  const [copiedType, setCopiedType] = useState<string | null>(null);

  const handleFilesSelected = (files: File[]) => {
    if (files.length === 0) return;
    const selected = files[0];
    setFile(selected);

    const reader = new FileReader();
    reader.onload = () => {
      setDataUri(reader.result as string);
    };
    reader.readAsDataURL(selected);
  };

  const copyToClipboard = (text: string, type: string) => {
    navigator.clipboard.writeText(text);
    setCopiedType(type);
    setTimeout(() => setCopiedType(null), 2000);
  };

  const resetAll = () => {
    setFile(null);
    setDataUri(null);
    setCopiedType(null);
  };

  const rawBase64 = dataUri ? dataUri.split(",")[1] || "" : "";
  const htmlTag = dataUri ? `<img src="${dataUri}" alt="${file?.name || "image"}" />` : "";
  const cssBackground = dataUri ? `background-image: url("${dataUri}");` : "";

  return (
    <div className="space-y-6">
      {!dataUri ? (
        <Dropzone
          onFilesSelected={handleFilesSelected}
          accept="image/*"
          helperText={s.drop}
        />
      ) : (
        <div className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-zinc-100 pb-4 dark:border-zinc-800">
            <div className="flex items-center gap-4">
              {/* Thumbnail */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={dataUri}
                alt={s.alt}
                className="h-14 w-14 rounded-lg border border-zinc-200 object-cover dark:border-zinc-700"
              />
              <div>
                <h3 className="font-semibold text-zinc-900 dark:text-white">{file?.name}</h3>
                <p className="text-xs text-zinc-500">
                  {s.original}: {file ? formatBytes(file.size) : ""} • Base64: {formatBytes(dataUri.length)} (
                  {dataUri.length.toLocaleString()} {s.chars})
                </p>
              </div>
            </div>

            <button
              onClick={resetAll}
              className="flex items-center gap-1.5 rounded-lg border border-zinc-200 px-3 py-1.5 text-xs text-zinc-600 hover:bg-zinc-50 dark:border-zinc-700 dark:text-zinc-400 dark:hover:bg-zinc-800"
            >
              <RefreshCw className="h-3.5 w-3.5" />
              <span>{s.another}</span>
            </button>
          </div>

          <div className="mt-6 space-y-5">
            {/* 1. Data URI */}
            <div>
              <div className="flex items-center justify-between pb-1.5">
                <span className="text-xs font-bold text-zinc-800 dark:text-zinc-200">
                  {s.fullUri}
                </span>
                <button
                  onClick={() => copyToClipboard(dataUri, "dataUri")}
                  className="flex items-center gap-1 rounded bg-zinc-100 px-2.5 py-1 text-xs font-semibold text-zinc-700 hover:bg-zinc-200 dark:bg-zinc-800 dark:text-zinc-200 dark:hover:bg-zinc-700"
                >
                  {copiedType === "dataUri" ? <Check className="h-3 w-3 text-emerald-600" /> : <Copy className="h-3 w-3" />}
                  <span>{copiedType === "dataUri" ? s.copied : s.copyUri}</span>
                </button>
              </div>
              <textarea
                readOnly
                value={dataUri}
                rows={3}
                className="w-full rounded-xl border border-zinc-200 bg-zinc-50 p-3 font-mono text-xs text-zinc-700 focus:outline-none dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300"
              />
            </div>

            {/* 2. HTML Tag */}
            <div>
              <div className="flex items-center justify-between pb-1.5">
                <span className="text-xs font-bold text-zinc-800 dark:text-zinc-200">{s.htmlTag}</span>
                <button
                  onClick={() => copyToClipboard(htmlTag, "html")}
                  className="flex items-center gap-1 rounded bg-zinc-100 px-2.5 py-1 text-xs font-semibold text-zinc-700 hover:bg-zinc-200 dark:bg-zinc-800 dark:text-zinc-200 dark:hover:bg-zinc-700"
                >
                  {copiedType === "html" ? <Check className="h-3 w-3 text-emerald-600" /> : <Copy className="h-3 w-3" />}
                  <span>{copiedType === "html" ? s.copied : s.copyHtml}</span>
                </button>
              </div>
              <input
                readOnly
                type="text"
                value={htmlTag}
                className="w-full rounded-xl border border-zinc-200 bg-zinc-50 p-3 font-mono text-xs text-zinc-700 focus:outline-none dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300"
              />
            </div>

            {/* 3. CSS Background */}
            <div>
              <div className="flex items-center justify-between pb-1.5">
                <span className="text-xs font-bold text-zinc-800 dark:text-zinc-200">CSS background-image</span>
                <button
                  onClick={() => copyToClipboard(cssBackground, "css")}
                  className="flex items-center gap-1 rounded bg-zinc-100 px-2.5 py-1 text-xs font-semibold text-zinc-700 hover:bg-zinc-200 dark:bg-zinc-800 dark:text-zinc-200 dark:hover:bg-zinc-700"
                >
                  {copiedType === "css" ? <Check className="h-3 w-3 text-emerald-600" /> : <Copy className="h-3 w-3" />}
                  <span>{copiedType === "css" ? s.copied : s.copyCss}</span>
                </button>
              </div>
              <input
                readOnly
                type="text"
                value={cssBackground}
                className="w-full rounded-xl border border-zinc-200 bg-zinc-50 p-3 font-mono text-xs text-zinc-700 focus:outline-none dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300"
              />
            </div>

            {/* 4. Raw Base64 String */}
            <div>
              <div className="flex items-center justify-between pb-1.5">
                <span className="text-xs font-bold text-zinc-800 dark:text-zinc-200">{s.raw}</span>
                <button
                  onClick={() => copyToClipboard(rawBase64, "raw")}
                  className="flex items-center gap-1 rounded bg-zinc-100 px-2.5 py-1 text-xs font-semibold text-zinc-700 hover:bg-zinc-200 dark:bg-zinc-800 dark:text-zinc-200 dark:hover:bg-zinc-700"
                >
                  {copiedType === "raw" ? <Check className="h-3 w-3 text-emerald-600" /> : <Copy className="h-3 w-3" />}
                  <span>{copiedType === "raw" ? s.copied : s.copyRaw}</span>
                </button>
              </div>
              <textarea
                readOnly
                value={rawBase64}
                rows={3}
                className="w-full rounded-xl border border-zinc-200 bg-zinc-50 p-3 font-mono text-xs text-zinc-700 focus:outline-none dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
