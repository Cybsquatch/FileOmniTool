"use client";

import React, { useEffect, useState } from "react";
import { Dropzone } from "./Dropzone";
import { AdBanner } from "../ads/AdBanner";
import { decodeAudioFile, encodeAudioToMp3 } from "@/lib/client-engines/audio-engine";
import { useLanguage, type Language } from "@/lib/i18n/context";
import { formatBytes } from "@/lib/security-guard";
import { AlertCircle, ArrowDown, ArrowUp, Combine, Download, Loader2, RefreshCw, Trash2 } from "lucide-react";

const STRINGS: Record<Language, Record<string, string>> = {
  it: { drop: "Trascina qui due o più file audio da unire (MP3, WAV, M4A, OGG)", order: "Ordine di unione", up: "Sposta su", down: "Sposta giù", remove: "Rimuovi", join: "Unisci in un MP3", working: "Unione in corso...", error: "Impossibile leggere «{f}».", fail: "Unione non riuscita. Prova con file più brevi.", done: "File audio uniti", download: "Scarica MP3", again: "Nuova unione" },
  en: { drop: "Drop two or more audio files to join (MP3, WAV, M4A, OGG)", order: "Joining order", up: "Move up", down: "Move down", remove: "Remove", join: "Join into one MP3", working: "Joining...", error: "Can't read “{f}”.", fail: "Joining failed. Try shorter files.", done: "Audio files joined", download: "Download MP3", again: "Start over" },
  es: { drop: "Arrastra dos o más audios para unirlos (MP3, WAV, M4A, OGG)", order: "Orden de unión", up: "Subir", down: "Bajar", remove: "Quitar", join: "Unir en un MP3", working: "Uniendo...", error: "No se puede leer «{f}».", fail: "No se pudo unir. Prueba con archivos más cortos.", done: "Audios unidos", download: "Descargar MP3", again: "Nueva unión" },
  fr: { drop: "Déposez au moins deux fichiers audio à fusionner (MP3, WAV, M4A, OGG)", order: "Ordre de fusion", up: "Monter", down: "Descendre", remove: "Retirer", join: "Fusionner en un MP3", working: "Fusion en cours...", error: "Impossible de lire « {f} ».", fail: "La fusion a échoué. Essayez des fichiers plus courts.", done: "Fichiers audio fusionnés", download: "Télécharger le MP3", again: "Recommencer" },
  de: { drop: "Zwei oder mehr Audiodateien zum Verbinden ablegen (MP3, WAV, M4A, OGG)", order: "Reihenfolge", up: "Nach oben", down: "Nach unten", remove: "Entfernen", join: "Zu einer MP3 verbinden", working: "Wird verbunden...", error: "„{f}“ kann nicht gelesen werden.", fail: "Verbinden fehlgeschlagen. Versuchen Sie kürzere Dateien.", done: "Audiodateien verbunden", download: "MP3 herunterladen", again: "Neu beginnen" },
  pt: { drop: "Arraste dois ou mais áudios para juntar (MP3, WAV, M4A, OGG)", order: "Ordem de junção", up: "Subir", down: "Descer", remove: "Remover", join: "Juntar em um MP3", working: "Juntando...", error: "Não foi possível ler “{f}”.", fail: "Não foi possível juntar. Tente arquivos menores.", done: "Áudios unidos", download: "Baixar MP3", again: "Recomeçar" },
};

export const AudioJoinerTool: React.FC = () => {
  const { language } = useLanguage();
  const s = STRINGS[language] ?? STRINGS.en;
  const [files, setFiles] = useState<File[]>([]);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [out, setOut] = useState<{ url: string; size: number } | null>(null);

  useEffect(() => () => {
    if (out) URL.revokeObjectURL(out.url);
  }, [out]);

  const move = (i: number, d: number) =>
    setFiles((p) => {
      const n = [...p];
      [n[i], n[i + d]] = [n[i + d], n[i]];
      return n;
    });

  const join = async () => {
    setBusy(true);
    setError("");
    let current = "";
    try {
      const buffers: AudioBuffer[] = [];
      for (const f of files) {
        current = f.name;
        buffers.push(await decodeAudioFile(f));
      }
      current = "";
      // Decoding already resamples every file to the device rate, so lengths just add up
      const channels = Math.min(2, Math.max(...buffers.map((b) => b.numberOfChannels)));
      const joined = new AudioBuffer({ length: buffers.reduce((n, b) => n + b.length, 0), numberOfChannels: channels, sampleRate: buffers[0].sampleRate });
      for (let ch = 0; ch < channels; ch++) {
        let at = 0;
        for (const b of buffers) {
          joined.copyToChannel(b.getChannelData(Math.min(ch, b.numberOfChannels - 1)), ch, at);
          at += b.length;
        }
      }
      const mp3 = await encodeAudioToMp3(joined, 192);
      setOut({ url: URL.createObjectURL(mp3), size: mp3.size });
    } catch (err) {
      console.error(err);
      setError(current ? s.error.replace("{f}", current) : s.fail);
    } finally {
      setBusy(false);
    }
  };

  const icon = "rounded p-1 text-zinc-500 hover:bg-zinc-100 disabled:opacity-30 dark:hover:bg-zinc-800";

  return (
    <div className="space-y-6">
      {!out && <Dropzone accept="audio/*,.mp3,.wav,.m4a,.ogg,.aac,.flac" multiple maxSizeMB={80} onFilesSelected={(f) => setFiles((p) => [...p, ...f])} helperText={s.drop} />}
      {error && (
        <div role="alert" className="flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 p-3 text-xs text-red-700 dark:border-red-900/60 dark:bg-red-950/30 dark:text-red-300">
          <AlertCircle className="h-4 w-4 shrink-0" /> <span>{error}</span>
        </div>
      )}
      {!out && files.length > 0 && (
        <div className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
          <h4 className="text-sm font-semibold text-zinc-900 dark:text-white">{s.order}</h4>
          <ol className="mt-3 divide-y divide-zinc-100 text-xs dark:divide-zinc-800">
            {files.map((f, i) => (
              <li key={`${f.name}-${i}`} className="flex items-center gap-2 py-2">
                <span className="w-5 font-mono text-zinc-400">{i + 1}</span>
                <span className="min-w-0 flex-1 truncate text-zinc-800 dark:text-zinc-200">
                  {f.name} <span className="text-zinc-400">({formatBytes(f.size)})</span>
                </span>
                <button className={icon} disabled={busy || i === 0} onClick={() => move(i, -1)} aria-label={s.up}>
                  <ArrowUp className="h-4 w-4" />
                </button>
                <button className={icon} disabled={busy || i === files.length - 1} onClick={() => move(i, 1)} aria-label={s.down}>
                  <ArrowDown className="h-4 w-4" />
                </button>
                <button className={icon} disabled={busy} onClick={() => setFiles((p) => p.filter((_, j) => j !== i))} aria-label={s.remove}>
                  <Trash2 className="h-4 w-4" />
                </button>
              </li>
            ))}
          </ol>
          <button onClick={join} disabled={busy || files.length < 2} className="mt-5 inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-6 py-2.5 text-sm font-semibold text-white hover:bg-emerald-700 disabled:opacity-50">
            {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : <Combine className="h-4 w-4" />} {busy ? s.working : s.join}
          </button>
        </div>
      )}
      {out && (
        <div className="space-y-4 rounded-2xl border border-emerald-200 bg-emerald-50/40 p-6 text-center dark:border-emerald-900/60 dark:bg-emerald-950/20">
          <h3 className="font-bold text-zinc-900 dark:text-white">
            {s.done} <span className="text-xs font-normal text-zinc-500">({formatBytes(out.size)})</span>
          </h3>
          <audio controls src={out.url} className="mx-auto w-full max-w-md" />
          <div className="flex flex-wrap justify-center gap-3">
            <a href={out.url} download="joined.mp3" data-action="download" className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-6 py-3 text-sm font-bold text-white hover:bg-emerald-700">
              <Download className="h-4 w-4" /> {s.download}
            </a>
            <button
              onClick={() => {
                setOut(null);
                setFiles([]);
              }}
              className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-300 bg-white px-4 py-3 text-xs font-semibold text-zinc-700 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-200"
            >
              <RefreshCw className="h-3.5 w-3.5" /> {s.again}
            </button>
          </div>
          <AdBanner slot="action-card" />
        </div>
      )}
    </div>
  );
};
