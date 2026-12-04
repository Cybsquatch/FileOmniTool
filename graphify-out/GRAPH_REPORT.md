# Graph Report - recursing-hopper-70815b  (2026-12-04)

## Corpus Check
- 252 files · ~392,972 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 7 file(s) not represented in the graph (top: (none) 4, .xml 1, .ico 1)

## Summary
- 1242 nodes · 3682 edges · 73 communities (63 shown, 10 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 36 edges (avg confidence: 0.92)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `0449fbce`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- AgentResult
- ToolPageClient.tsx
- OpenWithClient.tsx
- Dropzone
- renderOgImage
- articles-registry.ts
- context.tsx
- seo-helpers.ts
- steps
- Footer
- [locale]/guides/[slug]/page.tsx
- weekly-freshness.mjs
- guides-registry.ts
- pdf-engine.ts
- HeicToJpgTool.tsx
- next
- tools-registry-conversions.ts
- package.json
- dependencies
- compilerOptions
- pdf-compress-engine.ts
- tools-registry.ts
- 🚀 FileOmniTool - Domain Authority (DA / DR) Growth Playbook
- sw.js
- calculateMd5
- getHreflangAlternates
- [locale]/tools/[slug]/page.tsx
- 1. Mappatura & Architettura dei Tool Client-Side (100% Legali & Browser-Based)
- scripts
- tools-translations.ts
- GrowthAgent - Report Ufficiale
- FileOmniTool
- ImageCompressKbTool.tsx
- SecurityAuditorAgent - Report Ufficiale
- SeoAgent - Report Ufficiale
- QrGeneratorTool.tsx
- ExcelConvertTool.tsx
- MonetizationAgent - Report Ufficiale
- 1. Audit di Integrità Frontend & Responsività Cross-Device
- eslint
- TextDiffTool.tsx
- word-engine.ts
- FileChecksumTool.tsx
- [locale]/terms/page.tsx
- articles-translations.ts
- image-engine.ts
- next.config.ts
- bg-remove-engine.ts
- push-indexnow.mjs
- FileOmniTool
- archive-engine.ts
- AGENTS.md
- postcss.config.mjs
- Header.tsx
- [locale]/about/page.tsx
- guides-body-translations.ts
- pdf-lib
- guides-translations.ts
- copy-vendor.mjs
- ArticleMarkdown.tsx
- PdfWatermarkTool.tsx
- SvgToPngTool.tsx
- Add a tool to FileOmniTool
- ship/SKILL.md
- FaviconGeneratorTool.tsx
- HeicToJpgTool.tsx
- PdfToTextTool.tsx
- feed.xml/route.ts

## God Nodes (most connected - your core abstractions)
1. `useLanguage()` - 221 edges
2. `react` - 137 edges
3. `Dropzone()` - 114 edges
4. `lucide-react` - 113 edges
5. `formatBytes()` - 105 edges
6. `AdBanner()` - 104 edges
7. `ToolPageClient()` - 101 edges
8. `Language` - 100 edges
9. `sanitizeFileName()` - 83 edges
10. `next` - 49 edges

## Surprising Connections (you probably didn't know these)
- `Add a tool to FileOmniTool` --references--> `Dropzone()`  [INFERRED]
  .claude/skills/add-tool/SKILL.md → web/src/components/tools/Dropzone.tsx
- `5. Embeddable Widget Backlink Strategy` --references--> `EmbedWidgetModal()`  [INFERRED]
  docs/DOMAIN_AUTHORITY_PLAYBOOK.md → web/src/components/tools/EmbedWidgetModal.tsx
- `2. Punti di Forza Strategici` --references--> `GrowthAgent`  [INFERRED]
  agents/reports/MASTER_DASHBOARD.md → agents/specialized/growth_agent.py
- `2. Punti di Forza Strategici` --references--> `MonetizationAgent`  [INFERRED]
  agents/reports/MASTER_DASHBOARD.md → agents/specialized/monetization_agent.py
- `2. Punti di Forza Strategici` --references--> `SecurityAuditorAgent`  [INFERRED]
  agents/reports/MASTER_DASHBOARD.md → agents/specialized/security_agent.py

## Import Cycles
- None detected.

## Communities (73 total, 10 thin omitted)

### Community 0 - "AgentResult"
Cohesion: 0.06
Nodes (19): cmd_dashboard(), cmd_list(), cmd_run_all(), cmd_run_one(), main(), print_banner(), AgentResult, BaseAgent (+11 more)

### Community 1 - "ToolPageClient.tsx"
Cohesion: 0.06
Nodes (57): lucide-react, react, AudioToneTool(), STRINGS, BarcodeGeneratorTool(), STRINGS, ColorConverterTool(), STRINGS (+49 more)

### Community 2 - "OpenWithClient.tsx"
Cohesion: 0.05
Nodes (56): geistMono, geistSans, metadata, RootLayout(), viewport, dynamicParams, LocaleLayout(), LocaleLayoutProps (+48 more)

### Community 3 - "Dropzone"
Cohesion: 0.08
Nodes (64): AudioBoosterTool(), STRINGS, AudioConvertTool(), STRINGS, AudioReverseTool(), STRINGS, AudioSpeedTool(), STRINGS (+56 more)

### Community 4 - "renderOgImage"
Cohesion: 0.06
Nodes (33): alt, contentType, Image(), size, alt, contentType, Image(), size (+25 more)

### Community 5 - "articles-registry.ts"
Cohesion: 0.26
Nodes (10): ArticlePageClientProps, ArticlesIndexClientProps, AUTHOR_ROLE, ArticleItem, ArticleSection, BASE_ARTICLES, WAVE2_ARTICLES, WAVE3_ARTICLES (+2 more)

### Community 6 - "context.tsx"
Cohesion: 0.06
Nodes (48): AdBanner(), AdBannerProps, AdSlotType, readMarketingConsent(), SandboxedAdSlot(), SandboxedNativeSlot(), subscribeToConsent(), useMarketingConsent() (+40 more)

### Community 7 - "seo-helpers.ts"
Cohesion: 0.10
Nodes (21): sitemap(), getGuideLocales(), ABOUT_DESCRIPTIONS, ABOUT_TITLES, ALL_LOCALES, ARTICLES_INDEX_DESCRIPTIONS, ARTICLES_INDEX_TITLES, COMMON_KEYWORDS (+13 more)

### Community 8 - "steps"
Cohesion: 0.06
Nodes (30): concurrency, cancel-in-progress, group, GH_TOKEN, STALE_MD, runs-on, steps, jobs (+22 more)

### Community 9 - "Footer"
Cohesion: 0.14
Nodes (19): GuidesPage(), metadata, generateMetadata(), LocalizedGuidesPage(), LocalizedGuidesPageProps, generateMetadata(), LocalizedPrivacyPage(), LocalizedPrivacyPageProps (+11 more)

### Community 10 - "[locale]/guides/[slug]/page.tsx"
Cohesion: 0.15
Nodes (19): generateMetadata(), GuidePageProps, SingleGuidePage(), generateMetadata(), LocalizedGuidePage(), LocalizedGuidePageProps, AUTHOR_BIO, AUTHOR_MORE (+11 more)

### Community 11 - "weekly-freshness.mjs"
Cohesion: 0.09
Nodes (16): __dirname, envPath, fetchStats(), headers, sinceDate, untilDate, __dirname, __dirname (+8 more)

### Community 12 - "guides-registry.ts"
Cohesion: 0.14
Nodes (14): GuidePageClientProps, GuidesIndexClientProps, AUDIO_GUIDES, DEV_INTEGRITY_GUIDES, IMAGE_GUIDES, OFFICE_TEXT_GUIDES, PDF_GUIDES, getGuideByToolId() (+6 more)

### Community 13 - "pdf-engine.ts"
Cohesion: 0.08
Nodes (32): ImageToPdfTool(), STRINGS, PdfFlattenTool(), PdfMergeTool(), STRINGS, PdfMetadataTool(), STRINGS, PageItem (+24 more)

### Community 14 - "HeicToJpgTool.tsx"
Cohesion: 0.17
Nodes (15): Box, convertHeicFile(), extractHeifExif(), HeicConvertOptions, HeicConvertResult, HeicModule, HeicOutputFormat, HEIF_BRANDS (+7 more)

### Community 15 - "next"
Cohesion: 0.16
Nodes (11): next, generateMetadata(), LocalizedHomePage(), LocalizedHomePageProps, metadata, RootHomePage(), PrivacyBadge(), HomePageClient() (+3 more)

### Community 16 - "tools-registry-conversions.ts"
Cohesion: 0.14
Nodes (14): ACCEPT, CATEGORY, CONVERSION_TOOLS, ConversionEngine, CONVERSIONS, F, FormatInfo, getConversion() (+6 more)

### Community 17 - "package.json"
Cohesion: 0.13
Nodes (21): tailwindcss, @tailwindcss/postcss, @types/jsbarcode, @types/node, @types/qrcode, @types/react, @types/react-dom, typescript (+13 more)

### Community 18 - "dependencies"
Cohesion: 0.11
Nodes (18): @breezystack/lamejs, heic-to, jsbarcode, jsqr, react-dom, @vercel/analytics, @vercel/speed-insights, dependencies (+10 more)

### Community 19 - "compilerOptions"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 20 - "pdf-compress-engine.ts"
Cohesion: 0.21
Nodes (17): canvasToJpeg(), collectMaskRefs(), colorComponents(), COMPRESS_LEVELS, CompressLevel, compressOnce(), compressPdf(), compressPdfToTarget() (+9 more)

### Community 21 - "tools-registry.ts"
Cohesion: 0.14
Nodes (14): ICON_MAP, ToolCard(), ToolCardProps, ToolPageClientProps, L, TOOL_SEO_OVERRIDES, ToolSeoOverride, BASE_TOOLS (+6 more)

### Community 22 - "🚀 FileOmniTool - Domain Authority (DA / DR) Growth Playbook"
Cohesion: 0.13
Nodes (14): 1. High-Authority Directory Submissions (DA 70 – 96), 2. GitHub Awesome Lists Link Building (DA 96+ Dofollow), 3. Launch Posts & Community Outreach, 4. Digital PR Pitch Templates for Tech Journalists, 5. Embeddable Widget Backlink Strategy, 6. IndexNow & Instant Crawling Protocol, 🚀 FileOmniTool - Domain Authority (DA / DR) Growth Playbook, Hacker News ("Show HN") (+6 more)

### Community 23 - "sw.js"
Cohesion: 0.24
Nodes (13): handleNavigation(), handleRuntime(), handleShareTarget(), handleStatic(), isCacheable(), KNOWN_CACHES, openDb(), pageKey() (+5 more)

### Community 24 - "calculateMd5"
Cohesion: 0.23
Nodes (12): JsonCsvTool(), STRINGS, calculateMd5(), bitRol(), md5cmn(), md5ff(), md5gg(), md5hh() (+4 more)

### Community 25 - "getHreflangAlternates"
Cohesion: 0.29
Nodes (11): ArticlePageProps, generateMetadata(), SingleArticlePage(), generateMetadata(), LocalizedArticlePage(), LocalizedArticlePageProps, ArticlePageClient(), getArticleBySlug() (+3 more)

### Community 26 - "[locale]/tools/[slug]/page.tsx"
Cohesion: 0.20
Nodes (8): generateMetadata(), LocalizedToolPage(), LocalizedToolPageProps, generateMetadata(), PageProps, ToolPage(), buildToolTitle(), getToolMetadata()

### Community 27 - "1. Mappatura & Architettura dei Tool Client-Side (100% Legali & Browser-Based)"
Cohesion: 0.22
Nodes (8): 1. Mappatura & Architettura dei Tool Client-Side (100% Legali & Browser-Based), 2. Specifiche Tecniche per lo Sviluppo di Nuovi Tool, A. Categoria Documenti & PDF (Libreria Core: `pdf-lib` + `pdfjs-dist`), B. Categoria Immagini (Tecnologia Core: HTML5 Canvas + Web Codecs), C. Categoria Archivi (Libreria Core: `jszip`), D. Categoria Dati, Codici & Testo, E. Roadmap Prossima release (WASM Avanzato), ToolArchitectAgent - Report Ufficiale

### Community 28 - "scripts"
Cohesion: 0.18
Nodes (11): scripts, build, dev, freshness, indexnow, lint, ping, prebuild (+3 more)

### Community 29 - "tools-translations.ts"
Cohesion: 0.44
Nodes (5): TOOLS_TRANSLATIONS_BASE, ToolTranslationEntry, TOOLS_TRANSLATIONS_EXPANDED, TOOLS_TRANSLATIONS, TOOLS_TRANSLATIONS_WAVE3

### Community 30 - "GrowthAgent - Report Ufficiale"
Cohesion: 0.25
Nodes (7): 1. Analisi Competitor & Angolo Differenziante, 2. Playbook di Traffico Organico: Strategie a Costo Zero, 3. Strategia di Viralià e Social Sharing, 4. Roadmap di Acquisizione Utenti (Fasi di Crescita), A. Community Hijacking (Reddit & Forum Tecnici), B. Posizionamento Programmatico su Quora & StackOverflow, GrowthAgent - Report Ufficiale

### Community 31 - "FileOmniTool"
Cohesion: 0.14
Nodes (12): Contributing, FileOmniTool, 🇮🇹 In italiano, License, Privacy by design, Project layout, Run it locally, Support the project (+4 more)

### Community 32 - "ImageCompressKbTool.tsx"
Cohesion: 0.09
Nodes (25): pdfjs-dist, pdfjs-dist@^5.6.205, ImageCompressKbTool(), kbLabel(), PRESETS_KB, Result, STRINGS, triggerDownload() (+17 more)

### Community 33 - "SecurityAuditorAgent - Report Ufficiale"
Cohesion: 0.29
Nodes (6): 1. Audit di Sicurezza del Codice & Prevenzione Vulnerabilità, 2. Policy di Sanificazione Input & File (Security Guardrails), 3. Content Security Policy (CSP) Consigliata per Next.js, 4. Riepilogo Livello di Rischio: BASSO / PROTETTO, A. Valutazione Rischio DOM-Based XSS, SecurityAuditorAgent - Report Ufficiale

### Community 34 - "SeoAgent - Report Ufficiale"
Cohesion: 0.29
Nodes (6): 1. Mappa Strategica Programmatic SEO & Keyword Target, 2. Architettura Programmatic Landing Pages (Long-Tail), 3. Schema JSON-LD Raccomandato per Ogni Tool, 4. Checklist On-Page SEO per la Build, Matrice di Ottimizzazione per Tool Attivi, SeoAgent - Report Ufficiale

### Community 35 - "QrGeneratorTool.tsx"
Cohesion: 0.32
Nodes (6): qrcode, qrcode@^1.5.4, QrGeneratorTool(), STRINGS, generateQrDataUrl(), QrOptions

### Community 36 - "ExcelConvertTool.tsx"
Cohesion: 0.29
Nodes (5): xlsx, xlsx@^0.18.5, createExcelFromCsv(), ParsedSpreadsheet, parseSpreadsheet()

### Community 37 - "MonetizationAgent - Report Ufficiale"
Cohesion: 0.33
Nodes (5): 1. Proiezioni di Entrate Pubblicitarie (Stima RPM $3.50 - $6.20), 2. Architettura Posizionamento Annunci (High Viewability & Zero CLS), 3. Checklist Approvazione Google AdSense al Primo Invio, I 3 Slot Pubblicitari Strategici, MonetizationAgent - Report Ufficiale

### Community 38 - "1. Audit di Integrità Frontend & Responsività Cross-Device"
Cohesion: 0.33
Nodes (5): 1. Audit di Integrità Frontend & Responsività Cross-Device, 2. Best Practice di Prestazione Frontend (Core Web Vitals), A. Certificazione "Zero-Server Upload" (Privacy Assoluta), B. Responsività & Mobile First, WebEngineerAgent - Report Ufficiale

### Community 39 - "eslint"
Cohesion: 0.33
Nodes (5): eslint, eslint-config-next, eslintConfig, eslint@^9, eslint-config-next@16.3.8

### Community 40 - "TextDiffTool.tsx"
Cohesion: 0.43
Nodes (5): STRINGS, TextDiffTool(), computeLineDiff(), DiffLine, DiffResult

### Community 41 - "word-engine.ts"
Cohesion: 0.40
Nodes (4): mammoth, mammoth@^1.13.0, convertDocx(), DocxConversionResult

### Community 42 - "FileChecksumTool.tsx"
Cohesion: 0.67
Nodes (3): FileChecksumTool(), STRINGS, calculateHash()

### Community 43 - "[locale]/terms/page.tsx"
Cohesion: 0.22
Nodes (9): generateMetadata(), LocalizedTermsPage(), LocalizedTermsPageProps, metadata, TermsPage(), TERMS_TEXTS, TermsContent(), TermsCopy (+1 more)

### Community 44 - "articles-translations.ts"
Cohesion: 0.29
Nodes (7): ARTICLE_TRANSLATIONS, ArticleTranslation, ArticleTranslations, ARTICLES_DE, ARTICLES_ES, ARTICLES_FR, ARTICLES_PT

### Community 45 - "image-engine.ts"
Cohesion: 0.60
Nodes (4): compressImage(), CompressionResult, convertImageFormat(), loadImage()

### Community 46 - "next.config.ts"
Cohesion: 0.50
Nodes (3): LOCALE_LANG, nextConfig, securityHeaders

### Community 47 - "bg-remove-engine.ts"
Cohesion: 0.11
Nodes (25): onnxruntime-web, onnxruntime-web@^1.31.1, OutFormat, STRINGS, triggerDownload(), BgBackend, BgMode, BgProgress (+17 more)

### Community 48 - "push-indexnow.mjs"
Cohesion: 0.83
Nodes (3): fetchUrlsFromSitemap(), main(), submitIndexNow()

### Community 49 - "FileOmniTool"
Cohesion: 0.29
Nodes (6): Deploy & verify, FileOmniTool, graphify, Map (web/, Next.js 16 App Router; read node_modules/next/dist/docs before using Next APIs), Rules learned the hard way, Working economically

### Community 50 - "archive-engine.ts"
Cohesion: 0.25
Nodes (7): jszip, libarchive.js, jszip@^3.10.2, libarchive.js@^2.0.2, extractAnyArchive(), ExtractedFile, extractZipArchive()

### Community 58 - "Header.tsx"
Cohesion: 0.13
Nodes (16): ArticlesPage(), metadata, CATEGORIES, dynamic, generateMetadata(), LocalizedArticlesPage(), LocalizedArticlesPageProps, ArticlesIndexClient() (+8 more)

### Community 59 - "[locale]/about/page.tsx"
Cohesion: 0.24
Nodes (11): AboutPage(), metadata, generateMetadata(), LocalizedAboutPage(), LocalizedAboutPageProps, toLocale(), AboutContent(), CONTACT_EMAIL (+3 more)

### Community 60 - "guides-body-translations.ts"
Cohesion: 0.33
Nodes (6): GUIDES_BODY_DE, GUIDES_BODY_ES, GUIDES_BODY_FR, GUIDES_BODY_PT, GuideBodyTranslation, GuideBodyTranslations

### Community 61 - "pdf-lib"
Cohesion: 0.28
Nodes (7): pdf-lib, pdf-lib@^1.17.1, addTextWatermark(), hexToRgb(), UnsupportedCharsError, WatermarkLayout, WatermarkOptions

### Community 62 - "guides-translations.ts"
Cohesion: 0.44
Nodes (5): GUIDES_TRANSLATIONS, GUIDES_TRANSLATIONS_PART1, GuideTranslationEntry, GUIDES_TRANSLATIONS_PART2, GUIDES_TRANSLATIONS_PART3

### Community 63 - "copy-vendor.mjs"
Cohesion: 0.33
Nodes (3): copies, out, root

### Community 64 - "ArticleMarkdown.tsx"
Cohesion: 0.80
Nodes (4): ArticleMarkdown(), localizeHref(), renderInline(), renderTable()

### Community 65 - "PdfWatermarkTool.tsx"
Cohesion: 0.50
Nodes (4): parsePages(), PdfWatermarkTool(), PRESETS, STRINGS

### Community 66 - "SvgToPngTool.tsx"
Cohesion: 0.60
Nodes (3): STRINGS, SvgToPngTool(), convertSvgToPng()

### Community 69 - "FaviconGeneratorTool.tsx"
Cohesion: 0.40
Nodes (4): FaviconGeneratorTool(), ICON_SIZES, IconSizeDef, STRINGS

### Community 70 - "HeicToJpgTool.tsx"
Cohesion: 0.50
Nodes (4): Converted, HeicToJpgTool(), STRINGS, triggerDownload()

### Community 71 - "PdfToTextTool.tsx"
Cohesion: 0.67
Nodes (3): PdfToTextTool(), STRINGS, extractTextFromPdf()

## Knowledge Gaps
- **10 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `useLanguage()` connect `ToolPageClient.tsx` to `OpenWithClient.tsx`, `Dropzone`, `context.tsx`, `Footer`, `[locale]/guides/[slug]/page.tsx`, `guides-registry.ts`, `pdf-engine.ts`, `next`, `tools-registry.ts`, `calculateMd5`, `getHreflangAlternates`, `ImageCompressKbTool.tsx`, `QrGeneratorTool.tsx`, `TextDiffTool.tsx`, `FileChecksumTool.tsx`, `[locale]/terms/page.tsx`, `bg-remove-engine.ts`, `Header.tsx`, `[locale]/about/page.tsx`, `PdfWatermarkTool.tsx`, `SvgToPngTool.tsx`, `FaviconGeneratorTool.tsx`, `HeicToJpgTool.tsx`, `PdfToTextTool.tsx`?**
  _High betweenness centrality (0.086) - this node is a cross-community bridge._
- **Should `AgentResult` be split into smaller, more focused modules?**
  _Cohesion score 0.059644322845417236 - nodes in this community are weakly interconnected._
- **Why does `react` connect `ToolPageClient.tsx` to `OpenWithClient.tsx`, `Dropzone`, `context.tsx`, `Footer`, `[locale]/guides/[slug]/page.tsx`, `guides-registry.ts`, `pdf-engine.ts`, `next`, `package.json`, `dependencies`, `tools-registry.ts`, `calculateMd5`, `getHreflangAlternates`, `[locale]/tools/[slug]/page.tsx`, `ImageCompressKbTool.tsx`, `QrGeneratorTool.tsx`, `TextDiffTool.tsx`, `FileChecksumTool.tsx`, `[locale]/terms/page.tsx`, `bg-remove-engine.ts`, `Header.tsx`, `[locale]/about/page.tsx`, `ArticleMarkdown.tsx`, `PdfWatermarkTool.tsx`, `SvgToPngTool.tsx`, `FaviconGeneratorTool.tsx`, `HeicToJpgTool.tsx`, `PdfToTextTool.tsx`?**
  _High betweenness centrality (0.072) - this node is a cross-community bridge._
- **Should `ToolPageClient.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.05956112852664577 - nodes in this community are weakly interconnected._
- **Why does `Language` connect `context.tsx` to `ToolPageClient.tsx`, `OpenWithClient.tsx`, `Dropzone`, `renderOgImage`, `articles-registry.ts`, `seo-helpers.ts`, `Footer`, `[locale]/guides/[slug]/page.tsx`, `guides-registry.ts`, `pdf-engine.ts`, `next`, `tools-registry-conversions.ts`, `tools-registry.ts`, `calculateMd5`, `getHreflangAlternates`, `[locale]/tools/[slug]/page.tsx`, `ImageCompressKbTool.tsx`, `QrGeneratorTool.tsx`, `TextDiffTool.tsx`, `FileChecksumTool.tsx`, `[locale]/terms/page.tsx`, `bg-remove-engine.ts`, `Header.tsx`, `[locale]/about/page.tsx`, `PdfWatermarkTool.tsx`, `SvgToPngTool.tsx`, `FaviconGeneratorTool.tsx`, `HeicToJpgTool.tsx`, `PdfToTextTool.tsx`?**
  _High betweenness centrality (0.045) - this node is a cross-community bridge._
- **Should `OpenWithClient.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.053830227743271224 - nodes in this community are weakly interconnected._
- **Should `Dropzone` be split into smaller, more focused modules?**
  _Cohesion score 0.08375893769152196 - nodes in this community are weakly interconnected._