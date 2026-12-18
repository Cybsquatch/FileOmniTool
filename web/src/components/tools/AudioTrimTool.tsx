"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { Dropzone } from "./Dropzone";
import { AdBanner } from "../ads/AdBanner";
import { decodeAudioFile, encodeAudioToMp3, sliceAudioBuffer } from "@/lib/client-engines/audio-engine";
import { formatBytes, sanitizeFileName } from "@/lib/security-guard";
import { useLanguage, type Language } from "@/lib/i18n/context";
import { CheckCircle2, Download, Loader2, Play, RefreshCw, Scissors, Square } from "lucide-react";

const MIN_CLIP = 0.1;

const STRINGS: Record<Language, Record<string, string>> = {
  it: { drop: "Trascina la canzone o traccia audio da tagliare (MP3, WAV, OGG, M4A)", decodeErr: "Impossibile leggere il file audio selezionato.", err: "Errore durante il taglio audio.", loading: "Lettura dell'audio...", total: "Durata totale", change: "Cambia file", hint: "Trascina i due bordi sulla forma d'onda, oppure scrivi i secondi esatti.", start: "Inizio (secondi)", end: "Fine (secondi)", clip: "Durata del ritaglio", play: "Ascolta il ritaglio", stop: "Ferma", fadeIn: "Dissolvenza iniziale", fadeOut: "Dissolvenza finale", trimming: "Taglio in corso...", trim: "Taglia e salva MP3", done: "Audio tagliato", download: "Scarica MP3", edit: "Modifica il taglio", another: "Taglia un altro audio", wave: "Forma d'onda" },
  en: { drop: "Drop the song or audio track to cut (MP3, WAV, OGG, M4A)", decodeErr: "The selected audio file can't be read.", err: "Error while cutting the audio.", loading: "Reading audio...", total: "Total length", change: "Change file", hint: "Drag the two edges on the waveform, or type the exact seconds.", start: "Start (seconds)", end: "End (seconds)", clip: "Clip length", play: "Play the clip", stop: "Stop", fadeIn: "Fade in", fadeOut: "Fade out", trimming: "Cutting...", trim: "Cut and save MP3", done: "Audio cut", download: "Download MP3", edit: "Adjust the cut", another: "Cut another file", wave: "Waveform" },
  es: { drop: "Arrastra la canción o pista que quieres cortar (MP3, WAV, OGG, M4A)", decodeErr: "No se puede leer el archivo de audio.", err: "Error al cortar el audio.", loading: "Leyendo el audio...", total: "Duración total", change: "Cambiar archivo", hint: "Arrastra los dos bordes sobre la onda o escribe los segundos exactos.", start: "Inicio (segundos)", end: "Fin (segundos)", clip: "Duración del corte", play: "Escuchar el corte", stop: "Parar", fadeIn: "Fundido de entrada", fadeOut: "Fundido de salida", trimming: "Cortando...", trim: "Cortar y guardar MP3", done: "Audio cortado", download: "Descargar MP3", edit: "Ajustar el corte", another: "Cortar otro audio", wave: "Forma de onda" },
  fr: { drop: "Déposez la chanson ou la piste à couper (MP3, WAV, OGG, M4A)", decodeErr: "Impossible de lire le fichier audio.", err: "Erreur pendant la découpe.", loading: "Lecture de l'audio...", total: "Durée totale", change: "Changer de fichier", hint: "Faites glisser les deux bords sur la forme d'onde, ou saisissez les secondes exactes.", start: "Début (secondes)", end: "Fin (secondes)", clip: "Durée de l'extrait", play: "Écouter l'extrait", stop: "Arrêter", fadeIn: "Fondu d'entrée", fadeOut: "Fondu de sortie", trimming: "Découpe en cours...", trim: "Couper et enregistrer en MP3", done: "Audio coupé", download: "Télécharger le MP3", edit: "Ajuster la découpe", another: "Couper un autre audio", wave: "Forme d'onde" },
  de: { drop: "Song oder Audiospur zum Schneiden ablegen (MP3, WAV, OGG, M4A)", decodeErr: "Die Audiodatei kann nicht gelesen werden.", err: "Fehler beim Schneiden.", loading: "Audio wird gelesen...", total: "Gesamtlänge", change: "Datei wechseln", hint: "Ziehen Sie die beiden Ränder auf der Wellenform oder geben Sie die genauen Sekunden ein.", start: "Start (Sekunden)", end: "Ende (Sekunden)", clip: "Länge des Ausschnitts", play: "Ausschnitt anhören", stop: "Stopp", fadeIn: "Einblenden", fadeOut: "Ausblenden", trimming: "Wird geschnitten...", trim: "Schneiden und als MP3 speichern", done: "Audio geschnitten", download: "MP3 herunterladen", edit: "Schnitt anpassen", another: "Weitere Datei schneiden", wave: "Wellenform" },
  pt: { drop: "Arraste a música ou faixa de áudio para cortar (MP3, WAV, OGG, M4A)", decodeErr: "Não foi possível ler o arquivo de áudio.", err: "Erro ao cortar o áudio.", loading: "Lendo o áudio...", total: "Duração total", change: "Trocar arquivo", hint: "Arraste as duas bordas na forma de onda ou digite os segundos exatos.", start: "Início (segundos)", end: "Fim (segundos)", clip: "Duração do trecho", play: "Ouvir o trecho", stop: "Parar", fadeIn: "Fade de entrada", fadeOut: "Fade de saída", trimming: "Cortando...", trim: "Cortar e salvar MP3", done: "Áudio cortado", download: "Baixar MP3", edit: "Ajustar o corte", another: "Cortar outro áudio", wave: "Forma de onda" },
};

const round = (v: number) => Math.round(v * 100) / 100;
const clock = (v: number) => `${Math.floor(v / 60)}:${(v % 60).toFixed(1).padStart(4, "0")}`;

/** Loudest sample per column; long files are sampled so drawing stays instant. */
function computePeaks(buf: AudioBuffer, columns: number): number[] {
  const data = buf.getChannelData(0);
  const span = data.length / columns;
  const step = Math.max(1, Math.floor(span / 200));
  const peaks: number[] = [];
  for (let c = 0; c < columns; c++) {
    let max = 0;
    for (let i = Math.floor(c * span); i < (c + 1) * span; i += step) max = Math.max(max, Math.abs(data[i] ?? 0));
    peaks.push(max);
  }
  const top = Math.max(...peaks, 0.01);
  return peaks.map((p) => p / top);
}

/** 2-second fades, shortened on clips that are too brief for them. */
function applyFades(buf: AudioBuffer, fadeIn: boolean, fadeOut: boolean) {
  const n = Math.min(buf.sampleRate * 2, Math.floor(buf.length / 2));
  for (let ch = 0; ch < buf.numberOfChannels; ch++) {
    const d = buf.getChannelData(ch);
    for (let i = 0; i < n; i++) {
      if (fadeIn) d[i] *= i / n;
      if (fadeOut) d[d.length - 1 - i] *= i / n;
    }
  }
}

export const AudioTrimTool: React.FC = () => {
  const { language } = useLanguage();
  const s = STRINGS[language] ?? STRINGS.en;
  const [file, setFile] = useState<File | null>(null);
  const [buffer, setBuffer] = useState<AudioBuffer | null>(null);
  const [peaks, setPeaks] = useState<number[]>([]);
  const [start, setStart] = useState(0);
  const [end, setEnd] = useState(0);
  const [fadeIn, setFadeIn] = useState(false);
  const [fadeOut, setFadeOut] = useState(false);
  const [busy, setBusy] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [error, setError] = useState("");
  const [out, setOut] = useState<{ url: string; size: number } | null>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const dragging = useRef<"start" | "end" | null>(null);
  const player = useRef<AudioContext | null>(null);

  const duration = buffer?.duration ?? 0;

  const stop = useCallback(() => {
    void player.current?.close();
    player.current = null;
    setPlaying(false);
  }, []);

  useEffect(() => () => void player.current?.close(), []);
  useEffect(() => () => {
    if (out) URL.revokeObjectURL(out.url);
  }, [out]);

  useEffect(() => {
    const c = canvasRef.current;
    if (!c || !peaks.length || !duration) return;
    const ctx = c.getContext("2d")!;
    c.width = peaks.length * 3;
    c.height = 160;
    peaks.forEach((p, i) => {
      const t = ((i + 0.5) / peaks.length) * duration;
      ctx.fillStyle = t >= start && t <= end ? "#059669" : "#a1a1aa";
      const h = Math.max(2, p * 150);
      ctx.fillRect(i * 3, (160 - h) / 2, 2, h);
    });
  }, [peaks, duration, start, end, out]);

  const changeStart = (v: number) => {
    stop();
    setStart(round(Math.min(Math.max(0, v), end - MIN_CLIP)));
  };
  const changeEnd = (v: number) => {
    stop();
    setEnd(round(Math.max(Math.min(duration, v), start + MIN_CLIP)));
  };

  const load = async (files: File[]) => {
    if (!files[0]) return;
    setFile(files[0]);
    setError("");
    setBusy(true);
    try {
      const buf = await decodeAudioFile(files[0]);
      setBuffer(buf);
      setPeaks(computePeaks(buf, 300));
      setStart(0);
      setEnd(round(buf.duration));
    } catch {
      setError(s.decodeErr);
      setFile(null);
    } finally {
      setBusy(false);
    }
  };

  const clip = () => {
    const b = sliceAudioBuffer(buffer!, start, end);
    applyFades(b, fadeIn, fadeOut);
    return b;
  };

  const play = () => {
    if (playing) return stop();
    const ctx = new AudioContext();
    const node = ctx.createBufferSource();
    node.buffer = clip();
    node.connect(ctx.destination);
    node.onended = () => {
      if (player.current === ctx) stop();
    };
    node.start();
    player.current = ctx;
    setPlaying(true);
  };

  const trim = async () => {
    stop();
    setBusy(true);
    setError("");
    try {
      const mp3 = await encodeAudioToMp3(clip(), 192);
      setOut({ url: URL.createObjectURL(mp3), size: mp3.size });
    } catch (err) {
      console.error(err);
      setError(s.err);
    } finally {
      setBusy(false);
    }
  };

  const reset = () => {
    stop();
    setFile(null);
    setBuffer(null);
    setPeaks([]);
    setOut(null);
    setError("");
  };

  const timeAt = (e: React.PointerEvent) => {
    const r = e.currentTarget.getBoundingClientRect();
    return ((e.clientX - r.left) / r.width) * duration;
  };
  const dragTo = (t: number) => (dragging.current === "start" ? changeStart(t) : changeEnd(t));

  const input = "mt-1.5 w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 font-mono text-sm dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-100";
  const ghost = "inline-flex items-center gap-1.5 rounded-xl border border-zinc-300 bg-white px-4 py-2.5 text-xs font-semibold text-zinc-700 hover:bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-200";

  return (
    <div className="space-y-6">
      {!file && <Dropzone accept="audio/*,.mp3,.ogg,.wav,.m4a,.aac,.flac" multiple={false} maxSizeMB={80} onFilesSelected={load} helperText={s.drop} />}
      {error && (
        <div role="alert" className="rounded-xl bg-red-50 p-3 text-xs text-red-700 dark:bg-red-950/40 dark:text-red-300">
          {error}
        </div>
      )}
      {file && !buffer && busy && (
        <p className="flex items-center justify-center gap-2 py-10 text-sm text-zinc-600 dark:text-zinc-400">
          <Loader2 className="h-4 w-4 animate-spin" /> {s.loading}
        </p>
      )}

      {file && buffer && !out && (
        <div className="space-y-5 rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
          <div className="flex items-center justify-between gap-3">
            <div className="min-w-0">
              <h4 className="truncate font-semibold text-zinc-900 dark:text-white">{sanitizeFileName(file.name)}</h4>
              <p className="text-xs text-zinc-500">
                {formatBytes(file.size)} • {s.total}: {clock(duration)}
              </p>
            </div>
            <button onClick={reset} className="shrink-0 text-xs text-red-600 hover:underline">
              {s.change}
            </button>
          </div>

          <div>
            <div
              className="relative h-28 cursor-ew-resize touch-none select-none rounded-xl bg-zinc-100 dark:bg-zinc-800"
              onPointerDown={(e) => {
                e.currentTarget.setPointerCapture(e.pointerId);
                const t = timeAt(e);
                dragging.current = Math.abs(t - start) <= Math.abs(t - end) ? "start" : "end";
                dragTo(t);
              }}
              onPointerMove={(e) => {
                if (dragging.current) dragTo(timeAt(e));
              }}
              onPointerUp={() => (dragging.current = null)}
              onPointerCancel={() => (dragging.current = null)}
            >
              <canvas ref={canvasRef} className="h-full w-full" role="img" aria-label={s.wave} />
              {[start, end].map((t, i) => (
                <div key={i} className="pointer-events-none absolute inset-y-0 w-1 -translate-x-1/2 rounded bg-emerald-700" style={{ left: `${(t / duration) * 100}%` }}>
                  <span className="absolute left-1/2 top-1/2 h-8 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-emerald-700" />
                </div>
              ))}
            </div>
            <p className="mt-2 text-xs text-zinc-500">{s.hint}</p>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            <label className="text-xs font-semibold text-zinc-700 dark:text-zinc-300">
              {s.start}
              <input type="number" min={0} max={duration} step={0.1} value={start} onChange={(e) => changeStart(Number(e.target.value))} className={input} />
            </label>
            <label className="text-xs font-semibold text-zinc-700 dark:text-zinc-300">
              {s.end}
              <input type="number" min={0} max={duration} step={0.1} value={end} onChange={(e) => changeEnd(Number(e.target.value))} className={input} />
            </label>
            <div className="col-span-2 text-xs font-semibold text-zinc-700 sm:col-span-1 dark:text-zinc-300">
              {s.clip}
              <div className="mt-1.5 rounded-lg bg-zinc-100 px-3 py-2 font-mono text-sm dark:bg-zinc-800">{clock(end - start)}</div>
            </div>
          </div>

          <div className="flex flex-wrap gap-4 text-xs text-zinc-700 dark:text-zinc-300">
            {(
              [
                [s.fadeIn, fadeIn, setFadeIn],
                [s.fadeOut, fadeOut, setFadeOut],
              ] as const
            ).map(([label, on, set]) => (
              <label key={label} className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={on}
                  onChange={(e) => {
                    stop();
                    set(e.target.checked);
                  }}
                  className="accent-emerald-600"
                />
                {label} (2 s)
              </label>
            ))}
          </div>

          <div className="flex flex-wrap gap-3">
            <button onClick={play} disabled={busy} className={ghost}>
              {playing ? <Square className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />} {playing ? s.stop : s.play}
            </button>
            <button onClick={trim} disabled={busy} className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-700 disabled:opacity-50">
              {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : <Scissors className="h-4 w-4" />} {busy ? s.trimming : s.trim}
            </button>
          </div>
        </div>
      )}

      {out && file && (
        <div className="space-y-4 rounded-2xl border border-emerald-200 bg-emerald-50/40 p-6 text-center dark:border-emerald-900/60 dark:bg-emerald-950/20">
          <CheckCircle2 className="mx-auto h-10 w-10 text-emerald-600" />
          <h3 className="font-bold text-zinc-900 dark:text-white">
            {s.done}{" "}
            <span className="text-xs font-normal text-zinc-500">
              ({clock(end - start)} • {formatBytes(out.size)})
            </span>
          </h3>
          <audio controls src={out.url} className="mx-auto w-full max-w-md" />
          <div className="flex flex-wrap justify-center gap-3">
            <a
              href={out.url}
              download={`${sanitizeFileName(file.name).replace(/\.[a-z0-9]+$/i, "")}_cut.mp3`}
              data-action="download"
              className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-6 py-3 text-sm font-bold text-white hover:bg-emerald-700"
            >
              <Download className="h-4 w-4" /> {s.download}
            </a>
            <button onClick={() => setOut(null)} className={ghost}>
              <Scissors className="h-3.5 w-3.5" /> {s.edit}
            </button>
            <button onClick={reset} className={ghost}>
              <RefreshCw className="h-3.5 w-3.5" /> {s.another}
            </button>
          </div>
          <AdBanner slot="action-card" />
        </div>
      )}
    </div>
  );
};
