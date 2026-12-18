// Real PDF password protection (AES-256, PDF 2.0 standard) with qpdf compiled to
// WebAssembly. The WASM file is served from /vendor; the PDF stays in memory.

interface Qpdf {
  callMain(args: string[]): number;
  FS: { writeFile(path: string, data: Uint8Array): void; readFile(path: string): Uint8Array };
}

export class WrongPasswordError extends Error {}
export class NotEncryptedError extends Error {}
export class AlreadyEncryptedError extends Error {}

type QpdfFactory = (options: object) => Promise<Qpdf>;

// qpdf.js references Node modules that bundlers can't resolve, so it is loaded as a
// plain script (it declares the global function "Module").
let factory: Promise<QpdfFactory> | null = null;

function loadFactory(): Promise<QpdfFactory> {
  factory ??= new Promise<QpdfFactory>((resolve, reject) => {
    const el = document.createElement("script");
    el.src = "/vendor/qpdf/qpdf.js";
    el.onload = () => resolve((window as unknown as { Module: QpdfFactory }).Module);
    el.onerror = () => {
      factory = null;
      reject(new Error("qpdf failed to load"));
    };
    document.head.appendChild(el);
  });
  return factory;
}

// qpdf exits with 0 (ok), 2 (error) or 3 (ok, with warnings). This build doesn't let us
// read its messages, so everything is decided from exit codes. A fresh instance per call
// avoids leftovers of a previous document in its virtual file system.
async function run(pdf: Uint8Array, args: string[]) {
  const init = await loadFactory();
  const q = await init({ locateFile: () => "/vendor/qpdf/qpdf.wasm", noInitialRun: true });
  q.FS.writeFile("/in.pdf", pdf);
  const code = q.callMain(args);
  return { ok: code === 0 || code === 3, read: () => q.FS.readFile("/out.pdf") };
}

/** True only for an encrypted PDF that this password opens. */
const opensWith = async (pdf: Uint8Array, password: string) => (await run(pdf, [`--password=${password}`, "--is-encrypted", "/in.pdf"])).ok;

/** The reference to the encryption dictionary is always in clear text in the file trailer. */
function hasEncryption(pdf: Uint8Array): boolean {
  const mark = new TextEncoder().encode("/Encrypt");
  for (let at = pdf.lastIndexOf(mark[0]); at >= 0; at = at > 0 ? pdf.lastIndexOf(mark[0], at - 1) : -1) {
    if (mark.every((b, k) => pdf[at + k] === b)) return true;
  }
  return false;
}

export async function protectPdf(file: File, password: string): Promise<Uint8Array> {
  const pdf = new Uint8Array(await file.arrayBuffer());
  if (hasEncryption(pdf)) throw new AlreadyEncryptedError();
  const r = await run(pdf, ["/in.pdf", "--encrypt", password, password, "256", "--", "/out.pdf"]);
  if (!r.ok) throw new Error("qpdf could not encrypt the file");
  return r.read();
}

export async function unlockPdf(file: File, password: string): Promise<Uint8Array> {
  const pdf = new Uint8Array(await file.arrayBuffer());
  if (!hasEncryption(pdf)) throw new NotEncryptedError();
  if (!(await opensWith(pdf, password))) throw new WrongPasswordError();
  const r = await run(pdf, [`--password=${password}`, "--decrypt", "/in.pdf", "/out.pdf"]);
  if (!r.ok) throw new Error("qpdf could not decrypt the file");
  return r.read();
}

const LEGACY_MAGIC = "FILEOMNI";

export async function isLegacyContainer(file: File): Promise<boolean> {
  return (await file.slice(0, 8).text()) === LEGACY_MAGIC;
}

/** Opens the ".protected" files this tool produced before it wrote real encrypted PDFs. */
export async function unlockLegacyContainer(file: File, password: string): Promise<Uint8Array> {
  const data = new Uint8Array(await file.arrayBuffer());
  const base = await crypto.subtle.importKey("raw", new TextEncoder().encode(password), "PBKDF2", false, ["deriveKey"]);
  const key = await crypto.subtle.deriveKey(
    { name: "PBKDF2", salt: data.slice(8, 24), iterations: 100000, hash: "SHA-256" },
    base,
    { name: "AES-GCM", length: 256 },
    false,
    ["decrypt"],
  );
  try {
    return new Uint8Array(await crypto.subtle.decrypt({ name: "AES-GCM", iv: data.slice(24, 36) }, key, data.slice(36)));
  } catch {
    throw new WrongPasswordError();
  }
}
