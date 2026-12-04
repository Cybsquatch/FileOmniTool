"use client";

import React, { useState, useRef, useEffect } from "react";
import { Dropzone } from "./Dropzone";
import { formatBytes, sanitizeFileName } from "@/lib/security-guard";
import { FlipHorizontal, FlipVertical, Download, RefreshCw, CheckCircle2 } from "lucide-react";
import { useLanguage, type Language } from "@/lib/i18n/context";

const STRINGS: Record<Language, Record<string, string>> = {
  it: {
    drop: "Trascina qui l'immagine da specchiare o capovolgere",
    change: "Cambia foto",
    flipH: "Specchia orizzontalmente",
    flipV: "Capovolgi verticalmente",
    active: "attivo",
    preview: "Anteprima live",
    save: "Salva immagine riflessa",
    done: "Immagine riflessa con successo!",
    finalSize: "Dimensione finale",
    png: "Formato PNG",
    download: "Scarica foto capovolta",
    another: "Specchia un'altra foto",
  },
  en: {
    drop: "Drop the image to mirror or flip here",
    change: "Change photo",
    flipH: "Mirror horizontally",
    flipV: "Flip vertically",
    active: "on",
    preview: "Live preview",
    save: "Save flipped image",
    done: "Image flipped successfully!",
    finalSize: "Final size",
    png: "PNG format",
    download: "Download flipped photo",
    another: "Flip another photo",
  },
  es: {
    drop: "Arrastra aquí la imagen que quieres reflejar o voltear",
    change: "Cambiar foto",
    flipH: "Reflejar horizontalmente",
    flipV: "Voltear verticalmente",
    active: "activo",
    preview: "Vista previa en vivo",
    save: "Guardar imagen reflejada",
    done: "¡Imagen reflejada con éxito!",
    finalSize: "Tamaño final",
    png: "Formato PNG",
    download: "Descargar foto volteada",
    another: "Reflejar otra foto",
  },
  fr: {
    drop: "Déposez ici l'image à mettre en miroir ou à retourner",
    change: "Changer de photo",
    flipH: "Miroir horizontal",
    flipV: "Retourner verticalement",
    active: "actif",
    preview: "Aperçu en direct",
    save: "Enregistrer l'image retournée",
    done: "Image retournée avec succès !",
    finalSize: "Taille finale",
    png: "Format PNG",
    download: "Télécharger la photo retournée",
    another: "Retourner une autre photo",
  },
  de: {
    drop: "Bild zum Spiegeln oder Umdrehen hierher ziehen",
    change: "Foto ändern",
    flipH: "Horizontal spiegeln",
    flipV: "Vertikal umdrehen",
    active: "aktiv",
    preview: "Live-Vorschau",
    save: "Gespiegeltes Bild speichern",
    done: "Bild erfolgreich gespiegelt!",
    finalSize: "Endgröße",
    png: "PNG-Format",
    download: "Gespiegeltes Foto herunterladen",
    another: "Weiteres Foto spiegeln",
  },
  pt: {
    drop: "Arraste aqui a imagem que deseja espelhar ou virar",
    change: "Trocar foto",
    flipH: "Espelhar horizontalmente",
    flipV: "Virar verticalmente",
    active: "ativo",
    preview: "Prévia ao vivo",
    save: "Salvar imagem espelhada",
    done: "Imagem espelhada com sucesso!",
    finalSize: "Tamanho final",
    png: "Formato PNG",
    download: "Baixar foto virada",
    another: "Espelhar outra foto",
  },
};

export const ImageFlipTool: React.FC = () => {
  const { language } = useLanguage();
  const s = STRINGS[language] ?? STRINGS.en;
  const [file, setFile] = useState<File | null>(null);
  const [imgElement, setImgElement] = useState<HTMLImageElement | null>(null);
  const [flipH, setFlipH] = useState(false);
  const [flipV, setFlipV] = useState(false);

  const [downloadUrl, setDownloadUrl] = useState<string | null>(null);
  const [resultSize, setResultSize] = useState<number | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const handleFilesSelected = (files: File[]) => {
    if (files.length === 0) return;
    const selected = files[0];
    setFile(selected);
    setDownloadUrl(null);
    setFlipH(false);
    setFlipV(false);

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

    ctx.save();
    ctx.translate(flipH ? w : 0, flipV ? h : 0);
    ctx.scale(flipH ? -1 : 1, flipV ? -1 : 1);
    ctx.drawImage(imgElement, 0, 0);
    ctx.restore();
  }, [imgElement, flipH, flipV]);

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
    setFlipH(false);
    setFlipV(false);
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

              {/* Action Buttons */}
              <div className="mt-6 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => setFlipH(!flipH)}
                  className={`flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold transition ${
                    flipH
                      ? "bg-emerald-600 text-white"
                      : "border border-zinc-200 bg-zinc-50 text-zinc-700 hover:bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300"
                  }`}
                >
                  <FlipHorizontal className="h-4 w-4" />
                  <span>{s.flipH}{flipH ? ` (${s.active})` : ""}</span>
                </button>

                <button
                  type="button"
                  onClick={() => setFlipV(!flipV)}
                  className={`flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold transition ${
                    flipV
                      ? "bg-emerald-600 text-white"
                      : "border border-zinc-200 bg-zinc-50 text-zinc-700 hover:bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300"
                  }`}
                >
                  <FlipVertical className="h-4 w-4" />
                  <span>{s.flipV}{flipV ? ` (${s.active})` : ""}</span>
                </button>
              </div>

              {/* Live Preview */}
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
                  <Download className="h-4 w-4" />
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
              download={sanitizeFileName(file?.name.replace(/\.[^.]+$/, "") + "-flip.png")}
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
