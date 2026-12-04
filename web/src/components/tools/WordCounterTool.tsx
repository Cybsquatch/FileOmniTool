"use client";

import React, { useState, useMemo } from "react";
import { Copy, Check, Download, Trash2, BookOpen, Clock, FileText, Sparkles, Hash } from "lucide-react";
import { AdBanner } from "../ads/AdBanner";
import { useLanguage, type Language } from "@/lib/i18n/context";

const STRINGS: Record<Language, Record<string, string>> = {
  it: {
    sample: "FileOmniTool è una suite avanzata di strumenti per file che elabora ogni documento al 100% all'interno del browser. Grazie alle tecnologie WebAssembly e WebCrypto, i tuoi dati non vengono mai caricati su alcun server esterno. Privacy totale, velocità istantanea e gratuità garantita.",
    words: "Parole",
    chars: "Caratteri (con spazi)",
    noSpaces: "Senza spazi",
    sentences: "Frasi / paragrafi",
    typeOrPaste: "Digita o incolla il tuo testo",
    loadSample: "(Carica esempio)",
    upperT: "Converti tutto in MAIUSCOLO",
    lowerT: "Converti tutto in minuscolo",
    titleT: "Iniziali maiuscole",
    clearT: "Cancella tutto",
    clear: "Pulisci",
    placeholder: "Inizia a scrivere o incolla qui qualsiasi testo per calcolare all'istante parole, battute, tempi di lettura e densità delle keyword...",
    reading: "Tempo di lettura:",
    speaking: "Tempo di pronuncia:",
    copied: "Copiato!",
    copy: "Copia testo",
    download: "Scarica .TXT",
    density: "Densità delle parole chiave principali (SEO)",
    times: "volte",
  },
  en: {
    sample: "FileOmniTool is an advanced suite of file tools that processes every document 100% inside your browser. Thanks to WebAssembly and WebCrypto, your data is never uploaded to any external server. Total privacy, instant speed and always free.",
    words: "Words",
    chars: "Characters (with spaces)",
    noSpaces: "Without spaces",
    sentences: "Sentences / paragraphs",
    typeOrPaste: "Type or paste your text",
    loadSample: "(Load sample)",
    upperT: "Convert all to UPPERCASE",
    lowerT: "Convert all to lowercase",
    titleT: "Title Case",
    clearT: "Clear all",
    clear: "Clear",
    placeholder: "Start typing or paste any text here to instantly count words, characters, reading time and keyword density...",
    reading: "Reading time:",
    speaking: "Speaking time:",
    copied: "Copied!",
    copy: "Copy text",
    download: "Download .TXT",
    density: "Top keyword density (SEO)",
    times: "times",
  },
  es: {
    sample: "FileOmniTool es una suite avanzada de herramientas para archivos que procesa cada documento al 100% dentro del navegador. Gracias a WebAssembly y WebCrypto, tus datos nunca se suben a ningún servidor externo. Privacidad total, velocidad instantánea y siempre gratis.",
    words: "Palabras",
    chars: "Caracteres (con espacios)",
    noSpaces: "Sin espacios",
    sentences: "Frases / párrafos",
    typeOrPaste: "Escribe o pega tu texto",
    loadSample: "(Cargar ejemplo)",
    upperT: "Convertir todo a MAYÚSCULAS",
    lowerT: "Convertir todo a minúsculas",
    titleT: "Iniciales en mayúscula",
    clearT: "Borrar todo",
    clear: "Limpiar",
    placeholder: "Empieza a escribir o pega aquí cualquier texto para contar al instante palabras, caracteres, tiempo de lectura y densidad de palabras clave...",
    reading: "Tiempo de lectura:",
    speaking: "Tiempo de locución:",
    copied: "¡Copiado!",
    copy: "Copiar texto",
    download: "Descargar .TXT",
    density: "Densidad de las palabras clave principales (SEO)",
    times: "veces",
  },
  fr: {
    sample: "FileOmniTool est une suite avancée d'outils pour fichiers qui traite chaque document à 100 % dans le navigateur. Grâce à WebAssembly et WebCrypto, vos données ne sont jamais envoyées vers un serveur externe. Confidentialité totale, vitesse instantanée et gratuité garantie.",
    words: "Mots",
    chars: "Caractères (avec espaces)",
    noSpaces: "Sans espaces",
    sentences: "Phrases / paragraphes",
    typeOrPaste: "Saisissez ou collez votre texte",
    loadSample: "(Charger un exemple)",
    upperT: "Tout convertir en MAJUSCULES",
    lowerT: "Tout convertir en minuscules",
    titleT: "Initiales en majuscule",
    clearT: "Tout effacer",
    clear: "Effacer",
    placeholder: "Commencez à écrire ou collez ici n'importe quel texte pour compter instantanément les mots, les caractères, le temps de lecture et la densité des mots-clés...",
    reading: "Temps de lecture :",
    speaking: "Temps de parole :",
    copied: "Copié !",
    copy: "Copier le texte",
    download: "Télécharger .TXT",
    density: "Densité des principaux mots-clés (SEO)",
    times: "fois",
  },
  de: {
    sample: "FileOmniTool ist eine fortschrittliche Suite von Datei-Tools, die jedes Dokument zu 100 % im Browser verarbeitet. Dank WebAssembly und WebCrypto werden deine Daten nie auf einen externen Server hochgeladen. Volle Privatsphäre, sofortige Geschwindigkeit und garantiert kostenlos.",
    words: "Wörter",
    chars: "Zeichen (mit Leerzeichen)",
    noSpaces: "Ohne Leerzeichen",
    sentences: "Sätze / Absätze",
    typeOrPaste: "Text eingeben oder einfügen",
    loadSample: "(Beispiel laden)",
    upperT: "Alles in GROSSBUCHSTABEN umwandeln",
    lowerT: "Alles in kleinbuchstaben umwandeln",
    titleT: "Wortanfänge groß",
    clearT: "Alles löschen",
    clear: "Leeren",
    placeholder: "Beginne zu schreiben oder füge hier einen beliebigen Text ein, um sofort Wörter, Zeichen, Lesezeit und Keyword-Dichte zu berechnen...",
    reading: "Lesezeit:",
    speaking: "Sprechzeit:",
    copied: "Kopiert!",
    copy: "Text kopieren",
    download: ".TXT herunterladen",
    density: "Dichte der wichtigsten Keywords (SEO)",
    times: "Mal",
  },
  pt: {
    sample: "FileOmniTool é uma suíte avançada de ferramentas para arquivos que processa cada documento 100% dentro do navegador. Graças ao WebAssembly e ao WebCrypto, seus dados nunca são enviados a nenhum servidor externo. Privacidade total, velocidade instantânea e gratuidade garantida.",
    words: "Palavras",
    chars: "Caracteres (com espaços)",
    noSpaces: "Sem espaços",
    sentences: "Frases / parágrafos",
    typeOrPaste: "Digite ou cole seu texto",
    loadSample: "(Carregar exemplo)",
    upperT: "Converter tudo em MAIÚSCULAS",
    lowerT: "Converter tudo em minúsculas",
    titleT: "Iniciais maiúsculas",
    clearT: "Apagar tudo",
    clear: "Limpar",
    placeholder: "Comece a escrever ou cole aqui qualquer texto para calcular na hora palavras, caracteres, tempo de leitura e densidade de palavras-chave...",
    reading: "Tempo de leitura:",
    speaking: "Tempo de fala:",
    copied: "Copiado!",
    copy: "Copiar texto",
    download: "Baixar .TXT",
    density: "Densidade das principais palavras-chave (SEO)",
    times: "vezes",
  },
};

export const WordCounterTool: React.FC = () => {
  const { language } = useLanguage();
  const s = STRINGS[language] ?? STRINGS.en;
  const [text, setText] = useState("");
  const [copied, setCopied] = useState(false);

  const stats = useMemo(() => {
    const trimmed = text.trim();

    // Parole
    const words = trimmed ? trimmed.split(/\s+/).filter(Boolean).length : 0;

    // Caratteri con spazi
    const characters = text.length;

    // Caratteri senza spazi
    const charactersNoSpaces = text.replace(/\s+/g, "").length;

    // Frasi (delimitate da . ! ?)
    const sentences = trimmed
      ? trimmed.split(/[.!?]+/).filter((s) => s.trim().length > 0).length
      : 0;

    // Paragrafi
    const paragraphs = trimmed
      ? trimmed.split(/\n+/).filter((p) => p.trim().length > 0).length
      : 0;

    // Tempo di lettura stimato (~200 parole al minuto)
    const readingTimeMinutes = Math.ceil(words / 200);

    // Tempo di pronuncia stimato (~130 parole al minuto)
    const speakingTimeMinutes = Math.ceil(words / 130);

    // Keyword density top 5
    const wordList = trimmed
      ? trimmed
          .toLowerCase()
          .replace(/[.,/#!$%^&*;:{}=\-_`~()?"'’]/g, "")
          .split(/\s+/)
          .filter((w) => w.length > 2)
      : [];

    const freqMap: Record<string, number> = {};
    for (const w of wordList) {
      freqMap[w] = (freqMap[w] || 0) + 1;
    }

    const topKeywords = Object.entries(freqMap)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5)
      .map(([word, count]) => ({
        word,
        count,
        percent: words > 0 ? ((count / words) * 100).toFixed(1) : "0",
      }));

    return {
      words,
      characters,
      charactersNoSpaces,
      sentences,
      paragraphs,
      readingTimeMinutes: words > 0 ? readingTimeMinutes : 0,
      speakingTimeMinutes: words > 0 ? speakingTimeMinutes : 0,
      topKeywords,
    };
  }, [text]);

  const copyToClipboard = () => {
    if (!text) return;
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const downloadTxt = () => {
    if (!text) return;
    const blob = new Blob([text], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "conteggio_testo.txt";
    a.click();
    URL.revokeObjectURL(url);
  };

  const transformCase = (type: "upper" | "lower" | "title") => {
    if (!text) return;
    if (type === "upper") {
      setText(text.toUpperCase());
    } else if (type === "lower") {
      setText(text.toLowerCase());
    } else if (type === "title") {
      setText(
        text.replace(
          /\w\S*/g,
          (w) => w.charAt(0).toUpperCase() + w.substring(1).toLowerCase()
        )
      );
    }
  };

  const loadSample = () => {
    setText(
      s.sample
    );
  };

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      {/* Stat Card Grid */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
        <div className="rounded-2xl border border-zinc-200 bg-white p-4 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
          <span className="text-xs font-medium text-zinc-500 dark:text-zinc-400">{s.words}</span>
          <p className="mt-1 text-2xl font-black text-emerald-600 dark:text-emerald-400">
            {stats.words.toLocaleString()}
          </p>
        </div>

        <div className="rounded-2xl border border-zinc-200 bg-white p-4 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
          <span className="text-xs font-medium text-zinc-500 dark:text-zinc-400">{s.chars}</span>
          <p className="mt-1 text-2xl font-black text-zinc-800 dark:text-zinc-100">
            {stats.characters.toLocaleString()}
          </p>
        </div>

        <div className="rounded-2xl border border-zinc-200 bg-white p-4 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
          <span className="text-xs font-medium text-zinc-500 dark:text-zinc-400">{s.noSpaces}</span>
          <p className="mt-1 text-2xl font-black text-zinc-800 dark:text-zinc-100">
            {stats.charactersNoSpaces.toLocaleString()}
          </p>
        </div>

        <div className="rounded-2xl border border-zinc-200 bg-white p-4 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
          <span className="text-xs font-medium text-zinc-500 dark:text-zinc-400">{s.sentences}</span>
          <p className="mt-1 text-2xl font-black text-zinc-800 dark:text-zinc-100">
            {stats.sentences} / {stats.paragraphs}
          </p>
        </div>
      </div>

      {/* Text Area Card */}
      <div className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold text-zinc-700 dark:text-zinc-300">
              {s.typeOrPaste}
            </span>
            <button
              onClick={loadSample}
              className="text-[11px] font-medium text-emerald-600 hover:underline dark:text-emerald-400"
            >
              {s.loadSample}
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            <button
              onClick={() => transformCase("upper")}
              disabled={!text}
              className="rounded-lg border border-zinc-200 px-2 py-1 text-[11px] font-medium text-zinc-600 hover:bg-zinc-50 disabled:opacity-40 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-800"
              title={s.upperT}
            >
              UPPER
            </button>
            <button
              onClick={() => transformCase("lower")}
              disabled={!text}
              className="rounded-lg border border-zinc-200 px-2 py-1 text-[11px] font-medium text-zinc-600 hover:bg-zinc-50 disabled:opacity-40 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-800"
              title={s.lowerT}
            >
              lower
            </button>
            <button
              onClick={() => transformCase("title")}
              disabled={!text}
              className="rounded-lg border border-zinc-200 px-2 py-1 text-[11px] font-medium text-zinc-600 hover:bg-zinc-50 disabled:opacity-40 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-800"
              title={s.titleT}
            >
              Title Case
            </button>
            <button
              onClick={() => setText("")}
              disabled={!text}
              className="flex items-center gap-1 rounded-lg border border-rose-200 px-2 py-1 text-[11px] font-medium text-rose-600 hover:bg-rose-50 disabled:opacity-40 dark:border-rose-900/50 dark:text-rose-400 dark:hover:bg-rose-950/30"
              title={s.clearT}
            >
              <Trash2 className="h-3 w-3" />
              <span>{s.clear}</span>
            </button>
          </div>
        </div>

        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder={s.placeholder}
          rows={10}
          className="w-full resize-y rounded-xl border border-zinc-200 bg-zinc-50/50 p-4 font-mono text-sm leading-relaxed text-zinc-900 focus:border-emerald-500 focus:bg-white focus:outline-none focus:ring-1 focus:ring-emerald-500 dark:border-zinc-800 dark:bg-zinc-950/50 dark:text-zinc-100"
        />

        {/* Footer actions & reading estimates */}
        <div className="mt-4 flex flex-col gap-4 border-t border-zinc-100 pt-4 sm:flex-row sm:items-center sm:justify-between dark:border-zinc-800">
          <div className="flex flex-wrap items-center gap-4 text-xs text-zinc-500 dark:text-zinc-400">
            <span className="flex items-center gap-1">
              <BookOpen className="h-3.5 w-3.5 text-emerald-500" />
              {s.reading} <strong className="text-zinc-700 dark:text-zinc-200">~{stats.readingTimeMinutes} min</strong>
            </span>
            <span className="flex items-center gap-1">
              <Clock className="h-3.5 w-3.5 text-blue-500" />
              {s.speaking} <strong className="text-zinc-700 dark:text-zinc-200">~{stats.speakingTimeMinutes} min</strong>
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={copyToClipboard}
              disabled={!text}
              className="flex items-center gap-1.5 rounded-xl border border-zinc-200 bg-white px-3.5 py-2 text-xs font-semibold text-zinc-700 hover:bg-zinc-50 disabled:opacity-40 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-200"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-500" />
                  <span>{s.copied}</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  <span>{s.copy}</span>
                </>
              )}
            </button>
            <button
              onClick={downloadTxt}
              disabled={!text}
              className="flex items-center gap-1.5 rounded-xl bg-emerald-600 px-3.5 py-2 text-xs font-semibold text-white hover:bg-emerald-500 disabled:opacity-40"
            >
              <Download className="h-3.5 w-3.5" />
              <span>{s.download}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Keyword Density Table */}
      {stats.topKeywords.length > 0 && (
        <div className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-zinc-700 dark:text-zinc-300">
            <Hash className="h-3.5 w-3.5 text-emerald-500" />
            <span>{s.density}</span>
          </div>

          <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-5">
            {stats.topKeywords.map((k) => (
              <div
                key={k.word}
                className="flex flex-col rounded-xl border border-zinc-100 bg-zinc-50 p-2.5 dark:border-zinc-800 dark:bg-zinc-950"
              >
                <span className="truncate text-xs font-bold text-zinc-800 dark:text-zinc-200">
                  {k.word}
                </span>
                <span className="mt-0.5 text-[11px] text-zinc-500 dark:text-zinc-400">
                  {k.count} {s.times} ({k.percent}%)
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      <AdBanner slot="action-card" />
    </div>
  );
};
