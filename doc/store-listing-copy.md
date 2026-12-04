# Chrome 网上应用店 本地化文案（复制粘贴稿）

> **本文件由 `scripts/gen-store-copy.js` 从 `src/_locales/*/messages.json` 生成，请勿手工编辑。**
> 修改文案请改 `_locales`，然后执行 `npm run store-copy`。

## 哪些是自动的，哪些要手填

| 字段                                | 来源                                                  | 是否需要手动操作                     |
| ----------------------------------- | ----------------------------------------------------- | ------------------------------------ |
| **名称 (Name)**                     | 上传包 `_locales/<locale>/messages.json` 的 `appName` | 否，随新版本包自动生效               |
| **简短描述 (Summary)**              | 上传包 `_locales/<locale>/messages.json` 的 `appDesc` | 否，随新版本包自动生效               |
| **详细描述 (Detailed description)** | 仅存在于 Dashboard                                    | **是**，每个语言都要单独粘贴（见下） |
| **截图**                            | 仅存在于 Dashboard                                    | **是**，每个语言可单独上传           |

字段上限：名称 75 字符、简短描述 132 字符、详细描述 16000 字符。

## 操作步骤

1. 打开 [Developer Dashboard](https://chrome.google.com/webstore/developer/dashboard) 中本扩展的条目。
2. 进入 **Store listing** 标签页，在语言选择器中依次选择下表对应的语言。
3. 把「详细描述」一节对应的文本整段粘贴进 _Detailed description_ 输入框并保存。
4. 全部语言处理完后，回到 **Package** 标签页提交审核。

## 语言对照表

| manifest 目录 | Dashboard 语言代码 | 名称长度 | 简短描述长度 | 详细描述长度 |
| ------------- | ------------------ | -------- | ------------ | ------------ |
| `en`          | `en`               | 41       | 102          | 2275         |
| `de`          | `de`               | 49       | 105          | 2559         |
| `es`          | `es`               | 44       | 113          | 2561         |
| `fr`          | `fr`               | 43       | 118          | 2576         |
| `id`          | `id`               | 43       | 118          | 2390         |
| `it`          | `it`               | 44       | 111          | 2507         |
| `ja`          | `ja`               | 25       | 79           | 1060         |
| `ko`          | `ko`               | 30       | 92           | 1236         |
| `pt_BR`       | `pt-BR`            | 45       | 119          | 2379         |
| `ru`          | `ru`               | 52       | 123          | 2383         |
| `tr`          | `tr`               | 47       | 119          | 2465         |
| `uk`          | `uk`               | 52       | 119          | 2344         |
| `zh_CN`       | `zh-CN`            | 28       | 65           | 833          |
| `zh_TW`       | `zh-TW`            | 33       | 66           | 842          |

## en — Dashboard 代码 `en`

**名称 (Name)**

```text
X-Puzzle-Kit: Stitch & Split Images for X
```

**简短描述 (Summary)**

```text
Stitch panoramas or split grids for X (Twitter). Pixel-perfect, timeline-optimized & lossless quality.
```

**详细描述 (Detailed description)**

```text
X-Puzzle-Kit is a professional image stitcher and grid splitter designed specifically for X (Twitter) users, digital artists, and collectors. Whether you're reconstructing a multi-part panorama or preparing a creative grid reveal, X-Puzzle-Kit ensures your content looks exactly as intended on the X timeline.

🌐 CROSS-PLATFORM SUPPORT:
In addition to this Chrome extension, we offer a full-featured Web version (https://x-puzzle-kit.pages.dev/) for mobile devices, tablets, and other browsers.

✨ CORE CAPABILITIES:

🧵 Intelligent Image Stitching
Seamlessly merge separate Tweet images back into their original panorama or long-form format.
- Smart Layouts: Full support for Vertical, Horizontal, 2x2 Grid, and the signature T-Shape layouts.
- Pixel-Perfect Alignment: Advanced coordinate calculation eliminates 1px seams and blurry artifacts.
- Native Integration: Stitch images directly from your X timeline with a single click—no manual saving required.
- Lossless Export: Preserves every pixel in its original resolution. No compression, no quality loss.

✂️ Creative Grid Splitter (Mosaic Maker)
Break down any large image into standardized grids (2x2, or custom) optimized for the X multi-image display.
- Twitter "Seamless Flow" Optimization: Optimized for Twitter's preview mechanism. Ensures multiple splits stitch back into a single "seamless image" in the timeline by perfectly matching X's preview ratios.
- Right-click & Split: Instantly send any web image to the splitter directly from your browser's context menu.
- Unified Storytelling: Create consistent, engaging "reveal" effects for your feed.

🚀 POWER FEATURES:
- Smooth Workflow: Move from timeline to canvas in seconds with deep browser integration.
- Professional Customization: Fine-tune global/local gaps, toggle Dark Mode, and choose custom background colors (including transparency).
- Easy Import: Supports file uploads, clipboard pasting, and direct X integration.
- Batch Export: Save your creations as high-quality PNG, JPG, or WebP files, or a single organized ZIP package.

🔒 COMMITTED TO PRIVACY
Your images never leave your browser. All processing is done locally on your machine—no remote uploads, no tracking, and total security.

Enhance your X storytelling with X-Puzzle-Kit today.
```

## de — Dashboard 代码 `de`

**名称 (Name)**

```text
X-Puzzle-Kit: Bilder für X zusammenfügen & teilen
```

**简短描述 (Summary)**

```text
Panoramen zusammenfügen oder Raster für X (Twitter) teilen. Pixelgenau, Timeline-optimiert & verlustfrei.
```

**详细描述 (Detailed description)**

```text
X-Puzzle-Kit ist ein professionelles Tool zum Zusammenfügen und Teilen von Bildern – speziell entwickelt für X-(Twitter-)Nutzer, digitale Künstler und Sammler. Ob du ein mehrteiliges Panorama wiederherstellst oder ein kreatives Raster-Reveal vorbereitest: X-Puzzle-Kit sorgt dafür, dass deine Inhalte in der X-Timeline genau so erscheinen, wie du es geplant hast.

🌐 PLATTFORMÜBERGREIFENDE UNTERSTÜTZUNG:
Neben dieser Chrome-Erweiterung bieten wir eine vollwertige Web-Version (https://x-puzzle-kit.pages.dev/) für die nahtlose Nutzung auf Smartphones, Tablets und in anderen Browsern.

✨ KERNFUNKTIONEN:

🧵 Intelligentes Bilder-Zusammenfügen
Füge einzelne Tweet-Bilder nahtlos wieder zu ihrem ursprünglichen Panorama- oder Langformat zusammen.
- Smarte Layouts: Volle Unterstützung für Vertikal-, Horizontal-, 2x2-Raster- und die charakteristischen T-Form-Layouts.
- Pixelgenaue Ausrichtung: Präzise Koordinatenberechnung vermeidet 1-px-Nähte und unscharfe Übergänge.
- Tiefe Browser-Integration: Füge Bilder mit einem Klick direkt aus deiner X-Timeline zusammen – ganz ohne manuelles Herunterladen.
- Verlustfreier Export: Bewahrt jeden Pixel in Originalauflösung. Keine Kompression, kein Qualitätsverlust.

✂️ Kreativer Raster-Splitter (Mosaik-Generator)
Teile jedes große Bild in standardisierte Raster (2x2 oder benutzerdefiniert), optimiert für die Mehrfachbild-Anzeige auf X.
- Optimierung für „Seamless Flow“ auf X: Speziell auf den Vorschaumechanismus von X abgestimmt. Sorgt dafür, dass mehrere Bildteile in der Timeline nahtlos wie ein einziges Bild wirken.
- Teilen per Rechtsklick: Sende jedes Webbild direkt über das Kontextmenü deines Browsers an den Splitter.
- Durchgängiges Storytelling: Erstelle stimmige, fesselnde „Reveal“-Effekte für deinen Feed.

🚀 STARKE EXTRAS:
- Schneller Workflow: Wechsel dank tiefer Browser-Integration in Sekunden von der Timeline auf die Arbeitsfläche.
- Professionelle Anpassung: Verfeinere Basis- und Einzelabstände, wechsle in den Dunkelmodus und wähle eigene Hintergrundfarben (inklusive Transparenz).
- Einfacher Import: Datei-Upload und Einfügen aus der Zwischenablage zusätzlich zur direkten X-Integration.
- Stapel-Export: Speichere deine Ergebnisse als hochwertige PNG-, JPG- oder WebP-Dateien oder gebündelt in einem ZIP-Archiv.

🔒 DATENSCHUTZ AN ERSTER STELLE
Deine Bilder verlassen niemals deinen Browser. Die gesamte Verarbeitung erfolgt lokal auf deinem Gerät – keine Uploads auf Server, kein Tracking, volle Kontrolle.

Optimiere noch heute dein visuelles Storytelling auf X mit X-Puzzle-Kit.
```

## es — Dashboard 代码 `es`

**名称 (Name)**

```text
X-Puzzle-Kit: Unir y dividir imágenes para X
```

**简短描述 (Summary)**

```text
Une panorámicas o divide cuadrículas para X (Twitter). Precisión al píxel, optimizado para el feed y sin pérdida.
```

**详细描述 (Detailed description)**

```text
X-Puzzle-Kit es una herramienta profesional para unir imágenes y dividir cuadrículas, diseñada especialmente para usuarios de X (Twitter), artistas digitales y coleccionistas. Tanto si reconstruyes una panorámica en varias partes como si preparas una publicación creativa en cuadrícula, X-Puzzle-Kit garantiza que tu contenido se vea exactamente como lo pensaste en el feed de X.

🌐 COMPATIBILIDAD MULTIPLATAFORMA:
Además de esta extensión para Chrome, ofrecemos una versión web completa (https://x-puzzle-kit.pages.dev/) para usarla sin fricciones en móviles, tablets y otros navegadores.

✨ FUNCIONES PRINCIPALES:

🧵 Unión inteligente de imágenes
Combina sin cortes las imágenes separadas de un tuit para devolverlas a su formato panorámico o vertical original.
- Diseños inteligentes: compatibilidad total con vertical, horizontal, cuadrícula 2x2 y el característico diseño en forma de T.
- Alineación píxel a píxel: cálculo avanzado de coordenadas que elimina costuras de 1 px y bordes borrosos.
- Integración nativa: une imágenes directamente desde tu timeline de X con un solo clic, sin guardar nada manualmente.
- Exportación sin pérdida: conserva cada píxel en su resolución original, sin compresión ni pérdida de calidad.

✂️ Divisor creativo en cuadrícula (creador de mosaicos)
Divide cualquier imagen grande en cuadrículas estándar (2x2 o personalizadas) optimizadas para la vista múltiple de X.
- Optimización "Flujo continuo" de X: ajustado al sistema de vista previa de X (Twitter) para que los cortes vuelvan a encajar como una sola imagen continua en el feed.
- Clic derecho y dividir: envía al instante cualquier imagen de la web al divisor desde el menú contextual del navegador.
- Narrativa visual: crea efectos de revelación atractivos y coherentes en tus publicaciones.

🚀 FUNCIONES AVANZADAS:
- Flujo ágil: pasa del timeline al lienzo en segundos gracias a la integración profunda con el navegador.
- Personalización avanzada: ajusta espacios globales o locales, activa el modo oscuro y elige fondos personalizados (incluida la transparencia).
- Importación sencilla: admite subida de archivos y pegado desde el portapapeles, además de la integración nativa con X.
- Exportación por lotes: guarda tus creaciones en PNG, JPG o WebP de alta calidad, o en un único archivo ZIP organizado.

🔒 COMPROMISO CON LA PRIVACIDAD
Tus imágenes nunca salen del navegador. Todo el procesamiento se realiza en local en tu dispositivo: sin subidas remotas, sin rastreo y con total seguridad.

Potencia tus publicaciones en X hoy mismo con X-Puzzle-Kit.
```

## fr — Dashboard 代码 `fr`

**名称 (Name)**

```text
X-Puzzle-Kit : Assemblage et découpe pour X
```

**简短描述 (Summary)**

```text
Assemblez des panoramas ou créez des grilles pour X (Twitter). Précision au pixel, optimisé pour le fil et sans perte.
```

**详细描述 (Detailed description)**

```text
X-Puzzle-Kit est un outil professionnel d'assemblage d'images et de découpe en grille conçu spécialement pour les utilisateurs de X (Twitter), les artistes numériques et les collectionneurs. Que vous reconstituiez un panorama en plusieurs parties ou prépariez une grille créative, X-Puzzle-Kit garantit un rendu fidèle sur le fil X.

🌐 COMPATIBILITÉ MULTIPLATEFORME :
En plus de cette extension Chrome, nous proposons une version Web complète (https://x-puzzle-kit.pages.dev/) pour une utilisation fluide sur mobile, tablette et autres navigateurs.

✨ FONCTIONNALITÉS CLÉS :

🧵 Assemblage intelligent d'images
Réunissez sans couture les images séparées d'un post pour retrouver leur format panoramique ou vertical d'origine.
- Dispositions intelligentes : prise en charge complète des formats Vertical, Horizontal, Grille 2x2 et de la disposition signature en T.
- Alignement au pixel près : le calcul précis des coordonnées élimine les raccords d'un pixel et les artefacts flous.
- Intégration native : assemblez les images directement depuis votre fil X en un clic, sans enregistrement manuel.
- Export sans perte : préserve chaque pixel dans sa résolution d'origine. Aucune compression, aucune perte de qualité.

✂️ Découpe créative en grille (créateur de mosaïques)
Découpez toute grande image en grilles standardisées (2x2 ou personnalisées), optimisées pour l'affichage multi-images de X.
- Optimisation « Flux continu » X : calibrée pour l'aperçu de X (Twitter), afin que les découpes se réassemblent visuellement en une seule image continue dans le fil.
- Clic droit et découper : envoyez instantanément n'importe quelle image du Web vers le découpeur depuis le menu contextuel du navigateur.
- Narration visuelle : créez des effets de révélation cohérents et percutants pour vos publications.

🚀 ATOUTS AVANCÉS :
- Flux rapide : passez du fil d'actualité au canevas en quelques secondes grâce à l'intégration au navigateur.
- Réglages avancés : ajustez les écarts globaux et locaux, activez le mode sombre et choisissez un fond personnalisé (transparence incluse).
- Importation simple : prise en charge des fichiers locaux et du collage depuis le presse-papiers, en plus de l'intégration X.
- Export par lots : enregistrez vos créations en PNG, JPG ou WebP haute qualité, ou dans une archive ZIP structurée.

🔒 RESPECT DE LA VIE PRIVÉE
Vos images ne quittent jamais votre navigateur. Tout le traitement s'effectue en local sur votre appareil : aucun envoi distant, aucun suivi, sécurité totale.

Sublimez vos publications sur X avec X-Puzzle-Kit dès aujourd'hui.
```

## id — Dashboard 代码 `id`

**名称 (Name)**

```text
X-Puzzle-Kit: Gabung & Pisah Gambar untuk X
```

**简短描述 (Summary)**

```text
Gabungkan panorama atau pisah kisi untuk X (Twitter). Presisi piksel, optimal untuk timeline, kualitas tanpa kompresi.
```

**详细描述 (Detailed description)**

```text
X-Puzzle-Kit adalah alat penggabung gambar dan pemisah kisi profesional yang dirancang khusus untuk pengguna X (Twitter), seniman digital, dan kolektor. Baik saat menyusun ulang panorama multi-bagian maupun menyiapkan tampilan kisi kreatif, X-Puzzle-Kit memastikan konten Anda tampil persis sesuai harapan di timeline X.

🌐 DUKUNGAN LINTAS PLATFORM:
Selain ekstensi Chrome ini, tersedia juga versi Web lengkap (https://x-puzzle-kit.pages.dev/) untuk penggunaan lancar di ponsel, tablet, dan browser lainnya.

✨ KEMAMPUAN INTI:

🧵 Penggabungan Gambar Cerdas
Satukan kembali gambar postingan yang terpisah ke format panorama asli atau gambar panjang secara mulus.
- Tata letak cerdas: dukungan penuh untuk Vertikal, Horizontal, Kisi 2x2, dan tata letak Bentuk T khas.
- Presisi piksel: perhitungan koordinat akurat menghilangkan celah 1 piksel dan hasil buram.
- Integrasi langsung: gabungkan gambar langsung dari timeline X dengan satu klik — tanpa perlu simpan manual.
- Ekspor tanpa kompresi: mempertahankan setiap piksel pada resolusi aslinya. Tanpa kompresi, tanpa penurunan kualitas.

✂️ Pemisah Kisi Kreatif (Pembuat Mosaik)
Pecah gambar besar apa pun menjadi kisi standar (2x2 atau kustom) yang dioptimalkan untuk tampilan multi-gambar X.
- Optimasi "Alur Mulus" Twitter: dioptimalkan untuk mekanisme pratinjau X (Twitter). Memastikan potongan gambar menyatu kembali menjadi satu "gambar mulus" di timeline dengan rasio pratinjau yang pas.
- Pisah via klik kanan: kirim gambar web apa pun ke pemisah secara instan langsung dari menu konteks browser.
- Tampilan visual terpadu: buat efek sajian bertahap yang konsisten dan menarik untuk feed Anda.

🚀 FITUR UNGGULAN:
- Alur kerja cepat: berpindah dari timeline ke kanvas dalam hitungan detik berkat integrasi browser yang mendalam.
- Kustomisasi profesional: atur jarak global/lokal secara presisi, aktifkan Mode Gelap, dan pilih warna latar khusus (termasuk transparan).
- Impor praktis: mendukung unggah file, tempel dari papan klip, dan impor langsung dari X.
- Ekspor massal: simpan karya sebagai file PNG, JPG, atau WebP berkualitas tinggi, atau dalam satu paket ZIP yang rapi.

🔒 KOMITMEN PRIVASI
Gambar Anda tidak pernah meninggalkan browser. Semua pemrosesan dilakukan secara lokal di perangkat Anda — tanpa unggah ke server, tanpa pelacakan, sepenuhnya aman.

Sempurnakan sajian visual X Anda dengan X-Puzzle-Kit hari ini.
```

## it — Dashboard 代码 `it`

**名称 (Name)**

```text
X-Puzzle-Kit: Unisci e dividi immagini per X
```

**简短描述 (Summary)**

```text
Unisci panorami o dividi griglie per X (Twitter). Precisione al pixel, ottimizzato per il feed e senza perdite.
```

**详细描述 (Detailed description)**

```text
X-Puzzle-Kit è uno strumento professionale per unire immagini e dividere griglie, progettato per utenti di X (Twitter), artisti digitali e collezionisti. Che tu stia ricomponendo un panorama in più parti o preparando una griglia creativa, X-Puzzle-Kit assicura che i tuoi contenuti appaiano esattamente come previsto nel feed di X.

🌐 SUPPORTO MULTIPIATTAFORMA:
Oltre a questa estensione per Chrome, offriamo una versione Web completa (https://x-puzzle-kit.pages.dev/) per un uso fluido su smartphone, tablet e altri browser.

✨ FUNZIONALITÀ PRINCIPALI:

🧵 Unione intelligente delle immagini
Unisci senza giunture le immagini separate di un post per ricreare il panorama o il formato verticale originale.
- Layout intelligenti: supporto completo per verticale, orizzontale, griglia 2x2 e il caratteristico layout a T.
- Allineamento al pixel: il calcolo avanzato delle coordinate elimina cuciture da 1 px e artefatti sfocati.
- Integrazione nativa: unisci le immagini direttamente dal feed di X con un clic, senza salvarle manualmente.
- Esportazione senza perdite: preserva ogni pixel nella risoluzione originale, senza compressione né perdita di qualità.

✂️ Divisore creativo a griglia (creatore di mosaici)
Suddividi qualsiasi immagine grande in griglie standard (2x2 o personalizzate) ottimizzate per la vista multi-immagine di X.
- Ottimizzazione "Flusso continuo" per X: calibrata per il sistema di anteprima di X (Twitter), così le parti si ricompongono in un'unica immagine continua nel feed.
- Clic destro e dividi: invia subito qualsiasi immagine dal web al divisore direttamente dal menu contestuale del browser.
- Narrazione visiva: crea effetti di rivelazione coerenti e coinvolgenti per i tuoi post.

🚀 FUNZIONI AVANZATE:
- Flusso rapido: passa dal feed all'area di lavoro in pochi secondi grazie all'integrazione nel browser.
- Personalizzazione avanzata: regola con precisione spazi globali e locali, attiva la modalità scura e scegli sfondi personalizzati (inclusa la trasparenza).
- Importazione semplice: supporta caricamento di file e incolla dagli appunti insieme all'integrazione nativa con X.
- Esportazione in blocco: salva le tue creazioni in PNG, JPG o WebP ad alta qualità, oppure in un unico archivio ZIP ordinato.

🔒 ATTENZIONE ALLA PRIVACY
Le tue immagini non lasciano mai il browser. Tutta l'elaborazione avviene in locale sul tuo dispositivo: nessun caricamento remoto, nessun tracciamento, sicurezza totale.

Migliora oggi stesso i tuoi contenuti su X con X-Puzzle-Kit.
```

## ja — Dashboard 代码 `ja`

**名称 (Name)**

```text
X-Puzzle-Kit: X画像結合・分割ツール
```

**简短描述 (Summary)**

```text
X (Twitter) 向けの画像結合・分割ツール。パノラマの隙間ない結合や高精細なグリッド分割に対応し、タイムライン表示の最適化と無劣化での保存が可能です。
```

**详细描述 (Detailed description)**

```text
X-Puzzle-Kit は、X (Twitter) ユーザーやイラストレーター、画像コレクター向けに設計された高機能な画像結合・分割ツールです。複数枚に分かれたパノラマ画像を元の1枚につなぎ合わせたり、タイムライン上で映えるグリッド分割画像を作成したりできます。

🌐 マルチプラットフォーム対応：
この Chrome 拡張機能に加えて、スマートフォンやタブレット、ほかのブラウザでもシームレスに使える Web 版（https://x-puzzle-kit.pages.dev/）を提供しています。

✨ 主な機能：

🧵 高精度な画像結合
バラバラになったポスト画像を、元のパノラマや縦長・横長画像にシームレスに結合します。
・ 多彩なレイアウト：縦方向、横方向、2x2 グリッド、独自の T 型レイアウトに対応。
・ ピクセル単位の整列：正確な座標計算により、1px のズレやぼやけを防止します。
・ ネイティブ連携：X のタイムライン上からワンクリックで結合を開始でき、手動で保存する手間が省けます。
・ 無劣化書き出し：元の解像度をそのまま維持し、再圧縮による画質劣化なしで保存します。

✂️ クリエイティブ分割ツール
あらゆる画像を標準的なグリッド（2x2 やカスタム）に分割し、X の複数画像表示に最適化します。
・ X「1枚絵」レイアウト最適化：X のプレビュー仕様に合わせて比率を調整し、タイムライン上で複数の分割画像が1枚の画像のように自然につながります。
・ 右クリックですぐ分割：ブラウザの右クリックメニューから、Web 上の画像をそのまま分割ツールへ送信できます。
・ 統一感のある演出：複数画像を使った印象的な見せ方を簡単に作成できます。

🚀 便利な機能：
・ スムーズな作業フロー：ブラウザとの深い連携により、タイムラインから数秒で編集画面へ移動できます。
・ 細かなカスタマイズ：全体・個別の余白調整、ダークモード、背景色（透過対応）を自由に設定できます。
・ 柔軟な読み込み：ファイルアップロード、クリップボード貼り付け、X からの直接取り込みに対応。
・ 一括書き出し：高画質な PNG、JPG、WebP 形式での保存や、ZIP ファイルへの一括保存に対応。

🔒 プライバシー保護
画像はブラウザの外へ送信されません。すべての処理はお使いの端末内で完結し、サーバーへのアップロードや追跡は一切行いません。

X-Puzzle-Kit で、X での画像投稿をもっと自在に。
```

## ko — Dashboard 代码 `ko`

**名称 (Name)**

```text
X-Puzzle-Kit: X 이미지 병합 및 분할 도구
```

**简短描述 (Summary)**

```text
X (트위터)용 이미지 병합·분할 도구. 파노라마 이미지를 매끄럽게 잇거나 픽셀 단위로 정밀하게 그리드로 분할해 보세요. 타임라인 최적화와 무손실 저장을 지원합니다.
```

**详细描述 (Detailed description)**

```text
X-Puzzle-Kit은 X (트위터) 사용자, 일러스트레이터, 이미지 수집가를 위한 전문 이미지 병합 및 그리드 분할 도구입니다. 여러 장으로 나뉜 파노라마 이미지를 하나로 복원하거나 타임라인에 어울리는 분할 이미지를 만들 때, X-Puzzle-Kit으로 원하는 구도를 그대로 구현해 보세요.

🌐 크로스 플랫폼 지원:
Chrome 확장 프로그램뿐만 아니라 모바일, 태블릿 및 다른 브라우저에서도 원활하게 사용할 수 있는 웹 버전(https://x-puzzle-kit.pages.dev/)을 제공합니다.

✨ 주요 기능:

🧵 스마트 이미지 병합
여러 장으로 나뉜 트윗 이미지를 원래의 파노라마 또는 세로/가로 긴 이미지로 매끄럽게 합칩니다.
- 다양한 레이아웃: 세로, 가로, 2x2 격자, 독창적인 T자형 레이아웃을 완벽하게 지원합니다.
- 픽셀 단위 정밀 정렬: 정교한 좌표 계산으로 1px 틈새나 흐려짐 없이 선명하게 이어 붙입니다.
- 네이티브 연동: 별도로 저장할 필요 없이 X 타임라인에서 클릭 한 번으로 이미지를 바로 불러와 병합합니다.
- 무손실 내보내기: 원본 해상도의 모든 픽셀을 재압축이나 화질 저하 없이 그대로 보존합니다.

✂️ 그리드 분할 도구
큰 이미지를 X 다중 이미지 표시에 최적화된 표준 그리드(2x2 또는 사용자 지정)로 깔끔하게 나눕니다.
- X '심리스 플로우' 최적화: X의 미리보기 비율에 맞춰 분할 이미지를 정교하게 조정하므로, 타임라인에서 여러 장이 하나의 매끄러운 이미지처럼 이어집니다.
- 우클릭으로 바로 분할: 브라우저 우클릭 메뉴에서 웹 이미지를 즉시 분할 도구로 보낼 수 있습니다.
- 일관된 연출: 피드에서 시선을 사로잡는 자연스러운 분할 효과를 손쉽게 완성합니다.

🚀 편의 기능:
- 빠른 작업 흐름: 브라우저 연동으로 타임라인에서 편집 캔버스까지 몇 초 만에 이동합니다.
- 세밀한 맞춤 설정: 전체·개별 간격 미세 조정, 다크 모드, 투명 배경을 포함한 배경색 지정을 지원합니다.
- 간편한 가져오기: X 페이지 연동은 물론 파일 업로드와 클립보드 붙여넣기를 지원합니다.
- 일괄 내보내기: 고화질 PNG, JPG, WebP 저장 및 한 번에 내려받는 ZIP 압축 다운로드를 지원합니다.

🔒 개인정보 보호
이미지는 브라우저 밖으로 전송되지 않습니다. 모든 처리는 사용자 기기에서 로컬로 이루어지며, 원격 업로드나 추적 없이 안전하게 보호됩니다.

지금 X-Puzzle-Kit으로 X 이미지 작업을 한층 더 완성도 높게 만들어 보세요.
```

## pt_BR — Dashboard 代码 `pt-BR`

**名称 (Name)**

```text
X-Puzzle-Kit: Unir e dividir imagens para o X
```

**简短描述 (Summary)**

```text
Crie panoramas ou divida grades para o X (Twitter). Precisão por pixel, otimizado para o feed e sem perda de qualidade.
```

**详细描述 (Detailed description)**

```text
O X-Puzzle-Kit é uma ferramenta profissional para unir imagens e dividir grades, feita especialmente para usuários do X (Twitter), artistas digitais e colecionadores. Seja para reconstruir um panorama em várias partes ou preparar uma grade criativa, o X-Puzzle-Kit garante que seu conteúdo apareça exatamente como planejado no feed do X.

🌐 SUPORTE MULTIPLATAFORMA:
Além desta extensão para Chrome, oferecemos uma versão Web completa (https://x-puzzle-kit.pages.dev/) para usar sem atritos no celular, tablet e outros navegadores.

✨ RECURSOS PRINCIPAIS:

🧵 União inteligente de imagens
Junte sem emendas as imagens separadas de um post para restaurar o panorama ou formato vertical original.
- Layouts inteligentes: suporte completo a vertical, horizontal, grade 2x2 e ao clássico formato em T.
- Alinhamento pixel a pixel: cálculo preciso de coordenadas que elimina emendas de 1 px e borrões.
- Integração nativa: una imagens direto do seu feed no X com um clique — sem precisar salvar nada manualmente.
- Exportação sem perdas: preserva cada pixel na resolução original, sem compressão nem perda de qualidade.

✂️ Divisor criativo de grades (criador de mosaicos)
Divida qualquer imagem grande em grades padronizadas (2x2 ou personalizadas) otimizadas para a exibição múltipla do X.
- Otimização "Fluxo contínuo" do X: ajustada para a pré-visualização do X (Twitter), fazendo os cortes se juntarem visualmente como uma imagem única no feed.
- Botão direito e dividir: envie qualquer imagem da web direto para o divisor pelo menu de contexto do navegador.
- Narrativa visual: crie efeitos de revelação consistentes e envolventes para seus posts.

🚀 RECURSOS AVANÇADOS:
- Fluxo ágil: vá do feed para a edição em segundos com integração profunda ao navegador.
- Personalização avançada: ajuste espaçamentos globais e locais, ative o modo escuro e escolha cores de fundo (incluindo transparência).
- Importação prática: envie arquivos ou cole da área de transferência, além da integração nativa com o X.
- Exportação em lote: salve suas criações em PNG, JPG ou WebP de alta qualidade, ou em um único arquivo ZIP organizado.

🔒 COMPROMISSO COM A PRIVACIDADE
Suas imagens nunca saem do navegador. Todo o processamento acontece localmente no seu dispositivo — sem envios externos, sem rastreamento e com segurança total.

Eleve suas publicações no X hoje mesmo com o X-Puzzle-Kit.
```

## ru — Dashboard 代码 `ru`

**名称 (Name)**

```text
X-Puzzle-Kit: Склейка и разделение изображений для X
```

**简短描述 (Summary)**

```text
Склеивайте панорамы или разделяйте сетки для X (Twitter). Пиксельная точность, оптимизация для ленты и качество без потерь.
```

**详细描述 (Detailed description)**

```text
X-Puzzle-Kit — профессиональный инструмент для склейки изображений и разделения сеток, созданный специально для пользователей X (Twitter), цифровых художников и коллекционеров. Восстанавливаете ли вы составную панораму или готовите эффектную сетку-мозаику — X-Puzzle-Kit позаботится о том, чтобы ваш контент выглядел в ленте X именно так, как задумано.

🌐 КРОССПЛАТФОРМЕННАЯ ПОДДЕРЖКА:
Помимо этого расширения для Chrome, мы предлагаем полнофункциональную веб-версию (https://x-puzzle-kit.pages.dev/) для удобной работы на смартфонах, планшетах и в других браузерах.

✨ ОСНОВНЫЕ ВОЗМОЖНОСТИ:

🧵 Умная склейка изображений
Бесшовно объединяйте отдельные изображения из постов обратно в исходную панораму или длинный формат.
- Умные макеты: полная поддержка вертикального и горизонтального макетов, сетки 2x2 и фирменного T-образного макета.
- Пиксельная точность: точный расчёт координат устраняет швы в 1 пиксель и размытие.
- Нативная интеграция: склеивайте изображения прямо из ленты X одним кликом — без ручного сохранения.
- Экспорт без потерь: сохраняет каждый пиксель в исходном разрешении. Без сжатия и потери качества.

✂️ Креативное разделение сетки (конструктор мозаики)
Разбивайте любое крупное изображение на стандартные сетки (2x2 или произвольные), оптимизированные для галерей в X.
- Оптимизация «бесшовного потока» для X: настроена под алгоритм предпросмотра X (Twitter). Обеспечивает склейку фрагментов в единое «бесшовное изображение» в ленте за счёт точных пропорций.
- Разделение правой кнопкой: мгновенно отправляйте любое изображение из сети в разделитель прямо из контекстного меню браузера.
- Цельная подача: создавайте эффектные превью-коллажи для своей ленты.

🚀 МОЩНЫЕ ФУНКЦИИ:
- Быстрый рабочий процесс: от ленты до холста за секунды благодаря глубокой интеграции с браузером.
- Гибкая настройка: точная регулировка общего и локальных отступов, тёмная тема и выбор цвета фона (включая прозрачность).
- Удобный импорт: загрузка файлов и вставка из буфера обмена наряду с нативной интеграцией в X.
- Пакетный экспорт: сохраняйте работы в форматах PNG, JPG и WebP либо единым ZIP-архивом.

🔒 ПРИВАТНОСТЬ ПРЕЖДЕ ВСЕГО
Ваши изображения никогда не покидают браузер. Вся обработка выполняется локально на вашем устройстве — без загрузки на серверы, без отслеживания, полная безопасность.

Выведите оформление постов в X на новый уровень вместе с X-Puzzle-Kit.
```

## tr — Dashboard 代码 `tr`

**名称 (Name)**

```text
X-Puzzle-Kit: X için Görsel Birleştirme & Bölme
```

**简短描述 (Summary)**

```text
X (Twitter) için panoramaları birleştirin veya ızgaralara bölün. Akışa uygun, piksel hassasiyetinde ve kayıpsız kalite.
```

**详细描述 (Detailed description)**

```text
X-Puzzle-Kit, X (Twitter) kullanıcıları, dijital sanatçılar ve koleksiyoncular için özel olarak tasarlanmış profesyonel bir görsel birleştirme ve ızgara bölme aracıdır. İster çok parçalı bir panoramayı birleştirin ister yaratıcı bir ızgara paylaşımı hazırlayın, X-Puzzle-Kit içeriğinizin X zaman akışında tam istediğiniz gibi görünmesini sağlar.

🌐 ÇAPRAZ PLATFORM DESTEĞİ:
Bu Chrome eklentisine ek olarak, mobil cihazlarda, tabletlerde ve diğer tarayıcılarda sorunsuz kullanım için tam özellikli bir Web sürümü (https://x-puzzle-kit.pages.dev/) sunuyoruz.

✨ TEMEL YETENEKLER:

🧵 Akıllı Görsel Birleştirme
Ayrı gönderi görsellerini orijinal panorama veya uzun formatına kusursuzca geri birleştirin.
- Akıllı Düzenler: Dikey, Yatay, 2x2 Izgara ve imza niteliğindeki T Düzeni için tam destek.
- Piksel Hassasiyetinde Hizalama: Gelişmiş koordinat hesaplaması 1 piksellik birleşim izlerini ve bulanık bozulmaları ortadan kaldırır.
- Doğrudan Entegrasyon: Görselleri tek tıkla doğrudan X zaman akışınızdan birleştirin; manuel kaydetme gerekmez.
- Kayıpsız Dışa Aktarım: Her pikseli orijinal çözünürlüğünde korur. Sıkıştırma yok, kalite kaybı yok.

✂️ Yaratıcı Izgara Bölücü (Mozaik Oluşturucu)
Herhangi bir büyük görseli, X'in çoklu görsel görünümü için optimize edilmiş standart ızgaralara (2x2 veya özel) bölün.
- X "Kusursuz Akış" Optimizasyonu: X'in (Twitter) önizleme mekanizması için optimize edilmiştir. Önizleme oranlarını tam eşleştirerek birden fazla parçanın zaman akışında tek bir "kusursuz görsel" gibi görünmesini sağlar.
- Sağ Tıkla ve Böl: Web'deki herhangi bir görseli doğrudan tarayıcınızın sağ tık menüsünden anında bölücüye gönderin.
- Bütüncül Hikâye Anlatımı: Akışınız için tutarlı ve dikkat çekici paylaşım efektleri oluşturun.

🚀 GÜÇLÜ ÖZELLİKLER:
- Hızlı İş Akışı: Derin tarayıcı entegrasyonuyla saniyeler içinde zaman akışından tuvale geçin.
- Profesyonel Özelleştirme: Genel/yerel boşlukları ince ayarlayın, Koyu Mod'u açın ve özel arka plan renkleri (şeffaflık dâhil) seçin.
- Kolay İçe Aktarma: Doğrudan X entegrasyonunun yanı sıra dosya yükleme ve panodan yapıştırma desteği.
- Toplu Dışa Aktarım: Çalışmalarınızı yüksek kaliteli PNG, JPG veya WebP dosyaları ya da düzenli tek bir ZIP paketi olarak kaydedin.

🔒 GİZLİLİK TAAHHÜDÜ
Görselleriniz asla tarayıcınızdan çıkmaz. Tüm işlemler cihazınızda yerel olarak yapılır; sunucuya yükleme yok, izleme yok, tam güvenlik.

X paylaşımlarınızı bugün X-Puzzle-Kit ile bir üst seviyeye taşıyın.
```

## uk — Dashboard 代码 `uk`

**名称 (Name)**

```text
X-Puzzle-Kit: Зшивання та розділення зображень для X
```

**简短描述 (Summary)**

```text
Зшивайте панорами чи розділяйте сітки для X (Twitter). Піксельна точність, оптимізація для стрічки та якість без втрат.
```

**详细描述 (Detailed description)**

```text
X-Puzzle-Kit — професійний інструмент для зшивання зображень і розділення сіток, створений спеціально для користувачів X (Twitter), цифрових художників і колекціонерів. Відновлюєте багаточастинну панораму чи готуєте ефектну сітку-мозаїку — X-Puzzle-Kit подбає, щоб ваш контент виглядав у стрічці X саме так, як задумано.

🌐 КРОСПЛАТФОРМНА ПІДТРИМКА:
Окрім цього розширення для Chrome, ми пропонуємо повнофункціональну вебверсію (https://x-puzzle-kit.pages.dev/) для зручної роботи на смартфонах, планшетах та в інших браузерах.

✨ ОСНОВНІ МОЖЛИВОСТІ:

🧵 Розумне зшивання зображень
Безшовно об'єднуйте окремі зображення з дописів назад у початкову панораму чи довгий формат.
- Розумні макети: повна підтримка вертикального та горизонтального макетів, сітки 2x2 й фірмового T-подібного макета.
- Піксельна точність: точний розрахунок координат усуває шви в 1 піксель і розмитість.
- Нативна інтеграція: зшивайте зображення просто зі стрічки X одним кліком — без ручного збереження.
- Експорт без втрат: зберігає кожен піксель у початковій роздільній здатності. Без стиснення та втрати якості.

✂️ Креативне розділення сітки (конструктор мозаїки)
Розбивайте будь-яке велике зображення на стандартні сітки (2x2 чи власні), оптимізовані для галерей у X.
- Оптимізація «безшовного потоку» для X: налаштовано під алгоритм попереднього перегляду X (Twitter). Забезпечує поєднання фрагментів у єдине «безшовне зображення» у стрічці завдяки точним пропорціям.
- Розділення правою кнопкою: миттєво надсилайте будь-яке зображення з мережі до розділювача прямо з контекстного меню браузера.
- Цілісна подача: створюйте ефектні прев'ю-колажі для своєї стрічки.

🚀 ПОТУЖНІ ФУНКЦІЇ:
- Швидкий робочий процес: від стрічки до полотна за секунди завдяки глибокій інтеграції з браузером.
- Гнучке налаштування: точне регулювання спільного й локальних відступів, темна тема та власні кольори фону (включно з прозорістю).
- Зручний імпорт: завантаження файлів і вставлення з буфера обміну разом із нативною інтеграцією в X.
- Пакетний експорт: зберігайте роботи у форматах PNG, JPG і WebP або єдиним ZIP-архівом.

🔒 ПРИВАТНІСТЬ ПОНАД УСЕ
Ваші зображення ніколи не залишають браузер. Уся обробка виконується локально на вашому пристрої — без завантаження на сервери, без відстеження, повна безпека.

Виведіть візуальні історії в X на новий рівень із X-Puzzle-Kit.
```

## zh_CN — Dashboard 代码 `zh-CN`

**名称 (Name)**

```text
X-Puzzle-Kit: 推特 (X) 拼图与切图工具
```

**简短描述 (Summary)**

```text
专为 X (Twitter) 打造的拼图与切图工具。无缝拼接全景长图，或精准拆分为网格——支持信息流无缝布局优化，原画质无损导出。
```

**详细描述 (Detailed description)**

```text
X-Puzzle-Kit 是一款专为 X (Twitter) 用户、数字插画师与图片收藏者打造的专业拼图与切图工具。无论是还原多图帖子的全景长图，还是制作吸睛的网格拼接展示，X-Puzzle-Kit 都能确保您的作品在时间线中精准呈现。

🌐 全平台支持：
除了 Chrome 扩展程序，我们还提供功能完整的 Web 在线版（https://x-puzzle-kit.pages.dev/），方便您在手机、平板或其他浏览器中随时使用。

✨ 核心功能：

🧵 智能无缝拼图
将帖子中分散的图片重新拼接为完整的全景图或长图。
- 布局方案：全面支持纵向、横向、田字格（2x2）以及独特的 T 型布局。
- 像素级对齐：精准的坐标计算逻辑，有效消除接缝与模糊伪影，呈现清晰画质。
- 原生集成：直接在 X 页面点击按钮即可发起拼图，无需手动下载。
- 无损导出：不进行二次压缩，保留每一像素的原始分辨率，细节分毫毕现。

✂️ 创意拆图助手
将任意图片拆分为标准网格（2x2 或自定义），完美适配 X 多图展示规则。
- 无缝流布局优化：精准匹配 X 预览比例，让多张切图在时间线中严丝合缝，宛如一张完整大图。
- 右键即刻拆图：在网页中右键点击图片，即可直接发送至拆图工具处理。
- 连贯视觉表现：为多图帖子打造连贯的「拼图揭晓」效果，更具视觉冲击力。

🚀 更多特性：
- 高效工作流：深度集成于浏览器，从浏览帖子到导入画布一气呵成。
- 灵活自定义：微调全局或局部留白，支持深色模式，可自定义背景颜色（支持透明）。
- 多样化导入：支持文件上传、剪贴板粘贴以及 X 页面直接导入。
- 批量导出：支持高质量 PNG、JPG、WebP 导出，或一键打包为 ZIP 压缩包。

🔒 隐私保护
所有图片处理均在您的本地浏览器中完成，绝不上传至任何远程服务器——无追踪、无记录，守护您的创作隐私。

立即使用 X-Puzzle-Kit，让您的 X 多图创作更出彩。
```

## zh_TW — Dashboard 代码 `zh-TW`

**名称 (Name)**

```text
X-Puzzle-Kit: X (Twitter) 拼圖與切圖工具
```

**简短描述 (Summary)**

```text
專為 X (Twitter) 打造的拼圖與切圖工具。無縫拼接全景長圖，或精準拆分為網格——支援時間軸無縫排版最佳化，原畫質無損匯出。
```

**详细描述 (Detailed description)**

```text
X-Puzzle-Kit 是一款專為 X (Twitter) 使用者、數位創作者與圖片收藏者打造的專業拼圖與切圖工具。無論您想還原多圖貼文中的全景長圖，或製作吸睛的網格拼接展示，X-Puzzle-Kit 都能確保您的作品在 X 時間軸中精準呈現。

🌐 跨平台支援：
除了這款 Chrome 擴充功能，我們也提供功能完整的 Web 線上版（https://x-puzzle-kit.pages.dev/），方便您在手機、平板或其他瀏覽器中隨時使用。

✨ 核心功能：

🧵 智慧無縫拼圖
將貼文中分散的圖片重新拼接為完整的全景圖或長圖。
- 多元版面配置：完整支援直向、橫向、田字格（2x2）與獨特的 T 型版面。
- 像素級對齊：精準的座標計算邏輯，有效消除接縫與模糊偽影，呈現清晰畫質。
- 原生整合：直接在 X 頁面上點選按鈕即可發起拼圖，無需手動下載。
- 無損匯出：不進行二次壓縮，保留每一像素的原始解析度，細節絲毫不減。

✂️ 創意切圖助手
將任意圖片分割為標準網格（2x2 或自訂），完美適配 X 多圖顯示機制。
- X「無縫流」排版最佳化：精準匹配 X 預覽比例，讓多張切圖在動態時間軸中嚴絲合縫，宛如一張完整大圖。
- 右鍵快速分割：在網頁中右鍵點選圖片，即可直接傳送至分割工具處理。
- 連貫視覺效果：為多圖貼文打造連貫的「拼圖揭曉」效果，更具視覺張力。

🚀 更多特性：
- 流暢工作流：深度整合瀏覽器，從瀏覽貼文到進入畫布只需數秒。
- 彈性自訂：微調全域或局部間距，支援深色模式與自訂背景色（支援透明）。
- 多元匯入：支援檔案上傳、剪貼簿貼上與 X 頁面直接匯入。
- 批次匯出：支援高畫質 PNG、JPG、WebP 下載，或一鍵打包為 ZIP 壓縮檔。

🔒 隱私保護
所有圖片處理皆在您的本機瀏覽器中完成，絕不上傳至任何遠端伺服器——不追蹤、不留存紀錄，守護您的創作隱私。

立即使用 X-Puzzle-Kit，讓您的 X 多圖創作更加出色。
```
