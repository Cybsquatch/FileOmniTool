"use client";

import React, { useState, useRef, useEffect } from "react";
import { Dropzone } from "./Dropzone";
import { formatBytes, sanitizeFileName } from "@/lib/security-guard";
import { Moon, Download, RefreshCw, CheckCircle2 } from "lucide-react";
import { useLanguage, type Language } from "@/lib/i18n/context";

const STRINGS: Record<Language, Record<string, string>> = {
  it: {
    drop: "Trascina qui l'immagine di cui invertire i colori (effetto negativo)",
    change: "Cambia foto",
    preview: "Anteprima negativo (colori invertiti)",
    save: "Scarica con colori invertiti",
    done: "Colori invertiti con successo!",
    finalSize: "Dimensione finale",
    png: "Formato PNG ad alta fedeltà",
    download: "Scarica immagine invertita",
    another: "Inverti un'altra foto",
  },
  en: {
    drop: "Drop the image here to invert its colors (negative effect)",
    change: "Change photo",
    preview: "Negative preview (inverted colors)",
    save: "Download with inverted colors",
    done: "Colors inverted successfully!",
    finalSize: "Final size",
    png: "High-fidelity PNG format",
    download: "Download inverted image",
    another: "Invert another photo",
  },
  es: {
    drop: "Arrastra aquí la imagen para invertir sus colores (efecto negativo)",
    change: "Cambiar foto",
    preview: "Vista previa en negativo (colores invertidos)",
    save: "Descargar con colores invertidos",
    done: "¡Colores invertidos con éxito!",
    finalSize: "Tamaño final",
    png: "Formato PNG de alta fidelidad",
    download: "Descargar imagen invertida",
    another: "Invertir otra foto",
  },
  fr: {
    drop: "Déposez ici l'image dont vous voulez inverser les couleurs (effet négatif)",
    change: "Changer de photo",
    preview: "Aperçu négatif (couleurs inversées)",
    save: "Télécharger avec les couleurs inversées",
    done: "Couleurs inversées avec succès !",
    finalSize: "Taille finale",
    png: "Format PNG haute fidélité",
    download: "Télécharger l'image inversée",
    another: "Inverser une autre photo",
  },
  de: {
    drop: "Bild hierher ziehen, um die Farben umzukehren (Negativ-Effekt)",
    change: "Foto ändern",
    preview: "Negativ-Vorschau (umgekehrte Farben)",
    save: "Mit umgekehrten Farben herunterladen",
    done: "Farben erfolgreich umgekehrt!",
    finalSize: "Endgröße",
    png: "PNG-Format in hoher Qualität",
    download: "Umgekehrtes Bild herunterladen",
    another: "Weiteres Foto umkehren",
  },
  pt: {
    drop: "Arraste aqui a imagem para inverter as cores (efeito negativo)",
    change: "Trocar foto",
    preview: "Prévia em negativo (cores invertidas)",
    save: "Baixar com cores invertidas",
    done: "Cores invertidas com sucesso!",
    finalSize: "Tamanho final",
    png: "Formato PNG de alta fidelidade",
    download: "Baixar imagem invertida",
    another: "Inverter outra foto",
  },
};

export const ImageInvertTool: React.FC = () => {
  const { language } = useLanguage();
  const s = STRINGS[language] ?? STRINGS.en;
  const [file, setFile] = useState<File | null>(null);
  const [imgElement, setImgElement] = useState<HTMLImageElement | null>(null);
  const [downloadUrl, setDownloadUrl] = useState<string | null>(null);
  const [resultSize, setResultSize] = useState<number | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const handleFilesSelected = (files: File[]) => {
    if (files.length === 0) return;
    const selected = files[0];
    setFile(selected);
    setDownloadUrl(null);

    const img = new Image();
    const url = URL.createObjectURL(selected);
    img.onload = () => {
      URL.revokeObjectURL(url);
      setImgElement(img);
    };
    img.src = url;
  };

  useEffect(() => {
    if (!imgElement || !canvasRef.current) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const w = imgElement.naturalWidth;
    const h = imgElement.naturalHeight;
    canvas.width = w;
    canvas.height = h;

    ctx.drawImage(imgElement, 0, 0);

    const imgData = ctx.getImageData(0, 0, w, h);
    const data = imgData.data;

    for (let i = 0; i < data.length; i += 4) {
      data[i] = 255 - data[i];       // Red
      data[i + 1] = 255 - data[i + 1]; // Green
      data[i + 2] = 255 - data[i + 2]; // Blue
      // Alpha remains untouched
    }

    ctx.putImageData(imgData, 0, 0);
  }, [imgElement]);

  const handleExport = () => {
    if (!canvasRef.current) return;
    const canvas = canvasRef.current;
    canvas.toBlob((blob) => {
      if (!blob) return;
      const url = URL.createObjectURL(blob);
      setDownloadUrl(url);
      setResultSize(blob.size);
    }, "image/png");
  };

  const resetAll = () => {
    if (downloadUrl) URL.revokeObjectURL(downloadUrl);
    setFile(null);
    setImgElement(null);
    setDownloadUrl(null);
    setResultSize(null);
  };

  return (
    <div className="space-y-6">
      {!downloadUrl ? (
        <>
          {!file ? (
            <Dropzone
              onFilesSelected={handleFilesSelected}
              accept="image/*"
              helperText={s.drop}
            />
          ) : (
            <div className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
              <div className="flex items-center justify-between border-b border-zinc-100 pb-4 dark:border-zinc-800">
                <div>
                  <h3 className="font-semibold text-zinc-900 dark:text-white">{file.name}</h3>
                  <p className="text-xs text-zinc-500">
                    {imgElement ? `${imgElement.naturalWidth} × ${imgElement.naturalHeight} px` : ""} •{" "}
                    {formatBytes(file.size)}
                  </p>
                </div>
                <button
                  onClick={resetAll}
                  className="rounded-lg border border-zinc-200 px-3 py-1.5 text-xs text-zinc-600 hover:bg-zinc-50 dark:border-zinc-700 dark:text-zinc-400 dark:hover:bg-zinc-800"
                >
                  {s.change}
                </button>
              </div>

              {/* Preview Canvas */}
              <div className="mt-6">
                <label className="text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                  {s.preview}
                </label>
                <div className="mt-2 flex max-h-80 items-center justify-center overflow-hidden rounded-xl border border-zinc-200 bg-zinc-100 p-4 dark:border-zinc-800 dark:bg-zinc-950">
                  <canvas ref={canvasRef} className="max-h-72 max-w-full rounded shadow-sm" />
                </div>
              </div>

              <div className="mt-6 flex justify-end">
                <button
                  onClick={handleExport}
                  className="flex items-center gap-2 rounded-xl bg-emerald-600 px-6 py-2.5 font-semibold text-white shadow-sm hover:bg-emerald-500"
                >
                  <Moon className="h-4 w-4" />
                  <span>{s.save}</span>
                </button>
              </div>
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
            {s.finalSize}: {resultSize ? formatBytes(resultSize) : ""} • {s.png}
          </p>

          <div className="mt-6 flex flex-wrap justify-center gap-4">
            <a
              href={downloadUrl}
              download={sanitizeFileName(file?.name.replace(/\.[^.]+$/, "") + "-negativo.png")}
              className="flex items-center gap-2 rounded-xl bg-emerald-600 px-6 py-3 font-semibold text-white shadow-md hover:bg-emerald-500"
            >
              <Download className="h-4 w-4" />
              <span>{s.download}</span>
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
