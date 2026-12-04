"use client";

import React, { useState } from "react";
import { AdBanner } from "../ads/AdBanner";
import { ListFilter, Copy, Check, Download, Trash2, ArrowDownAZ, ArrowUpAZ, Sparkles } from "lucide-react";
import { useLanguage, type Language } from "@/lib/i18n/context";

const STRINGS: Record<Language, Record<string, string>> = {
  it: {
    items: "elementi nell'elenco",
    removed: "duplicati rimossi!",
    clear: "Svuota",
    copied: "Copiato!",
    copy: "Copia",
    download: "Scarica .TXT",
    placeholder: "Incolla qui la lista di email, numeri, URL o parole (una per riga)...",
    dedupe: "Rimuovi duplicati",
    az: "Ordina A → Z",
    za: "Ordina Z → A",
    empty: "Pulisci righe vuote",
    reverse: "Inverti ordine",
    sql: "Formato SQL ('valore',)",
  },
  en: {
    items: "items in the list",
    removed: "duplicates removed!",
    clear: "Clear",
    copied: "Copied!",
    copy: "Copy",
    download: "Download .TXT",
    placeholder: "Paste your list of emails, numbers, URLs or words here (one per line)...",
    dedupe: "Remove duplicates",
    az: "Sort A → Z",
    za: "Sort Z → A",
    empty: "Remove empty lines",
    reverse: "Reverse order",
    sql: "SQL format ('value',)",
  },
  es: {
    items: "elementos en la lista",
    removed: "¡duplicados eliminados!",
    clear: "Vaciar",
    copied: "¡Copiado!",
    copy: "Copiar",
    download: "Descargar .TXT",
    placeholder: "Pega aquí la lista de emails, números, URL o palabras (una por línea)...",
    dedupe: "Quitar duplicados",
    az: "Ordenar A → Z",
    za: "Ordenar Z → A",
    empty: "Quitar líneas vacías",
    reverse: "Invertir orden",
    sql: "Formato SQL ('valor',)",
  },
  fr: {
    items: "éléments dans la liste",
    removed: "doublons supprimés !",
    clear: "Vider",
    copied: "Copié !",
    copy: "Copier",
    download: "Télécharger .TXT",
    placeholder: "Collez ici la liste d'e-mails, de numéros, d'URL ou de mots (un par ligne)...",
    dedupe: "Supprimer les doublons",
    az: "Trier A → Z",
    za: "Trier Z → A",
    empty: "Supprimer les lignes vides",
    reverse: "Inverser l'ordre",
    sql: "Format SQL ('valeur',)",
  },
  de: {
    items: "Einträge in der Liste",
    removed: "Duplikate entfernt!",
    clear: "Leeren",
    copied: "Kopiert!",
    copy: "Kopieren",
    download: ".TXT herunterladen",
    placeholder: "Liste mit E-Mails, Nummern, URLs oder Wörtern hier einfügen (eine pro Zeile)...",
    dedupe: "Duplikate entfernen",
    az: "Sortieren A → Z",
    za: "Sortieren Z → A",
    empty: "Leere Zeilen entfernen",
    reverse: "Reihenfolge umkehren",
    sql: "SQL-Format ('wert',)",
  },
  pt: {
    items: "itens na lista",
    removed: "duplicados removidos!",
    clear: "Limpar",
    copied: "Copiado!",
    copy: "Copiar",
    download: "Baixar .TXT",
    placeholder: "Cole aqui a lista de e-mails, números, URLs ou palavras (uma por linha)...",
    dedupe: "Remover duplicados",
    az: "Ordenar A → Z",
    za: "Ordenar Z → A",
    empty: "Remover linhas vazias",
    reverse: "Inverter ordem",
    sql: "Formato SQL ('valor',)",
  },
};

const SAMPLE_LIST = `mario.rossi@email.com
luigi.verdi@email.com
anna.bianchi@email.com
mario.rossi@email.com
giulia.neri@email.com
luigi.verdi@email.com
francesca.ferri@email.com`;

export const ListCleanerTool: React.FC = () => {
  const { language } = useLanguage();
  const s = STRINGS[language] ?? STRINGS.en;
  const [inputList, setInputList] = useState(SAMPLE_LIST);
  const [copied, setCopied] = useState(false);
  const [removedCount, setRemovedCount] = useState<number | null>(null);

  const getLines = () => inputList.split(/\r?\n/);

  // Rimuovi duplicati preservando l'ordine
  const removeDuplicates = () => {
    const lines = getLines().map((l) => l.trim()).filter(Boolean);
    const seen = new Set<string>();
    const unique: string[] = [];

    for (const line of lines) {
      if (!seen.has(line.toLowerCase())) {
        seen.add(line.toLowerCase());
        unique.push(line);
      }
    }

    const removed = lines.length - unique.length;
    setRemovedCount(removed);
    setInputList(unique.join("\n"));
  };

  // Ordina A-Z
  const sortAscending = () => {
    const lines = getLines().filter(Boolean);
    lines.sort((a, b) => a.localeCompare(b, undefined, { numeric: true, sensitivity: "base" }));
    setInputList(lines.join("\n"));
  };

  // Ordina Z-A
  const sortDescending = () => {
    const lines = getLines().filter(Boolean);
    lines.sort((a, b) => b.localeCompare(a, undefined, { numeric: true, sensitivity: "base" }));
    setInputList(lines.join("\n"));
  };

  // Rimuovi spazi e righe vuote
  const cleanEmptyLines = () => {
    const lines = getLines()
      .map((l) => l.trim())
      .filter((l) => l.length > 0);
    setInputList(lines.join("\n"));
  };

  // Inverti ordine
  const reverseList = () => {
    const lines = getLines();
    lines.reverse();
    setInputList(lines.join("\n"));
  };

  // Formatta come lista SQL / virgole ('item1', 'item2')
  const wrapSqlQuotes = () => {
    const lines = getLines().map((l) => l.trim()).filter(Boolean);
    const wrapped = lines.map((l) => `'${l.replace(/'/g, "''")}'`).join(",\n");
    setInputList(wrapped);
  };

  const copyList = () => {
    navigator.clipboard.writeText(inputList);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const downloadList = () => {
    const blob = new Blob([inputList], { type: "text/plain;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "lista_pulita.txt";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  const currentLines = getLines().filter(Boolean).length;

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-zinc-100 pb-4 dark:border-zinc-800">
          <div className="flex items-center gap-2">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-100 text-emerald-600 dark:bg-emerald-950 dark:text-emerald-400">
              <ListFilter className="h-4 w-4" />
            </span>
            <span className="text-xs font-semibold text-zinc-700 dark:text-zinc-300">
              {currentLines} {s.items}
            </span>
            {removedCount !== null && (
              <span className="rounded-md bg-emerald-100 px-2 py-0.5 text-[11px] font-bold text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300">
                {removedCount} {s.removed}
              </span>
            )}
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => { setInputList(""); setRemovedCount(null); }}
              className="flex items-center gap-1 rounded-xl border border-zinc-200 px-3 py-1.5 text-xs font-semibold text-zinc-600 hover:bg-zinc-50 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-800"
            >
              <Trash2 className="h-3.5 w-3.5 text-zinc-400" />
              <span>{s.clear}</span>
            </button>
            <button
              onClick={copyList}
              className="flex items-center gap-1 rounded-xl border border-zinc-200 px-3 py-1.5 text-xs font-semibold text-zinc-700 hover:bg-zinc-50 dark:border-zinc-700 dark:text-zinc-200 dark:hover:bg-zinc-800"
            >
              {copied ? <Check className="h-3.5 w-3.5 text-emerald-600" /> : <Copy className="h-3.5 w-3.5" />}
              <span>{copied ? s.copied : s.copy}</span>
            </button>
            <button
              onClick={downloadList}
              className="flex items-center gap-1 rounded-xl bg-emerald-600 px-3.5 py-1.5 text-xs font-bold text-white shadow-sm hover:bg-emerald-700 active:scale-95"
            >
              <Download className="h-3.5 w-3.5" />
              <span>{s.download}</span>
            </button>
          </div>
        </div>

        {/* Input Textarea */}
        <div className="mt-4">
          <textarea
            rows={8}
            value={inputList}
            onChange={(e) => { setInputList(e.target.value); setRemovedCount(null); }}
            placeholder={s.placeholder}
            className="w-full font-mono text-xs rounded-xl border border-zinc-300 bg-zinc-50 p-3 text-zinc-900 focus:border-emerald-500 focus:bg-white focus:outline-none dark:border-zinc-700 dark:bg-zinc-800 dark:text-white"
          />
        </div>

        {/* Action Controls */}
        <div className="mt-4 flex flex-wrap gap-2">
          <button
            onClick={removeDuplicates}
            className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2 text-xs font-bold text-white shadow-sm hover:bg-emerald-700 active:scale-95"
          >
            <Sparkles className="h-3.5 w-3.5" />
            <span>{s.dedupe}</span>
          </button>
          <button
            onClick={sortAscending}
            className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-200 bg-zinc-50 px-3.5 py-2 text-xs font-semibold text-zinc-700 hover:bg-zinc-100 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-200"
          >
            <ArrowDownAZ className="h-3.5 w-3.5 text-emerald-600" />
            <span>{s.az}</span>
          </button>
          <button
            onClick={sortDescending}
            className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-200 bg-zinc-50 px-3.5 py-2 text-xs font-semibold text-zinc-700 hover:bg-zinc-100 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-200"
          >
            <ArrowUpAZ className="h-3.5 w-3.5 text-emerald-600" />
            <span>{s.za}</span>
          </button>
          <button
            onClick={cleanEmptyLines}
            className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-200 bg-zinc-50 px-3.5 py-2 text-xs font-semibold text-zinc-700 hover:bg-zinc-100 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-200"
          >
            <span>{s.empty}</span>
          </button>
          <button
            onClick={reverseList}
            className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-200 bg-zinc-50 px-3.5 py-2 text-xs font-semibold text-zinc-700 hover:bg-zinc-100 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-200"
          >
            <span>{s.reverse}</span>
          </button>
          <button
            onClick={wrapSqlQuotes}
            className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-200 bg-zinc-50 px-3.5 py-2 text-xs font-semibold text-zinc-700 hover:bg-zinc-100 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-200"
          >
            <span>{s.sql}</span>
          </button>
        </div>
      </div>

      <AdBanner slot="action-card" />
    </div>
  );
};
