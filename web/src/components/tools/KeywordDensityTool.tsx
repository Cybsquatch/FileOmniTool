"use client";

import React, { useState, useMemo } from "react";
import { Search, BarChart3, Filter } from "lucide-react";
import { useLanguage, type Language } from "@/lib/i18n/context";

const STRINGS: Record<Language, Record<string, string>> = {
  it: {
    sample: "La SEO on-page è fondamentale per posizionarsi primi su Google. Conoscere la densità delle parole chiave ti permette di evitare il keyword stuffing e ottimizzare i tuoi articoli per i motori di ricerca. FileOmniTool offre i migliori strumenti gratuiti per analizzare testo, contenuti e parole chiave direttamente nel tuo browser senza installare alcun programma.",
    title: "Analisi della densità delle parole chiave SEO",
    filter: "Filtra le stopword (articoli, preposizioni, congiunzioni)",
    placeholder: "Incolla qui il tuo testo o articolo per calcolare le metriche SEO...",
    total: "Parole totali",
    unique: "Parole univoche",
    reading: "Tempo di lettura",
    variety: "Varietà lessicale",
    g1: "Parole singole (1-gram)",
    g2: "Coppie di parole (2-gram)",
    g3: "Frasi di 3 parole (3-gram)",
    keyword: "Parola chiave / frase",
    count: "Occorrenze",
    density: "Densità %",
    rating: "Valutazione SEO",
    optimal: "Ottimale (1-3%)",
    excessive: "Eccessiva (>3.5%)",
    low: "Bassa (<1%)",
  },
  en: {
    sample: "On-page SEO is essential to rank first on Google. Knowing your keyword density helps you avoid keyword stuffing and optimize your articles for search engines. FileOmniTool offers the best free tools to analyze text, content and keywords right in your browser without installing any software.",
    title: "SEO keyword density analysis",
    filter: "Filter stopwords (articles, prepositions, conjunctions)",
    placeholder: "Paste your text or article here to compute SEO metrics...",
    total: "Total words",
    unique: "Unique words",
    reading: "Reading time",
    variety: "Lexical variety",
    g1: "Single words (1-gram)",
    g2: "Word pairs (2-gram)",
    g3: "3-word phrases (3-gram)",
    keyword: "Keyword / phrase",
    count: "Occurrences",
    density: "Density %",
    rating: "SEO rating",
    optimal: "Optimal (1-3%)",
    excessive: "Excessive (>3.5%)",
    low: "Low (<1%)",
  },
  es: {
    sample: "El SEO on-page es fundamental para posicionarse primero en Google. Conocer la densidad de palabras clave te permite evitar el keyword stuffing y optimizar tus artículos para los buscadores. FileOmniTool ofrece las mejores herramientas gratuitas para analizar texto, contenidos y palabras clave directamente en tu navegador sin instalar ningún programa.",
    title: "Análisis de densidad de palabras clave SEO",
    filter: "Filtrar stopwords (artículos, preposiciones, conjunciones)",
    placeholder: "Pega aquí tu texto o artículo para calcular las métricas SEO...",
    total: "Palabras totales",
    unique: "Palabras únicas",
    reading: "Tiempo de lectura",
    variety: "Variedad léxica",
    g1: "Palabras sueltas (1-gram)",
    g2: "Pares de palabras (2-gram)",
    g3: "Frases de 3 palabras (3-gram)",
    keyword: "Palabra clave / frase",
    count: "Apariciones",
    density: "Densidad %",
    rating: "Valoración SEO",
    optimal: "Óptima (1-3%)",
    excessive: "Excesiva (>3.5%)",
    low: "Baja (<1%)",
  },
  fr: {
    sample: "Le SEO on-page est essentiel pour se classer premier sur Google. Connaître la densité de vos mots-clés vous permet d'éviter le keyword stuffing et d'optimiser vos articles pour les moteurs de recherche. FileOmniTool propose les meilleurs outils gratuits pour analyser texte, contenus et mots-clés directement dans votre navigateur, sans rien installer.",
    title: "Analyse de la densité des mots-clés SEO",
    filter: "Filtrer les mots vides (articles, prépositions, conjonctions)",
    placeholder: "Collez ici votre texte ou article pour calculer les métriques SEO...",
    total: "Mots au total",
    unique: "Mots uniques",
    reading: "Temps de lecture",
    variety: "Variété lexicale",
    g1: "Mots seuls (1-gram)",
    g2: "Paires de mots (2-gram)",
    g3: "Expressions de 3 mots (3-gram)",
    keyword: "Mot-clé / expression",
    count: "Occurrences",
    density: "Densité %",
    rating: "Évaluation SEO",
    optimal: "Optimale (1-3 %)",
    excessive: "Excessive (>3,5 %)",
    low: "Faible (<1 %)",
  },
  de: {
    sample: "On-Page-SEO ist entscheidend, um bei Google auf Platz eins zu landen. Wer die Keyword-Dichte kennt, vermeidet Keyword-Stuffing und optimiert seine Artikel für Suchmaschinen. FileOmniTool bietet die besten kostenlosen Tools, um Texte, Inhalte und Keywords direkt im Browser zu analysieren, ohne Software zu installieren.",
    title: "SEO-Keyword-Dichte-Analyse",
    filter: "Stoppwörter filtern (Artikel, Präpositionen, Konjunktionen)",
    placeholder: "Text oder Artikel hier einfügen, um die SEO-Kennzahlen zu berechnen...",
    total: "Wörter gesamt",
    unique: "Eindeutige Wörter",
    reading: "Lesezeit",
    variety: "Lexikalische Vielfalt",
    g1: "Einzelwörter (1-Gramm)",
    g2: "Wortpaare (2-Gramm)",
    g3: "3-Wort-Phrasen (3-Gramm)",
    keyword: "Keyword / Phrase",
    count: "Vorkommen",
    density: "Dichte %",
    rating: "SEO-Bewertung",
    optimal: "Optimal (1-3 %)",
    excessive: "Zu hoch (>3,5 %)",
    low: "Niedrig (<1 %)",
  },
  pt: {
    sample: "O SEO on-page é fundamental para ficar em primeiro no Google. Conhecer a densidade de palavras-chave ajuda a evitar o keyword stuffing e a otimizar seus artigos para os mecanismos de busca. O FileOmniTool oferece as melhores ferramentas gratuitas para analisar texto, conteúdo e palavras-chave direto no navegador, sem instalar nenhum programa.",
    title: "Análise de densidade de palavras-chave SEO",
    filter: "Filtrar stopwords (artigos, preposições, conjunções)",
    placeholder: "Cole aqui seu texto ou artigo para calcular as métricas de SEO...",
    total: "Total de palavras",
    unique: "Palavras únicas",
    reading: "Tempo de leitura",
    variety: "Variedade lexical",
    g1: "Palavras isoladas (1-gram)",
    g2: "Pares de palavras (2-gram)",
    g3: "Frases de 3 palavras (3-gram)",
    keyword: "Palavra-chave / frase",
    count: "Ocorrências",
    density: "Densidade %",
    rating: "Avaliação SEO",
    optimal: "Ideal (1-3%)",
    excessive: "Excessiva (>3,5%)",
    low: "Baixa (<1%)",
  },
};

const ITALIAN_STOPWORDS = new Set([
  "il", "lo", "la", "i", "gli", "le", "un", "uno", "una", "di", "a", "da", "in", "con", "su",
  "per", "tra", "fra", "e", "ed", "o", "ma", "se", "perché", "che", "chi", "cui", "quale",
  "non", "si", "ci", "vi", "ne", "del", "dello", "della", "dei", "degli", "delle", "al", "allo",
  "alla", "ai", "agli", "alle", "dal", "dallo", "dalla", "dai", "dagli", "dalle", "nel", "nello",
  "nella", "nei", "negli", "nelle", "sul", "sullo", "sulla", "sui", "sugli", "sulle", "è", "ha",
  "sono", "hanno", "come", "anche", "più", "questo", "questa", "questi", "queste", "quello", "quella"
]);

const ENGLISH_STOPWORDS = new Set([
  "the", "be", "to", "of", "and", "a", "in", "that", "have", "i", "it", "for", "not", "on",
  "with", "he", "as", "you", "do", "at", "this", "but", "his", "by", "from", "they", "we",
  "say", "her", "she", "or", "an", "will", "my", "one", "all", "would", "there", "their", "what"
]);

interface KeywordItem {
  phrase: string;
  count: number;
  density: number;
}

export const KeywordDensityTool: React.FC = () => {
  const { language } = useLanguage();
  const s = STRINGS[language] ?? STRINGS.en;
  const [text, setText] = useState<string>(
    s.sample
  );
  const [filterStopwords, setFilterStopwords] = useState<boolean>(true);
  const [activeTab, setActiveTab] = useState<1 | 2 | 3>(1);

  const analysis = useMemo(() => {
    if (!text.trim()) {
      return { totalWords: 0, uniqueWords: 0, oneGrams: [], twoGrams: [], threeGrams: [] };
    }

    const cleanTokens = text
      .toLowerCase()
      .replace(/[.,\/#!$%\^&\*;:{}=\-_`~()?"'«»]/g, " ")
      .split(/\s+/)
      .filter((w) => w.length > 1 && !/^\d+$/.test(w));

    const totalWords = cleanTokens.length;
    if (totalWords === 0) {
      return { totalWords: 0, uniqueWords: 0, oneGrams: [], twoGrams: [], threeGrams: [] };
    }

    const countMap = (ngrams: string[]): KeywordItem[] => {
      const map = new Map<string, number>();
      ngrams.forEach((item) => {
        map.set(item, (map.get(item) || 0) + 1);
      });

      return Array.from(map.entries())
        .map(([phrase, count]) => ({
          phrase,
          count,
          density: parseFloat(((count / totalWords) * 100).toFixed(2)),
        }))
        .sort((a, b) => b.count - a.count || a.phrase.localeCompare(b.phrase))
        .slice(0, 20);
    };

    // 1-grams
    const tokensFor1 = filterStopwords
      ? cleanTokens.filter((w) => !ITALIAN_STOPWORDS.has(w) && !ENGLISH_STOPWORDS.has(w))
      : cleanTokens;
    const oneGrams = countMap(tokensFor1);

    // 2-grams
    const pairs: string[] = [];
    for (let i = 0; i < cleanTokens.length - 1; i++) {
      const w1 = cleanTokens[i];
      const w2 = cleanTokens[i + 1];
      if (filterStopwords && (ITALIAN_STOPWORDS.has(w1) && ITALIAN_STOPWORDS.has(w2))) continue;
      pairs.push(`${w1} ${w2}`);
    }
    const twoGrams = countMap(pairs);

    // 3-grams
    const triplets: string[] = [];
    for (let i = 0; i < cleanTokens.length - 2; i++) {
      const w1 = cleanTokens[i];
      const w2 = cleanTokens[i + 1];
      const w3 = cleanTokens[i + 2];
      triplets.push(`${w1} ${w2} ${w3}`);
    }
    const threeGrams = countMap(triplets);

    return {
      totalWords,
      uniqueWords: new Set(cleanTokens).size,
      oneGrams,
      twoGrams,
      threeGrams,
    };
  }, [text, filterStopwords]);

  const activeList =
    activeTab === 1 ? analysis.oneGrams : activeTab === 2 ? analysis.twoGrams : analysis.threeGrams;

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-zinc-100 pb-4 dark:border-zinc-800">
          <div className="flex items-center gap-2">
            <Search className="h-5 w-5 text-emerald-600" />
            <h3 className="font-semibold text-zinc-900 dark:text-white">{s.title}</h3>
          </div>

          <label className="flex cursor-pointer items-center gap-2 text-xs font-semibold text-zinc-700 dark:text-zinc-300">
            <input
              type="checkbox"
              checked={filterStopwords}
              onChange={(e) => setFilterStopwords(e.target.checked)}
              className="rounded text-emerald-600 focus:ring-emerald-500"
            />
            <span>{s.filter}</span>
          </label>
        </div>

        {/* Text Input */}
        <div className="mt-4">
          <textarea
            rows={8}
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder={s.placeholder}
            className="w-full rounded-xl border border-zinc-200 bg-zinc-50 p-4 font-sans text-xs leading-relaxed text-zinc-900 focus:outline-none dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-200"
          />
        </div>

        {/* Overview Stats */}
        <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-4">
          <div className="rounded-xl border border-zinc-100 bg-zinc-50/50 p-3 text-center dark:border-zinc-800 dark:bg-zinc-950">
            <div className="text-xl font-black text-zinc-900 dark:text-white">{analysis.totalWords}</div>
            <div className="text-[11px] text-zinc-500">{s.total}</div>
          </div>
          <div className="rounded-xl border border-zinc-100 bg-zinc-50/50 p-3 text-center dark:border-zinc-800 dark:bg-zinc-950">
            <div className="text-xl font-black text-zinc-900 dark:text-white">{analysis.uniqueWords}</div>
            <div className="text-[11px] text-zinc-500">{s.unique}</div>
          </div>
          <div className="rounded-xl border border-zinc-100 bg-zinc-50/50 p-3 text-center dark:border-zinc-800 dark:bg-zinc-950">
            <div className="text-xl font-black text-emerald-600">
              {Math.max(1, Math.round(analysis.totalWords / 200))} min
            </div>
            <div className="text-[11px] text-zinc-500">{s.reading}</div>
          </div>
          <div className="rounded-xl border border-zinc-100 bg-zinc-50/50 p-3 text-center dark:border-zinc-800 dark:bg-zinc-950">
            <div className="text-xl font-black text-purple-600">
              {analysis.totalWords > 0 ? ((analysis.uniqueWords / analysis.totalWords) * 100).toFixed(0) + "%" : "0%"}
            </div>
            <div className="text-[11px] text-zinc-500">{s.variety}</div>
          </div>
        </div>

        {/* N-Gram Tabs */}
        <div className="mt-6">
          <div className="flex border-b border-zinc-200 dark:border-zinc-800">
            {[
              { id: 1, label: s.g1 },
              { id: 2, label: s.g2 },
              { id: 3, label: s.g3 },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as 1 | 2 | 3)}
                className={`border-b-2 px-4 py-2.5 text-xs font-semibold transition ${
                  activeTab === tab.id
                    ? "border-emerald-600 text-emerald-600 dark:text-emerald-400"
                    : "border-transparent text-zinc-500 hover:text-zinc-700 dark:text-zinc-400"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Table */}
          <div className="mt-4 overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-zinc-200 text-zinc-500 dark:border-zinc-800 dark:text-zinc-400">
                  <th className="pb-2 font-semibold">{s.keyword}</th>
                  <th className="pb-2 text-right font-semibold">{s.count}</th>
                  <th className="pb-2 text-right font-semibold">{s.density}</th>
                  <th className="pb-2 text-right font-semibold">{s.rating}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-100 dark:divide-zinc-800/60">
                {activeList.map((item, idx) => {
                  let badge = (
                    <span className="rounded bg-emerald-100 px-2 py-0.5 font-semibold text-[10px] text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">
                      {s.optimal}
                    </span>
                  );
                  if (item.density > 3.5) {
                    badge = (
                      <span className="rounded bg-rose-100 px-2 py-0.5 font-semibold text-[10px] text-rose-800 dark:bg-rose-950 dark:text-rose-300">
                        {s.excessive}
                      </span>
                    );
                  } else if (item.density < 1) {
                    badge = (
                      <span className="rounded bg-zinc-100 px-2 py-0.5 font-semibold text-[10px] text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300">
                        {s.low}
                      </span>
                    );
                  }

                  return (
                    <tr key={idx} className="hover:bg-zinc-50/60 dark:hover:bg-zinc-950/40">
                      <td className="py-2.5 font-medium text-zinc-900 dark:text-zinc-100">{item.phrase}</td>
                      <td className="py-2.5 text-right font-mono font-semibold text-zinc-700 dark:text-zinc-300">
                        {item.count}
                      </td>
                      <td className="py-2.5 text-right font-mono font-bold text-zinc-900 dark:text-white">
                        {item.density}%
                      </td>
                      <td className="py-2.5 text-right">{badge}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};
