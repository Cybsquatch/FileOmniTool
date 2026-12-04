"use client";

import React, { useState } from "react";
import { Dropzone } from "./Dropzone";
import { decodeAudioFile, encodeAudioToMp3, encodeAudioToWav } from "@/lib/client-engines/audio-engine";
import { formatBytes, sanitizeFileName } from "@/lib/security-guard";
import { AdBanner } from "../ads/AdBanner";
import { Music, Download, CheckCircle2, Loader2, RefreshCw, Volume2 } from "lucide-react";
import { useLanguage, type Language } from "@/lib/i18n/context";

const STRINGS: Record<Language, Record<string, string>> = {
  it: {
    err: "Errore durante la conversione audio.",
    drop: "Trascina qui il file audio da convertire (OGG, WAV, AAC, M4A, FLAC, WebM)",
    change: "Cambia file",
    output: "Formato di uscita:",
    compressed: "MP3 (compresso)",
    bitrate: "Qualità bitrate MP3:",
    encoding: "Codifica Web Audio in corso...",
    converting: "Conversione in corso...",
    convertTo: "Converti in",
    done: "Audio convertito con successo!",
    format: "Formato",
    size: "Dimensione",
    duration: "Durata",
    download: "Scarica file",
    another: "Converti un altro audio",
  },
  en: {
    err: "Error while converting the audio.",
    drop: "Drop the audio file to convert here (OGG, WAV, AAC, M4A, FLAC, WebM)",
    change: "Change file",
    output: "Output format:",
    compressed: "MP3 (compressed)",
    bitrate: "MP3 bitrate quality:",
    encoding: "Encoding with Web Audio...",
    converting: "Converting...",
    convertTo: "Convert to",
    done: "Audio converted successfully!",
    format: "Format",
    size: "Size",
    duration: "Duration",
    download: "Download file",
    another: "Convert another audio file",
  },
  es: {
    err: "Error al convertir el audio.",
    drop: "Arrastra aquí el archivo de audio a convertir (OGG, WAV, AAC, M4A, FLAC, WebM)",
    change: "Cambiar archivo",
    output: "Formato de salida:",
    compressed: "MP3 (comprimido)",
    bitrate: "Calidad de bitrate MP3:",
    encoding: "Codificando con Web Audio...",
    converting: "Convirtiendo...",
    convertTo: "Convertir a",
    done: "¡Audio convertido con éxito!",
    format: "Formato",
    size: "Tamaño",
    duration: "Duración",
    download: "Descargar archivo",
    another: "Convertir otro audio",
  },
  fr: {
    err: "Erreur lors de la conversion audio.",
    drop: "Déposez ici le fichier audio à convertir (OGG, WAV, AAC, M4A, FLAC, WebM)",
    change: "Changer de fichier",
    output: "Format de sortie :",
    compressed: "MP3 (compressé)",
    bitrate: "Qualité du débit MP3 :",
    encoding: "Encodage Web Audio en cours...",
    converting: "Conversion en cours...",
    convertTo: "Convertir en",
    done: "Audio converti avec succès !",
    format: "Format",
    size: "Taille",
    duration: "Durée",
    download: "Télécharger le fichier",
    another: "Convertir un autre audio",
  },
  de: {
    err: "Fehler beim Konvertieren des Audios.",
    drop: "Audiodatei zum Konvertieren hierher ziehen (OGG, WAV, AAC, M4A, FLAC, WebM)",
    change: "Datei ändern",
    output: "Ausgabeformat:",
    compressed: "MP3 (komprimiert)",
    bitrate: "MP3-Bitrate:",
    encoding: "Web-Audio-Kodierung läuft...",
    converting: "Wird konvertiert...",
    convertTo: "Konvertieren in",
    done: "Audio erfolgreich konvertiert!",
    format: "Format",
    size: "Größe",
    duration: "Dauer",
    download: "Datei herunterladen",
    another: "Weitere Audiodatei konvertieren",
  },
  pt: {
    err: "Erro ao converter o áudio.",
    drop: "Arraste aqui o arquivo de áudio para converter (OGG, WAV, AAC, M4A, FLAC, WebM)",
    change: "Trocar arquivo",
    output: "Formato de saída:",
    compressed: "MP3 (comprimido)",
    bitrate: "Qualidade do bitrate MP3:",
    encoding: "Codificando com Web Audio...",
    converting: "Convertendo...",
    convertTo: "Converter para",
    done: "Áudio convertido com sucesso!",
    format: "Formato",
    size: "Tamanho",
    duration: "Duração",
    download: "Baixar arquivo",
    another: "Converter outro áudio",
  },
};

export const AudioConvertTool: React.FC<{ defaultFormat?: "mp3" | "wav" }> = ({ defaultFormat = "mp3" }) => {
  const { language } = useLanguage();
  const s = STRINGS[language] ?? STRINGS.en;
  const [file, setFile] = useState<File | null>(null);
  const [targetFormat, setTargetFormat] = useState<"mp3" | "wav">(defaultFormat);
  const [bitrate, setBitrate] = useState<128 | 192 | 320>(192);
  const [processing, setProcessing] = useState(false);
  const [progress, setProgress] = useState(0);
  const [downloadUrl, setDownloadUrl] = useState<string | null>(null);
  const [resultSize, setResultSize] = useState<number | null>(null);
  const [duration, setDuration] = useState<number | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleFilesSelected = (files: File[]) => {
    if (files.length > 0) {
      setFile(files[0]);
      setDownloadUrl(null);
      setError(null);
    }
  };

  const handleConvert = async () => {
    if (!file) return;

    try {
      setProcessing(true);
      setError(null);
      setProgress(5);

      // Decodifica traccia tramite Web Audio API
      const audioBuffer = await decodeAudioFile(file);
      setDuration(Math.round(audioBuffer.duration));
      setProgress(25);

      let resultBlob: Blob;

      if (targetFormat === "mp3") {
        resultBlob = await encodeAudioToMp3(audioBuffer, bitrate, (pct) => {
          setProgress(25 + Math.round(pct * 0.75));
        });
      } else {
        resultBlob = encodeAudioToWav(audioBuffer);
        setProgress(100);
      }

      const url = URL.createObjectURL(resultBlob);
      setDownloadUrl(url);
      setResultSize(resultBlob.size);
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
    setProgress(0);
    setError(null);
  };

  return (
    <div className="space-y-6">
      {!downloadUrl ? (
        <>
          {!file ? (
            <Dropzone
              accept="audio/*,.ogg,.wav,.mp3,.aac,.flac,.m4a,.webm"
              multiple={false}
              maxSizeMB={80}
              onFilesSelected={handleFilesSelected}
              helperText={s.drop}
            />
          ) : (
            <div className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
              <div className="flex items-center justify-between border-b border-zinc-100 pb-4 dark:border-zinc-800">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-purple-50 text-purple-600 dark:bg-purple-950 dark:text-purple-400">
                    <Music className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-zinc-900 dark:text-white">
                      {sanitizeFileName(file.name)}
                    </h4>
                    <p className="text-xs text-zinc-500">{formatBytes(file.size)}</p>
                  </div>
                </div>
                <button onClick={resetAll} className="text-xs text-red-600 hover:underline">
                  {s.change}
                </button>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2">
                <div>
                  <label className="text-xs font-semibold text-zinc-700 dark:text-zinc-300">
                    {s.output}
                  </label>
                  <div className="mt-2 grid grid-cols-2 gap-2">
                    {(["mp3", "wav"] as const).map((fmt) => (
                      <button
                        key={fmt}
                        type="button"
                        onClick={() => setTargetFormat(fmt)}
                        className={`rounded-xl border py-2.5 text-xs font-bold uppercase transition ${
                          targetFormat === fmt
                            ? "border-purple-500 bg-purple-50 text-purple-700 dark:border-purple-400 dark:bg-purple-950/60 dark:text-purple-300"
                            : "border-zinc-200 bg-zinc-50/50 text-zinc-600 hover:bg-zinc-100 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-300"
                        }`}
                      >
                        {fmt === "mp3" ? s.compressed : "WAV (Lossless)"}
                      </button>
                    ))}
                  </div>
                </div>

                {targetFormat === "mp3" && (
                  <div>
                    <label className="text-xs font-semibold text-zinc-700 dark:text-zinc-300">
                      {s.bitrate}
                    </label>
                    <div className="mt-2 grid grid-cols-3 gap-2">
                      {([128, 192, 320] as const).map((rate) => (
                        <button
                          key={rate}
                          type="button"
                          onClick={() => setBitrate(rate)}
                          className={`rounded-xl border py-2 text-xs font-semibold transition ${
                            bitrate === rate
                              ? "border-purple-500 bg-purple-50 text-purple-700 dark:border-purple-400 dark:bg-purple-950/60 dark:text-purple-300"
                              : "border-zinc-200 bg-zinc-50/50 text-zinc-600 hover:bg-zinc-100 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-300"
                          }`}
                        >
                          {rate} kbps
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {processing && (
                <div className="mt-6 space-y-2">
                  <div className="flex justify-between text-xs text-zinc-600 dark:text-zinc-400">
                    <span>{s.encoding}</span>
                    <span>{progress}%</span>
                  </div>
                  <div className="h-2 w-full overflow-hidden rounded-full bg-zinc-100 dark:bg-zinc-800">
                    <div
                      className="h-full bg-purple-600 transition-all duration-300"
                      style={{ width: `${progress}%` }}
                    />
                  </div>
                </div>
              )}

              {error && (
                <div className="mt-4 rounded-xl bg-red-50 p-3 text-xs text-red-700 dark:bg-red-950/40 dark:text-red-300">
                  {error}
                </div>
              )}

              <div className="mt-6 flex justify-end">
                <button
                  onClick={handleConvert}
                  disabled={processing}
                  className="inline-flex items-center gap-2 rounded-xl bg-purple-600 px-6 py-2.5 text-sm font-semibold text-white shadow-md shadow-purple-600/20 transition hover:bg-purple-700 disabled:opacity-50"
                >
                  {processing ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      <span>{s.converting}</span>
                    </>
                  ) : (
                    <>
                      <Volume2 className="h-4 w-4" />
                      <span>{s.convertTo} {targetFormat.toUpperCase()}</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          )}
        </>
      ) : (
        <div className="rounded-2xl border border-purple-200 bg-purple-50/40 p-6 text-center dark:border-purple-900/60 dark:bg-purple-950/20">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-purple-100 text-purple-600 dark:bg-purple-900 dark:text-purple-300">
            <CheckCircle2 className="h-8 w-8" />
          </div>

          <h3 className="mt-4 text-lg font-bold text-zinc-900 dark:text-white">
            {s.done}
          </h3>
          <p className="mt-1 text-xs text-zinc-600 dark:text-zinc-400">
            {s.format}: {targetFormat.toUpperCase()} • {s.size}: {resultSize ? formatBytes(resultSize) : ""} 
            {duration ? ` • ${s.duration}: ${duration}s` : ""}
          </p>

          {/* Anteprima Player Audio locale */}
          <div className="mx-auto mt-4 max-w-sm">
            <audio controls src={downloadUrl} className="w-full rounded-xl shadow-sm" />
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <a
              href={downloadUrl}
              download={`${file?.name.split(".")[0] || "audio"}.${targetFormat}`}
              className="inline-flex items-center gap-2 rounded-xl bg-purple-600 px-7 py-3 text-sm font-bold text-white shadow-lg shadow-purple-600/30 transition hover:bg-purple-700 active:scale-95"
            >
              <Download className="h-4 w-4" />
              <span>{s.download} {targetFormat.toUpperCase()}</span>
            </a>
            <button
              onClick={resetAll}
              className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-300 bg-white px-4 py-3 text-xs font-semibold text-zinc-700 shadow-sm hover:bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-200"
            >
              <RefreshCw className="h-3.5 w-3.5" />
              <span>{s.another}</span>
            </button>
          </div>

          <div className="mt-6">
            <AdBanner slot="action-card" />
          </div>
        </div>
      )}
    </div>
  );
};
