"use client";

import React, { useState } from "react";
import { convertTextToPdf } from "@/lib/client-engines/pdf-engine";
import { formatBytes } from "@/lib/security-guard";
import { FileText, Download, CheckCircle2, Loader2, RefreshCw } from "lucide-react";
import { useLanguage, type Language } from "@/lib/i18n/context";

const STRINGS: Record<Language, Record<string, string>> = {
  it: {
    sample: "Questo documento è stato convertito istantaneamente in formato PDF direttamente dal browser.\n\nNessun dato viene inviato a server cloud. Puoi incollare appunti, elenchi, contratti o testi di qualsiasi lunghezza: il nostro motore impagina automaticamente il contenuto su fogli standard A4 con margini tipografici ottimali.",
    empty: "Inserisci del testo da convertire.",
    err: "Errore durante la creazione del PDF.",
    title: "Converti testo in PDF A4",
    heading: "Titolo dell'intestazione (opzionale)",
    headingPh: "Es. Note della riunione",
    fontSize: "Dimensione carattere (pt)",
    f9: "9 pt (compatto)",
    f10: "10 pt (standard piccolo)",
    f11: "11 pt (standard consigliato)",
    f12: "12 pt (grande)",
    f14: "14 pt (molto leggibile)",
    content: "Contenuto testuale",
    placeholder: "Scrivi o incolla qui il testo da convertire in PDF...",
    creating: "Creazione del PDF...",
    generate: "Genera documento PDF",
    done: "PDF creato con successo!",
    finalSize: "Dimensione finale",
    a4: "Formato A4 standard pronto per la stampa",
    download: "Scarica documento PDF",
    another: "Crea un altro PDF",
  },
  en: {
    sample: "This document was converted to PDF instantly, right in your browser.\n\nNo data is sent to cloud servers. Paste notes, lists, contracts or text of any length: our engine automatically lays out the content on standard A4 pages with clean typographic margins.",
    empty: "Enter some text to convert.",
    err: "Error while creating the PDF.",
    title: "Convert text to an A4 PDF",
    heading: "Header title (optional)",
    headingPh: "E.g. Meeting notes",
    fontSize: "Font size (pt)",
    f9: "9 pt (compact)",
    f10: "10 pt (small standard)",
    f11: "11 pt (recommended standard)",
    f12: "12 pt (large)",
    f14: "14 pt (very readable)",
    content: "Text content",
    placeholder: "Type or paste the text to convert to PDF here...",
    creating: "Creating PDF...",
    generate: "Generate PDF document",
    done: "PDF created successfully!",
    finalSize: "Final size",
    a4: "Standard A4 format, ready to print",
    download: "Download PDF document",
    another: "Create another PDF",
  },
  es: {
    sample: "Este documento se ha convertido a PDF al instante, directamente en el navegador.\n\nNo se envía ningún dato a servidores en la nube. Puedes pegar notas, listas, contratos o textos de cualquier longitud: nuestro motor maqueta automáticamente el contenido en hojas A4 estándar con márgenes tipográficos óptimos.",
    empty: "Introduce algún texto para convertir.",
    err: "Error al crear el PDF.",
    title: "Convertir texto a PDF A4",
    heading: "Título del encabezado (opcional)",
    headingPh: "Ej. Notas de la reunión",
    fontSize: "Tamaño de fuente (pt)",
    f9: "9 pt (compacto)",
    f10: "10 pt (estándar pequeño)",
    f11: "11 pt (estándar recomendado)",
    f12: "12 pt (grande)",
    f14: "14 pt (muy legible)",
    content: "Contenido de texto",
    placeholder: "Escribe o pega aquí el texto que quieres convertir a PDF...",
    creating: "Creando el PDF...",
    generate: "Generar documento PDF",
    done: "¡PDF creado con éxito!",
    finalSize: "Tamaño final",
    a4: "Formato A4 estándar listo para imprimir",
    download: "Descargar documento PDF",
    another: "Crear otro PDF",
  },
  fr: {
    sample: "Ce document a été converti instantanément en PDF, directement dans le navigateur.\n\nAucune donnée n'est envoyée vers des serveurs cloud. Collez des notes, des listes, des contrats ou des textes de toute longueur : notre moteur met automatiquement le contenu en page sur des feuilles A4 standard avec des marges typographiques optimales.",
    empty: "Saisissez du texte à convertir.",
    err: "Erreur lors de la création du PDF.",
    title: "Convertir du texte en PDF A4",
    heading: "Titre d'en-tête (facultatif)",
    headingPh: "Ex. Notes de réunion",
    fontSize: "Taille de police (pt)",
    f9: "9 pt (compact)",
    f10: "10 pt (petit standard)",
    f11: "11 pt (standard recommandé)",
    f12: "12 pt (grand)",
    f14: "14 pt (très lisible)",
    content: "Contenu texte",
    placeholder: "Saisissez ou collez ici le texte à convertir en PDF...",
    creating: "Création du PDF...",
    generate: "Générer le document PDF",
    done: "PDF créé avec succès !",
    finalSize: "Taille finale",
    a4: "Format A4 standard prêt à imprimer",
    download: "Télécharger le document PDF",
    another: "Créer un autre PDF",
  },
  de: {
    sample: "Dieses Dokument wurde sofort und direkt im Browser in ein PDF umgewandelt.\n\nEs werden keine Daten an Cloud-Server gesendet. Füge Notizen, Listen, Verträge oder Texte beliebiger Länge ein: Unsere Engine setzt den Inhalt automatisch auf Standard-A4-Seiten mit optimalen Rändern.",
    empty: "Gib einen Text zum Umwandeln ein.",
    err: "Fehler beim Erstellen des PDFs.",
    title: "Text in ein A4-PDF umwandeln",
    heading: "Kopfzeilentitel (optional)",
    headingPh: "z. B. Besprechungsnotizen",
    fontSize: "Schriftgröße (pt)",
    f9: "9 pt (kompakt)",
    f10: "10 pt (klein, Standard)",
    f11: "11 pt (empfohlener Standard)",
    f12: "12 pt (groß)",
    f14: "14 pt (sehr gut lesbar)",
    content: "Textinhalt",
    placeholder: "Text zum Umwandeln in PDF hier eingeben oder einfügen...",
    creating: "PDF wird erstellt...",
    generate: "PDF-Dokument erstellen",
    done: "PDF erfolgreich erstellt!",
    finalSize: "Endgröße",
    a4: "Standard-A4-Format, druckfertig",
    download: "PDF-Dokument herunterladen",
    another: "Weiteres PDF erstellen",
  },
  pt: {
    sample: "Este documento foi convertido em PDF instantaneamente, direto no navegador.\n\nNenhum dado é enviado a servidores na nuvem. Cole anotações, listas, contratos ou textos de qualquer tamanho: nosso mecanismo diagrama automaticamente o conteúdo em folhas A4 padrão com margens tipográficas ideais.",
    empty: "Digite algum texto para converter.",
    err: "Erro ao criar o PDF.",
    title: "Converter texto em PDF A4",
    heading: "Título do cabeçalho (opcional)",
    headingPh: "Ex. Notas da reunião",
    fontSize: "Tamanho da fonte (pt)",
    f9: "9 pt (compacto)",
    f10: "10 pt (padrão pequeno)",
    f11: "11 pt (padrão recomendado)",
    f12: "12 pt (grande)",
    f14: "14 pt (muito legível)",
    content: "Conteúdo de texto",
    placeholder: "Digite ou cole aqui o texto que deseja converter em PDF...",
    creating: "Criando o PDF...",
    generate: "Gerar documento PDF",
    done: "PDF criado com sucesso!",
    finalSize: "Tamanho final",
    a4: "Formato A4 padrão pronto para imprimir",
    download: "Baixar documento PDF",
    another: "Criar outro PDF",
  },
};

export const TextToPdfTool: React.FC = () => {
  const { language } = useLanguage();
  const s = STRINGS[language] ?? STRINGS.en;
  const [title, setTitle] = useState("Documento di Testo");
  const [content, setContent] = useState(
    s.sample
  );
  const [fontSize, setFontSize] = useState<number>(11);
  const [processing, setProcessing] = useState(false);
  const [downloadUrl, setDownloadUrl] = useState<string | null>(null);
  const [resultSize, setResultSize] = useState<number | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleGeneratePdf = async () => {
    if (!content.trim()) {
      setError(s.empty);
      return;
    }

    try {
      setProcessing(true);
      setError(null);

      const pdfBytes = await convertTextToPdf(content, {
        title: title.trim() || undefined,
        fontSize,
      });

      const blob = new Blob([pdfBytes.buffer as ArrayBuffer], { type: "application/pdf" });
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
    setDownloadUrl(null);
    setResultSize(null);
    setError(null);
  };

  return (
    <div className="space-y-6">
      {!downloadUrl ? (
        <div className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
          <div className="flex items-center gap-2 border-b border-zinc-100 pb-4 dark:border-zinc-800">
            <FileText className="h-5 w-5 text-emerald-600" />
            <h3 className="font-semibold text-zinc-900 dark:text-white">{s.title}</h3>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                {s.heading}
              </label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder={s.headingPh}
                className="mt-2 w-full rounded-xl border border-zinc-200 bg-zinc-50 p-3 text-sm text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-white"
              />
            </div>

            <div>
              <label className="text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                {s.fontSize}
              </label>
              <select
                value={fontSize}
                onChange={(e) => setFontSize(parseInt(e.target.value))}
                className="mt-2 w-full rounded-xl border border-zinc-200 bg-zinc-50 p-3 text-sm text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-white"
              >
                <option value={9}>{s.f9}</option>
                <option value={10}>{s.f10}</option>
                <option value={11}>{s.f11}</option>
                <option value={12}>{s.f12}</option>
                <option value={14}>{s.f14}</option>
              </select>
            </div>
          </div>

          <div className="mt-6">
            <label className="text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
              {s.content}
            </label>
            <textarea
              rows={14}
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder={s.placeholder}
              className="mt-2 w-full rounded-xl border border-zinc-200 bg-zinc-50 p-4 font-sans text-sm leading-relaxed text-zinc-900 focus:outline-none dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-200"
            />
          </div>

          {error && (
            <div className="mt-4 rounded-xl bg-red-50 p-3 text-xs text-red-600 dark:bg-red-950/50 dark:text-red-400">
              {error}
            </div>
          )}

          <div className="mt-6 flex justify-end">
            <button
              onClick={handleGeneratePdf}
              disabled={processing}
              className="flex items-center gap-2 rounded-xl bg-emerald-600 px-6 py-3 font-semibold text-white shadow-sm hover:bg-emerald-500 disabled:opacity-50"
            >
              {processing ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  <span>{s.creating}</span>
                </>
              ) : (
                <>
                  <FileText className="h-4 w-4" />
                  <span>{s.generate}</span>
                </>
              )}
            </button>
          </div>
        </div>
      ) : (
        <div className="rounded-2xl border border-emerald-200 bg-emerald-50/50 p-8 text-center dark:border-emerald-900/50 dark:bg-emerald-950/20">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-100 text-emerald-600 dark:bg-emerald-900/50 dark:text-emerald-400">
            <CheckCircle2 className="h-6 w-6" />
          </div>
          <h3 className="mt-4 text-xl font-bold text-zinc-900 dark:text-white">
            {s.done}
          </h3>
          <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
            {s.finalSize}: {resultSize ? formatBytes(resultSize) : ""} • {s.a4}
          </p>

          <div className="mt-6 flex flex-wrap justify-center gap-4">
            <a
              href={downloadUrl}
              download={`${title.trim() ? title.toLowerCase().replace(/[^a-z0-9]+/g, "-") : "documento"}.pdf`}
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
