// Text recognition with Tesseract (Apache-2.0) in a Web Worker. Worker, WASM core and
// language data come from /vendor on our own domain; images are never uploaded.

export type OcrLang = "ita" | "eng" | "spa" | "fra" | "deu" | "por";

export async function recognizeImages(
  images: Blob[],
  langs: OcrLang[],
  onProgress?: (done: number) => void, // 0..1 over all images
): Promise<{ texts: string[]; confidence: number }> {
  const { createWorker, OEM } = await import("tesseract.js");
  let index = 0;
  const worker = await createWorker(langs, OEM.LSTM_ONLY, {
    workerPath: "/vendor/tesseract/worker.min.js",
    corePath: "/vendor/tesseract",
    langPath: "/vendor/tesseract/lang",
    logger: (m) => {
      if (m.status === "recognizing text") onProgress?.((index + m.progress) / images.length);
    },
  });
  try {
    const texts: string[] = [];
    let confidence = 0;
    for (index = 0; index < images.length; index++) {
      const { data } = await worker.recognize(images[index]);
      texts.push(data.text.trim());
      confidence += data.confidence / images.length;
    }
    return { texts, confidence: Math.round(confidence) };
  } finally {
    await worker.terminate();
  }
}
