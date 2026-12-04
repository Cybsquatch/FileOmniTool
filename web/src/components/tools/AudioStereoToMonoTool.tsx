"use client";

import React, { useState } from "react";
import { Dropzone } from "./Dropzone";
import { decodeAudioFile, encodeAudioToWav, encodeAudioToMp3 } from "@/lib/client-engines/audio-engine";
import { formatBytes, sanitizeFileName } from "@/lib/security-guard";
import { Radio, Download, CheckCircle2, Loader2, RefreshCw } from "lucide-react";
import { useLanguage, type Language } from "@/lib/i18n/context";

const STRINGS: Record<Language, Record<string, string>> = {
  it: {
    err: "Errore durante la conversione in mono.",
    drop: "Trascina qui il file audio stereo da convertire in traccia mono",
    change: "Cambia file",
    format: "Formato:",
    mp3: "MP3 (ottimizzato per voce/podcast)",
    wav: "WAV lossless (qualità non compressa)",
    merging: "Unione canali L+R...",
    convert: "Converti in traccia mono",
    done: "Audio convertito in mono con successo!",
    merged: "Canali fusi al centro",
    finalSize: "Dimensione finale",
    download: "Scarica file mono",
    another: "Converti un altro file",
  },
  en: {
    err: "Error while converting to mono.",
    drop: "Drop the stereo audio file here to convert it to a mono track",
    change: "Change file",
    format: "Format:",
    mp3: "MP3 (optimized for voice/podcasts)",
    wav: "WAV lossless (uncompressed quality)",
    merging: "Merging L+R channels...",
    convert: "Convert to mono track",
    done: "Audio converted to mono successfully!",
    merged: "Channels merged to the center",
    finalSize: "Final size",
    download: "Download mono file",
    another: "Convert another file",
  },
  es: {
    err: "Error al convertir a mono.",
    drop: "Arrastra aquí el archivo de audio estéreo para convertirlo en pista mono",
    change: "Cambiar archivo",
    format: "Formato:",
    mp3: "MP3 (optimizado para voz/podcast)",
    wav: "WAV sin pérdida (calidad sin comprimir)",
    merging: "Uniendo canales L+R...",
    convert: "Convertir a pista mono",
    done: "¡Audio convertido a mono con éxito!",
    merged: "Canales fusionados en el centro",
    finalSize: "Tamaño final",
    download: "Descargar archivo mono",
    another: "Convertir otro archivo",
  },
  fr: {
    err: "Erreur lors de la conversion en mono.",
    drop: "Déposez ici le fichier audio stéréo pour le convertir en piste mono",
    change: "Changer de fichier",
    format: "Format :",
    mp3: "MP3 (optimisé pour la voix/les podcasts)",
    wav: "WAV sans perte (qualité non compressée)",
    merging: "Fusion des canaux G+D...",
    convert: "Convertir en piste mono",
    done: "Audio converti en mono avec succès !",
    merged: "Canaux fusionnés au centre",
    finalSize: "Taille finale",
    download: "Télécharger le fichier mono",
    another: "Convertir un autre fichier",
  },
  de: {
    err: "Fehler bei der Umwandlung in Mono.",
    drop: "Stereo-Audiodatei hierher ziehen, um sie in eine Monospur umzuwandeln",
    change: "Datei ändern",
    format: "Format:",
    mp3: "MP3 (optimiert für Sprache/Podcasts)",
    wav: "WAV verlustfrei (unkomprimierte Qualität)",
    merging: "L+R-Kanäle werden zusammengeführt...",
    convert: "In Monospur umwandeln",
    done: "Audio erfolgreich in Mono umgewandelt!",
    merged: "Kanäle mittig zusammengeführt",
    finalSize: "Endgröße",
    download: "Mono-Datei herunterladen",
    another: "Weitere Datei umwandeln",
  },
  pt: {
    err: "Erro ao converter para mono.",
    drop: "Arraste aqui o arquivo de áudio estéreo para convertê-lo em faixa mono",
    change: "Trocar arquivo",
    format: "Formato:",
    mp3: "MP3 (otimizado para voz/podcast)",
    wav: "WAV sem perdas (qualidade sem compressão)",
    merging: "Unindo canais L+R...",
    convert: "Converter em faixa mono",
    done: "Áudio convertido para mono com sucesso!",
    merged: "Canais unidos ao centro",
    finalSize: "Tamanho final",
    download: "Baixar arquivo mono",
    another: "Converter outro arquivo",
  },
};

export const AudioStereoToMonoTool: React.FC = () => {
  const { language } = useLanguage();
  const s = STRINGS[language] ?? STRINGS.en;
  const [file, setFile] = useState<File | null>(null);
  const [format, setFormat] = useState<"mp3" | "wav">("mp3");
  const [processing, setProcessing] = useState(false);
  const [downloadUrl, setDownloadUrl] = useState<string | null>(null);
  const [resultSize, setResultSize] = useState<number | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleFilesSelected = (files: File[]) => {
    if (files.length > 0) {
      setFile(files[0]);
      setDownloadUrl(null);
      setError(null);
    }
  };

  const handleProcess = async () => {
    if (!file) return;

    try {
      setProcessing(true);
      setError(null);

      // 1. Decodifica
      const origBuffer = await decodeAudioFile(file);

      // 2. Crea buffer a 1 canale (mono)
      const audioCtx = new (window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext)();
      const monoBuffer = audioCtx.createBuffer(1, origBuffer.length, origBuffer.sampleRate);
      const monoChannel = monoBuffer.getChannelData(0);

      const left = origBuffer.getChannelData(0);
      const right = origBuffer.numberOfChannels > 1 ? origBuffer.getChannelData(1) : left;

      for (let i = 0; i < origBuffer.length; i++) {
        monoChannel[i] = (left[i] + right[i]) / 2;
      }
      audioCtx.close();

      // 3. Codifica
      let blob: Blob;
      if (format === "mp3") {
        blob = await encodeAudioToMp3(monoBuffer, 128);
      } else {
        blob = encodeAudioToWav(monoBuffer);
      }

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
    setFile(null);
    setDownloadUrl(null);
    setResultSize(null);
    setError(null);
  };

  return (
    <div className="space-y-6">
      {!downloadUrl ? (
        <>
          {!file ? (
            <Dropzone
              onFilesSelected={handleFilesSelected}
              accept="audio/*"
              helperText={s.drop}
            />
          ) : (
            <div className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
              <div className="flex items-center justify-between border-b border-zinc-100 pb-4 dark:border-zinc-800">
                <div>
                  <h3 className="font-semibold text-zinc-900 dark:text-white">{file.name}</h3>
                  <p className="text-xs text-zinc-500">{formatBytes(file.size)}</p>
                </div>
                <button
                  onClick={resetAll}
                  className="rounded-lg border border-zinc-200 px-3 py-1.5 text-xs text-zinc-600 hover:bg-zinc-50 dark:border-zinc-700 dark:text-zinc-400 dark:hover:bg-zinc-800"
                >
                  {s.change}
                </button>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-semibold text-zinc-500">{s.format}</span>
                  <select
                    value={format}
                    onChange={(e) => setFormat(e.target.value as "mp3" | "wav")}
                    className="rounded-lg border border-zinc-200 bg-zinc-50 px-3 py-1.5 text-xs text-zinc-800 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-200"
                  >
                    <option value="mp3">{s.mp3}</option>
                    <option value="wav">{s.wav}</option>
                  </select>
                </div>

                <button
                  onClick={handleProcess}
                  disabled={processing}
                  className="flex items-center gap-2 rounded-xl bg-emerald-600 px-6 py-2.5 font-semibold text-white shadow-sm hover:bg-emerald-500 disabled:opacity-50"
                >
                  {processing ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      <span>{s.merging}</span>
                    </>
                  ) : (
                    <>
                      <Radio className="h-4 w-4" />
                      <span>{s.convert}</span>
                    </>
                  )}
                </button>
              </div>

              {error && (
                <div className="mt-4 rounded-xl bg-red-50 p-3 text-xs text-red-600 dark:bg-red-950/50 dark:text-red-400">
                  {error}
                </div>
              )}
            </div>
          )}
        </>
      ) : (
        <div className="rounded-2xl border border-emerald-200 bg-emerald-50/50 p-8 text-center dark:border-emerald-900/50 dark:bg-emerald-950/20">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-100 text-emerald-600 dark:bg-emerald-900/50 dark:text-emerald-400">
            <CheckCircle2 className="h-6 w-6" />
          </div>
          <h3 className="mt-4 text-xl font-bold text-zinc-900 dark:text-white">
            {s.done}
          </h3>
          <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
            {s.merged} • {s.finalSize}: {resultSize ? formatBytes(resultSize) : ""}
          </p>

          <div className="mt-6 flex justify-center">
            <audio src={downloadUrl} controls className="w-full max-w-md" />
          </div>

          <div className="mt-6 flex flex-wrap justify-center gap-4">
            <a
              href={downloadUrl}
              download={sanitizeFileName(file?.name.replace(/\.[^.]+$/, "") + `-mono.${format}`)}
              className="flex items-center gap-2 rounded-xl bg-emerald-600 px-6 py-3 font-semibold text-white shadow-md hover:bg-emerald-500"
            >
              <Download className="h-4 w-4" />
              <span>{s.download} ({format.toUpperCase()})</span>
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
