"use client";

import React, { useState, useRef, useEffect } from "react";
import { Dropzone } from "./Dropzone";
import { formatBytes, sanitizeFileName } from "@/lib/security-guard";
import { EyeOff, Download, RefreshCw, CheckCircle2 } from "lucide-react";
import { useLanguage, type Language } from "@/lib/i18n/context";

const STRINGS: Record<Language, Record<string, string>> = {
  it: {
    drop: "Trascina qui l'immagine da sfocare o in cui censurare dati riservati",
    change: "Cambia foto",
    full: "Sfoca tutta l'immagine",
    box: "Censura un'area specifica (volti / dati)",
    intensity: "Intensità sfocatura",
    x: "Posizione orizzontale (X)",
    y: "Posizione verticale (Y)",
    size: "Dimensione area da censurare",
    preview: "Anteprima live",
    save: "Salva immagine sfocata",
    done: "Immagine censurata e sfocata!",
    finalSize: "Dimensione finale",
    privacy: "Privacy protetta al 100%",
    download: "Scarica foto sfocata",
    another: "Sfoca un'altra foto",
  },
  en: {
    drop: "Drop the image here to blur it or censor private data",
    change: "Change photo",
    full: "Blur the whole image",
    box: "Censor a specific area (faces / data)",
    intensity: "Blur intensity",
    x: "Horizontal position (X)",
    y: "Vertical position (Y)",
    size: "Censored area size",
    preview: "Live preview",
    save: "Save blurred image",
    done: "Image censored and blurred!",
    finalSize: "Final size",
    privacy: "100% privacy protected",
    download: "Download blurred photo",
    another: "Blur another photo",
  },
  es: {
    drop: "Arrastra aquí la imagen para desenfocarla o censurar datos privados",
    change: "Cambiar foto",
    full: "Desenfocar toda la imagen",
    box: "Censurar un área concreta (caras / datos)",
    intensity: "Intensidad del desenfoque",
    x: "Posición horizontal (X)",
    y: "Posición vertical (Y)",
    size: "Tamaño del área censurada",
    preview: "Vista previa en vivo",
    save: "Guardar imagen desenfocada",
    done: "¡Imagen censurada y desenfocada!",
    finalSize: "Tamaño final",
    privacy: "Privacidad 100% protegida",
    download: "Descargar foto desenfocada",
    another: "Desenfocar otra foto",
  },
  fr: {
    drop: "Déposez ici l'image à flouter ou dont vous voulez masquer des données privées",
    change: "Changer de photo",
    full: "Flouter toute l'image",
    box: "Masquer une zone précise (visages / données)",
    intensity: "Intensité du flou",
    x: "Position horizontale (X)",
    y: "Position verticale (Y)",
    size: "Taille de la zone masquée",
    preview: "Aperçu en direct",
    save: "Enregistrer l'image floutée",
    done: "Image masquée et floutée !",
    finalSize: "Taille finale",
    privacy: "Confidentialité protégée à 100 %",
    download: "Télécharger la photo floutée",
    another: "Flouter une autre photo",
  },
  de: {
    drop: "Bild hierher ziehen, um es weichzuzeichnen oder private Daten zu verpixeln",
    change: "Foto ändern",
    full: "Ganzes Bild weichzeichnen",
    box: "Bestimmten Bereich zensieren (Gesichter / Daten)",
    intensity: "Stärke der Unschärfe",
    x: "Horizontale Position (X)",
    y: "Vertikale Position (Y)",
    size: "Größe des zensierten Bereichs",
    preview: "Live-Vorschau",
    save: "Unscharfes Bild speichern",
    done: "Bild zensiert und weichgezeichnet!",
    finalSize: "Endgröße",
    privacy: "Privatsphäre zu 100 % geschützt",
    download: "Unscharfes Foto herunterladen",
    another: "Weiteres Foto weichzeichnen",
  },
  pt: {
    drop: "Arraste aqui a imagem para desfocar ou censurar dados privados",
    change: "Trocar foto",
    full: "Desfocar a imagem inteira",
    box: "Censurar uma área específica (rostos / dados)",
    intensity: "Intensidade do desfoque",
    x: "Posição horizontal (X)",
    y: "Posição vertical (Y)",
    size: "Tamanho da área censurada",
    preview: "Prévia ao vivo",
    save: "Salvar imagem desfocada",
    done: "Imagem censurada e desfocada!",
    finalSize: "Tamanho final",
    privacy: "Privacidade 100% protegida",
    download: "Baixar foto desfocada",
    another: "Desfocar outra foto",
  },
};

export const ImageBlurTool: React.FC = () => {
  const { language } = useLanguage();
  const s = STRINGS[language] ?? STRINGS.en;
  const [file, setFile] = useState<File | null>(null);
  const [imgElement, setImgElement] = useState<HTMLImageElement | null>(null);
  const [blurRadius, setBlurRadius] = useState<number>(12);
  const [mode, setMode] = useState<"full" | "box">("full");

  // Box coordinates (percent)
  const [boxX, setBoxX] = useState<number>(25);
  const [boxY, setBoxY] = useState<number>(25);
  const [boxW, setBoxW] = useState<number>(50);
  const [boxH, setBoxH] = useState<number>(30);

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

    // Draw base image
    ctx.filter = "none";
    ctx.drawImage(imgElement, 0, 0);

    if (mode === "full") {
      ctx.filter = `blur(${blurRadius}px)`;
      ctx.drawImage(imgElement, 0, 0);
    } else {
      // Box blur / censor
      const pxX = Math.round((boxX / 100) * w);
      const pxY = Math.round((boxY / 100) * h);
      const pxW = Math.round((boxW / 100) * w);
      const pxH = Math.round((boxH / 100) * h);

      ctx.save();
      ctx.beginPath();
      ctx.rect(pxX, pxY, pxW, pxH);
      ctx.clip();
      ctx.filter = `blur(${blurRadius}px)`;
      ctx.drawImage(imgElement, 0, 0);
      ctx.restore();

      // Draw subtle dashed boundary on live preview
      ctx.strokeStyle = "#10b981";
      ctx.lineWidth = 3;
      ctx.setLineDash([6, 6]);
      ctx.strokeRect(pxX, pxY, pxW, pxH);
    }
  }, [imgElement, blurRadius, mode, boxX, boxY, boxW, boxH]);

  const handleExport = () => {
    if (!imgElement) return;
    // Create clean canvas without preview bounding dashed line
    const exportCanvas = document.createElement("canvas");
    exportCanvas.width = imgElement.naturalWidth;
    exportCanvas.height = imgElement.naturalHeight;
    const ctx = exportCanvas.getContext("2d");
    if (!ctx) return;

    ctx.drawImage(imgElement, 0, 0);

    if (mode === "full") {
      ctx.filter = `blur(${blurRadius}px)`;
      ctx.drawImage(imgElement, 0, 0);
    } else {
      const w = imgElement.naturalWidth;
      const h = imgElement.naturalHeight;
      const pxX = Math.round((boxX / 100) * w);
      const pxY = Math.round((boxY / 100) * h);
      const pxW = Math.round((boxW / 100) * w);
      const pxH = Math.round((boxH / 100) * h);

      ctx.save();
      ctx.beginPath();
      ctx.rect(pxX, pxY, pxW, pxH);
      ctx.clip();
      ctx.filter = `blur(${blurRadius}px)`;
      ctx.drawImage(imgElement, 0, 0);
      ctx.restore();
    }

    exportCanvas.toBlob((blob) => {
      if (!blob) return;
      const url = URL.createObjectURL(blob);
      setDownloadUrl(url);
      setResultSize(blob.size);
    }, "image/jpeg", 0.92);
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

              {/* Mode Selection */}
              <div className="mt-6 flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => setMode("full")}
                  className={`rounded-xl px-4 py-2 text-xs font-semibold transition ${
                    mode === "full"
                      ? "bg-emerald-600 text-white"
                      : "border border-zinc-200 bg-zinc-50 text-zinc-700 hover:bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300"
                  }`}
                >
                  {s.full}
                </button>
                <button
                  type="button"
                  onClick={() => setMode("box")}
                  className={`rounded-xl px-4 py-2 text-xs font-semibold transition ${
                    mode === "box"
                      ? "bg-emerald-600 text-white"
                      : "border border-zinc-200 bg-zinc-50 text-zinc-700 hover:bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300"
                  }`}
                >
                  {s.box}
                </button>
              </div>

              {/* Controls */}
              <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <div className="flex justify-between text-xs text-zinc-500">
                    <span>{s.intensity}</span>
                    <span>{blurRadius} px</span>
                  </div>
                  <input
                    type="range"
                    min={2}
                    max={50}
                    value={blurRadius}
                    onChange={(e) => setBlurRadius(parseInt(e.target.value))}
                    className="mt-1 w-full"
                  />
                </div>

                {mode === "box" && (
                  <>
                    <div>
                      <div className="flex justify-between text-xs text-zinc-500">
                        <span>{s.x}</span>
                        <span>{boxX}%</span>
                      </div>
                      <input
                        type="range"
                        min={0}
                        max={100 - boxW}
                        value={boxX}
                        onChange={(e) => setBoxX(parseInt(e.target.value))}
                        className="mt-1 w-full"
                      />
                    </div>
                    <div>
                      <div className="flex justify-between text-xs text-zinc-500">
                        <span>{s.y}</span>
                        <span>{boxY}%</span>
                      </div>
                      <input
                        type="range"
                        min={0}
                        max={100 - boxH}
                        value={boxY}
                        onChange={(e) => setBoxY(parseInt(e.target.value))}
                        className="mt-1 w-full"
                      />
                    </div>
                    <div>
                      <div className="flex justify-between text-xs text-zinc-500">
                        <span>{s.size}</span>
                        <span>{boxW}%</span>
                      </div>
                      <input
                        type="range"
                        min={10}
                        max={80}
                        value={boxW}
                        onChange={(e) => setBoxW(parseInt(e.target.value))}
                        className="mt-1 w-full"
                      />
                    </div>
                  </>
                )}
              </div>

              {/* Preview */}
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
                  <EyeOff className="h-4 w-4" />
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
            {s.finalSize}: {resultSize ? formatBytes(resultSize) : ""} • {s.privacy}
          </p>

          <div className="mt-6 flex flex-wrap justify-center gap-4">
            <a
              href={downloadUrl}
              download={sanitizeFileName(file?.name.replace(/\.[^.]+$/, "") + "-sfocata.jpg")}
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
