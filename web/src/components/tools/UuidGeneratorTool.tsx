"use client";

import React, { useState, useEffect, useCallback } from "react";
import { AdBanner } from "../ads/AdBanner";
import { Fingerprint, Copy, Check, Download, RefreshCw } from "lucide-react";
import { useLanguage, type Language } from "@/lib/i18n/context";

const STRINGS: Record<Language, Record<string, string>> = {
  it: {
    generated: "UUID v4 generati (standard RFC 4122)",
    regen: "Rigenera",
    copied: "Copiati!",
    copyAll: "Copia tutti",
    download: "Scarica .TXT",
    qty: "Quantità:",
    upper: "MAIUSCOLO",
    noDash: "Rimuovi trattini (-)",
    quotes: "Racchiudi tra virgolette (\"...\")",
  },
  en: {
    generated: "UUID v4 generated (RFC 4122 standard)",
    regen: "Regenerate",
    copied: "Copied!",
    copyAll: "Copy all",
    download: "Download .TXT",
    qty: "Quantity:",
    upper: "UPPERCASE",
    noDash: "Remove hyphens (-)",
    quotes: "Wrap in quotes (\"...\")",
  },
  es: {
    generated: "UUID v4 generados (estándar RFC 4122)",
    regen: "Regenerar",
    copied: "¡Copiados!",
    copyAll: "Copiar todos",
    download: "Descargar .TXT",
    qty: "Cantidad:",
    upper: "MAYÚSCULAS",
    noDash: "Quitar guiones (-)",
    quotes: "Entre comillas (\"...\")",
  },
  fr: {
    generated: "UUID v4 générés (norme RFC 4122)",
    regen: "Régénérer",
    copied: "Copiés !",
    copyAll: "Tout copier",
    download: "Télécharger .TXT",
    qty: "Quantité :",
    upper: "MAJUSCULES",
    noDash: "Supprimer les tirets (-)",
    quotes: "Entourer de guillemets (\"...\")",
  },
  de: {
    generated: "UUID v4 erzeugt (Standard RFC 4122)",
    regen: "Neu erzeugen",
    copied: "Kopiert!",
    copyAll: "Alle kopieren",
    download: ".TXT herunterladen",
    qty: "Anzahl:",
    upper: "GROSSBUCHSTABEN",
    noDash: "Bindestriche entfernen (-)",
    quotes: "In Anführungszeichen setzen (\"...\")",
  },
  pt: {
    generated: "UUID v4 gerados (padrão RFC 4122)",
    regen: "Gerar novamente",
    copied: "Copiados!",
    copyAll: "Copiar todos",
    download: "Baixar .TXT",
    qty: "Quantidade:",
    upper: "MAIÚSCULAS",
    noDash: "Remover hífens (-)",
    quotes: "Entre aspas (\"...\")",
  },
};

export const UuidGeneratorTool: React.FC = () => {
  const { language } = useLanguage();
  const s = STRINGS[language] ?? STRINGS.en;
  const [quantity, setQuantity] = useState(5);
  const [uppercase, setUppercase] = useState(false);
  const [noHyphens, setNoHyphens] = useState(false);
  const [wrapQuotes, setWrapQuotes] = useState(false);
  const [uuids, setUuids] = useState<string[]>([]);
  const [copied, setCopied] = useState(false);

  const generateUuids = useCallback(() => {
    const list: string[] = [];
    for (let i = 0; i < quantity; i++) {
      let id = window.crypto.randomUUID ? window.crypto.randomUUID() : "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (c) => {
        const r = (Math.random() * 16) | 0;
        const v = c === "x" ? r : (r & 0x3) | 0x8;
        return v.toString(16);
      });

      if (noHyphens) {
        id = id.replace(/-/g, "");
      }
      if (uppercase) {
        id = id.toUpperCase();
      }
      if (wrapQuotes) {
        id = `"${id}"`;
      }
      list.push(id);
    }
    setUuids(list);
  }, [quantity, uppercase, noHyphens, wrapQuotes]);

  useEffect(() => {
    generateUuids();
  }, [generateUuids]);

  const copyAll = () => {
    navigator.clipboard.writeText(uuids.join("\n"));
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const downloadText = () => {
    const blob = new Blob([uuids.join("\n")], { type: "text/plain;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `uuid_v4_batch_${quantity}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-zinc-100 pb-4 dark:border-zinc-800">
          <div className="flex items-center gap-2">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-100 text-blue-600 dark:bg-blue-950 dark:text-blue-400">
              <Fingerprint className="h-4 w-4" />
            </span>
            <span className="text-xs font-semibold text-zinc-500 dark:text-zinc-400">
              {quantity} {s.generated}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={generateUuids}
              className="flex items-center gap-1 rounded-xl border border-zinc-200 px-3 py-1.5 text-xs font-semibold text-zinc-600 hover:bg-zinc-50 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-800"
            >
              <RefreshCw className="h-3.5 w-3.5 text-zinc-400" />
              <span>{s.regen}</span>
            </button>
            <button
              onClick={copyAll}
              className="flex items-center gap-1 rounded-xl border border-zinc-200 px-3 py-1.5 text-xs font-semibold text-zinc-700 hover:bg-zinc-50 dark:border-zinc-700 dark:text-zinc-200 dark:hover:bg-zinc-800"
            >
              {copied ? <Check className="h-3.5 w-3.5 text-emerald-600" /> : <Copy className="h-3.5 w-3.5" />}
              <span>{copied ? s.copied : s.copyAll}</span>
            </button>
            <button
              onClick={downloadText}
              className="flex items-center gap-1 rounded-xl bg-blue-600 px-3.5 py-1.5 text-xs font-bold text-white shadow-sm hover:bg-blue-700 active:scale-95"
            >
              <Download className="h-3.5 w-3.5" />
              <span>{s.download}</span>
            </button>
          </div>
        </div>

        {/* Configuration Options */}
        <div className="mt-4 flex flex-wrap items-center gap-4 rounded-xl bg-zinc-50 p-3 text-xs dark:bg-zinc-800/60">
          <div className="flex items-center gap-2">
            <label className="font-semibold text-zinc-700 dark:text-zinc-300">{s.qty}</label>
            <input
              type="number"
              min={1}
              max={1000}
              value={quantity}
              onChange={(e) => setQuantity(Math.max(1, Math.min(1000, parseInt(e.target.value) || 1)))}
              className="w-20 rounded-lg border border-zinc-300 bg-white p-1 text-center font-bold text-zinc-800 dark:border-zinc-700 dark:bg-zinc-900 dark:text-white"
            />
          </div>

          <label className="flex cursor-pointer items-center gap-1.5 text-zinc-600 dark:text-zinc-300">
            <input
              type="checkbox"
              checked={uppercase}
              onChange={(e) => setUppercase(e.target.checked)}
              className="rounded text-blue-600"
            />
            <span>{s.upper}</span>
          </label>

          <label className="flex cursor-pointer items-center gap-1.5 text-zinc-600 dark:text-zinc-300">
            <input
              type="checkbox"
              checked={noHyphens}
              onChange={(e) => setNoHyphens(e.target.checked)}
              className="rounded text-blue-600"
            />
            <span>{s.noDash}</span>
          </label>

          <label className="flex cursor-pointer items-center gap-1.5 text-zinc-600 dark:text-zinc-300">
            <input
              type="checkbox"
              checked={wrapQuotes}
              onChange={(e) => setWrapQuotes(e.target.checked)}
              className="rounded text-blue-600"
            />
            <span>{s.quotes}</span>
          </label>
        </div>

        {/* UUID List Display */}
        <div className="mt-4">
          <textarea
            rows={Math.min(12, Math.max(5, quantity))}
            readOnly
            value={uuids.join("\n")}
            className="w-full font-mono text-xs rounded-xl border border-zinc-200 bg-zinc-50 p-4 text-zinc-800 focus:outline-none dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-200"
          />
        </div>
      </div>

      <AdBanner slot="action-card" />
    </div>
  );
};
