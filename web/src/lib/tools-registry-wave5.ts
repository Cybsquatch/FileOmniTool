import type { ToolDefinition } from "./tools-registry";
import type { Language } from "./i18n/context";

// Newest tools. Text is grouped by language (easier to write and review than one
// language map per field) and turned into ToolDefinition entries by build().

interface Copy {
  title: string;
  description: string;
  keyword: string;
  metaTitle: string;
  metaDescription: string;
  steps: string[];
  faq: [string, string][];
}

type Base = Pick<ToolDefinition, "id" | "category" | "iconName" | "popular" | "acceptedMime" | "maxSizeMB">;

const NEW_BADGE = { en: "New", it: "Nuovo", es: "Nuevo", fr: "Nouveau", de: "Neu", pt: "Novo" };
const LANGS: Language[] = ["it", "en", "es", "fr", "de", "pt"];

function build(base: Base, copy: Record<Language, Copy>): ToolDefinition {
  const per = <V,>(pick: (c: Copy) => V) => Object.fromEntries(LANGS.map((l) => [l, pick(copy[l])])) as Record<Language, V>;
  return {
    ...base,
    badge: NEW_BADGE,
    title: per((c) => c.title),
    description: per((c) => c.description),
    seoKeyword: per((c) => c.keyword),
    metaTitle: per((c) => `${c.metaTitle} | FileOmniTool`),
    metaDescription: per((c) => c.metaDescription),
    instructions: per((c) => c.steps),
    faq: per((c) => c.faq.map(([question, answer]) => ({ question, answer }))),
  };
}

export const WAVE5_TOOLS: ToolDefinition[] = [
  build(
    { id: "passport-photo", category: "image", iconName: "Camera", popular: true, acceptedMime: "image/jpeg,image/png,image/webp", maxSizeMB: 40 },
    {
      it: {
        title: "Fototessera Online: Ritaglia e Stampa a Casa",
        description: "Trasforma una foto del viso in una fototessera 35×45 mm o di altro formato, con foglio 10×15 cm pronto da stampare. La foto non viene caricata.",
        keyword: "fototessera online gratis",
        metaTitle: "Fototessera Online Gratis - Da Stampare, Senza Upload",
        metaDescription: "Crea una fototessera da una foto del telefono: formato 35×45 mm, guida per il viso e foglio 10×15 cm da stampare. Gratis, e la foto resta sul tuo dispositivo.",
        steps: ["Scatta una foto frontale davanti a un muro bianco, con luce uniforme, e caricala.", "Scegli il formato richiesto e centra il viso nell'ovale trascinando e ingrandendo la foto.", "Se l'ufficio lo accetta, puoi sostituire lo sfondo con il bianco.", "Scarica la foto singola o il foglio 10×15 cm e stampalo a dimensione reale."],
        faq: [
          ["Posso usarla per il passaporto italiano?", "Il ritaglio segue le proporzioni richieste, ma decide sempre l'ufficio. La Polizia di Stato chiede una foto recente, frontale, su sfondo bianco e con luce uniforme, espressione neutra e viso che copre il 70-80% della foto. Controlla le regole aggiornate prima di consegnarla."],
          ["35×45 o 35×40 mm?", "Per i documenti italiani si trovano indicate entrambe le misure. Se l'ufficio non specifica, chiedi conferma: cambiare formato nello strumento richiede un clic."],
          ["La foto del mio viso viene salvata da qualche parte?", "No. Ritaglio e stampa si preparano nel browser. Se attivi lo sfondo bianco, il browser scarica il modello AI, ma la tua foto non viene inviata."],
        ],
      },
      en: {
        title: "Passport Photo Maker: Crop and Print at Home",
        description: "Turn a face photo into a 2×2 in, 35×45 mm or other ID size, with a 4×6 in sheet ready to print. Your photo is never uploaded.",
        keyword: "passport photo maker free",
        metaTitle: "Passport Photo Maker Free - Print at Home, No Upload",
        metaDescription: "Make a passport or ID photo from a phone picture: 2×2 in or 35×45 mm, face guide and a printable 4×6 in sheet. Free, and the photo stays on your device.",
        steps: ["Take a front-facing photo against a white wall with even light, and open it.", "Choose the size you need and centre your face in the oval by dragging and zooming.", "If the office accepts it, you can replace the background with white.", "Download the single photo or the 4×6 in sheet and print it at actual size."],
        faq: [
          ["Will my photo be accepted?", "The tool gives the right proportions, but the office always decides. Check the official rules first: for US passports the photo must be 2×2 in with the head between 1 and 1.4 in tall, and photos changed with software or AI are not accepted, so leave the background option off."],
          ["Which countries don't accept home photos?", "Germany only accepts digital photos from registered providers or the office itself for its ID cards and passports, and France requires approved photographers or booths. Many other uses, such as badges, student cards or some visas, are more flexible."],
          ["Is my face photo stored anywhere?", "No. Cropping and the print sheet are made in your browser. If you turn on the white background, the browser downloads the AI model, but your photo is not sent."],
        ],
      },
      es: {
        title: "Foto de Carné Online: Recorta e Imprime en Casa",
        description: "Convierte una foto de tu cara en una foto de carné de 35×45 mm u otro formato, con una hoja de 10×15 cm lista para imprimir. Sin subir la foto.",
        keyword: "foto carnet online gratis",
        metaTitle: "Foto Carnet Online Gratis - Para Imprimir, Sin Subir",
        metaDescription: "Haz una foto de carné con una imagen del móvil: 35×45 mm, guía para la cara y hoja de 10×15 cm para imprimir. Gratis, y la foto se queda en tu dispositivo.",
        steps: ["Haz una foto de frente ante una pared blanca, con luz uniforme, y ábrela.", "Elige el formato y centra la cara en el óvalo arrastrando y ampliando.", "Si la oficina lo acepta, puedes cambiar el fondo por blanco.", "Descarga la foto suelta o la hoja de 10×15 cm e imprímela a tamaño real."],
        faq: [
          ["¿Me aceptarán la foto?", "La herramienta da las proporciones correctas, pero siempre decide la oficina. Consulta las normas oficiales de tu trámite: tamaño, fondo y antigüedad de la foto cambian según el documento y el país."],
          ["¿Puedo cambiar el fondo por blanco?", "Sí, pero solo si la oficina lo permite. Estados Unidos, por ejemplo, rechaza fotos modificadas con programas o IA. Lo más seguro es hacer la foto ante una pared blanca."],
          ["¿Se guarda la foto de mi cara?", "No. El recorte y la hoja se preparan en el navegador. Si activas el fondo blanco, el navegador descarga el modelo de IA, pero tu foto no se envía."],
        ],
      },
      fr: {
        title: "Photo d'Identité en Ligne : Recadrer et Imprimer",
        description: "Transformez une photo de visage en photo d'identité 35×45 mm ou autre format, avec une planche 10×15 cm à imprimer. Aucun envoi de la photo.",
        keyword: "photo d'identité en ligne gratuit",
        metaTitle: "Photo d'Identité en Ligne Gratuit - Planche à Imprimer",
        metaDescription: "Créez une photo d'identité à partir d'une photo de téléphone : 35×45 mm, repère pour le visage et planche 10×15 cm. Gratuit, la photo reste sur votre appareil.",
        steps: ["Prenez une photo de face devant un mur clair, avec une lumière uniforme, et ouvrez-la.", "Choisissez le format et centrez le visage dans l'ovale en déplaçant et en zoomant.", "Si l'administration l'accepte, vous pouvez remplacer le fond par du blanc.", "Téléchargez la photo ou la planche 10×15 cm et imprimez-la en taille réelle."],
        faq: [
          ["Puis-je l'utiliser pour une carte d'identité ou un passeport français ?", "Non : les photos des titres officiels français doivent venir d'un photographe habilité ou d'une cabine agréée. L'outil convient pour les usages plus souples : badge, carte d'étudiant, CV, licence sportive."],
          ["Puis-je remplacer le fond ?", "Oui, si le destinataire l'accepte. Les États-Unis, par exemple, refusent les photos modifiées par logiciel ou IA. Le plus sûr est de se placer devant un mur clair."],
          ["La photo de mon visage est-elle conservée ?", "Non. Le recadrage et la planche sont préparés dans le navigateur. Si vous activez le fond blanc, le navigateur télécharge le modèle d'IA, mais votre photo n'est pas envoyée."],
        ],
      },
      de: {
        title: "Passbild Erstellen Online: Zuschneiden und Drucken",
        description: "Aus einem Gesichtsfoto ein Passbild in 35×45 mm oder anderen Formaten machen, mit druckfertigem Bogen 10×15 cm. Ohne Upload des Fotos.",
        keyword: "passbild erstellen kostenlos",
        metaTitle: "Passbild Erstellen Kostenlos - Zum Ausdrucken",
        metaDescription: "Passbild aus einem Handyfoto erstellen: 35×45 mm, Hilfslinie für das Gesicht und Druckbogen 10×15 cm. Kostenlos, das Foto bleibt auf Ihrem Gerät.",
        steps: ["Frontales Foto vor einer weißen Wand bei gleichmäßigem Licht aufnehmen und öffnen.", "Format wählen und das Gesicht durch Ziehen und Zoomen im Oval zentrieren.", "Falls die Stelle es akzeptiert, den Hintergrund durch Weiß ersetzen.", "Einzelfoto oder Bogen 10×15 cm herunterladen und in Originalgröße drucken."],
        faq: [
          ["Gilt das Bild für den deutschen Ausweis oder Reisepass?", "Nein. Seit Mai 2025 akzeptieren deutsche Behörden dafür nur digitale Fotos von registrierten Anbietern oder direkt aus dem Amt. Geeignet ist das Werkzeug für andere Zwecke, etwa Vereins-, Schüler- oder Firmenausweise und Bewerbungen."],
          ["Darf ich den Hintergrund ersetzen?", "Nur wenn die Stelle es erlaubt. Die USA lehnen zum Beispiel mit Software oder KI veränderte Fotos ab. Am sichersten ist ein Foto vor einer weißen Wand."],
          ["Wird mein Gesichtsfoto gespeichert?", "Nein. Zuschnitt und Druckbogen entstehen im Browser. Beim weißen Hintergrund lädt der Browser das KI-Modell herunter, Ihr Foto wird aber nicht gesendet."],
        ],
      },
      pt: {
        title: "Foto 3x4 Online: Recorte e Imprima em Casa",
        description: "Transforme uma foto do rosto em foto 3×4, 35×45 mm ou outro formato, com folha 10×15 cm pronta para imprimir. A foto não é enviada.",
        keyword: "foto 3x4 online gratis",
        metaTitle: "Foto 3x4 Online Grátis - Para Imprimir, Sem Upload",
        metaDescription: "Faça uma foto 3x4 com uma imagem do celular: guia para o rosto, vários formatos e folha 10×15 cm para imprimir. Grátis, e a foto fica no seu dispositivo.",
        steps: ["Tire uma foto de frente diante de uma parede branca, com luz uniforme, e abra-a.", "Escolha o formato e centralize o rosto no oval arrastando e ampliando.", "Se o órgão aceitar, você pode trocar o fundo por branco.", "Baixe a foto única ou a folha 10×15 cm e imprima em tamanho real."],
        faq: [
          ["Minha foto será aceita?", "A ferramenta dá as proporções certas, mas quem decide é o órgão. Confira as regras oficiais do seu pedido: tamanho, fundo e data da foto mudam conforme o documento e o país."],
          ["Posso trocar o fundo por branco?", "Pode, mas só se o órgão permitir. Os Estados Unidos, por exemplo, recusam fotos alteradas com programas ou IA. O mais seguro é fotografar diante de uma parede branca."],
          ["A foto do meu rosto fica guardada?", "Não. O recorte e a folha são preparados no navegador. Se você ativar o fundo branco, o navegador baixa o modelo de IA, mas a sua foto não é enviada."],
        ],
      },
    },
  ),

  build(
    { id: "image-to-text", category: "text", iconName: "ScanLine", popular: true, acceptedMime: "image/jpeg,image/png,image/webp,image/bmp,.pdf,application/pdf", maxSizeMB: 100 },
    {
      it: {
        title: "Da Foto a Testo: Estrai il Testo da Immagini e Scansioni (OCR)",
        description: "Trasforma foto, screenshot e PDF scansionati in testo da copiare e modificare. Riconoscimento in 6 lingue, tutto nel browser.",
        keyword: "da foto a testo gratis",
        metaTitle: "Da Foto a Testo Gratis - OCR Online Senza Upload",
        metaDescription: "Estrai il testo da foto, screenshot e PDF scansionati e copialo o salvalo in TXT. Gratis, senza registrazione: i documenti restano sul tuo dispositivo.",
        steps: ["Trascina una o più immagini, oppure un PDF scansionato.", "Scegli la lingua del testo: puoi selezionarne più di una.", "Premi 'Estrai il testo' e attendi il riconoscimento.", "Rileggi, correggi se serve e copia il testo o scaricalo in TXT."],
        faq: [
          ["I documenti vengono caricati?", "No. Il riconoscimento usa Tesseract, un motore open source, dentro il tuo browser. Dal nostro sito si scaricano solo il motore e i dati della lingua."],
          ["Quanto è preciso?", "Su testo stampato nitido il risultato è di solito buono. Foto storte, sfocate o in ombra aumentano gli errori. Ricontrolla sempre nomi, numeri e importi."],
          ["Riconosce la scrittura a mano?", "Non in modo affidabile: il motore è pensato per testo stampato."],
        ],
      },
      en: {
        title: "Image to Text: Extract Text from Photos and Scans (OCR)",
        description: "Turn photos, screenshots and scanned PDFs into text you can copy and edit. Recognition in 6 languages, entirely in your browser.",
        keyword: "image to text converter free",
        metaTitle: "Image to Text Free - Private OCR, No Upload",
        metaDescription: "Extract text from photos, screenshots and scanned PDFs, then copy it or save it as TXT. Free, no signup, and your documents stay on your device.",
        steps: ["Drop one or more images, or a scanned PDF.", "Pick the language of the text: you can choose several.", "Click 'Extract text' and wait for recognition to finish.", "Check it, fix anything needed, then copy the text or download a TXT file."],
        faq: [
          ["Are my documents uploaded?", "No. Recognition uses Tesseract, an open-source engine, inside your browser. Only the engine and the language data are downloaded from our site."],
          ["How accurate is it?", "Sharp printed text usually comes out well. Tilted, blurry or shadowed photos cause more mistakes. Always double-check names, numbers and amounts."],
          ["Does it read handwriting?", "Not reliably: the engine is made for printed text."],
        ],
      },
      es: {
        title: "Imagen a Texto: Extrae Texto de Fotos y Escaneos (OCR)",
        description: "Convierte fotos, capturas y PDF escaneados en texto para copiar y editar. Reconocimiento en 6 idiomas, todo en el navegador.",
        keyword: "imagen a texto gratis",
        metaTitle: "Imagen a Texto Gratis - OCR Online Sin Subir Archivos",
        metaDescription: "Extrae el texto de fotos, capturas y PDF escaneados y cópialo o guárdalo en TXT. Gratis, sin registro: los documentos se quedan en tu dispositivo.",
        steps: ["Arrastra una o varias imágenes, o un PDF escaneado.", "Elige el idioma del texto: puedes marcar varios.", "Pulsa 'Extraer texto' y espera a que termine.", "Revísalo, corrige lo necesario y copia el texto o descárgalo en TXT."],
        faq: [
          ["¿Se suben mis documentos?", "No. El reconocimiento usa Tesseract, un motor de código abierto, dentro del navegador. De nuestra web solo se descargan el motor y los datos del idioma."],
          ["¿Qué precisión tiene?", "Con texto impreso y nítido el resultado suele ser bueno. Las fotos torcidas, borrosas o con sombras aumentan los errores. Revisa siempre nombres, números e importes."],
          ["¿Reconoce la escritura a mano?", "No de forma fiable: el motor está pensado para texto impreso."],
        ],
      },
      fr: {
        title: "Image en Texte : Extraire le Texte de Photos et Scans (OCR)",
        description: "Transformez photos, captures et PDF scannés en texte à copier et modifier. Reconnaissance en 6 langues, entièrement dans le navigateur.",
        keyword: "image en texte gratuit",
        metaTitle: "Image en Texte Gratuit - OCR en Ligne Sans Envoi",
        metaDescription: "Extrayez le texte de photos, captures et PDF scannés, puis copiez-le ou enregistrez-le en TXT. Gratuit : les documents restent sur votre appareil.",
        steps: ["Déposez une ou plusieurs images, ou un PDF scanné.", "Choisissez la langue du texte : plusieurs choix possibles.", "Cliquez sur « Extraire le texte » et patientez.", "Relisez, corrigez si besoin, puis copiez le texte ou téléchargez-le en TXT."],
        faq: [
          ["Mes documents sont-ils envoyés ?", "Non. La reconnaissance utilise Tesseract, un moteur open source, dans votre navigateur. Seuls le moteur et les données de langue sont téléchargés depuis notre site."],
          ["Quelle est la précision ?", "Un texte imprimé et net donne en général un bon résultat. Les photos penchées, floues ou ombragées provoquent plus d'erreurs. Vérifiez toujours noms, chiffres et montants."],
          ["Reconnaît-il l'écriture manuscrite ?", "Pas de façon fiable : le moteur est conçu pour le texte imprimé."],
        ],
      },
      de: {
        title: "Bild in Text Umwandeln: Text aus Fotos und Scans (OCR)",
        description: "Fotos, Screenshots und gescannte PDFs in Text zum Kopieren und Bearbeiten umwandeln. Erkennung in 6 Sprachen, komplett im Browser.",
        keyword: "bild in text umwandeln kostenlos",
        metaTitle: "Bild in Text Umwandeln Kostenlos - OCR Ohne Upload",
        metaDescription: "Text aus Fotos, Screenshots und gescannten PDFs auslesen, kopieren oder als TXT speichern. Kostenlos, ohne Anmeldung: Dokumente bleiben auf dem Gerät.",
        steps: ["Ein oder mehrere Bilder oder ein gescanntes PDF ablegen.", "Sprache des Textes wählen, auch mehrere sind möglich.", "Auf „Text extrahieren“ klicken und kurz warten.", "Prüfen, bei Bedarf korrigieren und kopieren oder als TXT herunterladen."],
        faq: [
          ["Werden meine Dokumente hochgeladen?", "Nein. Die Erkennung läuft mit Tesseract, einer Open-Source-Engine, in Ihrem Browser. Von unserer Website werden nur die Engine und die Sprachdaten geladen."],
          ["Wie genau ist das Ergebnis?", "Scharfer gedruckter Text wird meist gut erkannt. Schiefe, unscharfe oder schattige Fotos führen zu mehr Fehlern. Prüfen Sie Namen, Zahlen und Beträge immer nach."],
          ["Wird Handschrift erkannt?", "Nicht zuverlässig: Die Engine ist für gedruckten Text gedacht."],
        ],
      },
      pt: {
        title: "Imagem em Texto: Extraia Texto de Fotos e Scans (OCR)",
        description: "Transforme fotos, prints e PDFs digitalizados em texto para copiar e editar. Reconhecimento em 6 idiomas, tudo no navegador.",
        keyword: "imagem em texto gratis",
        metaTitle: "Imagem em Texto Grátis - OCR Online Sem Upload",
        metaDescription: "Extraia o texto de fotos, prints e PDFs digitalizados e copie ou salve em TXT. Grátis, sem cadastro: os documentos ficam no seu dispositivo.",
        steps: ["Arraste uma ou mais imagens, ou um PDF digitalizado.", "Escolha o idioma do texto: dá para marcar vários.", "Clique em 'Extrair texto' e aguarde.", "Revise, corrija se preciso e copie o texto ou baixe em TXT."],
        faq: [
          ["Meus documentos são enviados?", "Não. O reconhecimento usa o Tesseract, um motor de código aberto, dentro do navegador. Do nosso site só são baixados o motor e os dados do idioma."],
          ["Qual é a precisão?", "Texto impresso e nítido costuma sair bem. Fotos tortas, borradas ou com sombra aumentam os erros. Confira sempre nomes, números e valores."],
          ["Reconhece escrita à mão?", "Não de forma confiável: o motor foi feito para texto impresso."],
        ],
      },
    },
  ),

  build(
    { id: "pdf-unlock", category: "pdf", iconName: "KeyRound", popular: true, acceptedMime: ".pdf,application/pdf", maxSizeMB: 200 },
    {
      it: {
        title: "Togliere la Password da un PDF",
        description: "Conosci la password ma sei stanco di scriverla ogni volta? Salva una copia del PDF che si apre liberamente. Tutto nel browser.",
        keyword: "togliere password pdf gratis",
        metaTitle: "Togliere la Password da un PDF Gratis - Senza Upload",
        metaDescription: "Rimuovi la password da un PDF di cui conosci la chiave: estratti conto, buste paga, bollette. Gratis e nel browser: né il file né la password vengono inviati.",
        steps: ["Trascina il PDF protetto.", "Scrivi la password che usi per aprirlo.", "Premi 'Togli la password'.", "Scarica la copia del PDF senza protezione."],
        faq: [
          ["Funziona se non conosco la password?", "No. Lo strumento non indovina e non aggira le password: serve quella corretta. È pensato per i tuoi documenti, come estratti conto e cedolini."],
          ["La password viene inviata a qualcuno?", "No. Il PDF viene decifrato nel tuo browser con qpdf, un programma open source. File e password restano sul dispositivo."],
          ["Il contenuto del PDF cambia?", "No. Testo, immagini e pagine restano identici: viene tolta solo la cifratura. Un'eventuale firma digitale può però risultare non più valida."],
        ],
      },
      en: {
        title: "Remove Password from PDF (Unlock)",
        description: "Know the password but tired of typing it every time? Save a copy of the PDF that opens freely. All in your browser.",
        keyword: "remove password from pdf offline",
        metaTitle: "Remove PDF Password Free - Unlock Offline, No Upload",
        metaDescription: "Remove the password from a PDF when you know it: bank statements, payslips, bills. Free and in your browser: neither the file nor the password is sent.",
        steps: ["Drop the protected PDF.", "Type the password you use to open it.", "Click 'Remove password'.", "Download the copy without protection."],
        faq: [
          ["Does it work if I don't know the password?", "No. The tool doesn't guess or bypass passwords: you need the right one. It's meant for your own documents, such as statements and payslips."],
          ["Is my password sent anywhere?", "No. The PDF is decrypted in your browser with qpdf, an open-source program. File and password stay on your device, and it also works offline once loaded."],
          ["Does the PDF content change?", "No. Text, images and pages stay identical: only the encryption is removed. An existing digital signature may no longer be valid, though."],
        ],
      },
      es: {
        title: "Quitar Contraseña de un PDF",
        description: "¿Conoces la contraseña pero te cansa escribirla cada vez? Guarda una copia del PDF que se abre sin ella. Todo en el navegador.",
        keyword: "quitar contraseña pdf gratis",
        metaTitle: "Quitar Contraseña de un PDF Gratis - Sin Subirlo",
        metaDescription: "Quita la contraseña de un PDF si la conoces: extractos, nóminas, facturas. Gratis y en tu navegador: ni el archivo ni la contraseña se envían.",
        steps: ["Arrastra el PDF protegido.", "Escribe la contraseña con la que lo abres.", "Pulsa 'Quitar contraseña'.", "Descarga la copia sin protección."],
        faq: [
          ["¿Funciona si no sé la contraseña?", "No. La herramienta no adivina ni evita contraseñas: necesitas la correcta. Está pensada para tus propios documentos, como extractos y nóminas."],
          ["¿Se envía la contraseña a algún sitio?", "No. El PDF se descifra en tu navegador con qpdf, un programa de código abierto. Archivo y contraseña se quedan en tu dispositivo."],
          ["¿Cambia el contenido del PDF?", "No. Texto, imágenes y páginas quedan idénticos: solo se quita el cifrado. Una firma digital existente podría dejar de ser válida."],
        ],
      },
      fr: {
        title: "Supprimer le Mot de Passe d'un PDF",
        description: "Vous connaissez le mot de passe mais en avez assez de le saisir ? Enregistrez une copie du PDF qui s'ouvre librement. Tout se fait dans le navigateur.",
        keyword: "supprimer mot de passe pdf gratuit",
        metaTitle: "Supprimer le Mot de Passe d'un PDF Gratuit - Sans Envoi",
        metaDescription: "Supprimez le mot de passe d'un PDF quand vous le connaissez : relevés, fiches de paie, factures. Gratuit, ni le fichier ni le mot de passe ne sont envoyés.",
        steps: ["Déposez le PDF protégé.", "Saisissez le mot de passe qui permet de l'ouvrir.", "Cliquez sur « Supprimer le mot de passe ».", "Téléchargez la copie sans protection."],
        faq: [
          ["Cela marche-t-il sans connaître le mot de passe ?", "Non. L'outil ne devine ni ne contourne les mots de passe : il faut le bon. Il est destiné à vos propres documents, comme vos relevés et fiches de paie."],
          ["Mon mot de passe est-il transmis ?", "Non. Le PDF est déchiffré dans votre navigateur avec qpdf, un programme open source. Fichier et mot de passe restent sur votre appareil."],
          ["Le contenu du PDF change-t-il ?", "Non. Texte, images et pages restent identiques : seul le chiffrement est retiré. Une signature numérique existante peut toutefois ne plus être valide."],
        ],
      },
      de: {
        title: "PDF-Passwort Entfernen",
        description: "Sie kennen das Passwort, wollen es aber nicht jedes Mal eingeben? Speichern Sie eine Kopie, die sich frei öffnet. Alles im Browser.",
        keyword: "pdf passwort entfernen kostenlos",
        metaTitle: "PDF-Passwort Entfernen Kostenlos - Ohne Upload",
        metaDescription: "Passwort aus einem PDF entfernen, wenn Sie es kennen: Kontoauszüge, Gehaltsabrechnungen, Rechnungen. Kostenlos, Datei und Passwort werden nie gesendet.",
        steps: ["Geschütztes PDF ablegen.", "Das Passwort eingeben, mit dem Sie es öffnen.", "Auf „Passwort entfernen“ klicken.", "Kopie ohne Schutz herunterladen."],
        faq: [
          ["Klappt das auch ohne Passwort?", "Nein. Das Werkzeug errät oder umgeht keine Passwörter: Sie brauchen das richtige. Gedacht ist es für eigene Dokumente wie Kontoauszüge und Gehaltsabrechnungen."],
          ["Wird mein Passwort übertragen?", "Nein. Das PDF wird mit dem Open-Source-Programm qpdf in Ihrem Browser entschlüsselt. Datei und Passwort bleiben auf dem Gerät."],
          ["Ändert sich der Inhalt?", "Nein. Text, Bilder und Seiten bleiben identisch, nur die Verschlüsselung entfällt. Eine vorhandene digitale Signatur kann dadurch ungültig werden."],
        ],
      },
      pt: {
        title: "Remover Senha de PDF",
        description: "Você sabe a senha, mas cansou de digitá-la toda vez? Salve uma cópia do PDF que abre livremente. Tudo no navegador.",
        keyword: "remover senha de pdf gratis",
        metaTitle: "Remover Senha de PDF Grátis - Sem Upload",
        metaDescription: "Remova a senha de um PDF quando você a conhece: extratos, holerites, faturas. Grátis e no navegador: nem o arquivo nem a senha são enviados.",
        steps: ["Arraste o PDF protegido.", "Digite a senha que você usa para abri-lo.", "Clique em 'Remover senha'.", "Baixe a cópia sem proteção."],
        faq: [
          ["Funciona se eu não souber a senha?", "Não. A ferramenta não adivinha nem burla senhas: é preciso ter a correta. Ela serve para os seus próprios documentos, como extratos e holerites."],
          ["Minha senha é enviada para algum lugar?", "Não. O PDF é descriptografado no seu navegador com o qpdf, um programa de código aberto. Arquivo e senha ficam no dispositivo."],
          ["O conteúdo do PDF muda?", "Não. Texto, imagens e páginas ficam idênticos: só a criptografia é removida. Uma assinatura digital existente pode deixar de ser válida."],
        ],
      },
    },
  ),

  build(
    { id: "audio-joiner", category: "audio", iconName: "Volume2", acceptedMime: "audio/*,.mp3,.wav,.m4a,.ogg,.aac,.flac", maxSizeMB: 80 },
    {
      it: {
        title: "Unire File Audio e MP3 Online",
        description: "Unisci due o più MP3, note vocali o registrazioni in un unico file, nell'ordine che vuoi. Nessun upload.",
        keyword: "unire mp3 online gratis",
        metaTitle: "Unire MP3 Online Gratis - Più Audio in Uno",
        metaDescription: "Unisci MP3, WAV, M4A e OGG in un unico file MP3: scegli l'ordine, ascolta il risultato e scaricalo. Gratis, senza registrazione e senza caricare gli audio.",
        steps: ["Trascina due o più file audio, anche di formati diversi.", "Riordinali con le frecce.", "Premi 'Unisci in un MP3'.", "Ascolta il risultato e scaricalo."],
        faq: [
          ["Posso unire formati diversi?", "Sì. MP3, WAV, M4A, OGG e FLAC si possono mescolare: il risultato è un unico MP3 a 192 kbps."],
          ["C'è un limite di durata?", "Non c'è un limite fisso, ma gli audio vengono aperti nella memoria del dispositivo: con molte ore di registrazione, soprattutto da telefono, conviene unire pochi file alla volta."],
          ["Posso togliere le parti che non servono?", "Sì: taglia prima ogni file con lo strumento Taglia MP3, poi uniscili qui."],
        ],
      },
      en: {
        title: "Audio Joiner: Merge MP3 Files Online",
        description: "Join two or more MP3s, voice notes or recordings into a single file, in the order you want. No upload.",
        keyword: "join mp3 online free",
        metaTitle: "Audio Joiner Online Free - Merge MP3 Files",
        metaDescription: "Join MP3, WAV, M4A and OGG files into one MP3: set the order, listen to the result and download it. Free, no signup, and your audio is never uploaded.",
        steps: ["Drop two or more audio files, even in different formats.", "Reorder them with the arrows.", "Click 'Join into one MP3'.", "Listen to the result and download it."],
        faq: [
          ["Can I join different formats?", "Yes. You can mix MP3, WAV, M4A, OGG and FLAC: the result is a single 192 kbps MP3."],
          ["Is there a length limit?", "There's no fixed limit, but audio is opened in your device's memory: with many hours of recordings, especially on a phone, join a few files at a time."],
          ["Can I remove parts I don't need?", "Yes: trim each file first with the MP3 Cutter, then join them here."],
        ],
      },
      es: {
        title: "Unir Audios y MP3 Online",
        description: "Une dos o más MP3, notas de voz o grabaciones en un solo archivo, en el orden que quieras. Sin subir nada.",
        keyword: "unir mp3 online gratis",
        metaTitle: "Unir MP3 Online Gratis - Varios Audios en Uno",
        metaDescription: "Une MP3, WAV, M4A y OGG en un solo MP3: elige el orden, escucha el resultado y descárgalo. Gratis, sin registro y sin subir tus audios.",
        steps: ["Arrastra dos o más audios, aunque sean de formatos distintos.", "Ordénalos con las flechas.", "Pulsa 'Unir en un MP3'.", "Escucha el resultado y descárgalo."],
        faq: [
          ["¿Puedo unir formatos distintos?", "Sí. Puedes mezclar MP3, WAV, M4A, OGG y FLAC: el resultado es un único MP3 a 192 kbps."],
          ["¿Hay límite de duración?", "No hay un límite fijo, pero los audios se abren en la memoria del dispositivo: con muchas horas de grabación, sobre todo en el móvil, une pocos archivos cada vez."],
          ["¿Puedo quitar partes que no necesito?", "Sí: corta antes cada archivo con la herramienta Cortar MP3 y luego únelos aquí."],
        ],
      },
      fr: {
        title: "Fusionner des Fichiers Audio et MP3 en Ligne",
        description: "Réunissez plusieurs MP3, notes vocales ou enregistrements en un seul fichier, dans l'ordre voulu. Aucun envoi.",
        keyword: "fusionner mp3 en ligne gratuit",
        metaTitle: "Fusionner MP3 en Ligne Gratuit - Assembler des Audios",
        metaDescription: "Fusionnez MP3, WAV, M4A et OGG en un seul MP3 : choisissez l'ordre, écoutez le résultat et téléchargez-le. Gratuit, sans inscription ni envoi.",
        steps: ["Déposez au moins deux fichiers audio, même de formats différents.", "Réorganisez-les avec les flèches.", "Cliquez sur « Fusionner en un MP3 ».", "Écoutez le résultat et téléchargez-le."],
        faq: [
          ["Puis-je mélanger les formats ?", "Oui. MP3, WAV, M4A, OGG et FLAC peuvent être combinés : le résultat est un seul MP3 à 192 kbit/s."],
          ["Y a-t-il une limite de durée ?", "Pas de limite fixe, mais les fichiers sont ouverts dans la mémoire de l'appareil : pour de nombreuses heures d'enregistrement, surtout sur téléphone, procédez par petits groupes."],
          ["Puis-je retirer des passages ?", "Oui : coupez d'abord chaque fichier avec l'outil Couper un MP3, puis fusionnez-les ici."],
        ],
      },
      de: {
        title: "MP3 Zusammenfügen: Audiodateien Verbinden",
        description: "Mehrere MP3s, Sprachnachrichten oder Aufnahmen in beliebiger Reihenfolge zu einer Datei verbinden. Ohne Upload.",
        keyword: "mp3 zusammenfügen online kostenlos",
        metaTitle: "MP3 Zusammenfügen Online Kostenlos - Audio Verbinden",
        metaDescription: "MP3, WAV, M4A und OGG zu einer MP3 verbinden: Reihenfolge wählen, anhören und herunterladen. Kostenlos, ohne Anmeldung und ohne Upload.",
        steps: ["Zwei oder mehr Audiodateien ablegen, auch in verschiedenen Formaten.", "Mit den Pfeilen sortieren.", "Auf „Zu einer MP3 verbinden“ klicken.", "Ergebnis anhören und herunterladen."],
        faq: [
          ["Kann ich verschiedene Formate mischen?", "Ja. MP3, WAV, M4A, OGG und FLAC lassen sich kombinieren: Das Ergebnis ist eine MP3 mit 192 kbit/s."],
          ["Gibt es eine Längenbegrenzung?", "Keine feste, die Dateien werden aber im Arbeitsspeicher geöffnet: Bei vielen Stunden Aufnahme, besonders am Handy, lieber wenige Dateien auf einmal verbinden."],
          ["Kann ich Teile entfernen?", "Ja: Schneiden Sie die Dateien zuerst mit dem MP3-Schneider und verbinden Sie sie dann hier."],
        ],
      },
      pt: {
        title: "Juntar Áudios e MP3 Online",
        description: "Junte dois ou mais MP3, mensagens de voz ou gravações em um único arquivo, na ordem que quiser. Sem upload.",
        keyword: "juntar mp3 online gratis",
        metaTitle: "Juntar MP3 Online Grátis - Vários Áudios em Um",
        metaDescription: "Junte MP3, WAV, M4A e OGG em um único MP3: escolha a ordem, ouça o resultado e baixe. Grátis, sem cadastro e sem enviar seus áudios.",
        steps: ["Arraste dois ou mais áudios, mesmo de formatos diferentes.", "Reordene com as setas.", "Clique em 'Juntar em um MP3'.", "Ouça o resultado e baixe."],
        faq: [
          ["Posso juntar formatos diferentes?", "Sim. Dá para misturar MP3, WAV, M4A, OGG e FLAC: o resultado é um único MP3 de 192 kbps."],
          ["Existe limite de duração?", "Não há limite fixo, mas os áudios são abertos na memória do dispositivo: com muitas horas de gravação, principalmente no celular, junte poucos arquivos por vez."],
          ["Posso tirar partes que não preciso?", "Sim: corte antes cada arquivo com a ferramenta Cortar MP3 e depois junte aqui."],
        ],
      },
    },
  ),
];
