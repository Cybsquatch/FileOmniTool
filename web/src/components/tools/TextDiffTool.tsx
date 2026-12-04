"use client";

import React, { useState } from "react";
import { computeLineDiff, DiffResult } from "@/lib/client-engines/diff-engine";
import { AdBanner } from "../ads/AdBanner";
import { GitCompare, Copy, Check, RefreshCw, FileText, ArrowRight } from "lucide-react";
import { useLanguage, type Language } from "@/lib/i18n/context";

const STRINGS: Record<Language, Record<string, string>> = {
  it: {
    title: "Confronta testo e codice (client-side)",
    clear: "Cancella",
    compare: "Confronta differenze",
    orig: "Testo originale:",
    mod: "Testo modificato:",
    phOrig: "Incolla qui il testo o codice originale...",
    phMod: "Incolla qui il testo o codice modificato...",
    found: "Differenze rilevate:",
    added: "aggiunte",
    removed: "rimozioni",
    copied: "Copiato!",
    copy: "Copia diff (patch)",
  },
  en: {
    title: "Compare text & code (client-side)",
    clear: "Clear",
    compare: "Compare differences",
    orig: "Original text:",
    mod: "Modified text:",
    phOrig: "Paste the original text or code here...",
    phMod: "Paste the modified text or code here...",
    found: "Differences found:",
    added: "additions",
    removed: "deletions",
    copied: "Copied!",
    copy: "Copy diff (patch)",
  },
  es: {
    title: "Comparar texto y código (en el navegador)",
    clear: "Borrar",
    compare: "Comparar diferencias",
    orig: "Texto original:",
    mod: "Texto modificado:",
    phOrig: "Pega aquí el texto o código original...",
    phMod: "Pega aquí el texto o código modificado...",
    found: "Diferencias detectadas:",
    added: "añadidas",
    removed: "eliminadas",
    copied: "¡Copiado!",
    copy: "Copiar diff (patch)",
  },
  fr: {
    title: "Comparer texte et code (côté client)",
    clear: "Effacer",
    compare: "Comparer les différences",
    orig: "Texte original :",
    mod: "Texte modifié :",
    phOrig: "Collez ici le texte ou le code original...",
    phMod: "Collez ici le texte ou le code modifié...",
    found: "Différences détectées :",
    added: "ajouts",
    removed: "suppressions",
    copied: "Copié !",
    copy: "Copier le diff (patch)",
  },
  de: {
    title: "Text & Code vergleichen (clientseitig)",
    clear: "Leeren",
    compare: "Unterschiede vergleichen",
    orig: "Originaltext:",
    mod: "Geänderter Text:",
    phOrig: "Originaltext oder -code hier einfügen...",
    phMod: "Geänderten Text oder Code hier einfügen...",
    found: "Gefundene Unterschiede:",
    added: "Hinzufügungen",
    removed: "Entfernungen",
    copied: "Kopiert!",
    copy: "Diff kopieren (Patch)",
  },
  pt: {
    title: "Comparar texto e código (no navegador)",
    clear: "Limpar",
    compare: "Comparar diferenças",
    orig: "Texto original:",
    mod: "Texto modificado:",
    phOrig: "Cole aqui o texto ou código original...",
    phMod: "Cole aqui o texto ou código modificado...",
    found: "Diferenças detectadas:",
    added: "adições",
    removed: "remoções",
    copied: "Copiado!",
    copy: "Copiar diff (patch)",
  },
};

const SAMPLE_ORIGINAL = `function calculateTotal(price, tax) {
  var discount = 0;
  if (price > 100) {
    discount = 10;
  }
  return (price - discount) + tax;
}`;

const SAMPLE_MODIFIED = `function calculateTotal(price, tax, coupon = 0) {
  let discount = coupon;
  if (price > 100) {
    discount = Math.max(discount, 15);
  }
  const subtotal = price - discount;
  return subtotal + (subtotal * tax);
}`;

export const TextDiffTool: React.FC = () => {
  const { language } = useLanguage();
  const s = STRINGS[language] ?? STRINGS.en;
  const [original, setOriginal] = useState(SAMPLE_ORIGINAL);
  const [modified, setModified] = useState(SAMPLE_MODIFIED);
  const [diffResult, setDiffResult] = useState<DiffResult | null>(() => computeLineDiff(SAMPLE_ORIGINAL, SAMPLE_MODIFIED));
  const [copied, setCopied] = useState(false);

  const handleCompare = () => {
    const res = computeLineDiff(original, modified);
    setDiffResult(res);
  };

  const handleClear = () => {
    setOriginal("");
    setModified("");
    setDiffResult(null);
  };

  const copyDiffSummary = () => {
    if (!diffResult) return;
    const summary = diffResult.lines
      .map((l) => (l.type === "added" ? `+ ${l.text}` : l.type === "removed" ? `- ${l.text}` : `  ${l.text}`))
      .join("\n");
    navigator.clipboard.writeText(summary);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-zinc-100 pb-4 dark:border-zinc-800">
          <div className="flex items-center gap-2">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-100 text-emerald-600 dark:bg-emerald-950 dark:text-emerald-400">
              <GitCompare className="h-4 w-4" />
            </span>
            <span className="text-xs font-semibold text-zinc-700 dark:text-zinc-300">
              {s.title}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleClear}
              className="rounded-xl border border-zinc-200 px-3 py-1.5 text-xs font-semibold text-zinc-600 hover:bg-zinc-50 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-800"
            >
              {s.clear}
            </button>
            <button
              onClick={handleCompare}
              className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-1.5 text-xs font-bold text-white shadow-sm hover:bg-emerald-700 active:scale-95"
            >
              <span>{s.compare}</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        {/* Input Textareas */}
        <div className="mt-5 grid grid-cols-1 gap-4 lg:grid-cols-2">
          <div>
            <label className="text-xs font-semibold text-zinc-700 dark:text-zinc-300">
              {s.orig}
            </label>
            <textarea
              rows={8}
              value={original}
              onChange={(e) => setOriginal(e.target.value)}
              placeholder={s.phOrig}
              className="mt-1.5 w-full font-mono text-xs rounded-xl border border-zinc-300 bg-zinc-50 p-3 text-zinc-900 focus:border-emerald-500 focus:bg-white focus:outline-none dark:border-zinc-700 dark:bg-zinc-800 dark:text-white"
            />
          </div>

          <div>
            <label className="text-xs font-semibold text-zinc-700 dark:text-zinc-300">
              {s.mod}
            </label>
            <textarea
              rows={8}
              value={modified}
              onChange={(e) => setModified(e.target.value)}
              placeholder={s.phMod}
              className="mt-1.5 w-full font-mono text-xs rounded-xl border border-zinc-300 bg-zinc-50 p-3 text-zinc-900 focus:border-emerald-500 focus:bg-white focus:outline-none dark:border-zinc-700 dark:bg-zinc-800 dark:text-white"
            />
          </div>
        </div>

        {/* Diff Visualizer */}
        {diffResult && (
          <div className="mt-6 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-zinc-100/70 p-3 text-xs dark:bg-zinc-800/60">
              <div className="flex items-center gap-3">
                <span className="font-semibold text-zinc-700 dark:text-zinc-300">{s.found}</span>
                <span className="inline-flex items-center rounded-md bg-emerald-100 px-2 py-0.5 font-bold text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300">
                  +{diffResult.additionsCount} {s.added}
                </span>
                <span className="inline-flex items-center rounded-md bg-red-100 px-2 py-0.5 font-bold text-red-700 dark:bg-red-950 dark:text-red-300">
                  -{diffResult.deletionsCount} {s.removed}
                </span>
              </div>

              <button
                onClick={copyDiffSummary}
                className="flex items-center gap-1 font-semibold text-zinc-600 hover:text-emerald-600 dark:text-zinc-400 dark:hover:text-emerald-400"
              >
                {copied ? <Check className="h-3.5 w-3.5 text-emerald-600" /> : <Copy className="h-3.5 w-3.5" />}
                <span>{copied ? s.copied : s.copy}</span>
              </button>
            </div>

            <div className="max-h-96 overflow-x-auto overflow-y-auto rounded-xl border border-zinc-200 bg-white font-mono text-xs shadow-inner dark:border-zinc-800 dark:bg-zinc-950">
              <table className="w-full border-collapse">
                <tbody>
                  {diffResult.lines.map((line, idx) => {
                    const isAdded = line.type === "added";
                    const isRemoved = line.type === "removed";
                    const rowBg = isAdded
                      ? "bg-emerald-50 text-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-200"
                      : isRemoved
                      ? "bg-red-50 text-red-900 dark:bg-red-950/40 dark:text-red-200"
                      : "text-zinc-700 hover:bg-zinc-50/70 dark:text-zinc-300 dark:hover:bg-zinc-900/40";

                    const badge = isAdded ? "+" : isRemoved ? "-" : " ";

                    return (
                      <tr key={idx} className={`${rowBg} border-b border-zinc-100/40 dark:border-zinc-800/40`}>
                        <td className="w-10 select-none py-1 pl-3 text-right text-[11px] text-zinc-400">
                          {line.originalLineNumber ?? ""}
                        </td>
                        <td className="w-10 select-none py-1 pl-2 text-right text-[11px] text-zinc-400">
                          {line.modifiedLineNumber ?? ""}
                        </td>
                        <td className="w-6 select-none py-1 text-center font-bold">
                          {badge}
                        </td>
                        <td className="py-1 pr-4 whitespace-pre-wrap font-mono">
                          {line.text || " "}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>

      <AdBanner slot="action-card" />
    </div>
  );
};
