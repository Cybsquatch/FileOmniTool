"use client";

import React, { useState } from "react";
import { formatBytes, sanitizeFileName } from "@/lib/security-guard";
import { AdBanner } from "../ads/AdBanner";
import { Binary, Copy, Check, Download, ArrowRightLeft, FileUp, Type } from "lucide-react";
import { useLanguage, type Language } from "@/lib/i18n/context";

const STRINGS: Record<Language, Record<string, string>> = {
  it: {
    readErr: "Errore durante la lettura del file.",
    pasteFirst: "Incolla prima una stringa Base64 valida.",
    invalid: "La stringa Base64 inserita non è valida o è corrotta.",
    toFile: "Base64 → scarica file",
    select: "Seleziona qualsiasi file o immagine da convertire in Base64:",
    generated: "Stringa Base64 generata",
    chars: "caratteri",
    copied: "Copiato!",
    copy: "Copia stringa Base64",
    pasteLabel: "Incolla la stringa Base64 (con o senza prefisso \"data:...\"):",
    placeholder: "Incolla qui la stringa Base64...",
    decode: "Decodifica e scarica file",
  },
  en: {
    readErr: "Error while reading the file.",
    pasteFirst: "Paste a valid Base64 string first.",
    invalid: "The Base64 string entered is invalid or corrupted.",
    toFile: "Base64 → download file",
    select: "Select any file or image to convert to Base64:",
    generated: "Generated Base64 string",
    chars: "characters",
    copied: "Copied!",
    copy: "Copy Base64 string",
    pasteLabel: "Paste the Base64 string (with or without the \"data:...\" prefix):",
    placeholder: "Paste the Base64 string here...",
    decode: "Decode and download file",
  },
  es: {
    readErr: "Error al leer el archivo.",
    pasteFirst: "Primero pega una cadena Base64 válida.",
    invalid: "La cadena Base64 introducida no es válida o está dañada.",
    toFile: "Base64 → descargar archivo",
    select: "Selecciona cualquier archivo o imagen para convertir a Base64:",
    generated: "Cadena Base64 generada",
    chars: "caracteres",
    copied: "¡Copiado!",
    copy: "Copiar cadena Base64",
    pasteLabel: "Pega la cadena Base64 (con o sin el prefijo \"data:...\"):",
    placeholder: "Pega aquí la cadena Base64...",
    decode: "Decodificar y descargar archivo",
  },
  fr: {
    readErr: "Erreur lors de la lecture du fichier.",
    pasteFirst: "Collez d'abord une chaîne Base64 valide.",
    invalid: "La chaîne Base64 saisie n'est pas valide ou est corrompue.",
    toFile: "Base64 → télécharger le fichier",
    select: "Sélectionnez n'importe quel fichier ou image à convertir en Base64 :",
    generated: "Chaîne Base64 générée",
    chars: "caractères",
    copied: "Copié !",
    copy: "Copier la chaîne Base64",
    pasteLabel: "Collez la chaîne Base64 (avec ou sans le préfixe \"data:...\") :",
    placeholder: "Collez ici la chaîne Base64...",
    decode: "Décoder et télécharger le fichier",
  },
  de: {
    readErr: "Fehler beim Lesen der Datei.",
    pasteFirst: "Füge zuerst eine gültige Base64-Zeichenkette ein.",
    invalid: "Die eingegebene Base64-Zeichenkette ist ungültig oder beschädigt.",
    toFile: "Base64 → Datei herunterladen",
    select: "Wähle eine beliebige Datei oder ein Bild zur Umwandlung in Base64:",
    generated: "Erzeugte Base64-Zeichenkette",
    chars: "Zeichen",
    copied: "Kopiert!",
    copy: "Base64-Zeichenkette kopieren",
    pasteLabel: "Base64-Zeichenkette einfügen (mit oder ohne Präfix \"data:...\"):",
    placeholder: "Base64-Zeichenkette hier einfügen...",
    decode: "Dekodieren und Datei herunterladen",
  },
  pt: {
    readErr: "Erro ao ler o arquivo.",
    pasteFirst: "Cole primeiro uma string Base64 válida.",
    invalid: "A string Base64 inserida é inválida ou está corrompida.",
    toFile: "Base64 → baixar arquivo",
    select: "Selecione qualquer arquivo ou imagem para converter em Base64:",
    generated: "String Base64 gerada",
    chars: "caracteres",
    copied: "Copiado!",
    copy: "Copiar string Base64",
    pasteLabel: "Cole a string Base64 (com ou sem o prefixo \"data:...\"):",
    placeholder: "Cole aqui a string Base64...",
    decode: "Decodificar e baixar arquivo",
  },
};

export const Base64Tool: React.FC = () => {
  const { language } = useLanguage();
  const s = STRINGS[language] ?? STRINGS.en;
  const [mode, setMode] = useState<"encode" | "decode">("encode");
  const [base64Output, setBase64Output] = useState("");
  const [inputBase64, setInputBase64] = useState("");
  const [fileName, setFileName] = useState("");
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setError(null);
    setFileName(file.name);

    const reader = new FileReader();
    reader.onload = () => {
      setBase64Output(reader.result as string);
    };
    reader.onerror = () => {
      setError(s.readErr);
    };
    reader.readAsDataURL(file);
  };

  const copyToClipboard = () => {
    if (!base64Output) return;
    navigator.clipboard.writeText(base64Output);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const decodeAndDownload = () => {
    if (!inputBase64.trim()) {
      setError(s.pasteFirst);
      return;
    }

    try {
      setError(null);
      let base64Data = inputBase64.trim();
      let mimeType = "application/octet-stream";

      if (base64Data.startsWith("data:")) {
        const parts = base64Data.split(",");
        const mimeMatch = parts[0].match(/:(.*?);/);
        if (mimeMatch) mimeType = mimeMatch[1];
        base64Data = parts[1];
      }

      const byteCharacters = atob(base64Data);
      const byteNumbers = new Array(byteCharacters.length);
      for (let i = 0; i < byteCharacters.length; i++) {
        byteNumbers[i] = byteCharacters.charCodeAt(i);
      }
      const byteArray = new Uint8Array(byteNumbers);
      const blob = new Blob([byteArray], { type: mimeType });
      const url = URL.createObjectURL(blob);

      const ext = mimeType.split("/")[1]?.replace("+xml", "") || "bin";
      const a = document.createElement("a");
      a.href = url;
      a.download = `file_decodificato.${ext}`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    } catch {
      setError(s.invalid);
    }
  };

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
        <div className="flex border-b border-zinc-100 pb-4 dark:border-zinc-800">
          <div className="flex gap-2">
            <button
              onClick={() => { setMode("encode"); setError(null); }}
              className={`flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-semibold transition ${
                mode === "encode"
                  ? "bg-indigo-50 text-indigo-600 dark:bg-indigo-950/60 dark:text-indigo-400"
                  : "text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white"
              }`}
            >
              <FileUp className="h-3.5 w-3.5" />
              <span>File &rarr; Base64 Data URI</span>
            </button>
            <button
              onClick={() => { setMode("decode"); setError(null); }}
              className={`flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-semibold transition ${
                mode === "decode"
                  ? "bg-indigo-50 text-indigo-600 dark:bg-indigo-950/60 dark:text-indigo-400"
                  : "text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white"
              }`}
            >
              <Binary className="h-3.5 w-3.5" />
              <span>{s.toFile}</span>
            </button>
          </div>
        </div>

        {mode === "encode" ? (
          <div className="mt-5 space-y-4">
            <div>
              <label className="text-xs font-semibold text-zinc-700 dark:text-zinc-300">
                {s.select}
              </label>
              <input
                type="file"
                onChange={handleFileUpload}
                className="mt-2 block w-full text-xs text-zinc-500 file:mr-3 file:rounded-xl file:border-0 file:bg-indigo-600 file:px-4 file:py-2 file:text-xs file:font-semibold file:text-white hover:file:bg-indigo-700"
              />
            </div>

            {base64Output && (
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-zinc-700 dark:text-zinc-300">
                    {s.generated} ({base64Output.length.toLocaleString()} {s.chars}):
                  </span>
                  <button
                    onClick={copyToClipboard}
                    className="flex items-center gap-1 text-xs font-bold text-indigo-600 hover:underline dark:text-indigo-400"
                  >
                    {copied ? <Check className="h-3.5 w-3.5 text-emerald-600" /> : <Copy className="h-3.5 w-3.5" />}
                    <span>{copied ? s.copied : s.copy}</span>
                  </button>
                </div>

                <textarea
                  rows={8}
                  readOnly
                  value={base64Output}
                  className="w-full font-mono rounded-xl border border-zinc-200 bg-zinc-50 p-3 text-xs text-zinc-800 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-200"
                />
              </div>
            )}
          </div>
        ) : (
          <div className="mt-5 space-y-4">
            <div>
              <label className="text-xs font-semibold text-zinc-700 dark:text-zinc-300">
                {s.pasteLabel}
              </label>
              <textarea
                rows={8}
                value={inputBase64}
                onChange={(e) => setInputBase64(e.target.value)}
                placeholder={s.placeholder}
                className="mt-2 w-full font-mono rounded-xl border border-zinc-300 bg-zinc-50 p-3 text-xs text-zinc-900 focus:border-indigo-500 focus:bg-white focus:outline-none dark:border-zinc-700 dark:bg-zinc-800 dark:text-white"
              />
            </div>

            <div className="flex justify-end">
              <button
                onClick={decodeAndDownload}
                className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-6 py-2.5 text-sm font-semibold text-white shadow-md hover:bg-indigo-700 active:scale-95"
              >
                <Download className="h-4 w-4" />
                <span>{s.decode}</span>
              </button>
            </div>
          </div>
        )}

        {error && (
          <div className="mt-4 rounded-xl bg-red-50 p-3 text-xs text-red-700 dark:bg-red-950/40 dark:text-red-300">
            {error}
          </div>
        )}
      </div>

      <AdBanner slot="action-card" />
    </div>
  );
};
