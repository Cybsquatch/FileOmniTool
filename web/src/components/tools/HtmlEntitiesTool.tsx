"use client";

import React, { useState } from "react";
import { ArrowLeftRight, Copy, Check } from "lucide-react";
import { useLanguage, type Language } from "@/lib/i18n/context";

const STRINGS: Record<Language, Record<string, string>> = {
  it: {
    sample: "<div class=\"box\">L'offerta speciale costa 99€ & include il 100% di garanzia! \"Qualità superiore\"</div>",
    encodeT: "Codifica in entità HTML",
    decodeT: "Decodifica entità in testo",
    swap: "Inverti",
    decode: "Decodifica",
    encode: "Codifica",
    type: "Tipo:",
    named: "Entità con nome (&amp;)",
    numeric: "Numeriche decimali (&#38;)",
    copied: "Copiato!",
    copy: "Copia risultato",
    rawIn: "Testo grezzo / HTML",
    entIn: "Codice con entità HTML",
    entOut: "Risultato in entità HTML",
    textOut: "Testo decodificato",
  },
  en: {
    sample: "<div class=\"box\">Special offer: only 99€ & a 100% money-back guarantee! \"Café-grade quality\"</div>",
    encodeT: "Encode to HTML entities",
    decodeT: "Decode entities to text",
    swap: "Swap",
    decode: "Decode",
    encode: "Encode",
    type: "Type:",
    named: "Named entities (&amp;)",
    numeric: "Decimal numeric (&#38;)",
    copied: "Copied!",
    copy: "Copy result",
    rawIn: "Raw text / HTML",
    entIn: "Code with HTML entities",
    entOut: "HTML entities result",
    textOut: "Decoded text",
  },
  es: {
    sample: "<div class=\"box\">¡La oferta especial cuesta 99€ & incluye un 100% de garantía! \"Calidad superior\"</div>",
    encodeT: "Codificar en entidades HTML",
    decodeT: "Decodificar entidades a texto",
    swap: "Invertir",
    decode: "Decodificar",
    encode: "Codificar",
    type: "Tipo:",
    named: "Entidades con nombre (&amp;)",
    numeric: "Numéricas decimales (&#38;)",
    copied: "¡Copiado!",
    copy: "Copiar resultado",
    rawIn: "Texto sin formato / HTML",
    entIn: "Código con entidades HTML",
    entOut: "Resultado en entidades HTML",
    textOut: "Texto decodificado",
  },
  fr: {
    sample: "<div class=\"box\">L'offre spéciale coûte 99€ & inclut une garantie à 100 % ! \"Qualité supérieure\"</div>",
    encodeT: "Encoder en entités HTML",
    decodeT: "Décoder les entités en texte",
    swap: "Inverser",
    decode: "Décoder",
    encode: "Encoder",
    type: "Type :",
    named: "Entités nommées (&amp;)",
    numeric: "Numériques décimales (&#38;)",
    copied: "Copié !",
    copy: "Copier le résultat",
    rawIn: "Texte brut / HTML",
    entIn: "Code avec entités HTML",
    entOut: "Résultat en entités HTML",
    textOut: "Texte décodé",
  },
  de: {
    sample: "<div class=\"box\">Das Sonderangebot kostet 99€ & enthält 100 % Garantie! \"Spitzenqualität für Café-Besitzer\"</div>",
    encodeT: "In HTML-Entities kodieren",
    decodeT: "Entities in Text dekodieren",
    swap: "Umkehren",
    decode: "Dekodieren",
    encode: "Kodieren",
    type: "Typ:",
    named: "Benannte Entities (&amp;)",
    numeric: "Dezimal-numerisch (&#38;)",
    copied: "Kopiert!",
    copy: "Ergebnis kopieren",
    rawIn: "Rohtext / HTML",
    entIn: "Code mit HTML-Entities",
    entOut: "Ergebnis als HTML-Entities",
    textOut: "Dekodierter Text",
  },
  pt: {
    sample: "<div class=\"box\">A oferta especial custa 99€ & inclui 100% de garantia! \"Qualidade superior\"</div>",
    encodeT: "Codificar em entidades HTML",
    decodeT: "Decodificar entidades em texto",
    swap: "Inverter",
    decode: "Decodificar",
    encode: "Codificar",
    type: "Tipo:",
    named: "Entidades nomeadas (&amp;)",
    numeric: "Numéricas decimais (&#38;)",
    copied: "Copiado!",
    copy: "Copiar resultado",
    rawIn: "Texto bruto / HTML",
    entIn: "Código com entidades HTML",
    entOut: "Resultado em entidades HTML",
    textOut: "Texto decodificado",
  },
};

export const HtmlEntitiesTool: React.FC = () => {
  const { language } = useLanguage();
  const s = STRINGS[language] ?? STRINGS.en;
  const [mode, setMode] = useState<"encode" | "decode">("encode");
  const [format, setFormat] = useState<"named" | "numeric">("named");
  const [input, setInput] = useState<string>(
    s.sample
  );
  const [copied, setCopied] = useState(false);

  const encodeHtml = (str: string, type: "named" | "numeric") => {
    if (type === "numeric") {
      return str
        .split("")
        .map((char) => {
          const code = char.charCodeAt(0);
          return code > 127 || ["<", ">", "&", '"', "'"].includes(char) ? `&#${code};` : char;
        })
        .join("");
    }

    // Named entities map
    const entityMap: Record<string, string> = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
      "à": "&agrave;",
      "è": "&egrave;",
      "é": "&eacute;",
      "ì": "&igrave;",
      "ò": "&ograve;",
      "ù": "&ugrave;",
      "À": "&Agrave;",
      "È": "&Egrave;",
      "É": "&Eacute;",
      "Ì": "&Igrave;",
      "Ò": "&Ograve;",
      "Ù": "&Ugrave;",
      "©": "&copy;",
      "®": "&reg;",
      "™": "&trade;",
      "€": "&euro;",
      "£": "&pound;",
      "¥": "&yen;",
      "°": "&deg;",
    };

    return str.replace(/[&<>"'àèéìòùÀÈÉÌÒÙ©®™€£¥°]/g, (match) => entityMap[match] || match);
  };

  const decodeHtml = (str: string) => {
    const doc = new DOMParser().parseFromString(str, "text/html");
    return doc.documentElement.textContent || "";
  };

  const output = mode === "encode" ? encodeHtml(input, format) : decodeHtml(input);

  const handleSwap = () => {
    setInput(output);
    setMode(mode === "encode" ? "decode" : "encode");
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(output);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-zinc-100 pb-4 dark:border-zinc-800">
          <div className="flex items-center gap-3">
            <h3 className="font-semibold text-zinc-900 dark:text-white">
              {mode === "encode" ? s.encodeT : s.decodeT}
            </h3>
            <button
              onClick={handleSwap}
              className="flex items-center gap-1.5 rounded-lg border border-zinc-200 bg-zinc-50 px-2.5 py-1 text-xs font-semibold text-zinc-700 hover:bg-zinc-100 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-700"
            >
              <ArrowLeftRight className="h-3 w-3" />
              <span>{s.swap} ({mode === "encode" ? s.decode : s.encode})</span>
            </button>
          </div>

          <div className="flex items-center gap-3">
            {mode === "encode" && (
              <div className="flex items-center gap-1.5 text-xs text-zinc-500">
                <span>{s.type}</span>
                <select
                  value={format}
                  onChange={(e) => setFormat(e.target.value as "named" | "numeric")}
                  className="rounded-lg border border-zinc-200 bg-zinc-50 px-2 py-1 text-xs text-zinc-800 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-200"
                >
                  <option value="named">{s.named}</option>
                  <option value="numeric">{s.numeric}</option>
                </select>
              </div>
            )}

            <button
              onClick={handleCopy}
              className="flex items-center gap-1.5 rounded-lg bg-emerald-600 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-emerald-500"
            >
              {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
              <span>{copied ? s.copied : s.copy}</span>
            </button>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-2">
          <div>
            <label className="text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
              {mode === "encode" ? s.rawIn : s.entIn}
            </label>
            <textarea
              rows={14}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              className="mt-2 w-full rounded-xl border border-zinc-200 bg-zinc-50 p-4 font-mono text-xs leading-relaxed text-zinc-900 focus:outline-none dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-200"
            />
          </div>

          <div>
            <label className="text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
              {mode === "encode" ? s.entOut : s.textOut}
            </label>
            <textarea
              readOnly
              rows={14}
              value={output}
              className="mt-2 w-full rounded-xl border border-zinc-200 bg-zinc-50 p-4 font-mono text-xs leading-relaxed text-zinc-900 focus:outline-none dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-200"
            />
          </div>
        </div>
      </div>
    </div>
  );
};
