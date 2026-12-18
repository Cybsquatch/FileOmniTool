"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { Dropzone } from "./Dropzone";
import { AdBanner } from "../ads/AdBanner";
import { useLanguage, type Language } from "@/lib/i18n/context";
import { AlertCircle, Download, Loader2, Printer, RefreshCw, ShieldCheck } from "lucide-react";

// head: share of the photo height taken by the face, chin to crown (min, max)
const SIZES = [
  { id: "35x45", w: 35, h: 45, head: [0.7, 0.8], places: "IT · EU · UK" },
  { id: "35x40", w: 35, h: 40, head: [0.7, 0.8], places: "IT" },
  { id: "2x2in", w: 50.8, h: 50.8, head: [0.5, 0.69], places: "US" },
  { id: "30x40", w: 30, h: 40, head: [0.6, 0.75], places: "BR 3×4" },
] as const;

const PX_PER_MM = 300 / 25.4;
const SHEET = { w: 152, h: 102 }; // 10x15 cm photo paper
const VIEW_H = 360;

const STRINGS: Record<Language, Record<string, string>> = {
  it: {
    drop: "Trascina qui una foto frontale del viso (JPG, PNG, WebP)", privacy: "La foto del tuo viso resta sul dispositivo: ritaglio e foglio di stampa si fanno nel browser, senza upload.",
    size: "Formato", zoom: "Ingrandimento", hint: "Trascina la foto per centrare il viso nell'ovale: mento in basso, testa in alto.",
    white: "Sostituisci lo sfondo con il bianco (AI)", whiteNote: "Usalo solo se l'ufficio lo accetta. Gli Stati Uniti, per esempio, rifiutano le foto modificate con software o AI: meglio scattare davanti a un muro bianco.",
    working: "Rimozione dello sfondo...", single: "Scarica foto singola", sheet: "Scarica foglio 10×15 cm", copies: "{n} copie per foglio",
    print: "Stampa il foglio su carta fotografica 10×15 cm a dimensione reale, senza adattamento alla pagina.",
    rules: "Le regole cambiano tra Paesi e uffici: controlla quelle ufficiali prima di consegnare la foto. Germania e Francia, per i propri documenti, vogliono foto di professionisti o cabine autorizzate.",
    again: "Altra foto", error: "Impossibile leggere la foto.", aiError: "Rimozione dello sfondo non riuscita. Puoi comunque usare la foto originale.",
  },
  en: {
    drop: "Drop a front-facing photo of your face (JPG, PNG, WebP)", privacy: "Your face photo stays on your device: cropping and print sheet are made in the browser, with no upload.",
    size: "Format", zoom: "Zoom", hint: "Drag the photo to centre your face in the oval: chin at the bottom, top of the head at the top.",
    white: "Replace the background with white (AI)", whiteNote: "Use it only if the office accepts it. The US, for example, rejects photos changed with software or AI: it's better to shoot against a white wall.",
    working: "Removing background...", single: "Download single photo", sheet: "Download 4×6 in sheet", copies: "{n} copies per sheet",
    print: "Print the sheet on 10×15 cm (4×6 in) photo paper at actual size, without fit-to-page.",
    rules: "Rules differ by country and office: check the official ones before submitting. Germany and France require photos from approved photographers or booths for their own ID documents.",
    again: "Another photo", error: "The photo can't be read.", aiError: "Background removal failed. You can still use the original photo.",
  },
  es: {
    drop: "Arrastra aquí una foto frontal de tu cara (JPG, PNG, WebP)", privacy: "La foto de tu cara se queda en tu dispositivo: el recorte y la hoja se hacen en el navegador, sin subirla.",
    size: "Formato", zoom: "Ampliación", hint: "Arrastra la foto para centrar la cara en el óvalo: barbilla abajo, cabeza arriba.",
    white: "Cambiar el fondo por blanco (IA)", whiteNote: "Úsalo solo si la oficina lo acepta. Estados Unidos, por ejemplo, rechaza fotos modificadas con programas o IA: es mejor hacerla ante una pared blanca.",
    working: "Quitando el fondo...", single: "Descargar foto suelta", sheet: "Descargar hoja 10×15 cm", copies: "{n} copias por hoja",
    print: "Imprime la hoja en papel fotográfico de 10×15 cm a tamaño real, sin ajustar a la página.",
    rules: "Las normas cambian según el país y la oficina: consulta las oficiales antes de entregar la foto. Alemania y Francia exigen para sus documentos fotos de profesionales o cabinas autorizadas.",
    again: "Otra foto", error: "No se puede leer la foto.", aiError: "No se pudo quitar el fondo. Puedes usar la foto original.",
  },
  fr: {
    drop: "Déposez une photo de face de votre visage (JPG, PNG, WebP)", privacy: "La photo de votre visage reste sur votre appareil : recadrage et planche se font dans le navigateur, sans envoi.",
    size: "Format", zoom: "Zoom", hint: "Faites glisser la photo pour centrer le visage dans l'ovale : menton en bas, sommet du crâne en haut.",
    white: "Remplacer le fond par du blanc (IA)", whiteNote: "À n'utiliser que si l'administration l'accepte. Les États-Unis, par exemple, refusent les photos modifiées par logiciel ou IA : mieux vaut se placer devant un mur blanc.",
    working: "Suppression du fond...", single: "Télécharger la photo", sheet: "Télécharger la planche 10×15 cm", copies: "{n} photos par planche",
    print: "Imprimez la planche sur papier photo 10×15 cm en taille réelle, sans ajustement à la page.",
    rules: "Les règles varient selon les pays et les administrations. En France, les photos des titres officiels doivent venir d'un photographe ou d'une cabine agréés : vérifiez toujours la règle officielle.",
    again: "Autre photo", error: "Impossible de lire la photo.", aiError: "La suppression du fond a échoué. Vous pouvez utiliser la photo d'origine.",
  },
  de: {
    drop: "Frontales Foto Ihres Gesichts hier ablegen (JPG, PNG, WebP)", privacy: "Ihr Gesichtsfoto bleibt auf dem Gerät: Zuschnitt und Druckbogen entstehen im Browser, ohne Upload.",
    size: "Format", zoom: "Zoom", hint: "Foto ziehen, bis das Gesicht im Oval sitzt: Kinn unten, Scheitel oben.",
    white: "Hintergrund durch Weiß ersetzen (KI)", whiteNote: "Nur verwenden, wenn die Behörde es akzeptiert. Die USA lehnen zum Beispiel mit Software oder KI veränderte Fotos ab: Besser vor einer weißen Wand fotografieren.",
    working: "Hintergrund wird entfernt...", single: "Einzelfoto herunterladen", sheet: "Bogen 10×15 cm herunterladen", copies: "{n} Fotos pro Bogen",
    print: "Bogen in Originalgröße auf Fotopapier 10×15 cm drucken, ohne Seitenanpassung.",
    rules: "Für deutsche Personalausweise und Reisepässe werden seit Mai 2025 nur digitale Fotos von registrierten Anbietern oder der Behörde akzeptiert. Prüfen Sie für andere Zwecke die offiziellen Vorgaben.",
    again: "Weiteres Foto", error: "Das Foto kann nicht gelesen werden.", aiError: "Hintergrund konnte nicht entfernt werden. Sie können das Originalfoto verwenden.",
  },
  pt: {
    drop: "Arraste aqui uma foto frontal do rosto (JPG, PNG, WebP)", privacy: "A foto do seu rosto fica no dispositivo: o recorte e a folha são feitos no navegador, sem upload.",
    size: "Formato", zoom: "Zoom", hint: "Arraste a foto para centralizar o rosto no oval: queixo embaixo, topo da cabeça em cima.",
    white: "Trocar o fundo por branco (IA)", whiteNote: "Use só se o órgão aceitar. Os Estados Unidos, por exemplo, recusam fotos alteradas com programas ou IA: é melhor fotografar diante de uma parede branca.",
    working: "Removendo o fundo...", single: "Baixar foto única", sheet: "Baixar folha 10×15 cm", copies: "{n} cópias por folha",
    print: "Imprima a folha em papel fotográfico 10×15 cm em tamanho real, sem ajustar à página.",
    rules: "As regras mudam conforme o país e o órgão: confira as oficiais antes de entregar a foto. Alemanha e França exigem, para os seus documentos, fotos de profissionais ou cabines autorizadas.",
    again: "Outra foto", error: "Não foi possível ler a foto.", aiError: "Não foi possível remover o fundo. Você pode usar a foto original.",
  },
};

/** How many copies fit on the sheet, trying both orientations of the photo paper. */
function sheetLayout(w: number, h: number) {
  const gap = 2;
  const fit = (W: number, H: number) => ({ W, H, cols: Math.floor((W + gap) / (w + gap)), rows: Math.floor((H + gap) / (h + gap)) });
  const a = fit(SHEET.w, SHEET.h);
  const b = fit(SHEET.h, SHEET.w);
  return { gap, ...(a.cols * a.rows >= b.cols * b.rows ? a : b) };
}

export const PassportPhotoTool: React.FC = () => {
  const { language } = useLanguage();
  const s = STRINGS[language] ?? STRINGS.en;
  const [file, setFile] = useState<File | null>(null);
  const [original, setOriginal] = useState<ImageBitmap | null>(null);
  const [cutout, setCutout] = useState<HTMLCanvasElement | null>(null);
  const [white, setWhite] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [sizeId, setSizeId] = useState<string>("35x45");
  const [zoom, setZoom] = useState(1);
  const [offset, setOffset] = useState({ x: 0, y: 0 }); // share of the frame size
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const drag = useRef<{ x: number; y: number; ox: number; oy: number } | null>(null);

  const size = SIZES.find((z) => z.id === sizeId) ?? SIZES[0];
  const source: ImageBitmap | HTMLCanvasElement | null = white && cutout ? cutout : original;
  const viewW = Math.round((VIEW_H * size.w) / size.h);

  const render = useCallback(
    (ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number) => {
      if (!source) return;
      ctx.save();
      ctx.beginPath();
      ctx.rect(x, y, w, h);
      ctx.clip();
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(x, y, w, h);
      ctx.imageSmoothingQuality = "high";
      const k = Math.max(w / source.width, h / source.height) * zoom;
      const dw = source.width * k;
      const dh = source.height * k;
      ctx.drawImage(source, x + (w - dw) / 2 + offset.x * w, y + (h - dh) / 2 + offset.y * h, dw, dh);
      ctx.restore();
    },
    [source, zoom, offset],
  );

  useEffect(() => {
    const c = canvasRef.current;
    if (!c || !source) return;
    c.width = viewW * 2;
    c.height = VIEW_H * 2;
    render(c.getContext("2d")!, 0, 0, c.width, c.height);
  }, [render, source, viewW]);

  const pick = async (files: File[]) => {
    if (!files[0]) return;
    setError("");
    try {
      const bmp = await createImageBitmap(files[0], { imageOrientation: "from-image" });
      setOriginal(bmp);
      setFile(files[0]);
      setCutout(null);
      setWhite(false);
      setZoom(1);
      setOffset({ x: 0, y: 0 });
    } catch {
      setError(s.error);
    }
  };

  const toggleWhite = async (on: boolean) => {
    setWhite(on);
    if (!on || cutout || !file) return;
    setBusy(true);
    setError("");
    try {
      const { removeBackground } = await import("@/lib/client-engines/bg-remove-engine");
      setCutout((await removeBackground(file, "person")).cutout);
    } catch (err) {
      console.error(err);
      setWhite(false);
      setError(s.aiError);
    } finally {
      setBusy(false);
    }
  };

  const save = (canvas: HTMLCanvasElement, name: string) =>
    canvas.toBlob(
      (b) => {
        if (!b) return;
        const url = URL.createObjectURL(b);
        const a = document.createElement("a");
        a.href = url;
        a.download = name;
        document.body.appendChild(a);
        a.click();
        a.remove();
        setTimeout(() => URL.revokeObjectURL(url), 10000);
      },
      "image/jpeg",
      0.95,
    );

  const downloadSingle = () => {
    const c = document.createElement("canvas");
    // 600 DPI, so the file is large enough for online portals too
    c.width = Math.round(size.w * PX_PER_MM * 2);
    c.height = Math.round(size.h * PX_PER_MM * 2);
    render(c.getContext("2d")!, 0, 0, c.width, c.height);
    save(c, `photo_${size.id}.jpg`);
  };

  const layout = sheetLayout(size.w, size.h);

  const downloadSheet = () => {
    const c = document.createElement("canvas");
    c.width = Math.round(layout.W * PX_PER_MM);
    c.height = Math.round(layout.H * PX_PER_MM);
    const ctx = c.getContext("2d")!;
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, c.width, c.height);
    const left = (layout.W - layout.cols * size.w - (layout.cols - 1) * layout.gap) / 2;
    const top = (layout.H - layout.rows * size.h - (layout.rows - 1) * layout.gap) / 2;
    ctx.strokeStyle = "#b4b4b8";
    for (let r = 0; r < layout.rows; r++) {
      for (let q = 0; q < layout.cols; q++) {
        const [x, y, w, h] = [left + q * (size.w + layout.gap), top + r * (size.h + layout.gap), size.w, size.h].map((v) => Math.round(v * PX_PER_MM));
        render(ctx, x, y, w, h);
        ctx.strokeRect(x - 0.5, y - 0.5, w + 1, h + 1); // cutting guide
      }
    }
    save(c, `photo_${size.id}_sheet_10x15.jpg`);
  };

  const onPointerMove = (e: React.PointerEvent) => {
    const d = drag.current;
    if (!d) return;
    const rect = e.currentTarget.getBoundingClientRect();
    setOffset({ x: d.ox + (e.clientX - d.x) / rect.width, y: d.oy + (e.clientY - d.y) / rect.height });
  };

  const headH = ((size.head[0] + size.head[1]) / 2) * 100;

  return (
    <div className="space-y-6">
      <div className="flex items-start gap-2.5 rounded-xl border border-emerald-200 bg-emerald-50/60 p-3 text-xs text-emerald-800 dark:border-emerald-900/60 dark:bg-emerald-950/30 dark:text-emerald-300">
        <ShieldCheck className="h-4 w-4 shrink-0" />
        <span>{s.privacy}</span>
      </div>
      {!original && <Dropzone accept="image/jpeg,image/png,image/webp" multiple={false} maxSizeMB={40} onFilesSelected={pick} helperText={s.drop} />}
      {error && (
        <div role="alert" className="flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 p-3 text-xs text-red-700 dark:border-red-900/60 dark:bg-red-950/30 dark:text-red-300">
          <AlertCircle className="h-4 w-4 shrink-0" /> <span>{error}</span>
        </div>
      )}
      {original && (
        <div className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
          <div className="flex flex-col items-center gap-6 md:flex-row md:items-start">
            <div className="shrink-0 space-y-2 text-center" style={{ width: viewW }}>
              <div
                className="relative cursor-grab touch-none overflow-hidden border border-zinc-300 active:cursor-grabbing"
                style={{ width: viewW, height: VIEW_H }}
                onPointerDown={(e) => {
                  e.currentTarget.setPointerCapture(e.pointerId);
                  drag.current = { x: e.clientX, y: e.clientY, ox: offset.x, oy: offset.y };
                }}
                onPointerMove={onPointerMove}
                onPointerUp={() => (drag.current = null)}
                onPointerCancel={() => (drag.current = null)}
              >
                <canvas ref={canvasRef} className="h-full w-full" />
                <div
                  className="pointer-events-none absolute left-1/2 -translate-x-1/2 rounded-[50%] border-2 border-dashed border-emerald-500"
                  style={{ height: `${headH}%`, top: `${(100 - headH) * 0.42}%`, aspectRatio: "0.74" }}
                />
                {busy && (
                  <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-white/80 text-xs font-semibold text-emerald-800">
                    <Loader2 className="h-6 w-6 animate-spin" /> {s.working}
                  </div>
                )}
              </div>
              <p className="text-xs text-zinc-500">{s.hint}</p>
            </div>

            <div className="w-full flex-1 space-y-5">
              <div>
                <div className="text-xs font-semibold text-zinc-700 dark:text-zinc-300">{s.size}</div>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {SIZES.map((z) => (
                    <button
                      key={z.id}
                      onClick={() => setSizeId(z.id)}
                      className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${sizeId === z.id ? "bg-emerald-600 text-white" : "border border-zinc-200 text-zinc-600 hover:bg-zinc-100 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-800"}`}
                    >
                      {z.id === "2x2in" ? "51×51" : `${z.w}×${z.h}`} mm <span className="opacity-70">{z.places}</span>
                    </button>
                  ))}
                </div>
              </div>
              <label className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300">
                {s.zoom}: {Math.round(zoom * 100)}%
                <input type="range" min={1} max={4} step={0.01} value={zoom} onChange={(e) => setZoom(Number(e.target.value))} className="mt-2 w-full accent-emerald-600" />
              </label>
              <label className="flex cursor-pointer items-start gap-2 text-xs text-zinc-700 dark:text-zinc-300">
                <input type="checkbox" checked={white} disabled={busy} onChange={(e) => void toggleWhite(e.target.checked)} className="mt-0.5 accent-emerald-600" />
                <span>
                  <span className="font-semibold">{s.white}</span>
                  <span className="mt-0.5 block text-zinc-500">{s.whiteNote}</span>
                </span>
              </label>
              <div className="flex flex-wrap gap-2">
                <button data-action="download" disabled={busy} onClick={downloadSheet} className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-700 disabled:opacity-50">
                  <Printer className="h-4 w-4" /> {s.sheet}
                </button>
                <button data-action="download" disabled={busy} onClick={downloadSingle} className="inline-flex items-center gap-2 rounded-xl border border-emerald-600 px-5 py-2.5 text-sm font-semibold text-emerald-700 transition hover:bg-emerald-50 disabled:opacity-50 dark:text-emerald-400 dark:hover:bg-emerald-950/40">
                  <Download className="h-4 w-4" /> {s.single}
                </button>
                <button onClick={() => setOriginal(null)} className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-300 px-4 py-2.5 text-xs font-semibold text-zinc-600 dark:border-zinc-700 dark:text-zinc-300">
                  <RefreshCw className="h-3.5 w-3.5" /> {s.again}
                </button>
              </div>
              <p className="text-xs text-zinc-500">
                {s.copies.replace("{n}", String(layout.cols * layout.rows))}. {s.print}
              </p>
              <p className="rounded-xl bg-amber-50 p-3 text-xs text-amber-900 dark:bg-amber-950/30 dark:text-amber-200">{s.rules}</p>
            </div>
          </div>
          <div className="mt-6">
            <AdBanner slot="action-card" />
          </div>
        </div>
      )}
    </div>
  );
};
