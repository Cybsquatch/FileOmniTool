"use client";

import React, { useState } from "react";
import { Link2, Copy, Check } from "lucide-react";
import { useLanguage, type Language } from "@/lib/i18n/context";

const STRINGS: Record<Language, Record<string, string>> = {
  it: {
    sample: "Come Unire Più File PDF Gratis nel 2026 Senza Installare Programmi!",
    stopwords: "il,lo,la,i,gli,le,un,uno,una,di,a,da,in,con,su,per,e,ed,o",
    title: "Generatore di slug URL SEO",
    label: "Titolo dell'articolo o della pagina web",
    placeholder: "Es. I 10 migliori strumenti per modificare file online...",
    separator: "Separatore:",
    dash: "Trattino (-) [standard SEO]",
    lower: "Forza minuscolo (lowercase)",
    compact: "Rimuovi articoli e preposizioni (slug compatto)",
    optimized: "Slug ottimizzato per Google:",
    copied: "Copiato!",
    copy: "Copia slug",
    empty: "lo-slug-apparira-qui",
    example: "Esempio di URL finale:",
    site: "https://www.tuosito.com/articoli/",
  },
  en: {
    sample: "How to Merge Multiple PDF Files for Free in 2026 Without Installing Software!",
    stopwords: "a,an,the,of,to,in,on,for,and,or,with,at,by,from",
    title: "SEO URL slug generator",
    label: "Article or web page title",
    placeholder: "E.g. The 10 Best Tools to Edit Files Online...",
    separator: "Separator:",
    dash: "Hyphen (-) [SEO standard]",
    lower: "Force lowercase",
    compact: "Remove articles and prepositions (compact slug)",
    optimized: "Google-optimized slug:",
    copied: "Copied!",
    copy: "Copy slug",
    empty: "your-slug-will-appear-here",
    example: "Example final URL:",
    site: "https://www.yoursite.com/articles/",
  },
  es: {
    sample: "¡Cómo Unir Varios PDF Gratis en 2026 Sin Instalar Programas!",
    stopwords: "el,la,los,las,un,una,unos,unas,de,del,a,al,en,con,por,para,y,e,o,u",
    title: "Generador de slugs URL SEO",
    label: "Título del artículo o de la página web",
    placeholder: "Ej. Las 10 mejores herramientas para editar archivos online...",
    separator: "Separador:",
    dash: "Guion (-) [estándar SEO]",
    lower: "Forzar minúsculas (lowercase)",
    compact: "Quitar artículos y preposiciones (slug compacto)",
    optimized: "Slug optimizado para Google:",
    copied: "¡Copiado!",
    copy: "Copiar slug",
    empty: "el-slug-aparecera-aqui",
    example: "Ejemplo de URL final:",
    site: "https://www.tusitio.com/articulos/",
  },
  fr: {
    sample: "Comment Fusionner Plusieurs PDF Gratuitement en 2026 Sans Installer de Logiciel !",
    stopwords: "le,la,les,l,un,une,des,de,du,d,a,au,aux,en,dans,sur,pour,par,avec,et,ou",
    title: "Générateur de slug d'URL SEO",
    label: "Titre de l'article ou de la page web",
    placeholder: "Ex. Les 10 meilleurs outils pour modifier des fichiers en ligne...",
    separator: "Séparateur :",
    dash: "Tiret (-) [standard SEO]",
    lower: "Forcer les minuscules (lowercase)",
    compact: "Supprimer articles et prépositions (slug compact)",
    optimized: "Slug optimisé pour Google :",
    copied: "Copié !",
    copy: "Copier le slug",
    empty: "le-slug-apparaitra-ici",
    example: "Exemple d'URL finale :",
    site: "https://www.votresite.com/articles/",
  },
  de: {
    sample: "Mehrere PDF-Dateien 2026 Kostenlos Zusammenfügen Ohne Software zu Installieren!",
    stopwords: "der,die,das,den,dem,des,ein,eine,einen,einem,einer,und,oder,in,im,mit,von,zu,zum,zur,auf,fur,an,am",
    title: "SEO-URL-Slug-Generator",
    label: "Titel des Artikels oder der Webseite",
    placeholder: "z. B. Die 10 besten Tools zum Bearbeiten von Dateien online...",
    separator: "Trennzeichen:",
    dash: "Bindestrich (-) [SEO-Standard]",
    lower: "Kleinschreibung erzwingen (lowercase)",
    compact: "Artikel und Präpositionen entfernen (kompakter Slug)",
    optimized: "Für Google optimierter Slug:",
    copied: "Kopiert!",
    copy: "Slug kopieren",
    empty: "der-slug-erscheint-hier",
    example: "Beispiel für die finale URL:",
    site: "https://www.deineseite.de/artikel/",
  },
  pt: {
    sample: "Como Juntar Vários PDFs Grátis em 2026 Sem Instalar Programas!",
    stopwords: "o,a,os,as,um,uma,uns,umas,de,do,da,dos,das,em,no,na,nos,nas,com,por,para,e,ou",
    title: "Gerador de slug de URL SEO",
    label: "Título do artigo ou da página web",
    placeholder: "Ex. As 10 melhores ferramentas para editar arquivos online...",
    separator: "Separador:",
    dash: "Hífen (-) [padrão SEO]",
    lower: "Forçar minúsculas (lowercase)",
    compact: "Remover artigos e preposições (slug compacto)",
    optimized: "Slug otimizado para o Google:",
    copied: "Copiado!",
    copy: "Copiar slug",
    empty: "o-slug-aparecera-aqui",
    example: "Exemplo de URL final:",
    site: "https://www.seusite.com/artigos/",
  },
};

export const SlugGeneratorTool: React.FC = () => {
  const { language } = useLanguage();
  const s = STRINGS[language] ?? STRINGS.en;
  const [inputTitle, setInputTitle] = useState<string>(
    s.sample
  );
  const [separator, setSeparator] = useState<"-" | "_">("-");
  const [lowercase, setLowercase] = useState<boolean>(true);
  const [removeStopwords, setRemoveStopwords] = useState<boolean>(false);
  const [copied, setCopied] = useState(false);

  const generateSlug = (): string => {
    if (!inputTitle.trim()) return "";

    // Normalize accents / diacritics
    let str = inputTitle
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, ""); // Remove accents: è -> e

    if (lowercase) {
      str = str.toLowerCase();
    }

    // Split words
    let words = str.split(/[^a-zA-Z0-9]+/g).filter(Boolean);

    if (removeStopwords) {
      const stopwords = new Set(s.stopwords.split(","));
      words = words.filter((w) => !stopwords.has(w.toLowerCase()));
    }

    return words.join(separator);
  };

  const slug = generateSlug();

  const handleCopy = () => {
    if (!slug) return;
    navigator.clipboard.writeText(slug);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
        <div className="flex items-center gap-2 border-b border-zinc-100 pb-4 dark:border-zinc-800">
          <Link2 className="h-5 w-5 text-emerald-600" />
          <h3 className="font-semibold text-zinc-900 dark:text-white">{s.title}</h3>
        </div>

        {/* Input */}
        <div className="mt-6">
          <label className="text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
            {s.label}
          </label>
          <input
            type="text"
            value={inputTitle}
            onChange={(e) => setInputTitle(e.target.value)}
            placeholder={s.placeholder}
            className="mt-2 w-full rounded-xl border border-zinc-200 bg-zinc-50 p-3.5 text-sm font-medium text-zinc-900 focus:outline-none dark:border-zinc-800 dark:bg-zinc-950 dark:text-white"
          />
        </div>

        {/* Options */}
        <div className="mt-6 flex flex-wrap items-center gap-6">
          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold text-zinc-500">{s.separator}</span>
            <select
              value={separator}
              onChange={(e) => setSeparator(e.target.value as "-" | "_")}
              className="rounded-lg border border-zinc-200 bg-zinc-50 px-3 py-1.5 text-xs text-zinc-800 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-200"
            >
              <option value="-">{s.dash}</option>
              <option value="_">Underscore (_) [snake_case]</option>
            </select>
          </div>

          <label className="flex items-center gap-2 text-xs font-semibold text-zinc-700 dark:text-zinc-300 cursor-pointer">
            <input
              type="checkbox"
              checked={lowercase}
              onChange={(e) => setLowercase(e.target.checked)}
              className="rounded text-emerald-600"
            />
            <span>{s.lower}</span>
          </label>

          <label className="flex items-center gap-2 text-xs font-semibold text-zinc-700 dark:text-zinc-300 cursor-pointer">
            <input
              type="checkbox"
              checked={removeStopwords}
              onChange={(e) => setRemoveStopwords(e.target.checked)}
              className="rounded text-emerald-600"
            />
            <span>{s.compact}</span>
          </label>
        </div>

        {/* Output */}
        <div className="mt-6 rounded-xl border border-emerald-200 bg-emerald-50/50 p-4 dark:border-emerald-900/50 dark:bg-emerald-950/20">
          <div className="flex items-center justify-between pb-2">
            <span className="text-xs font-bold text-emerald-950 dark:text-emerald-300">
              {s.optimized}
            </span>
            <button
              onClick={handleCopy}
              className="flex items-center gap-1 rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-semibold text-white shadow-sm hover:bg-emerald-500"
            >
              {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
              <span>{copied ? s.copied : s.copy}</span>
            </button>
          </div>

          <div className="rounded-lg border border-emerald-300/40 bg-white p-3 font-mono text-sm font-bold text-emerald-800 dark:border-emerald-900 dark:bg-zinc-900 dark:text-emerald-400 select-all">
            {slug || s.empty}
          </div>

          <p className="mt-2 text-[11px] text-zinc-500">
            {s.example} <span className="font-mono">{s.site}{slug || "..."}</span>
          </p>
        </div>
      </div>
    </div>
  );
};
