"use client";

import React, { useEffect, useState } from "react";
import { Dropzone } from "./Dropzone";
import { AdBanner } from "../ads/AdBanner";
import { Lock, Unlock, Download, Loader2, KeyRound, CheckCircle2 } from "lucide-react";
import { useLanguage, type Language } from "@/lib/i18n/context";
import { formatBytes } from "@/lib/security-guard";

type Mode = "encrypt" | "decrypt";

const STRINGS: Record<Language, Record<string, string>> = {
  it: {
    encrypt: "Metti la password", decrypt: "Togli la password",
    dropEncrypt: "Trascina qui il PDF da proteggere con password", dropDecrypt: "Trascina qui il PDF di cui conosci la password",
    remove: "Rimuovi", password: "Password", newPw: "Scegli una password...", oldPw: "Password attuale del PDF...", repeat: "Ripeti la password...",
    show: "Mostra", hide: "Nascondi", working: "Elaborazione...",
    mismatch: "Le due password non coincidono.", wrong: "Password errata.", notProtected: "Questo PDF non è protetto da password.",
    already: "Questo PDF ha già una password: toglila prima di impostarne una nuova.", failed: "Impossibile elaborare il PDF. Il file potrebbe essere danneggiato.",
    doneEncrypt: "PDF protetto: si apre con la password in qualsiasi lettore PDF.", doneDecrypt: "Password rimossa: il PDF ora si apre liberamente.",
    download: "Scarica PDF", again: "Altro file", warn: "Conserva la password: se la perdi nessuno può recuperare il documento, nemmeno noi.",
  },
  en: {
    encrypt: "Add password", decrypt: "Remove password",
    dropEncrypt: "Drop the PDF you want to password-protect", dropDecrypt: "Drop the PDF whose password you know",
    remove: "Remove", password: "Password", newPw: "Choose a password...", oldPw: "Current PDF password...", repeat: "Repeat the password...",
    show: "Show", hide: "Hide", working: "Processing...",
    mismatch: "The two passwords don't match.", wrong: "Wrong password.", notProtected: "This PDF has no password.",
    already: "This PDF already has a password: remove it before setting a new one.", failed: "The PDF could not be processed. The file may be damaged.",
    doneEncrypt: "PDF protected: it opens with the password in any PDF reader.", doneDecrypt: "Password removed: the PDF now opens freely.",
    download: "Download PDF", again: "Another file", warn: "Keep the password safe: if you lose it nobody can recover the document, not even us.",
  },
  es: {
    encrypt: "Poner contraseña", decrypt: "Quitar contraseña",
    dropEncrypt: "Arrastra aquí el PDF que quieres proteger", dropDecrypt: "Arrastra aquí el PDF cuya contraseña conoces",
    remove: "Quitar", password: "Contraseña", newPw: "Elige una contraseña...", oldPw: "Contraseña actual del PDF...", repeat: "Repite la contraseña...",
    show: "Mostrar", hide: "Ocultar", working: "Procesando...",
    mismatch: "Las dos contraseñas no coinciden.", wrong: "Contraseña incorrecta.", notProtected: "Este PDF no tiene contraseña.",
    already: "Este PDF ya tiene contraseña: quítala antes de poner otra.", failed: "No se pudo procesar el PDF. Puede que esté dañado.",
    doneEncrypt: "PDF protegido: se abre con la contraseña en cualquier lector.", doneDecrypt: "Contraseña eliminada: el PDF ya se abre libremente.",
    download: "Descargar PDF", again: "Otro archivo", warn: "Guarda la contraseña: si la pierdes nadie puede recuperar el documento, ni siquiera nosotros.",
  },
  fr: {
    encrypt: "Ajouter un mot de passe", decrypt: "Supprimer le mot de passe",
    dropEncrypt: "Déposez ici le PDF à protéger", dropDecrypt: "Déposez ici le PDF dont vous connaissez le mot de passe",
    remove: "Retirer", password: "Mot de passe", newPw: "Choisissez un mot de passe...", oldPw: "Mot de passe actuel du PDF...", repeat: "Répétez le mot de passe...",
    show: "Afficher", hide: "Masquer", working: "Traitement...",
    mismatch: "Les deux mots de passe ne correspondent pas.", wrong: "Mot de passe incorrect.", notProtected: "Ce PDF n'a pas de mot de passe.",
    already: "Ce PDF a déjà un mot de passe : supprimez-le avant d'en définir un autre.", failed: "Impossible de traiter le PDF. Il est peut-être endommagé.",
    doneEncrypt: "PDF protégé : il s'ouvre avec le mot de passe dans tout lecteur PDF.", doneDecrypt: "Mot de passe supprimé : le PDF s'ouvre librement.",
    download: "Télécharger le PDF", again: "Autre fichier", warn: "Conservez le mot de passe : en cas de perte, personne ne peut récupérer le document, pas même nous.",
  },
  de: {
    encrypt: "Passwort setzen", decrypt: "Passwort entfernen",
    dropEncrypt: "PDF hier ablegen, das ein Passwort bekommen soll", dropDecrypt: "PDF hier ablegen, dessen Passwort Sie kennen",
    remove: "Entfernen", password: "Passwort", newPw: "Passwort wählen...", oldPw: "Aktuelles PDF-Passwort...", repeat: "Passwort wiederholen...",
    show: "Anzeigen", hide: "Verbergen", working: "Wird verarbeitet...",
    mismatch: "Die beiden Passwörter stimmen nicht überein.", wrong: "Falsches Passwort.", notProtected: "Dieses PDF hat kein Passwort.",
    already: "Dieses PDF hat bereits ein Passwort: Entfernen Sie es zuerst.", failed: "Das PDF konnte nicht verarbeitet werden. Es ist möglicherweise beschädigt.",
    doneEncrypt: "PDF geschützt: Es öffnet sich mit dem Passwort in jedem PDF-Programm.", doneDecrypt: "Passwort entfernt: Das PDF lässt sich jetzt frei öffnen.",
    download: "PDF herunterladen", again: "Weitere Datei", warn: "Bewahren Sie das Passwort gut auf: Geht es verloren, kann niemand das Dokument wiederherstellen, auch wir nicht.",
  },
  pt: {
    encrypt: "Colocar senha", decrypt: "Remover senha",
    dropEncrypt: "Arraste aqui o PDF que você quer proteger", dropDecrypt: "Arraste aqui o PDF cuja senha você conhece",
    remove: "Remover", password: "Senha", newPw: "Escolha uma senha...", oldPw: "Senha atual do PDF...", repeat: "Repita a senha...",
    show: "Mostrar", hide: "Ocultar", working: "Processando...",
    mismatch: "As duas senhas não coincidem.", wrong: "Senha incorreta.", notProtected: "Este PDF não tem senha.",
    already: "Este PDF já tem senha: remova-a antes de definir outra.", failed: "Não foi possível processar o PDF. Ele pode estar danificado.",
    doneEncrypt: "PDF protegido: abre com a senha em qualquer leitor de PDF.", doneDecrypt: "Senha removida: o PDF agora abre livremente.",
    download: "Baixar PDF", again: "Outro arquivo", warn: "Guarde a senha: se você a perder, ninguém pode recuperar o documento, nem nós.",
  },
};

export const PdfEncryptTool: React.FC<{ defaultMode?: Mode }> = ({ defaultMode = "encrypt" }) => {
  const { language } = useLanguage();
  const s = STRINGS[language] ?? STRINGS.en;
  const [mode, setMode] = useState<Mode>(defaultMode);
  const [file, setFile] = useState<File | null>(null);
  const [password, setPassword] = useState("");
  const [repeat, setRepeat] = useState("");
  const [visible, setVisible] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [output, setOutput] = useState<{ url: string; name: string; size: number } | null>(null);

  useEffect(() => () => {
    if (output) URL.revokeObjectURL(output.url);
  }, [output]);

  const reset = () => {
    setFile(null);
    setPassword("");
    setRepeat("");
    setOutput(null);
    setError("");
  };

  const process = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!file || !password) return;
    setError("");
    if (mode === "encrypt" && password !== repeat) return setError(s.mismatch);
    setBusy(true);
    const q = await import("@/lib/client-engines/qpdf-engine");
    try {
      const bytes =
        mode === "encrypt"
          ? await q.protectPdf(file, password)
          : (await q.isLegacyContainer(file))
            ? await q.unlockLegacyContainer(file, password)
            : await q.unlockPdf(file, password);
      const blob = new Blob([bytes as BlobPart], { type: "application/pdf" });
      const base = file.name.replace(/\.protected$/i, "").replace(/\.pdf$/i, "");
      setOutput({ url: URL.createObjectURL(blob), name: `${base}_${mode === "encrypt" ? "protected" : "unlocked"}.pdf`, size: blob.size });
    } catch (err) {
      console.error(err);
      setError(
        err instanceof q.WrongPasswordError ? s.wrong : err instanceof q.NotEncryptedError ? s.notProtected : err instanceof q.AlreadyEncryptedError ? s.already : s.failed,
      );
    } finally {
      setBusy(false);
    }
  };

  const field = "w-full rounded-xl border border-zinc-200 bg-zinc-50 py-2.5 pl-10 pr-4 text-sm outline-none focus:border-emerald-500 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-100";
  const Icon = mode === "encrypt" ? Lock : Unlock;

  return (
    <div className="space-y-6">
      <div className="flex rounded-2xl border border-zinc-200 bg-white p-1.5 dark:border-zinc-800 dark:bg-zinc-900">
        {(["encrypt", "decrypt"] as Mode[]).map((m) => (
          <button
            key={m}
            onClick={() => {
              setMode(m);
              reset();
            }}
            className={`flex flex-1 items-center justify-center gap-2 rounded-xl py-2.5 text-xs font-bold transition ${mode === m ? "bg-emerald-600 text-white shadow-sm" : "text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white"}`}
          >
            {m === "encrypt" ? <Lock className="h-4 w-4" /> : <Unlock className="h-4 w-4" />}
            <span>{s[m]}</span>
          </button>
        ))}
      </div>

      {!output && !file && (
        <Dropzone
          key={mode}
          onFilesSelected={(f) => f[0] && setFile(f[0])}
          accept={mode === "encrypt" ? ".pdf,application/pdf" : ".pdf,application/pdf,.protected"}
          maxSizeMB={200}
          helperText={mode === "encrypt" ? s.dropEncrypt : s.dropDecrypt}
        />
      )}

      {!output && file && (
        <form onSubmit={process} className="space-y-4 rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
          <div className="flex items-center justify-between gap-3 border-b border-zinc-100 pb-3 dark:border-zinc-800">
            <div className="min-w-0">
              <h3 className="truncate font-semibold text-zinc-900 dark:text-white">{file.name}</h3>
              <p className="text-xs text-zinc-500">{formatBytes(file.size)}</p>
            </div>
            <button type="button" onClick={reset} className="text-xs text-red-600 hover:underline dark:text-red-400">{s.remove}</button>
          </div>
          <div className="space-y-2">
            <div className="flex justify-between text-xs font-bold text-zinc-600 dark:text-zinc-400">
              <label htmlFor="pdf-pw">{s.password}</label>
              <button type="button" onClick={() => setVisible((v) => !v)} className="font-semibold text-emerald-700 dark:text-emerald-400">{visible ? s.hide : s.show}</button>
            </div>
            {[["pdf-pw", password, setPassword, mode === "encrypt" ? s.newPw : s.oldPw] as const, ...(mode === "encrypt" ? [["pdf-pw2", repeat, setRepeat, s.repeat] as const] : [])].map(([id, value, set, ph]) => (
              <div key={id} className="relative">
                <KeyRound className="absolute left-3.5 top-3.5 h-4 w-4 text-zinc-400" />
                <input id={id} type={visible ? "text" : "password"} autoComplete="new-password" value={value} onChange={(e) => set(e.target.value)} placeholder={ph} aria-label={ph} className={field} />
              </div>
            ))}
          </div>
          {mode === "encrypt" && <p className="text-xs text-amber-700 dark:text-amber-400">{s.warn}</p>}
          {error && <div role="alert" className="rounded-xl border border-red-200 bg-red-50 p-3 text-xs text-red-700 dark:border-red-900 dark:bg-red-950/40 dark:text-red-300">{error}</div>}
          <button type="submit" disabled={busy || !password} className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-6 py-2.5 text-sm font-bold text-white transition hover:bg-emerald-700 disabled:opacity-50">
            {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : <Icon className="h-4 w-4" />}
            <span>{busy ? s.working : s[mode]}</span>
          </button>
        </form>
      )}

      {output && (
        <div className="space-y-5 rounded-2xl border border-emerald-200 bg-emerald-50/40 p-6 text-center dark:border-emerald-900/60 dark:bg-emerald-950/20">
          <CheckCircle2 className="mx-auto h-10 w-10 text-emerald-600" />
          <div>
            <h3 className="font-bold text-zinc-900 dark:text-white">{mode === "encrypt" ? s.doneEncrypt : s.doneDecrypt}</h3>
            <p className="mt-1 text-xs text-zinc-500">{output.name} • {formatBytes(output.size)}</p>
          </div>
          <div className="flex flex-wrap justify-center gap-3">
            <a href={output.url} download={output.name} data-action="download" className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-6 py-3 text-sm font-bold text-white hover:bg-emerald-700">
              <Download className="h-4 w-4" /> {s.download}
            </a>
            <button onClick={reset} className="rounded-xl border border-zinc-300 bg-white px-4 py-3 text-xs font-semibold text-zinc-700 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-200">{s.again}</button>
          </div>
          <AdBanner slot="action-card" />
        </div>
      )}
    </div>
  );
};
