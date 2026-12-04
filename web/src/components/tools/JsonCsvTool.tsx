"use client";

import React, { useState } from "react";
import { jsonToCsv, csvToJson } from "@/lib/client-engines/text-engine";
import { AdBanner } from "../ads/AdBanner";
import { Table, Copy, Check, Download, ArrowRightLeft } from "lucide-react";
import { useLanguage, type Language } from "@/lib/i18n/context";

const STRINGS: Record<Language, Record<string, string>> = {
  it: {
    err: "Errore durante la conversione.",
    j2c: "Converti JSON in CSV",
    c2j: "Converti CSV in JSON",
    swap: "Inverti direzione",
    jsonCode: "Codice JSON",
    csvText: "Testo CSV",
    phJson: "Incolla qui il tuo array JSON...",
    phCsv: "Incolla il testo CSV...",
    result: "Risultato",
    csvTable: "Tabella CSV",
    jsonArray: "Array JSON",
    copied: "Copiato!",
    copy: "Copia",
    download: "Scarica",
    phOut: "Il risultato convertito comparirà qui...",
    run: "Esegui la conversione",
    sample: "[\n  { \"id\": 1, \"nome\": \"Mario Rossi\", \"ruolo\": \"Developer\", \"citta\": \"Roma\" },\n  { \"id\": 2, \"nome\": \"Giulia Bianchi\", \"ruolo\": \"Designer\", \"citta\": \"Milano\" },\n  { \"id\": 3, \"nome\": \"Luca Verdi\", \"ruolo\": \"SEO Specialist\", \"citta\": \"Torino\" }\n]",
  },
  en: {
    err: "Error during conversion.",
    j2c: "Convert JSON to CSV",
    c2j: "Convert CSV to JSON",
    swap: "Swap direction",
    jsonCode: "JSON code",
    csvText: "CSV text",
    phJson: "Paste your JSON array here...",
    phCsv: "Paste the CSV text...",
    result: "Result",
    csvTable: "CSV table",
    jsonArray: "JSON array",
    copied: "Copied!",
    copy: "Copy",
    download: "Download",
    phOut: "The converted result will appear here...",
    run: "Run conversion",
    sample: "[\n  { \"id\": 1, \"name\": \"John Smith\", \"role\": \"Developer\", \"city\": \"London\" },\n  { \"id\": 2, \"name\": \"Emma Brown\", \"role\": \"Designer\", \"city\": \"Manchester\" },\n  { \"id\": 3, \"name\": \"Oliver Jones\", \"role\": \"SEO Specialist\", \"city\": \"Bristol\" }\n]",
  },
  es: {
    err: "Error durante la conversión.",
    j2c: "Convertir JSON a CSV",
    c2j: "Convertir CSV a JSON",
    swap: "Invertir dirección",
    jsonCode: "Código JSON",
    csvText: "Texto CSV",
    phJson: "Pega aquí tu array JSON...",
    phCsv: "Pega el texto CSV...",
    result: "Resultado",
    csvTable: "Tabla CSV",
    jsonArray: "Array JSON",
    copied: "¡Copiado!",
    copy: "Copiar",
    download: "Descargar",
    phOut: "El resultado convertido aparecerá aquí...",
    run: "Ejecutar conversión",
    sample: "[\n  { \"id\": 1, \"nombre\": \"Carlos García\", \"puesto\": \"Developer\", \"ciudad\": \"Madrid\" },\n  { \"id\": 2, \"nombre\": \"Lucía Martínez\", \"puesto\": \"Designer\", \"ciudad\": \"Barcelona\" },\n  { \"id\": 3, \"nombre\": \"Javier López\", \"puesto\": \"SEO Specialist\", \"ciudad\": \"Valencia\" }\n]",
  },
  fr: {
    err: "Erreur lors de la conversion.",
    j2c: "Convertir JSON en CSV",
    c2j: "Convertir CSV en JSON",
    swap: "Inverser le sens",
    jsonCode: "Code JSON",
    csvText: "Texte CSV",
    phJson: "Collez votre tableau JSON ici...",
    phCsv: "Collez le texte CSV...",
    result: "Résultat",
    csvTable: "Tableau CSV",
    jsonArray: "Tableau JSON",
    copied: "Copié !",
    copy: "Copier",
    download: "Télécharger",
    phOut: "Le résultat converti apparaîtra ici...",
    run: "Lancer la conversion",
    sample: "[\n  { \"id\": 1, \"nom\": \"Pierre Martin\", \"poste\": \"Developer\", \"ville\": \"Paris\" },\n  { \"id\": 2, \"nom\": \"Camille Bernard\", \"poste\": \"Designer\", \"ville\": \"Lyon\" },\n  { \"id\": 3, \"nom\": \"Lucas Dubois\", \"poste\": \"SEO Specialist\", \"ville\": \"Toulouse\" }\n]",
  },
  de: {
    err: "Fehler bei der Konvertierung.",
    j2c: "JSON in CSV umwandeln",
    c2j: "CSV in JSON umwandeln",
    swap: "Richtung umkehren",
    jsonCode: "JSON-Code",
    csvText: "CSV-Text",
    phJson: "JSON-Array hier einfügen...",
    phCsv: "CSV-Text einfügen...",
    result: "Ergebnis",
    csvTable: "CSV-Tabelle",
    jsonArray: "JSON-Array",
    copied: "Kopiert!",
    copy: "Kopieren",
    download: "Herunterladen",
    phOut: "Das umgewandelte Ergebnis erscheint hier...",
    run: "Konvertierung starten",
    sample: "[\n  { \"id\": 1, \"name\": \"Lukas Müller\", \"rolle\": \"Developer\", \"stadt\": \"Berlin\" },\n  { \"id\": 2, \"name\": \"Anna Schmidt\", \"rolle\": \"Designer\", \"stadt\": \"München\" },\n  { \"id\": 3, \"name\": \"Jonas Weber\", \"rolle\": \"SEO Specialist\", \"stadt\": \"Hamburg\" }\n]",
  },
  pt: {
    err: "Erro durante a conversão.",
    j2c: "Converter JSON em CSV",
    c2j: "Converter CSV em JSON",
    swap: "Inverter direção",
    jsonCode: "Código JSON",
    csvText: "Texto CSV",
    phJson: "Cole aqui seu array JSON...",
    phCsv: "Cole o texto CSV...",
    result: "Resultado",
    csvTable: "Tabela CSV",
    jsonArray: "Array JSON",
    copied: "Copiado!",
    copy: "Copiar",
    download: "Baixar",
    phOut: "O resultado convertido aparecerá aqui...",
    run: "Executar conversão",
    sample: "[\n  { \"id\": 1, \"nome\": \"João Silva\", \"cargo\": \"Developer\", \"cidade\": \"Lisboa\" },\n  { \"id\": 2, \"nome\": \"Ana Santos\", \"cargo\": \"Designer\", \"cidade\": \"Porto\" },\n  { \"id\": 3, \"nome\": \"Pedro Costa\", \"cargo\": \"SEO Specialist\", \"cidade\": \"Braga\" }\n]",
  },
};

export const JsonCsvTool: React.FC = () => {
  const { language } = useLanguage();
  const s = STRINGS[language] ?? STRINGS.en;
  const [direction, setDirection] = useState<"json-to-csv" | "csv-to-json">("json-to-csv");
  const [inputVal, setInputVal] = useState(s.sample);
  const [outputVal, setOutputVal] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const handleConvert = () => {
    try {
      setError(null);
      if (direction === "json-to-csv") {
        const csv = jsonToCsv(inputVal);
        setOutputVal(csv);
      } else {
        const json = csvToJson(inputVal);
        setOutputVal(json);
      }
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : s.err;
      setError(msg);
      setOutputVal("");
    }
  };

  const handleSwap = () => {
    const newDir = direction === "json-to-csv" ? "csv-to-json" : "json-to-csv";
    setDirection(newDir);
    if (outputVal) {
      setInputVal(outputVal);
      setOutputVal("");
    }
  };

  const copyToClipboard = () => {
    if (!outputVal) return;
    navigator.clipboard.writeText(outputVal);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const downloadResult = () => {
    if (!outputVal) return;
    const isCsv = direction === "json-to-csv";
    const blob = new Blob([outputVal], { type: isCsv ? "text/csv;charset=utf-8;" : "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = isCsv ? "dati_convertiti.csv" : "dati_convertiti.json";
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
              <Table className="h-4 w-4" />
            </span>
            <span className="text-sm font-bold text-zinc-900 dark:text-white">
              {direction === "json-to-csv" ? s.j2c : s.c2j}
            </span>
          </div>

          <button
            onClick={handleSwap}
            className="flex items-center gap-1.5 rounded-xl border border-zinc-200 px-3 py-1.5 text-xs font-semibold text-zinc-700 hover:bg-zinc-50 dark:border-zinc-700 dark:text-zinc-200 dark:hover:bg-zinc-800"
          >
            <ArrowRightLeft className="h-3.5 w-3.5 text-blue-600" />
            <span>{s.swap}</span>
          </button>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* Input Box */}
          <div>
            <label className="text-xs font-semibold text-zinc-700 dark:text-zinc-300">
              Input ({direction === "json-to-csv" ? s.jsonCode : s.csvText}):
            </label>
            <textarea
              rows={12}
              value={inputVal}
              onChange={(e) => setInputVal(e.target.value)}
              placeholder={direction === "json-to-csv" ? s.phJson : s.phCsv}
              className="mt-1.5 w-full font-mono rounded-xl border border-zinc-300 bg-zinc-50 p-3 text-xs text-zinc-900 focus:border-blue-500 focus:bg-white focus:outline-none dark:border-zinc-700 dark:bg-zinc-800 dark:text-white"
            />
          </div>

          {/* Output Box */}
          <div>
            <div className="flex items-center justify-between">
              <label className="text-xs font-semibold text-zinc-700 dark:text-zinc-300">
                {s.result} ({direction === "json-to-csv" ? s.csvTable : s.jsonArray}):
              </label>
              {outputVal && (
                <div className="flex items-center gap-2">
                  <button
                    onClick={copyToClipboard}
                    className="flex items-center gap-1 text-xs text-blue-600 hover:underline dark:text-blue-400"
                  >
                    {copied ? <Check className="h-3.5 w-3.5 text-emerald-600" /> : <Copy className="h-3.5 w-3.5" />}
                    <span>{copied ? s.copied : s.copy}</span>
                  </button>
                  <button
                    onClick={downloadResult}
                    className="flex items-center gap-1 text-xs text-emerald-600 hover:underline dark:text-emerald-400"
                  >
                    <Download className="h-3.5 w-3.5" />
                    <span>{s.download}</span>
                  </button>
                </div>
              )}
            </div>

            <textarea
              rows={12}
              readOnly
              value={outputVal}
              placeholder={s.phOut}
              className="mt-1.5 w-full font-mono rounded-xl border border-zinc-200 bg-zinc-100/70 p-3 text-xs text-zinc-800 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-200"
            />
          </div>
        </div>

        {error && (
          <div className="mt-4 rounded-xl bg-red-50 p-3 text-xs text-red-700 dark:bg-red-950/40 dark:text-red-300">
            {error}
          </div>
        )}

        <div className="mt-5 flex justify-end">
          <button
            onClick={handleConvert}
            className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-2.5 text-sm font-semibold text-white shadow-md shadow-blue-600/20 transition hover:bg-blue-700 active:scale-95"
          >
            <Table className="h-4 w-4" />
            <span>{s.run}</span>
          </button>
        </div>
      </div>

      <AdBanner slot="action-card" />
    </div>
  );
};
