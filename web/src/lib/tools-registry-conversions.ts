import type { ToolDefinition, ToolFaq } from "./tools-registry";
import type { Language } from "./i18n/context";

// Dedicated landing pages for the most searched format pairs ("webp to jpg",
// "wav to mp3"...). Each one reuses an existing engine with the target format
// preselected. Text is composed from short hand-written facts per format, so every
// page explains its own two formats instead of repeating a generic blurb.

type L = Record<Language, string>;
export type ConversionEngine = "image" | "audio" | "video-audio" | "pdf-image" | "image-pdf";

interface FormatInfo {
  name: string;
  about: L; // what the format is, as the source
  gain?: L; // why convert to it, short (targets only)
  quality?: L; // what to expect when converting to it (targets only)
}

const F: Record<string, FormatInfo> = {
  jpg: {
    name: "JPG",
    about: {
      it: "Il JPG è il formato fotografico più diffuso: file leggeri, ma niente trasparenza.",
      en: "JPG is the most widespread photo format: light files, but no transparency.",
      es: "El JPG es el formato fotográfico más extendido: archivos ligeros, pero sin transparencia.",
      fr: "Le JPG est le format photo le plus répandu : fichiers légers, mais sans transparence.",
      de: "JPG ist das verbreitetste Fotoformat: kleine Dateien, aber keine Transparenz.",
      pt: "O JPG é o formato de foto mais difundido: arquivos leves, mas sem transparência.",
    },
    gain: {
      it: "si apre ovunque, da Windows ai moduli online",
      en: "it opens everywhere, from Windows to online forms",
      es: "se abre en cualquier sitio, de Windows a formularios online",
      fr: "il s'ouvre partout, de Windows aux formulaires en ligne",
      de: "es öffnet sich überall, von Windows bis zu Online-Formularen",
      pt: "abre em qualquer lugar, do Windows a formulários online",
    },
    quality: {
      it: "Il JPG usa una compressione con perdita: con la qualità al 90% la differenza non si vede, ma le aree trasparenti diventano bianche.",
      en: "JPG uses lossy compression: at 90% quality the difference is invisible, but transparent areas become white.",
      es: "El JPG usa compresión con pérdida: al 90% de calidad la diferencia no se nota, pero las zonas transparentes se vuelven blancas.",
      fr: "Le JPG utilise une compression avec perte : à 90 % de qualité la différence est invisible, mais les zones transparentes deviennent blanches.",
      de: "JPG komprimiert verlustbehaftet: Bei 90 % Qualität sieht man keinen Unterschied, transparente Bereiche werden aber weiß.",
      pt: "O JPG usa compressão com perdas: com qualidade de 90% a diferença não aparece, mas as áreas transparentes ficam brancas.",
    },
  },
  png: {
    name: "PNG",
    about: {
      it: "Il PNG non perde qualità e supporta la trasparenza, ma per le foto produce file pesanti.",
      en: "PNG is lossless and supports transparency, but makes heavy files for photos.",
      es: "El PNG no pierde calidad y admite transparencia, pero en fotos genera archivos pesados.",
      fr: "Le PNG est sans perte et gère la transparence, mais produit des fichiers lourds pour les photos.",
      de: "PNG ist verlustfrei und unterstützt Transparenz, ist bei Fotos aber groß.",
      pt: "O PNG não perde qualidade e suporta transparência, mas gera arquivos pesados em fotos.",
    },
    gain: {
      it: "mantieni nitidezza e trasparenza, perfetto per loghi e screenshot",
      en: "you keep sharpness and transparency, ideal for logos and screenshots",
      es: "conservas nitidez y transparencia, ideal para logos y capturas",
      fr: "vous gardez netteté et transparence, idéal pour logos et captures",
      de: "Schärfe und Transparenz bleiben erhalten, ideal für Logos und Screenshots",
      pt: "mantém nitidez e transparência, ideal para logos e prints",
    },
    quality: {
      it: "Il PNG è senza perdita: l'immagine resta identica pixel per pixel, ma il file può diventare più grande dell'originale.",
      en: "PNG is lossless: the image stays identical pixel for pixel, but the file can end up larger than the original.",
      es: "El PNG no tiene pérdida: la imagen queda idéntica píxel a píxel, pero el archivo puede pesar más que el original.",
      fr: "Le PNG est sans perte : l'image reste identique au pixel près, mais le fichier peut être plus lourd que l'original.",
      de: "PNG ist verlustfrei: Das Bild bleibt pixelgenau gleich, die Datei kann aber größer als das Original werden.",
      pt: "O PNG não tem perdas: a imagem fica idêntica pixel a pixel, mas o arquivo pode ficar maior que o original.",
    },
  },
  webp: {
    name: "WebP",
    about: {
      it: "Il WebP è il formato moderno di Google usato da molti siti: leggero, ma non sempre accettato da programmi e moduli.",
      en: "WebP is Google's modern format used by many websites: light, but not always accepted by apps and forms.",
      es: "El WebP es el formato moderno de Google que usan muchas webs: ligero, pero no siempre aceptado por programas y formularios.",
      fr: "Le WebP est le format moderne de Google utilisé par beaucoup de sites : léger, mais pas toujours accepté par les logiciels et formulaires.",
      de: "WebP ist Googles modernes Format, das viele Websites nutzen: klein, aber nicht überall von Programmen und Formularen akzeptiert.",
      pt: "O WebP é o formato moderno do Google usado por muitos sites: leve, mas nem sempre aceito por programas e formulários.",
    },
    gain: {
      it: "file fino al 30% più leggeri a parità di qualità, ideali per il web",
      en: "files up to 30% lighter at the same quality, ideal for the web",
      es: "archivos hasta un 30% más ligeros con la misma calidad, ideales para la web",
      fr: "des fichiers jusqu'à 30 % plus légers à qualité égale, idéaux pour le web",
      de: "bis zu 30 % kleinere Dateien bei gleicher Qualität, ideal fürs Web",
      pt: "arquivos até 30% mais leves com a mesma qualidade, ideais para a web",
    },
    quality: {
      it: "Il WebP comprime meglio del JPG mantenendo la trasparenza: con qualità all'80-90% il risultato è indistinguibile.",
      en: "WebP compresses better than JPG and keeps transparency: at 80-90% quality the result looks identical.",
      es: "El WebP comprime mejor que el JPG y conserva la transparencia: al 80-90% de calidad el resultado es indistinguible.",
      fr: "Le WebP compresse mieux que le JPG et garde la transparence : à 80-90 % de qualité, le résultat est identique à l'œil.",
      de: "WebP komprimiert besser als JPG und behält Transparenz: Bei 80-90 % Qualität ist kein Unterschied sichtbar.",
      pt: "O WebP comprime melhor que o JPG e mantém a transparência: com qualidade de 80-90% o resultado é idêntico.",
    },
  },
  avif: {
    name: "AVIF",
    about: {
      it: "L'AVIF è un formato recentissimo e molto efficiente, ma molti programmi e siti non lo aprono ancora.",
      en: "AVIF is a very recent, very efficient format, but many apps and websites can't open it yet.",
      es: "El AVIF es un formato muy reciente y eficiente, pero muchos programas y webs aún no lo abren.",
      fr: "L'AVIF est un format très récent et très efficace, mais beaucoup de logiciels et de sites ne l'ouvrent pas encore.",
      de: "AVIF ist ein sehr neues, sehr effizientes Format, das viele Programme und Websites noch nicht öffnen.",
      pt: "O AVIF é um formato muito recente e eficiente, mas muitos programas e sites ainda não o abrem.",
    },
  },
  mp3: {
    name: "MP3",
    about: {
      it: "L'MP3 è il formato audio universale, compresso e leggero.",
      en: "MP3 is the universal audio format, compressed and light.",
      es: "El MP3 es el formato de audio universal, comprimido y ligero.",
      fr: "Le MP3 est le format audio universel, compressé et léger.",
      de: "MP3 ist das universelle Audioformat, komprimiert und klein.",
      pt: "O MP3 é o formato de áudio universal, comprimido e leve.",
    },
    gain: {
      it: "lo ascolti su qualsiasi telefono, auto o lettore",
      en: "it plays on any phone, car stereo or player",
      es: "se reproduce en cualquier móvil, coche o reproductor",
      fr: "il se lit sur n'importe quel téléphone, autoradio ou lecteur",
      de: "es läuft auf jedem Handy, Autoradio und Player",
      pt: "toca em qualquer celular, carro ou player",
    },
    quality: {
      it: "L'MP3 è compresso con perdita: a 192 kbps la qualità è ottima per voce e musica e il file pesa circa un decimo di un WAV.",
      en: "MP3 is lossy: at 192 kbps quality is excellent for voice and music and the file is about a tenth of a WAV.",
      es: "El MP3 tiene pérdida: a 192 kbps la calidad es excelente para voz y música y el archivo pesa una décima parte de un WAV.",
      fr: "Le MP3 est avec perte : à 192 kbit/s la qualité est excellente pour la voix et la musique, et le fichier pèse environ un dixième d'un WAV.",
      de: "MP3 ist verlustbehaftet: Bei 192 kbit/s ist die Qualität für Sprache und Musik sehr gut, die Datei ist etwa ein Zehntel eines WAV.",
      pt: "O MP3 tem perdas: a 192 kbps a qualidade é ótima para voz e música e o arquivo tem cerca de um décimo de um WAV.",
    },
  },
  wav: {
    name: "WAV",
    about: {
      it: "Il WAV è audio non compresso: qualità piena, ma file molto pesanti.",
      en: "WAV is uncompressed audio: full quality, but very large files.",
      es: "El WAV es audio sin comprimir: calidad completa, pero archivos muy pesados.",
      fr: "Le WAV est de l'audio non compressé : qualité maximale, mais fichiers très lourds.",
      de: "WAV ist unkomprimiertes Audio: volle Qualität, aber sehr große Dateien.",
      pt: "O WAV é áudio sem compressão: qualidade total, mas arquivos muito pesados.",
    },
    gain: {
      it: "audio senza compressione, pronto per programmi di montaggio",
      en: "uncompressed audio, ready for editing software",
      es: "audio sin compresión, listo para programas de edición",
      fr: "un audio non compressé, prêt pour les logiciels de montage",
      de: "unkomprimiertes Audio, bereit für Schnittprogramme",
      pt: "áudio sem compressão, pronto para programas de edição",
    },
    quality: {
      it: "Il WAV non comprime: non aggiunge altra perdita, ma il file sarà molto più grande. Non recupera la qualità già persa nell'originale.",
      en: "WAV doesn't compress: it adds no further loss, but the file will be much larger. It can't restore quality already lost in the original.",
      es: "El WAV no comprime: no añade más pérdida, pero el archivo será mucho mayor. No recupera la calidad ya perdida en el original.",
      fr: "Le WAV ne compresse pas : il n'ajoute aucune perte, mais le fichier sera bien plus lourd. Il ne récupère pas la qualité déjà perdue.",
      de: "WAV komprimiert nicht: Es entsteht kein weiterer Verlust, die Datei wird aber viel größer. Bereits verlorene Qualität kommt nicht zurück.",
      pt: "O WAV não comprime: não adiciona perdas, mas o arquivo fica bem maior. Não recupera a qualidade já perdida no original.",
    },
  },
  m4a: {
    name: "M4A",
    about: {
      it: "L'M4A (AAC) è il formato audio delle registrazioni iPhone e di molte app, non sempre accettato da lettori e programmi.",
      en: "M4A (AAC) is the audio format of iPhone recordings and many apps, not always accepted by players and software.",
      es: "El M4A (AAC) es el formato de audio del iPhone y de muchas apps, no siempre aceptado por reproductores y programas.",
      fr: "Le M4A (AAC) est le format audio de l'iPhone et de nombreuses applis, pas toujours accepté par les lecteurs et logiciels.",
      de: "M4A (AAC) ist das Audioformat von iPhone-Aufnahmen und vielen Apps, wird aber nicht von jedem Player akzeptiert.",
      pt: "O M4A (AAC) é o formato de áudio do iPhone e de muitos apps, nem sempre aceito por players e programas.",
    },
  },
  ogg: {
    name: "OGG",
    about: {
      it: "L'OGG è un formato audio libero usato da messaggi vocali e giochi, poco supportato da iPhone e programmi Windows.",
      en: "OGG is a free audio format used by voice messages and games, poorly supported by iPhone and many Windows apps.",
      es: "El OGG es un formato de audio libre usado en notas de voz y juegos, poco compatible con iPhone y programas de Windows.",
      fr: "L'OGG est un format audio libre utilisé par les messages vocaux et les jeux, mal pris en charge par l'iPhone et beaucoup de logiciels Windows.",
      de: "OGG ist ein freies Audioformat für Sprachnachrichten und Spiele, das iPhone und viele Windows-Programme kaum unterstützen.",
      pt: "O OGG é um formato de áudio livre usado em mensagens de voz e jogos, pouco suportado por iPhone e programas do Windows.",
    },
  },
  flac: {
    name: "FLAC",
    about: {
      it: "Il FLAC è audio compresso senza perdita, amato dagli audiofili ma pesante e non supportato ovunque.",
      en: "FLAC is lossless compressed audio, loved by audiophiles but heavy and not supported everywhere.",
      es: "El FLAC es audio comprimido sin pérdida, apreciado por audiófilos pero pesado y no compatible en todas partes.",
      fr: "Le FLAC est un audio compressé sans perte, apprécié des audiophiles mais lourd et pas reconnu partout.",
      de: "FLAC ist verlustfrei komprimiertes Audio, bei Audiophilen beliebt, aber groß und nicht überall unterstützt.",
      pt: "O FLAC é áudio comprimido sem perdas, querido por audiófilos, mas pesado e sem suporte em todo lugar.",
    },
  },
  mp4: {
    name: "MP4",
    about: {
      it: "L'MP4 è un contenitore video che include anche la traccia audio, spesso molto più pesante di quanto serva se ti interessa solo l'audio.",
      en: "MP4 is a video container that also holds the audio track, often far heavier than you need if you only want the sound.",
      es: "El MP4 es un contenedor de vídeo que también incluye la pista de audio, a menudo mucho más pesado de lo necesario si solo quieres el sonido.",
      fr: "Le MP4 est un conteneur vidéo qui contient aussi la piste audio, souvent bien plus lourd que nécessaire si seul le son vous intéresse.",
      de: "MP4 ist ein Videocontainer mit Tonspur, oft viel größer als nötig, wenn Sie nur den Ton brauchen.",
      pt: "O MP4 é um contêiner de vídeo que também traz a faixa de áudio, muitas vezes bem mais pesado do que o necessário se você só quer o som.",
    },
  },
  pdf: {
    name: "PDF",
    about: {
      it: "Il PDF conserva l'impaginazione identica su ogni dispositivo, ma non si può inserire come immagine in social, chat o presentazioni.",
      en: "PDF keeps the layout identical on every device, but can't be posted as an image on social media, chats or slides.",
      es: "El PDF mantiene el diseño idéntico en cualquier dispositivo, pero no se puede publicar como imagen en redes, chats o presentaciones.",
      fr: "Le PDF garde une mise en page identique sur tous les appareils, mais ne peut pas être publié comme image sur les réseaux, messageries ou présentations.",
      de: "PDF behält das Layout auf jedem Gerät bei, lässt sich aber nicht als Bild in sozialen Netzwerken, Chats oder Präsentationen verwenden.",
      pt: "O PDF mantém o layout idêntico em qualquer dispositivo, mas não pode ser postado como imagem em redes, chats ou apresentações.",
    },
    gain: {
      it: "un unico documento da allegare a email e moduli",
      en: "a single document to attach to emails and forms",
      es: "un único documento para adjuntar a correos y formularios",
      fr: "un seul document à joindre aux e-mails et formulaires",
      de: "ein einziges Dokument für E-Mails und Formulare",
      pt: "um único documento para anexar a e-mails e formulários",
    },
    quality: {
      it: "Le immagini vengono inserite nel PDF senza ricompressione aggiuntiva, una per pagina, nell'ordine che scegli.",
      en: "Images are placed in the PDF without extra recompression, one per page, in the order you choose.",
      es: "Las imágenes se insertan en el PDF sin recompresión adicional, una por página, en el orden que elijas.",
      fr: "Les images sont placées dans le PDF sans recompression supplémentaire, une par page, dans l'ordre choisi.",
      de: "Die Bilder kommen ohne zusätzliche Neukomprimierung ins PDF, eines pro Seite, in der gewählten Reihenfolge.",
      pt: "As imagens entram no PDF sem recompressão extra, uma por página, na ordem que você escolher.",
    },
  },
};

// Only pairs the existing engines really support
export const CONVERSIONS: { id: string; from: string; to: string; engine: ConversionEngine; format?: string }[] = [
  { id: "webp-to-jpg", from: "webp", to: "jpg", engine: "image", format: "image/jpeg" },
  { id: "png-to-jpg", from: "png", to: "jpg", engine: "image", format: "image/jpeg" },
  { id: "jpg-to-png", from: "jpg", to: "png", engine: "image", format: "image/png" },
  { id: "webp-to-png", from: "webp", to: "png", engine: "image", format: "image/png" },
  { id: "jpg-to-webp", from: "jpg", to: "webp", engine: "image", format: "image/webp" },
  { id: "png-to-webp", from: "png", to: "webp", engine: "image", format: "image/webp" },
  { id: "avif-to-jpg", from: "avif", to: "jpg", engine: "image", format: "image/jpeg" },
  { id: "wav-to-mp3", from: "wav", to: "mp3", engine: "audio", format: "mp3" },
  { id: "m4a-to-mp3", from: "m4a", to: "mp3", engine: "audio", format: "mp3" },
  { id: "ogg-to-mp3", from: "ogg", to: "mp3", engine: "audio", format: "mp3" },
  { id: "flac-to-mp3", from: "flac", to: "mp3", engine: "audio", format: "mp3" },
  { id: "mp3-to-wav", from: "mp3", to: "wav", engine: "audio", format: "wav" },
  { id: "mp4-to-mp3", from: "mp4", to: "mp3", engine: "video-audio" },
  { id: "pdf-to-png", from: "pdf", to: "png", engine: "pdf-image", format: "image/png" },
  { id: "png-to-pdf", from: "png", to: "pdf", engine: "image-pdf" },
];

const T = {
  title: { it: "Convertire {A} in {B}", en: "{A} to {B} Converter", es: "Convertir {A} a {B}", fr: "Convertir {A} en {B}", de: "{A} in {B} umwandeln", pt: "Converter {A} para {B}" },
  meta: {
    it: "Convertire {A} in {B} Online Gratis - Senza Upload | FileOmniTool",
    en: "{A} to {B} Converter Online Free - No Upload | FileOmniTool",
    es: "Convertir {A} a {B} Online Gratis - Sin Subir | FileOmniTool",
    fr: "Convertir {A} en {B} en Ligne Gratuit - Sans Envoi | FileOmniTool",
    de: "{A} in {B} Umwandeln Online Kostenlos | FileOmniTool",
    pt: "Converter {A} para {B} Online Grátis - Sem Upload | FileOmniTool",
  },
  desc: {
    it: "Converti {A} in {B} direttamente nel browser: {gain}. Gratis, senza registrazione e senza caricare i file su un server.",
    en: "Convert {A} to {B} right in your browser: {gain}. Free, no signup, and your files are never uploaded to a server.",
    es: "Convierte {A} a {B} directamente en tu navegador: {gain}. Gratis, sin registro y sin subir tus archivos a ningún servidor.",
    fr: "Convertissez {A} en {B} directement dans le navigateur : {gain}. Gratuit, sans inscription et sans envoi de fichiers.",
    de: "{A} direkt im Browser in {B} umwandeln: {gain}. Kostenlos, ohne Anmeldung und ohne Upload auf einen Server.",
    pt: "Converta {A} para {B} direto no navegador: {gain}. Grátis, sem cadastro e sem enviar seus arquivos para servidores.",
  },
  keyword: { it: "convertire {a} in {b}", en: "{a} to {b}", es: "convertir {a} a {b}", fr: "convertir {a} en {b}", de: "{a} in {b} umwandeln", pt: "converter {a} para {b}" },
  steps: {
    it: ["Trascina o seleziona il file {A} (anche dal telefono).", "Il formato {B} è già selezionato: regola la qualità se lo strumento lo prevede.", "Avvia la conversione: avviene sul tuo dispositivo in pochi secondi.", "Scarica il file {B}."],
    en: ["Drop or select your {A} file (works on phones too).", "{B} is already selected as output: adjust the quality if the tool offers it.", "Start the conversion: it runs on your device in seconds.", "Download your {B} file."],
    es: ["Arrastra o selecciona tu archivo {A} (también desde el móvil).", "{B} ya está seleccionado como salida: ajusta la calidad si la herramienta lo permite.", "Inicia la conversión: se hace en tu dispositivo en segundos.", "Descarga tu archivo {B}."],
    fr: ["Déposez ou sélectionnez votre fichier {A} (fonctionne aussi sur téléphone).", "Le format {B} est déjà sélectionné : réglez la qualité si l'outil le propose.", "Lancez la conversion : elle se fait sur votre appareil en quelques secondes.", "Téléchargez votre fichier {B}."],
    de: ["{A}-Datei ablegen oder auswählen (auch am Handy).", "{B} ist bereits als Ausgabe gewählt: Qualität anpassen, falls das Werkzeug es anbietet.", "Umwandlung starten: Sie läuft in Sekunden auf Ihrem Gerät.", "{B}-Datei herunterladen."],
    pt: ["Arraste ou selecione seu arquivo {A} (funciona no celular também).", "{B} já está selecionado como saída: ajuste a qualidade se a ferramenta permitir.", "Inicie a conversão: ela acontece no seu dispositivo em segundos.", "Baixe seu arquivo {B}."],
  },
  qWhy: { it: "Perché convertire {A} in {B}?", en: "Why convert {A} to {B}?", es: "¿Por qué convertir {A} a {B}?", fr: "Pourquoi convertir {A} en {B} ?", de: "Warum {A} in {B} umwandeln?", pt: "Por que converter {A} para {B}?" },
  qQuality: { it: "Perdo qualità convertendo in {B}?", en: "Will I lose quality converting to {B}?", es: "¿Pierdo calidad al convertir a {B}?", fr: "Vais-je perdre en qualité en convertissant en {B} ?", de: "Verliere ich Qualität bei der Umwandlung in {B}?", pt: "Perco qualidade ao converter para {B}?" },
  qPrivacy: { it: "I miei file vengono caricati online?", en: "Are my files uploaded anywhere?", es: "¿Se suben mis archivos a internet?", fr: "Mes fichiers sont-ils envoyés en ligne ?", de: "Werden meine Dateien hochgeladen?", pt: "Meus arquivos são enviados para a internet?" },
  aPrivacy: {
    it: "No. La conversione avviene nella memoria del browser sul tuo dispositivo: nessun file viene inviato a un server, e funziona anche offline dopo il primo caricamento della pagina.",
    en: "No. The conversion runs in your browser's memory on your device: no file is sent to a server, and it works offline once the page has loaded.",
    es: "No. La conversión se hace en la memoria del navegador en tu dispositivo: ningún archivo se envía a un servidor, y funciona sin conexión una vez cargada la página.",
    fr: "Non. La conversion se fait dans la mémoire du navigateur sur votre appareil : aucun fichier n'est envoyé à un serveur, et cela fonctionne hors ligne une fois la page chargée.",
    de: "Nein. Die Umwandlung läuft im Arbeitsspeicher des Browsers auf Ihrem Gerät: Keine Datei geht an einen Server, und nach dem Laden der Seite klappt es auch offline.",
    pt: "Não. A conversão acontece na memória do navegador no seu dispositivo: nenhum arquivo vai para um servidor, e funciona offline depois que a página carrega.",
  },
} as const;

const LANGS: Language[] = ["it", "en", "es", "fr", "de", "pt"];
const per = <V,>(fn: (l: Language) => V) => Object.fromEntries(LANGS.map((l) => [l, fn(l)])) as Record<Language, V>;

const CATEGORY: Record<ConversionEngine, ToolDefinition["category"]> = {
  image: "image",
  audio: "audio",
  "video-audio": "audio",
  "pdf-image": "pdf",
  "image-pdf": "pdf",
};
const ICON: Record<ConversionEngine, string> = {
  image: "RefreshCw",
  audio: "Volume2",
  "video-audio": "Video",
  "pdf-image": "Images",
  "image-pdf": "FileImage",
};
const ACCEPT: Record<string, string> = {
  jpg: "image/jpeg,.jpg,.jpeg",
  png: "image/png,.png",
  webp: "image/webp,.webp",
  avif: "image/avif,.avif",
  wav: "audio/wav,.wav",
  m4a: "audio/mp4,audio/x-m4a,.m4a",
  ogg: "audio/ogg,.ogg",
  flac: "audio/flac,.flac",
  mp3: "audio/mpeg,.mp3",
  mp4: "video/mp4,.mp4",
  pdf: ".pdf,application/pdf",
};

export const CONVERSION_TOOLS: ToolDefinition[] = CONVERSIONS.map(({ id, from, to, engine }) => {
  const A = F[from];
  const B = F[to];
  const fill = (s: string) => s.replaceAll("{A}", A.name).replaceAll("{B}", B.name).replaceAll("{a}", from).replaceAll("{b}", to);
  const faq = per<ToolFaq[]>((l) => [
    { question: fill(T.qWhy[l]), answer: `${A.about[l]} ${B.about[l]}` },
    { question: fill(T.qQuality[l]), answer: B.quality?.[l] ?? "" },
    { question: T.qPrivacy[l], answer: T.aPrivacy[l] },
  ]);
  return {
    id,
    category: CATEGORY[engine],
    iconName: ICON[engine],
    acceptedMime: ACCEPT[from],
    maxSizeMB: engine === "video-audio" ? 500 : 200,
    title: per((l) => fill(T.title[l])),
    description: per((l) => fill(T.desc[l]).replace("{gain}", B.gain?.[l] ?? "")),
    seoKeyword: per((l) => fill(T.keyword[l])),
    metaTitle: per((l) => fill(T.meta[l])),
    metaDescription: per((l) => fill(T.desc[l]).replace("{gain}", B.gain?.[l] ?? "")),
    instructions: per((l) => T.steps[l].map(fill)),
    faq,
  };
});

export function getConversion(id: string) {
  return CONVERSIONS.find((c) => c.id === id);
}
