"use client";

import React, { useState, useMemo } from "react";
import { Sparkles, Check, AlertCircle } from "lucide-react";
import { useLanguage, type Language } from "@/lib/i18n/context";

const STRINGS: Record<Language, Record<string, string>> = {
  it: {
    presets: "Pattern comuni preconfigurati",
    regex: "Espressione regolare (RegEx)",
    ph: "Inserisci il tuo pattern...",
    invalid: "Sintassi dell'espressione regolare non valida.",
    testText: "Testo di prova",
    highlight: "Evidenziazione corrispondenze",
    one: "corrispondenza trovata",
    many: "corrispondenze trovate",
    details: "Dettaglio gruppi e corrispondenze",
    matchText: "Testo corrispondente",
    pos: "Posizione",
    groups: "Gruppi catturati",
    char: "Carattere",
    noGroups: "Nessun gruppo",
    test: "Scrivi a vendite@esempio.it per supporto commerciale oppure a privacy@azienda.it per questioni legali.",
    n_email: "Email",
    x_email: "Contattaci a info@esempio.it oppure supporto@google.com per domande.",
    n_url: "Indirizzo URL",
    x_url: "Visita https://www.fileomnitool.com o https://github.com/cybsquatch.",
    n_ip: "Indirizzo IPv4",
    x_ip: "Router locale: 192.168.1.1, server DNS: 8.8.8.8 e 1.1.1.1.",
    n_date: "Data GG/MM/AAAA",
    x_date: "L'evento si terrà il 15/10/2026 e terminerà il 20/10/2026.",
    n_hex: "Colore HEX",
    x_hex: "Colore primario #10b981, sfondo #ffffff e testo scuro #18181b.",
  },
  en: {
    presets: "Common preset patterns",
    regex: "Regular expression (RegEx)",
    ph: "Enter your pattern...",
    invalid: "Invalid regular expression syntax.",
    testText: "Test text",
    highlight: "Highlighted matches",
    one: "match found",
    many: "matches found",
    details: "Groups and matches detail",
    matchText: "Matched text",
    pos: "Position",
    groups: "Captured groups",
    char: "Character",
    noGroups: "No groups",
    test: "Write to sales@example.com for commercial support or to privacy@company.com for legal matters.",
    n_email: "Email",
    x_email: "Contact us at info@example.com or support@google.com with any questions.",
    n_url: "URL address",
    x_url: "Visit https://www.fileomnitool.com or https://github.com/cybsquatch.",
    n_ip: "IPv4 address",
    x_ip: "Local router: 192.168.1.1, DNS servers: 8.8.8.8 and 1.1.1.1.",
    n_date: "Date DD/MM/YYYY",
    x_date: "The event takes place on 15/10/2026 and ends on 20/10/2026.",
    n_hex: "HEX color",
    x_hex: "Primary color #10b981, background #ffffff and dark text #18181b.",
  },
  es: {
    presets: "Patrones comunes predefinidos",
    regex: "Expresión regular (RegEx)",
    ph: "Introduce tu patrón...",
    invalid: "Sintaxis de expresión regular no válida.",
    testText: "Texto de prueba",
    highlight: "Coincidencias resaltadas",
    one: "coincidencia encontrada",
    many: "coincidencias encontradas",
    details: "Detalle de grupos y coincidencias",
    matchText: "Texto coincidente",
    pos: "Posición",
    groups: "Grupos capturados",
    char: "Carácter",
    noGroups: "Sin grupos",
    test: "Escribe a ventas@ejemplo.es para soporte comercial o a privacidad@empresa.es para cuestiones legales.",
    n_email: "Email",
    x_email: "Contáctanos en info@ejemplo.es o soporte@google.com si tienes dudas.",
    n_url: "Dirección URL",
    x_url: "Visita https://www.fileomnitool.com o https://github.com/cybsquatch.",
    n_ip: "Dirección IPv4",
    x_ip: "Router local: 192.168.1.1, servidores DNS: 8.8.8.8 y 1.1.1.1.",
    n_date: "Fecha DD/MM/AAAA",
    x_date: "El evento se celebrará el 15/10/2026 y terminará el 20/10/2026.",
    n_hex: "Color HEX",
    x_hex: "Color primario #10b981, fondo #ffffff y texto oscuro #18181b.",
  },
  fr: {
    presets: "Modèles courants prédéfinis",
    regex: "Expression régulière (RegEx)",
    ph: "Saisissez votre motif...",
    invalid: "Syntaxe d'expression régulière invalide.",
    testText: "Texte de test",
    highlight: "Correspondances surlignées",
    one: "correspondance trouvée",
    many: "correspondances trouvées",
    details: "Détail des groupes et correspondances",
    matchText: "Texte correspondant",
    pos: "Position",
    groups: "Groupes capturés",
    char: "Caractère",
    noGroups: "Aucun groupe",
    test: "Écrivez à ventes@exemple.fr pour le support commercial ou à confidentialite@entreprise.fr pour les questions juridiques.",
    n_email: "E-mail",
    x_email: "Contactez-nous à info@exemple.fr ou support@google.com pour toute question.",
    n_url: "Adresse URL",
    x_url: "Visitez https://www.fileomnitool.com ou https://github.com/cybsquatch.",
    n_ip: "Adresse IPv4",
    x_ip: "Routeur local : 192.168.1.1, serveurs DNS : 8.8.8.8 et 1.1.1.1.",
    n_date: "Date JJ/MM/AAAA",
    x_date: "L'événement aura lieu le 15/10/2026 et se terminera le 20/10/2026.",
    n_hex: "Couleur HEX",
    x_hex: "Couleur principale #10b981, fond #ffffff et texte foncé #18181b.",
  },
  de: {
    presets: "Häufige vordefinierte Muster",
    regex: "Regulärer Ausdruck (RegEx)",
    ph: "Muster eingeben...",
    invalid: "Ungültige Syntax des regulären Ausdrucks.",
    testText: "Testtext",
    highlight: "Hervorgehobene Treffer",
    one: "Treffer gefunden",
    many: "Treffer gefunden",
    details: "Details zu Gruppen und Treffern",
    matchText: "Gefundener Text",
    pos: "Position",
    groups: "Erfasste Gruppen",
    char: "Zeichen",
    noGroups: "Keine Gruppen",
    test: "Schreiben Sie an vertrieb@beispiel.de für kommerziellen Support oder an datenschutz@firma.de für rechtliche Fragen.",
    n_email: "E-Mail",
    x_email: "Kontaktieren Sie uns unter info@beispiel.de oder support@google.com bei Fragen.",
    n_url: "URL-Adresse",
    x_url: "Besuchen Sie https://www.fileomnitool.com oder https://github.com/cybsquatch.",
    n_ip: "IPv4-Adresse",
    x_ip: "Lokaler Router: 192.168.1.1, DNS-Server: 8.8.8.8 und 1.1.1.1.",
    n_date: "Datum TT/MM/JJJJ",
    x_date: "Die Veranstaltung findet am 15/10/2026 statt und endet am 20/10/2026.",
    n_hex: "HEX-Farbe",
    x_hex: "Primärfarbe #10b981, Hintergrund #ffffff und dunkler Text #18181b.",
  },
  pt: {
    presets: "Padrões comuns predefinidos",
    regex: "Expressão regular (RegEx)",
    ph: "Digite o seu padrão...",
    invalid: "Sintaxe de expressão regular inválida.",
    testText: "Texto de teste",
    highlight: "Correspondências destacadas",
    one: "correspondência encontrada",
    many: "correspondências encontradas",
    details: "Detalhes de grupos e correspondências",
    matchText: "Texto correspondente",
    pos: "Posição",
    groups: "Grupos capturados",
    char: "Caractere",
    noGroups: "Nenhum grupo",
    test: "Escreva para vendas@exemplo.com.br para suporte comercial ou para privacidade@empresa.com.br para questões jurídicas.",
    n_email: "E-mail",
    x_email: "Fale conosco em info@exemplo.com.br ou suporte@google.com se tiver dúvidas.",
    n_url: "Endereço URL",
    x_url: "Visite https://www.fileomnitool.com ou https://github.com/cybsquatch.",
    n_ip: "Endereço IPv4",
    x_ip: "Roteador local: 192.168.1.1, servidores DNS: 8.8.8.8 e 1.1.1.1.",
    n_date: "Data DD/MM/AAAA",
    x_date: "O evento acontecerá em 15/10/2026 e terminará em 20/10/2026.",
    n_hex: "Cor HEX",
    x_hex: "Cor primária #10b981, fundo #ffffff e texto escuro #18181b.",
  },
};

interface RegexPreset {
  name: string;
  pattern: string;
  flags: string;
  sample?: string;
}

const PRESETS: RegexPreset[] = [
  {
    name: "email",
    pattern: "[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}",
    flags: "g",
  },
  {
    name: "url",
    pattern: "https?:\\/\\/[\\w\\.-]+(?:\\.[\\w\\.-]+)+[\\w\\-\\._~:/?#[\\]@!$&'()*+,;=.]+",
    flags: "g",
  },
  {
    name: "ip",
    pattern: "\\b(?:(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\\.){3}(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\\b",
    flags: "g",
  },
  {
    name: "date",
    pattern: "\\b(0[1-9]|[12][0-9]|3[01])\\/(0[1-9]|1[0-2])\\/([0-9]{4})\\b",
    flags: "g",
  },
  {
    name: "hex",
    pattern: "#([a-fA-F0-9]{6}|[a-fA-F0-9]{3})\\b",
    flags: "g",
  },
];

export const RegexTesterTool: React.FC = () => {
  const { language } = useLanguage();
  const s = STRINGS[language] ?? STRINGS.en;
  const [pattern, setPattern] = useState<string>("[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}");
  const [flagG, setFlagG] = useState(true);
  const [flagI, setFlagI] = useState(false);
  const [flagM, setFlagM] = useState(false);
  const [flagS, setFlagS] = useState(false);

  const [testString, setTestString] = useState<string>(s.test);
  const presets = PRESETS.map((p) => ({ ...p, label: s["n_" + p.name], sample: s["x_" + p.name] }));

  const flags = `${flagG ? "g" : ""}${flagI ? "i" : ""}${flagM ? "m" : ""}${flagS ? "s" : ""}`;

  const { matches, error, highlightedHtml } = useMemo(() => {
    if (!pattern) return { matches: [], error: null, highlightedHtml: testString };

    try {
      const regex = new RegExp(pattern, flags);
      const allMatches: { text: string; index: number; groups: string[] }[] = [];

      if (flagG) {
        let m: RegExpExecArray | null;
        let lastIdx = -1;
        while ((m = regex.exec(testString)) !== null) {
          if (m.index === lastIdx) break; // Avoid infinite loop on zero-width match
          lastIdx = m.index;
          allMatches.push({
            text: m[0],
            index: m.index,
            groups: m.slice(1),
          });
        }
      } else {
        const m = regex.exec(testString);
        if (m) {
          allMatches.push({
            text: m[0],
            index: m.index,
            groups: m.slice(1),
          });
        }
      }

      // Highlighted HTML
      let html = "";
      let lastIndex = 0;
      allMatches.forEach((match) => {
        const before = testString.slice(lastIndex, match.index);
        html += escapeHtml(before);
        html += `<mark class="bg-emerald-300 text-emerald-950 font-semibold px-1 rounded dark:bg-emerald-500 dark:text-zinc-950">${escapeHtml(
          match.text
        )}</mark>`;
        lastIndex = match.index + match.text.length;
      });
      html += escapeHtml(testString.slice(lastIndex));

      return { matches: allMatches, error: null, highlightedHtml: html };
    } catch (err: unknown) {
      return {
        matches: [],
        error: err instanceof Error ? err.message : s.invalid,
        highlightedHtml: escapeHtml(testString),
      };
    }
  }, [pattern, flags, testString, s.invalid]);

  function escapeHtml(str: string): string {
    return str
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/\n/g, "<br/>");
  }

  const applyPreset = (preset: RegexPreset) => {
    setPattern(preset.pattern);
    setTestString(preset.sample ?? "");
    setFlagG(preset.flags.includes("g"));
    setFlagI(preset.flags.includes("i"));
    setFlagM(preset.flags.includes("m"));
    setFlagS(preset.flags.includes("s"));
  };

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
        {/* Presets */}
        <div>
          <label className="text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
            {s.presets}
          </label>
          <div className="mt-2 flex flex-wrap gap-2">
            {presets.map((p) => (
              <button
                key={p.name}
                type="button"
                onClick={() => applyPreset(p)}
                className="rounded-lg border border-zinc-200 bg-zinc-50 px-3 py-1.5 text-xs font-semibold text-zinc-700 hover:bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300"
              >
                {p.label}
              </button>
            ))}
          </div>
        </div>

        {/* Regex Input Bar */}
        <div className="mt-6">
          <label className="text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
            {s.regex}
          </label>
          <div className="mt-2 flex items-center rounded-xl border border-zinc-200 bg-zinc-50 px-3 py-2 font-mono text-sm dark:border-zinc-800 dark:bg-zinc-950">
            <span className="text-zinc-400">/</span>
            <input
              type="text"
              value={pattern}
              onChange={(e) => setPattern(e.target.value)}
              placeholder={s.ph}
              className="flex-1 bg-transparent px-2 text-zinc-900 focus:outline-none dark:text-white"
            />
            <span className="text-zinc-400">/{flags}</span>
          </div>
        </div>

        {/* Flag toggles */}
        <div className="mt-3 flex flex-wrap items-center gap-4 text-xs">
          <span className="font-semibold text-zinc-500">Flag:</span>
          <label className="flex items-center gap-1.5 cursor-pointer">
            <input
              type="checkbox"
              checked={flagG}
              onChange={(e) => setFlagG(e.target.checked)}
              className="rounded text-emerald-600"
            />
            <span>Global (g)</span>
          </label>
          <label className="flex items-center gap-1.5 cursor-pointer">
            <input
              type="checkbox"
              checked={flagI}
              onChange={(e) => setFlagI(e.target.checked)}
              className="rounded text-emerald-600"
            />
            <span>Case Insensitive (i)</span>
          </label>
          <label className="flex items-center gap-1.5 cursor-pointer">
            <input
              type="checkbox"
              checked={flagM}
              onChange={(e) => setFlagM(e.target.checked)}
              className="rounded text-emerald-600"
            />
            <span>Multiline (m)</span>
          </label>
          <label className="flex items-center gap-1.5 cursor-pointer">
            <input
              type="checkbox"
              checked={flagS}
              onChange={(e) => setFlagS(e.target.checked)}
              className="rounded text-emerald-600"
            />
            <span>DotAll (s)</span>
          </label>
        </div>

        {error && (
          <div className="mt-4 flex items-center gap-2 rounded-xl bg-red-50 p-3 text-xs text-red-600 dark:bg-red-950/50 dark:text-red-400">
            <AlertCircle className="h-4 w-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {/* Test String & Highlight Output */}
        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-2">
          <div>
            <label className="text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
              {s.testText}
            </label>
            <textarea
              rows={10}
              value={testString}
              onChange={(e) => setTestString(e.target.value)}
              className="mt-2 w-full rounded-xl border border-zinc-200 bg-zinc-50 p-4 font-mono text-xs leading-relaxed text-zinc-900 focus:outline-none dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-200"
            />
          </div>

          <div>
            <div className="flex items-center justify-between">
              <label className="text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                {s.highlight}
              </label>
              <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-xs font-bold text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">
                {matches.length} {matches.length === 1 ? s.one : s.many}
              </span>
            </div>
            <div
              dangerouslySetInnerHTML={{ __html: highlightedHtml }}
              className="mt-2 min-h-[160px] max-h-60 overflow-y-auto rounded-xl border border-zinc-200 bg-zinc-50 p-4 font-mono text-xs leading-relaxed text-zinc-800 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-200"
            />
          </div>
        </div>

        {/* Matches table */}
        {matches.length > 0 && (
          <div className="mt-6 border-t border-zinc-100 pt-6 dark:border-zinc-800">
            <div className="text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
              {s.details}
            </div>
            <div className="mt-3 max-h-48 overflow-y-auto rounded-xl border border-zinc-200 dark:border-zinc-800">
              <table className="w-full text-left text-xs">
                <thead className="bg-zinc-100 text-zinc-600 dark:bg-zinc-800 dark:text-zinc-300">
                  <tr>
                    <th className="p-2.5 font-semibold">#</th>
                    <th className="p-2.5 font-semibold">{s.matchText}</th>
                    <th className="p-2.5 font-semibold">{s.pos}</th>
                    <th className="p-2.5 font-semibold">{s.groups}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-200 dark:divide-zinc-800 font-mono">
                  {matches.map((m, idx) => (
                    <tr key={idx} className="hover:bg-zinc-50 dark:hover:bg-zinc-950">
                      <td className="p-2.5 text-zinc-400">{idx + 1}</td>
                      <td className="p-2.5 font-bold text-emerald-600 dark:text-emerald-400">{m.text}</td>
                      <td className="p-2.5 text-zinc-500">{s.char} #{m.index}</td>
                      <td className="p-2.5 text-zinc-600 dark:text-zinc-400">
                        {m.groups.length > 0 ? m.groups.join(", ") : s.noGroups}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
