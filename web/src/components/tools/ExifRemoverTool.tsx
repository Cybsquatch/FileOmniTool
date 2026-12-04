"use client";

import React, { useState } from "react";
import { Dropzone } from "./Dropzone";
import { formatBytes, sanitizeFileName } from "@/lib/security-guard";
import { AdBanner } from "../ads/AdBanner";
import { ShieldCheck, Download, CheckCircle2, Loader2, RefreshCw, EyeOff, Lock } from "lucide-react";
import { useLanguage, type Language } from "@/lib/i18n/context";

const STRINGS: Record<Language, Record<string, string>> = {
  it: {
    noCanvas: "Contesto Canvas non disponibile.",
    createErr: "Errore durante la creazione dell'immagine pulita.",
    err: "Impossibile elaborare l'immagine.",
    drop: "Trascina qui la foto da cui rimuovere coordinate GPS e metadati EXIF",
    removing: "Eliminazione di coordinate GPS e dati della fotocamera in corso...",
    done: "Metadati EXIF e GPS eliminati con successo!",
    anon: "La foto ora è anonima e sicura da pubblicare sui social o inviare online.",
    removed: "Dati sensibili rimossi:",
    gps: "Coordinate GPS esatte (latitudine, longitudine, altitudine di casa tua o del luogo)",
    camera: "Marca e modello della fotocamera / smartphone (es. iPhone 15, Galaxy S24)",
    date: "Data e ora precise dello scatto",
    serial: "Numero di serie del dispositivo e impostazioni di scatto",
    download: "Scarica foto anonima",
    another: "Pulisci un'altra foto",
  },
  en: {
    noCanvas: "Canvas context not available.",
    createErr: "Error while creating the cleaned image.",
    err: "Could not process the image.",
    drop: "Drop the photo here to remove its GPS coordinates and EXIF metadata",
    removing: "Removing GPS coordinates and camera data...",
    done: "EXIF and GPS metadata removed successfully!",
    anon: "The photo is now anonymous and safe to post on social media or send online.",
    removed: "Sensitive data removed:",
    gps: "Exact GPS coordinates (latitude, longitude, altitude of your home or location)",
    camera: "Camera / smartphone make and model (e.g. iPhone 15, Galaxy S24)",
    date: "Exact date and time the photo was taken",
    serial: "Device serial number and shooting settings",
    download: "Download anonymous photo",
    another: "Clean another photo",
  },
  es: {
    noCanvas: "Contexto Canvas no disponible.",
    createErr: "Error al crear la imagen limpia.",
    err: "No se pudo procesar la imagen.",
    drop: "Arrastra aquí la foto de la que quieres quitar las coordenadas GPS y los metadatos EXIF",
    removing: "Eliminando coordenadas GPS y datos de la cámara...",
    done: "¡Metadatos EXIF y GPS eliminados con éxito!",
    anon: "La foto ahora es anónima y segura para publicarla en redes sociales o enviarla.",
    removed: "Datos sensibles eliminados:",
    gps: "Coordenadas GPS exactas (latitud, longitud, altitud de tu casa o lugar)",
    camera: "Marca y modelo de la cámara / smartphone (p. ej. iPhone 15, Galaxy S24)",
    date: "Fecha y hora exactas de la foto",
    serial: "Número de serie del dispositivo y ajustes de disparo",
    download: "Descargar foto anónima",
    another: "Limpiar otra foto",
  },
  fr: {
    noCanvas: "Contexte Canvas indisponible.",
    createErr: "Erreur lors de la création de l'image nettoyée.",
    err: "Impossible de traiter l'image.",
    drop: "Déposez ici la photo dont vous voulez supprimer les coordonnées GPS et les métadonnées EXIF",
    removing: "Suppression des coordonnées GPS et des données de l'appareil...",
    done: "Métadonnées EXIF et GPS supprimées avec succès !",
    anon: "La photo est désormais anonyme et peut être publiée ou envoyée en toute sécurité.",
    removed: "Données sensibles supprimées :",
    gps: "Coordonnées GPS exactes (latitude, longitude, altitude de votre domicile ou du lieu)",
    camera: "Marque et modèle de l'appareil photo / smartphone (ex. iPhone 15, Galaxy S24)",
    date: "Date et heure exactes de la prise de vue",
    serial: "Numéro de série de l'appareil et réglages de prise de vue",
    download: "Télécharger la photo anonyme",
    another: "Nettoyer une autre photo",
  },
  de: {
    noCanvas: "Canvas-Kontext nicht verfügbar.",
    createErr: "Fehler beim Erstellen des bereinigten Bildes.",
    err: "Das Bild konnte nicht verarbeitet werden.",
    drop: "Foto hierher ziehen, um GPS-Koordinaten und EXIF-Metadaten zu entfernen",
    removing: "GPS-Koordinaten und Kameradaten werden entfernt...",
    done: "EXIF- und GPS-Metadaten erfolgreich entfernt!",
    anon: "Das Foto ist jetzt anonym und kann sicher in sozialen Netzwerken geteilt oder verschickt werden.",
    removed: "Entfernte sensible Daten:",
    gps: "Exakte GPS-Koordinaten (Breite, Länge, Höhe deines Zuhauses oder Aufnahmeorts)",
    camera: "Marke und Modell der Kamera / des Smartphones (z. B. iPhone 15, Galaxy S24)",
    date: "Genaues Aufnahmedatum und -uhrzeit",
    serial: "Seriennummer des Geräts und Aufnahmeeinstellungen",
    download: "Anonymes Foto herunterladen",
    another: "Weiteres Foto bereinigen",
  },
  pt: {
    noCanvas: "Contexto Canvas indisponível.",
    createErr: "Erro ao criar a imagem limpa.",
    err: "Não foi possível processar a imagem.",
    drop: "Arraste aqui a foto da qual deseja remover as coordenadas GPS e os metadados EXIF",
    removing: "Removendo coordenadas GPS e dados da câmera...",
    done: "Metadados EXIF e GPS removidos com sucesso!",
    anon: "A foto agora é anônima e segura para publicar nas redes sociais ou enviar online.",
    removed: "Dados sensíveis removidos:",
    gps: "Coordenadas GPS exatas (latitude, longitude, altitude da sua casa ou local)",
    camera: "Marca e modelo da câmera / smartphone (ex. iPhone 15, Galaxy S24)",
    date: "Data e hora exatas da foto",
    serial: "Número de série do dispositivo e configurações da foto",
    download: "Baixar foto anônima",
    another: "Limpar outra foto",
  },
};

export const ExifRemoverTool: React.FC = () => {
  const { language } = useLanguage();
  const s = STRINGS[language] ?? STRINGS.en;
  const [file, setFile] = useState<File | null>(null);
  const [cleanBlob, setCleanBlob] = useState<Blob | null>(null);
  const [downloadUrl, setDownloadUrl] = useState<string | null>(null);
  const [processing, setProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleFilesSelected = async (files: File[]) => {
    if (files.length === 0) return;
    const f = files[0];
    setFile(f);
    setError(null);
    setProcessing(true);

    try {
      // Per rimuovere tutti i metadati EXIF e GPS in modo garantito al 100% nel browser,
      // disegniamo l'immagine grezza su un elemento Canvas e la riesportiamo come nuovo Blob pulito.
      const img = new Image();
      const tempUrl = URL.createObjectURL(f);

      await new Promise((resolve, reject) => {
        img.onload = resolve;
        img.onerror = reject;
        img.src = tempUrl;
      });

      URL.revokeObjectURL(tempUrl);

      const canvas = document.createElement("canvas");
      canvas.width = img.naturalWidth;
      canvas.height = img.naturalHeight;

      const ctx = canvas.getContext("2d");
      if (!ctx) throw new Error(s.noCanvas);

      ctx.drawImage(img, 0, 0);

      const format = f.type === "image/png" ? "image/png" : "image/jpeg";

      const cleanedBlob = await new Promise<Blob>((resolve, reject) => {
        canvas.toBlob(
          (b) => (b ? resolve(b) : reject(new Error(s.createErr))),
          format,
          0.95
        );
      });

      const url = URL.createObjectURL(cleanedBlob);
      setCleanBlob(cleanedBlob);
      setDownloadUrl(url);
    } catch {
      setError(s.err);
      setFile(null);
    } finally {
      setProcessing(false);
    }
  };

  const resetAll = () => {
    if (downloadUrl) URL.revokeObjectURL(downloadUrl);
    setFile(null);
    setCleanBlob(null);
    setDownloadUrl(null);
    setError(null);
  };

  return (
    <div className="space-y-6">
      {!downloadUrl ? (
        <>
          <Dropzone
            accept="image/jpeg,image/png,image/webp"
            multiple={false}
            maxSizeMB={50}
            onFilesSelected={handleFilesSelected}
            helperText={s.drop}
          />

          {processing && (
            <div className="flex flex-col items-center justify-center py-10">
              <Loader2 className="h-8 w-8 animate-spin text-emerald-600" />
              <p className="mt-3 text-sm text-zinc-600 dark:text-zinc-400">
                {s.removing}
              </p>
            </div>
          )}

          {error && (
            <div className="mt-4 rounded-xl bg-red-50 p-4 text-xs text-red-700 dark:bg-red-950/40 dark:text-red-300">
              {error}
            </div>
          )}
        </>
      ) : (
        <div className="rounded-2xl border border-emerald-200 bg-emerald-50/40 p-6 text-center dark:border-emerald-900/60 dark:bg-emerald-950/20">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-600 dark:bg-emerald-900 dark:text-emerald-300">
            <CheckCircle2 className="h-8 w-8" />
          </div>

          <h3 className="mt-4 text-lg font-bold text-zinc-900 dark:text-white">
            {s.done}
          </h3>
          <p className="mt-1 text-xs text-zinc-600 dark:text-zinc-400">
            {s.anon}
          </p>

          <div className="mt-5 mx-auto max-w-md rounded-xl border border-emerald-200 bg-white/80 p-4 text-left text-xs dark:border-emerald-900/60 dark:bg-zinc-900/80">
            <div className="font-semibold text-zinc-800 dark:text-zinc-200 flex items-center gap-1.5 pb-2 border-b border-zinc-100 dark:border-zinc-800">
              <Lock className="h-4 w-4 text-emerald-600" />
              <span>{s.removed}</span>
            </div>
            <ul className="mt-2 space-y-1 text-zinc-600 dark:text-zinc-400 list-disc pl-4">
              <li>{s.gps}</li>
              <li>{s.camera}</li>
              <li>{s.date}</li>
              <li>{s.serial}</li>
            </ul>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <a
              href={downloadUrl}
              download={`sicura_${file?.name || "foto_anonima.jpg"}`}
              className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-7 py-3 text-sm font-bold text-white shadow-lg shadow-emerald-600/30 transition hover:bg-emerald-700 active:scale-95"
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
