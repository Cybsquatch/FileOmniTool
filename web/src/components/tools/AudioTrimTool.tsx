"use client";

import React, { useState } from "react";
import { Dropzone } from "./Dropzone";
import { decodeAudioFile, sliceAudioBuffer, encodeAudioToMp3 } from "@/lib/client-engines/audio-engine";
import { formatBytes, sanitizeFileName } from "@/lib/security-guard";
import { AdBanner } from "../ads/AdBanner";
import { Scissors, Download, CheckCircle2, Loader2, RefreshCw } from "lucide-react";
import { useLanguage, type Language } from "@/lib/i18n/context";

const STRINGS: Record<Language, Record<string, string>> = {
  it: {
    decodeErr: "Impossibile decodificare il file audio selezionato.",
    orderErr: "Il tempo iniziale deve essere inferiore al tempo finale.",
    err: "Errore durante il taglio audio.",
    drop: "Trascina la canzone o traccia audio da tagliare (MP3, WAV, OGG, M4A)",
    total: "Durata totale",
    change: "Cambia file",
    start: "Punto di inizio:",
    end: "Punto di fine:",
    selected: "Spezzone selezionato:",
    long: "di durata",
    trimming: "Taglio e codifica in corso...",
    trim: "Taglia e salva MP3",
    done: "Audio tagliato con successo!",
    size: "Dimensione file",
    download: "Scarica spezzone MP3",
    another: "Taglia un altro audio",
  },
  en: {
    decodeErr: "Could not decode the selected audio file.",
    orderErr: "The start time must be earlier than the end time.",
    err: "Error while trimming the audio.",
    drop: "Drop the song or audio track to trim (MP3, WAV, OGG, M4A)",
    total: "Total length",
    change: "Change file",
    start: "Start point:",
    end: "End point:",
    selected: "Selected clip:",
    long: "long",
    trimming: "Trimming and encoding...",
    trim: "Trim and save MP3",
    done: "Audio trimmed successfully!",
    size: "File size",
    download: "Download MP3 clip",
    another: "Trim another audio file",
  },
  es: {
    decodeErr: "No se pudo decodificar el archivo de audio seleccionado.",
    orderErr: "El tiempo inicial debe ser anterior al tiempo final.",
    err: "Error al recortar el audio.",
    drop: "Arrastra la canción o pista de audio que quieres recortar (MP3, WAV, OGG, M4A)",
    total: "Duración total",
    change: "Cambiar archivo",
    start: "Punto de inicio:",
    end: "Punto final:",
    selected: "Fragmento seleccionado:",
    long: "de duración",
    trimming: "Recortando y codificando...",
    trim: "Recortar y guardar MP3",
    done: "¡Audio recortado con éxito!",
    size: "Tamaño del archivo",
    download: "Descargar fragmento MP3",
    another: "Recortar otro audio",
  },
  fr: {
    decodeErr: "Impossible de décoder le fichier audio sélectionné.",
    orderErr: "Le début doit être antérieur à la fin.",
    err: "Erreur lors de la découpe audio.",
    drop: "Déposez la chanson ou la piste audio à couper (MP3, WAV, OGG, M4A)",
    total: "Durée totale",
    change: "Changer de fichier",
    start: "Point de départ :",
    end: "Point de fin :",
    selected: "Extrait sélectionné :",
    long: "de durée",
    trimming: "Découpe et encodage en cours...",
    trim: "Couper et enregistrer en MP3",
    done: "Audio coupé avec succès !",
    size: "Taille du fichier",
    download: "Télécharger l'extrait MP3",
    another: "Couper un autre audio",
  },
  de: {
    decodeErr: "Die ausgewählte Audiodatei konnte nicht dekodiert werden.",
    orderErr: "Die Startzeit muss vor der Endzeit liegen.",
    err: "Fehler beim Schneiden des Audios.",
    drop: "Song oder Audiospur zum Schneiden hierher ziehen (MP3, WAV, OGG, M4A)",
    total: "Gesamtdauer",
    change: "Datei ändern",
    start: "Startpunkt:",
    end: "Endpunkt:",
    selected: "Ausgewählter Ausschnitt:",
    long: "lang",
    trimming: "Wird geschnitten und kodiert...",
    trim: "Schneiden und als MP3 speichern",
    done: "Audio erfolgreich geschnitten!",
    size: "Dateigröße",
    download: "MP3-Ausschnitt herunterladen",
    another: "Weiteres Audio schneiden",
  },
  pt: {
    decodeErr: "Não foi possível decodificar o arquivo de áudio selecionado.",
    orderErr: "O tempo inicial deve ser menor que o tempo final.",
    err: "Erro ao cortar o áudio.",
    drop: "Arraste a música ou faixa de áudio que deseja cortar (MP3, WAV, OGG, M4A)",
    total: "Duração total",
    change: "Trocar arquivo",
    start: "Ponto inicial:",
    end: "Ponto final:",
    selected: "Trecho selecionado:",
    long: "de duração",
    trimming: "Cortando e codificando...",
    trim: "Cortar e salvar MP3",
    done: "Áudio cortado com sucesso!",
    size: "Tamanho do arquivo",
    download: "Baixar trecho MP3",
    another: "Cortar outro áudio",
  },
};

export const AudioTrimTool: React.FC = () => {
  const { language } = useLanguage();
  const s = STRINGS[language] ?? STRINGS.en;
  const [file, setFile] = useState<File | null>(null);
  const [audioBuffer, setAudioBuffer] = useState<AudioBuffer | null>(null);
  const [duration, setDuration] = useState(0);
  const [startTime, setStartTime] = useState(0);
  const [endTime, setEndTime] = useState(0);
  const [processing, setProcessing] = useState(false);
  const [downloadUrl, setDownloadUrl] = useState<string | null>(null);
  const [resultSize, setResultSize] = useState<number | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleFilesSelected = async (files: File[]) => {
    if (files.length === 0) return;
    const f = files[0];
    setFile(f);
    setDownloadUrl(null);
    setError(null);
    setProcessing(true);

    try {
      const buf = await decodeAudioFile(f);
      setAudioBuffer(buf);
      const totalSec = Math.floor(buf.duration);
      setDuration(totalSec);
      setStartTime(0);
      setEndTime(totalSec);
    } catch {
      setError(s.decodeErr);
      setFile(null);
    } finally {
      setProcessing(false);
    }
  };

  const handleTrim = async () => {
    if (!audioBuffer) return;
    if (startTime >= endTime) {
      setError(s.orderErr);
      return;
    }

    try {
      setProcessing(true);
      setError(null);

      const sliced = sliceAudioBuffer(audioBuffer, startTime, endTime);
      const mp3Blob = await encodeAudioToMp3(sliced, 192);
      const url = URL.createObjectURL(mp3Blob);

      setDownloadUrl(url);
      setResultSize(mp3Blob.size);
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
    setAudioBuffer(null);
    setDownloadUrl(null);
    setResultSize(null);
    setError(null);
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  };

  return (
    <div className="space-y-6">
      {!downloadUrl ? (
        <>
          {!file ? (
            <Dropzone
              accept="audio/*,.mp3,.ogg,.wav,.m4a,.aac"
              multiple={false}
              maxSizeMB={80}
              onFilesSelected={handleFilesSelected}
              helperText={s.drop}
            />
          ) : (
            <div className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
              <div className="flex items-center justify-between border-b border-zinc-100 pb-4 dark:border-zinc-800">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-pink-50 text-pink-600 dark:bg-pink-950 dark:text-pink-400">
                    <Scissors className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-zinc-900 dark:text-white">
                      {sanitizeFileName(file.name)}
                    </h4>
                    <p className="text-xs text-zinc-500">
                      {formatBytes(file.size)} • {s.total}: {formatTime(duration)}
                    </p>
                  </div>
                </div>
                <button onClick={resetAll} className="text-xs text-red-600 hover:underline">
                  {s.change}
                </button>
              </div>

              {/* Slider Inizio e Fine */}
              <div className="mt-6 space-y-6">
                <div>
                  <div className="flex justify-between text-xs font-semibold text-zinc-700 dark:text-zinc-300">
                    <span>{s.start}</span>
                    <span className="font-mono text-pink-600 dark:text-pink-400">{formatTime(startTime)}</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max={duration}
                    step="1"
                    value={startTime}
                    onChange={(e) => setStartTime(Math.min(parseFloat(e.target.value), endTime - 1))}
                    className="mt-2 w-full accent-pink-600"
                  />
                </div>

                <div>
                  <div className="flex justify-between text-xs font-semibold text-zinc-700 dark:text-zinc-300">
                    <span>{s.end}</span>
                    <span className="font-mono text-pink-600 dark:text-pink-400">{formatTime(endTime)}</span>
                  </div>
                  <input
                    type="range"
                    min="1"
                    max={duration}
                    step="1"
                    value={endTime}
                    onChange={(e) => setEndTime(Math.max(parseFloat(e.target.value), startTime + 1))}
                    className="mt-2 w-full accent-pink-600"
                  />
                </div>

                <div className="rounded-xl bg-zinc-50 p-3 text-center text-xs text-zinc-600 dark:bg-zinc-800/60 dark:text-zinc-300">
                  {s.selected} <strong className="text-pink-600 dark:text-pink-400">{formatTime(endTime - startTime)}</strong> {s.long}
                </div>
              </div>

              {error && (
                <div className="mt-4 rounded-xl bg-red-50 p-3 text-xs text-red-700 dark:bg-red-950/40 dark:text-red-300">
                  {error}
                </div>
              )}

              <div className="mt-6 flex justify-end">
                <button
                  onClick={handleTrim}
                  disabled={processing}
                  className="inline-flex items-center gap-2 rounded-xl bg-pink-600 px-6 py-2.5 text-sm font-semibold text-white shadow-md shadow-pink-600/20 transition hover:bg-pink-700 disabled:opacity-50"
                >
                  {processing ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      <span>{s.trimming}</span>
                    </>
                  ) : (
                    <>
                      <Scissors className="h-4 w-4" />
                      <span>{s.trim}</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          )}
        </>
      ) : (
        <div className="rounded-2xl border border-pink-200 bg-pink-50/40 p-6 text-center dark:border-pink-900/60 dark:bg-pink-950/20">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-pink-100 text-pink-600 dark:bg-pink-900 dark:text-pink-300">
            <CheckCircle2 className="h-8 w-8" />
          </div>

          <h3 className="mt-4 text-lg font-bold text-zinc-900 dark:text-white">
            {s.done}
          </h3>
          <p className="mt-1 text-xs text-zinc-600 dark:text-zinc-400">
            {s.size}: {resultSize ? formatBytes(resultSize) : ""}
          </p>

          <div className="mx-auto mt-4 max-w-sm">
            <audio controls src={downloadUrl} className="w-full rounded-xl shadow-sm" />
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <a
              href={downloadUrl}
              download={`taglio_${file?.name || "suoneria.mp3"}`}
              className="inline-flex items-center gap-2 rounded-xl bg-pink-600 px-7 py-3 text-sm font-bold text-white shadow-lg shadow-pink-600/30 transition hover:bg-pink-700 active:scale-95"
            >
              <Download className="h-4 w-4" />
              <span>{s.download}</span>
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
