"use client";

import React, { useState } from "react";
import { Dropzone } from "./Dropzone";
import { parseSpreadsheet, ParsedSpreadsheet, createExcelFromCsv } from "@/lib/client-engines/spreadsheet-engine";
import { formatBytes, sanitizeFileName } from "@/lib/security-guard";
import { AdBanner } from "../ads/AdBanner";
import { Sheet, Download, CheckCircle2, Loader2, RefreshCw, FileSpreadsheet, Eye } from "lucide-react";
import { useLanguage, type Language } from "@/lib/i18n/context";

const STRINGS: Record<Language, Record<string, string>> = {
  it: {
    err: "Errore durante la lettura del foglio Excel.",
    drop: "Trascina il foglio di calcolo Excel (.xlsx, .xls, .csv, .ods)",
    parsing: "Lettura del foglio Excel in memoria locale...",
    sheets: "Fogli",
    another: "Carica un altro foglio",
    csv: "Esporta in CSV",
    json: "Esporta in JSON",
    xlsx: "Rigenera Excel .XLSX",
    preview: "Anteprima dati del foglio",
    rows: "righe visibili",
    column: "Colonna",
  },
  en: {
    err: "Error while reading the Excel sheet.",
    drop: "Drop the Excel spreadsheet (.xlsx, .xls, .csv, .ods)",
    parsing: "Reading the Excel sheet in local memory...",
    sheets: "Sheets",
    another: "Load another sheet",
    csv: "Export to CSV",
    json: "Export to JSON",
    xlsx: "Rebuild Excel .XLSX",
    preview: "Sheet data preview",
    rows: "visible rows",
    column: "Column",
  },
  es: {
    err: "Error al leer la hoja de Excel.",
    drop: "Arrastra la hoja de cálculo de Excel (.xlsx, .xls, .csv, .ods)",
    parsing: "Leyendo la hoja de Excel en la memoria local...",
    sheets: "Hojas",
    another: "Cargar otra hoja",
    csv: "Exportar a CSV",
    json: "Exportar a JSON",
    xlsx: "Regenerar Excel .XLSX",
    preview: "Vista previa de los datos de la hoja",
    rows: "filas visibles",
    column: "Columna",
  },
  fr: {
    err: "Erreur lors de la lecture de la feuille Excel.",
    drop: "Déposez la feuille de calcul Excel (.xlsx, .xls, .csv, .ods)",
    parsing: "Lecture de la feuille Excel en mémoire locale...",
    sheets: "Feuilles",
    another: "Charger une autre feuille",
    csv: "Exporter en CSV",
    json: "Exporter en JSON",
    xlsx: "Régénérer l'Excel .XLSX",
    preview: "Aperçu des données de la feuille",
    rows: "lignes visibles",
    column: "Colonne",
  },
  de: {
    err: "Fehler beim Lesen der Excel-Tabelle.",
    drop: "Excel-Tabelle hierher ziehen (.xlsx, .xls, .csv, .ods)",
    parsing: "Excel-Tabelle wird lokal im Speicher gelesen...",
    sheets: "Blätter",
    another: "Weitere Tabelle laden",
    csv: "Als CSV exportieren",
    json: "Als JSON exportieren",
    xlsx: "Excel .XLSX neu erstellen",
    preview: "Vorschau der Tabellendaten",
    rows: "sichtbare Zeilen",
    column: "Spalte",
  },
  pt: {
    err: "Erro ao ler a planilha do Excel.",
    drop: "Arraste a planilha do Excel (.xlsx, .xls, .csv, .ods)",
    parsing: "Lendo a planilha do Excel na memória local...",
    sheets: "Planilhas",
    another: "Carregar outra planilha",
    csv: "Exportar para CSV",
    json: "Exportar para JSON",
    xlsx: "Regerar Excel .XLSX",
    preview: "Prévia dos dados da planilha",
    rows: "linhas visíveis",
    column: "Coluna",
  },
};

export const ExcelConvertTool: React.FC = () => {
  const { language } = useLanguage();
  const s = STRINGS[language] ?? STRINGS.en;
  const [file, setFile] = useState<File | null>(null);
  const [parsed, setParsed] = useState<ParsedSpreadsheet | null>(null);
  const [processing, setProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleFilesSelected = async (files: File[]) => {
    if (files.length === 0) return;
    const f = files[0];
    setFile(f);
    setError(null);
    setProcessing(true);

    try {
      const data = await parseSpreadsheet(f);
      setParsed(data);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : s.err;
      setError(msg);
      setParsed(null);
    } finally {
      setProcessing(false);
    }
  };

  const downloadCsv = () => {
    if (!parsed) return;
    const blob = new Blob([parsed.csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    triggerDownload(url, `${file?.name.split(".")[0] || "dati"}.csv`);
  };

  const downloadJson = () => {
    if (!parsed) return;
    const blob = new Blob([JSON.stringify(parsed.jsonData, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    triggerDownload(url, `${file?.name.split(".")[0] || "dati"}.json`);
  };

  const downloadXlsx = () => {
    if (!parsed) return;
    const blob = createExcelFromCsv(parsed.csv);
    const url = URL.createObjectURL(blob);
    triggerDownload(url, `${file?.name.split(".")[0] || "foglio"}_convertito.xlsx`);
  };

  const triggerDownload = (url: string, filename: string) => {
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  const resetAll = () => {
    setFile(null);
    setParsed(null);
    setError(null);
  };

  return (
    <div className="space-y-6">
      {!parsed ? (
        <>
          <Dropzone
            accept=".xlsx,.xls,.ods,.csv"
            multiple={false}
            maxSizeMB={50}
            onFilesSelected={handleFilesSelected}
            helperText={s.drop}
          />

          {processing && (
            <div className="flex flex-col items-center justify-center py-10">
              <Loader2 className="h-8 w-8 animate-spin text-emerald-600" />
              <p className="mt-3 text-sm text-zinc-600 dark:text-zinc-400">
                {s.parsing}
              </p>
            </div>
          )}

          {error && (
            <div className="mt-4 rounded-xl bg-red-50 p-4 text-xs text-red-700 dark:bg-red-950/40 dark:text-red-300">
              {error}
            </div>
          )}
        </>
      ) : (
        <div className="space-y-6">
          <div className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-zinc-100 pb-4 dark:border-zinc-800">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600 dark:bg-emerald-950 dark:text-emerald-400">
                  <FileSpreadsheet className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="font-semibold text-zinc-900 dark:text-white">
                    {sanitizeFileName(file?.name || "foglio.xlsx")}
                  </h4>
                  <p className="text-xs text-zinc-500">
                    {file ? formatBytes(file.size) : ""} • {s.sheets}: {parsed.sheetNames.join(", ")}
                  </p>
                </div>
              </div>

              <button onClick={resetAll} className="text-xs text-red-600 hover:underline">
                {s.another}
              </button>
            </div>

            {/* Azioni di Esportazione Rapida */}
            <div className="mt-6 flex flex-wrap gap-2.5">
              <button
                onClick={downloadCsv}
                className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2.5 text-xs font-bold text-white shadow-sm hover:bg-emerald-700 active:scale-95"
              >
                <Download className="h-3.5 w-3.5" />
                <span>{s.csv}</span>
              </button>

              <button
                onClick={downloadJson}
                className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-200 bg-zinc-50 px-4 py-2.5 text-xs font-semibold text-zinc-700 hover:bg-zinc-100 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-200"
              >
                <Download className="h-3.5 w-3.5 text-blue-600" />
                <span>{s.json}</span>
              </button>

              <button
                onClick={downloadXlsx}
                className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-200 bg-zinc-50 px-4 py-2.5 text-xs font-semibold text-zinc-700 hover:bg-zinc-100 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-200"
              >
                <Download className="h-3.5 w-3.5 text-emerald-600" />
                <span>{s.xlsx}</span>
              </button>
            </div>

            {/* Anteprima Tabellare in-browser */}
            <div className="mt-6">
              <div className="flex items-center gap-1.5 pb-2 text-xs font-semibold text-zinc-700 dark:text-zinc-300">
                <Eye className="h-4 w-4 text-emerald-600" />
                <span>{s.preview} ({parsed.rows.length} {s.rows})</span>
              </div>

              <div className="max-h-72 overflow-x-auto overflow-y-auto rounded-xl border border-zinc-200 text-xs dark:border-zinc-800">
                <table className="w-full text-left border-collapse">
                  <thead className="bg-zinc-100/80 sticky top-0 dark:bg-zinc-800">
                    <tr>
                      {parsed.headers.map((h, idx) => (
                        <th key={idx} className="border-b border-zinc-200 p-2.5 font-bold text-zinc-700 dark:border-zinc-700 dark:text-zinc-300">
                          {h || `${s.column} ${idx + 1}`}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-zinc-100 dark:divide-zinc-800">
                    {parsed.rows.map((row, rIdx) => (
                      <tr key={rIdx} className="hover:bg-zinc-50 dark:hover:bg-zinc-800/40">
                        {parsed.headers.map((_, cIdx) => (
                          <td key={cIdx} className="p-2.5 text-zinc-600 dark:text-zinc-300 whitespace-nowrap">
                            {row[cIdx] !== undefined ? String(row[cIdx]) : ""}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          <AdBanner slot="action-card" />
        </div>
      )}
    </div>
  );
};
