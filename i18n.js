// Sumi Mahjong — site i18n + poster locale routing
// Self-contained, no framework.

(function () {
  const SUPPORTED = ["ar", "de", "en", "es", "fr", "it", "ja", "ko", "pt-BR", "ru", "zh-Hans", "zh-Hant"];
  const STORAGE_KEY = 'Sumi-Mahjong.lang';
  const dict = {
  "ar": {
    "htmlLang": "ar",
    "dir": "rtl",
    "page.title": "Sumi Mahjong — مطابقة بلاطات حبر بلا إعلانات",
    "hero.title.l1": "مطابقة بلاطات حبر بلا إعلانات",
    "hero.lede": "لعبة هادئة على iPhone لمطابقة بلاطات ماهجونغ بأسلوب حبر sumi. بلا SDK إعلانات، بلا حساب، بلا تتبع طرف ثالث، وتعمل أوفلاين.",
    "feat.title": "جلسة مطابقة نظيفة",
    "feat.lede": "بلا إعلانات أو اشتراك إجباري أو حساب أو ضغط يومي. افتح اللوحة والعب ثم غادر متى شئت.",
    "feat.1.title": "144 بلاطة حبر مضبوطة يدويا",
    "feat.1.body": "مجموعة ماهجونغ كاملة بمظهر حبر هادئ بدلا من أصول لامعة عامة.",
    "feat.2.title": "أوفلاين افتراضيا",
    "feat.2.body": "لا حساب، لا خادم، لا تحليلات، لا تتبع طرف ثالث.",
    "feat.3.title": "مطابقة كلاسيكية بمنعطفين",
    "feat.3.body": "اختر بلاطتين متطابقتين؛ إن وصلهما مسار بمنعطفين أو أقل تختفيان.",
    "feat.4.title": "Ink Wash مجاني، والثيمات المدفوعة تفتح مرة واحدة",
    "feat.4.body": "اللعب الأساسي يبقى مجانيا. فتح اختياري واحد لكل الثيمات يغطي كل المجموعات البصرية المدفوعة.",
    "feat.5.title": "شراء مرة واحدة، بلا اشتراك",
    "feat.5.body": "$2.99 يفتح كل الثيمات المدفوعة الحالية والمستقبلية كشراء غير قابل للاستهلاك.",
    "priv.title": "اللعبة لا تجمع بياناتك",
    "priv.body": "لا حسابات، لا SDK إعلانات، لا تحليلات، لا تتبع طرف ثالث. الحفظ والإعدادات تبقى على جهازك.",
    "cta.title": "متوفر الآن على App Store",
    "cta.body": "Sumi Mahjong Solitaire متوفر الآن على iPhone مع أسلوب Ink Wash وثيمات قابلة للفتح وحفظ محلي فقط.",
    "foot.tagline": "مطابقة بلاطات حبر بلا إعلانات",
    "foot.copyright": "© 2026 Sumi Mahjong · بواسطة hooosberg",
    "nav.features": "الميزات",
    "nav.screenshots": "الشاشات",
    "nav.privacy": "الخصوصية",
    "nav.github": "GitHub",
    "hero.cta.coming": "متوفر على App Store",
    "hero.cta.github": "عرض على GitHub",
    "hero.meta.platform": "iPhone",
    "hero.meta.noads": "بلا إعلانات",
    "hero.meta.local": "على الجهاز",
    "feat.eyebrow": "الميزات",
    "feat.6.title": "خصوصية من التصميم",
    "feat.6.body": "بلا تسجيل، بلا خادم، بلا SDK تتبع طرف ثالث.",
    "lang.label": "لغات الواجهة",
    "priv.eyebrow": "الخصوصية",
    "priv.links": "النص الكامل:",
    "priv.link.privacy": "سياسة الخصوصية",
    "priv.link.terms": "شروط الخدمة",
    "foot.app": "التطبيق",
    "foot.legal": "قانوني",
    "foot.links": "روابط",
    "foot.repo": "GitHub",
    "foot.feedback": "ملاحظات",
    "foot.contact": "تواصل",
    "hero.meta.ios": "iOS 17+"
  },
  "de": {
    "htmlLang": "de",
    "page.title": "Sumi Mahjong — Tusche-Kachelspiel ohne Werbung",
    "hero.title.l1": "Tusche-Kachelspiel ohne Werbung",
    "hero.lede": "Ein ruhiges iPhone-Kachelspiel mit handabgestimmten Sumi-Mahjong-Kacheln, ohne Ad-SDK, Konto oder Third-Party-Tracking.",
    "feat.title": "Für eine saubere Kachelrunde gebaut",
    "feat.lede": "Keine Werbung, kein Zwangsabo, kein Konto, kein täglicher Druck. Brett öffnen, Kacheln verbinden, jederzeit gehen.",
    "feat.1.title": "144 handabgestimmte Sumi-Kacheln",
    "feat.1.body": "Ein kompletter Mahjong-Satz mit ruhigem Tusche-Look statt generischer Glanz-Assets.",
    "feat.2.title": "Offline by default",
    "feat.2.body": "Kein Konto, keine Serverpflicht, kein Analytics-SDK, kein Third-Party-Tracker.",
    "feat.3.title": "Klassische Zwei-Biegungen-Regel",
    "feat.3.body": "Tippe zwei passende freie Kacheln. Verbindet sie ein Weg mit höchstens zwei Biegungen, verschwinden sie.",
    "feat.4.title": "Ink Wash gratis, Premium-Themen per Einmalkauf",
    "feat.4.body": "Das Hauptspiel bleibt gratis. Ein optionaler All-Themes-Kauf deckt alle Premium-Designs ab.",
    "feat.5.title": "Einmalkauf. Kein Abo.",
    "feat.5.body": "$2.99 schaltet alle aktuellen und zukünftigen Premium-Themen als einmaligen Non-Consumable-Kauf frei.",
    "priv.title": "Das Spiel sammelt keine Daten",
    "priv.body": "Kein Konto, kein Ad-SDK, kein Analytics-SDK und kein Third-Party-Tracking. Spielstände und Einstellungen bleiben auf deinem Gerät.",
    "cta.title": "Jetzt im App Store",
    "cta.body": "Sumi Mahjong Solitaire ist jetzt für iPhone verfügbar, mit Ink-Wash-Gameplay, freischaltbaren Themen und rein lokalen Spielständen.",
    "foot.tagline": "Tusche-Kachelspiel ohne Werbung",
    "foot.copyright": "© 2026 Sumi Mahjong · Entwickelt von hooosberg",
    "nav.features": "Funktionen",
    "nav.screenshots": "Screens",
    "nav.privacy": "Datenschutz",
    "nav.github": "GitHub",
    "hero.cta.coming": "Im App Store laden",
    "hero.cta.github": "Auf GitHub ansehen",
    "hero.meta.platform": "iPhone",
    "hero.meta.noads": "Keine Ads",
    "hero.meta.local": "Auf dem Gerät",
    "feat.eyebrow": "Funktionen",
    "feat.6.title": "Privat by Design",
    "feat.6.body": "Keine Anmeldung, kein Server, keine Tracking-SDKs von Dritten.",
    "lang.label": "UI-Sprachen",
    "priv.eyebrow": "Datenschutz",
    "priv.links": "Volltext:",
    "priv.link.privacy": "Datenschutzrichtlinie",
    "priv.link.terms": "Nutzungsbedingungen",
    "foot.app": "App",
    "foot.legal": "Rechtliches",
    "foot.links": "Links",
    "foot.repo": "GitHub",
    "foot.feedback": "Feedback",
    "foot.contact": "Kontakt",
    "hero.meta.ios": "iOS 17+",
    "dir": "ltr"
  },
  "en": {
    "htmlLang": "en",
    "page.title": "Sumi Mahjong — Ink tile matching with no ads",
    "hero.title.l1": "Ink tile matching with no ads",
    "hero.lede": "A quiet iPhone tile-matching game with hand-tuned sumi ink mahjong tiles, no ad SDK, no account, and no third-party tracking. Play offline, unlock themes once, and keep the rules unchanged.",
    "feat.title": "Built for a clean tile-matching session",
    "feat.lede": "No ads, no subscription, no accounts, no daily pressure. Open the board, match tiles, and leave whenever you want.",
    "feat.1.title": "144 hand-tuned sumi ink tiles",
    "feat.1.body": "A full mahjong tile set shaped around a quiet ink-wash look instead of generic glossy assets.",
    "feat.2.title": "Offline by default",
    "feat.2.body": "No account, no server dependency, no analytics SDK, and no third-party tracker.",
    "feat.3.title": "Classic two-turn matching",
    "feat.3.body": "Tap two matching free tiles. If a path connects them with no more than two turns, they clear.",
    "feat.4.title": "Ink Wash free, premium themes unlock once",
    "feat.4.body": "The core game stays free. One optional all-theme unlock covers every premium visual set.",
    "feat.5.title": "Buy once. No subscription.",
    "feat.5.body": "$2.99 unlocks all current and future premium themes as one non-consumable purchase.",
    "priv.title": "The game does not collect your data",
    "priv.body": "Sumi Mahjong has no account system, no ad SDK, no analytics SDK, and no third-party tracking. Saves, settings, best times, and preferences stay on your device.",
    "cta.title": "Available on the App Store",
    "cta.body": "Sumi Mahjong Solitaire is now available for iPhone with Ink Wash gameplay, unlockable themes, and local-only saves.",
    "foot.tagline": "Ink tile matching with no ads",
    "foot.copyright": "© 2026 Sumi Mahjong · Built by hooosberg",
    "nav.features": "Features",
    "nav.screenshots": "Screens",
    "nav.privacy": "Privacy",
    "nav.github": "GitHub",
    "hero.cta.coming": "Available on the App Store",
    "hero.cta.github": "View on GitHub",
    "hero.meta.platform": "iPhone",
    "hero.meta.noads": "No ads",
    "hero.meta.local": "On-device",
    "feat.eyebrow": "Features",
    "feat.6.title": "Private by design",
    "feat.6.body": "No sign-up, no server, no third-party tracking SDKs.",
    "lang.label": "UI languages",
    "priv.eyebrow": "Privacy",
    "priv.links": "Full text:",
    "priv.link.privacy": "Privacy Policy",
    "priv.link.terms": "Terms of Service",
    "foot.app": "App",
    "foot.legal": "Legal",
    "foot.links": "Links",
    "foot.repo": "GitHub",
    "foot.feedback": "Feedback",
    "foot.contact": "Contact",
    "hero.meta.ios": "iOS 17+",
    "dir": "ltr"
  },
  "es": {
    "htmlLang": "es",
    "page.title": "Sumi Mahjong — Fichas de tinta sin anuncios",
    "hero.title.l1": "Fichas de tinta sin anuncios",
    "hero.lede": "Un juego tranquilo para iPhone con fichas Mahjong de tinta sumi ajustadas a mano, sin SDK de anuncios, cuenta ni seguimiento de terceros.",
    "feat.title": "Hecho para una partida limpia",
    "feat.lede": "Sin anuncios, sin suscripción forzada, sin cuentas y sin presión diaria. Abre el tablero, empareja fichas y sal cuando quieras.",
    "feat.1.title": "144 fichas sumi ajustadas a mano",
    "feat.1.body": "Un set completo de Mahjong con aspecto de tinta tranquilo, no recursos brillantes genéricos.",
    "feat.2.title": "Offline por defecto",
    "feat.2.body": "Sin cuenta, servidor, analytics ni rastreador de terceros.",
    "feat.3.title": "Regla clásica de dos giros",
    "feat.3.body": "Toca dos fichas libres iguales. Si un camino con hasta dos giros las conecta, desaparecen.",
    "feat.4.title": "Ink Wash gratis, temas premium con compra única",
    "feat.4.body": "El juego base sigue gratis. Una compra opcional de todos los temas cubre cada set visual premium.",
    "feat.5.title": "Compra una vez. Sin suscripción.",
    "feat.5.body": "$2.99 desbloquea todos los temas premium actuales y futuros como una compra no consumible.",
    "priv.title": "El juego no recopila tus datos",
    "priv.body": "Sumi Mahjong no tiene cuentas, SDK de anuncios, analytics ni seguimiento de terceros. Partidas y ajustes se quedan en tu dispositivo.",
    "cta.title": "Disponible en App Store",
    "cta.body": "Sumi Mahjong Solitaire ya está disponible para iPhone con estilo Ink Wash, temas desbloqueables y guardado local.",
    "foot.tagline": "Fichas de tinta sin anuncios",
    "foot.copyright": "© 2026 Sumi Mahjong · Creado por hooosberg",
    "nav.features": "Funciones",
    "nav.screenshots": "Pantallas",
    "nav.privacy": "Privacidad",
    "nav.github": "GitHub",
    "hero.cta.coming": "Disponible en App Store",
    "hero.cta.github": "Ver en GitHub",
    "hero.meta.platform": "iPhone",
    "hero.meta.noads": "Sin anuncios",
    "hero.meta.local": "En el dispositivo",
    "feat.eyebrow": "Funciones",
    "feat.6.title": "Privado por diseño",
    "feat.6.body": "Sin registro, sin servidor y sin SDKs de seguimiento de terceros.",
    "lang.label": "Idiomas de la interfaz",
    "priv.eyebrow": "Privacidad",
    "priv.links": "Texto completo:",
    "priv.link.privacy": "Política de privacidad",
    "priv.link.terms": "Términos del servicio",
    "foot.app": "App",
    "foot.legal": "Legal",
    "foot.links": "Enlaces",
    "foot.repo": "GitHub",
    "foot.feedback": "Comentarios",
    "foot.contact": "Contacto",
    "hero.meta.ios": "iOS 17+",
    "dir": "ltr"
  },
  "fr": {
    "htmlLang": "fr",
    "page.title": "Sumi Mahjong — Tuiles à l’encre sans pub",
    "hero.title.l1": "Tuiles à l’encre sans pub",
    "hero.lede": "Un jeu de tuiles iPhone calme, avec tuiles Mahjong sumi ajustées à la main, sans SDK pub, compte ni suivi tiers.",
    "feat.title": "Conçu pour une partie propre",
    "feat.lede": "Pas de pub, pas d’abonnement forcé, pas de compte, pas de pression quotidienne. Ouvrez le plateau, associez les tuiles, partez quand vous voulez.",
    "feat.1.title": "144 tuiles sumi ajustées à la main",
    "feat.1.body": "Un set Mahjong complet autour d’un rendu encre calme, pas d’assets brillants génériques.",
    "feat.2.title": "Hors ligne par défaut",
    "feat.2.body": "Pas de compte, pas de serveur, pas d’analytics, pas de traceur tiers.",
    "feat.3.title": "Association classique à deux virages",
    "feat.3.body": "Touchez deux tuiles libres identiques. Si un chemin avec deux virages max les relie, elles disparaissent.",
    "feat.4.title": "Ink Wash gratuit, thèmes premium en achat unique",
    "feat.4.body": "Le jeu de base reste gratuit. Un achat optionnel de tous les thèmes couvre chaque ensemble visuel premium.",
    "feat.5.title": "Achat unique. Sans abonnement.",
    "feat.5.body": "$2.99 débloque tous les thèmes premium actuels et futurs via un achat non consommable.",
    "priv.title": "Le jeu ne collecte pas vos données",
    "priv.body": "Sumi Mahjong n’a ni compte, ni SDK pub, ni analytics, ni suivi tiers. Sauvegardes et réglages restent sur votre appareil.",
    "cta.title": "Disponible sur l’App Store",
    "cta.body": "Sumi Mahjong Solitaire est maintenant disponible sur iPhone avec gameplay Ink Wash, thèmes déblocables et sauvegardes locales.",
    "foot.tagline": "Tuiles à l’encre sans pub",
    "foot.copyright": "© 2026 Sumi Mahjong · Créé par hooosberg",
    "nav.features": "Fonctions",
    "nav.screenshots": "Écrans",
    "nav.privacy": "Confidentialité",
    "nav.github": "GitHub",
    "hero.cta.coming": "Disponible sur l’App Store",
    "hero.cta.github": "Voir sur GitHub",
    "hero.meta.platform": "iPhone",
    "hero.meta.noads": "Sans pub",
    "hero.meta.local": "Sur l’appareil",
    "feat.eyebrow": "Fonctions",
    "feat.6.title": "Confidentialité intégrée",
    "feat.6.body": "Pas d’inscription, pas de serveur, pas de SDK de suivi tiers.",
    "lang.label": "Langues de l’interface",
    "priv.eyebrow": "Confidentialité",
    "priv.links": "Texte complet :",
    "priv.link.privacy": "Politique de confidentialité",
    "priv.link.terms": "Conditions d’utilisation",
    "foot.app": "App",
    "foot.legal": "Mentions légales",
    "foot.links": "Liens",
    "foot.repo": "GitHub",
    "foot.feedback": "Avis",
    "foot.contact": "Contact",
    "hero.meta.ios": "iOS 17+",
    "dir": "ltr"
  },
  "it": {
    "htmlLang": "it",
    "page.title": "Sumi Mahjong — Tessere a inchiostro senza ads",
    "hero.title.l1": "Tessere a inchiostro senza ads",
    "hero.lede": "Un tranquillo gioco iPhone di abbinamento tessere con Mahjong sumi rifinite a mano, senza SDK pubblicitari, account o tracking di terze parti.",
    "feat.title": "Pensato per una partita pulita",
    "feat.lede": "Niente ads, nessun abbonamento, account o pressioni quotidiane. Apri il tabellone, abbina le tessere e chiudi quando vuoi.",
    "feat.1.title": "144 tessere sumi rifinite a mano",
    "feat.1.body": "Un set Mahjong completo con look a inchiostro tranquillo, non asset lucidi generici.",
    "feat.2.title": "Offline di default",
    "feat.2.body": "Nessun account, server, analytics SDK o tracker di terze parti.",
    "feat.3.title": "Abbinamento classico a due curve",
    "feat.3.body": "Tocca due tessere libere uguali. Se un percorso con massimo due curve le collega, spariscono.",
    "feat.4.title": "Ink Wash gratis, temi premium con acquisto unico",
    "feat.4.body": "Il gioco base resta gratis. Un acquisto opzionale di tutti i temi copre ogni set visivo premium.",
    "feat.5.title": "Acquisto unico. Nessun abbonamento.",
    "feat.5.body": "$2.99 sblocca tutti i temi premium presenti e futuri con un acquisto non consumabile.",
    "priv.title": "Il gioco non raccoglie i tuoi dati",
    "priv.body": "Sumi Mahjong non ha account, SDK pubblicitari, analytics o tracking di terze parti. Salvataggi e impostazioni restano sul dispositivo.",
    "cta.title": "Disponibile su App Store",
    "cta.body": "Sumi Mahjong Solitaire è ora disponibile per iPhone con gameplay Ink Wash, temi sbloccabili e salvataggi locali.",
    "foot.tagline": "Tessere a inchiostro senza ads",
    "foot.copyright": "© 2026 Sumi Mahjong · Creato da hooosberg",
    "nav.features": "Funzioni",
    "nav.screenshots": "Schermate",
    "nav.privacy": "Privacy",
    "nav.github": "GitHub",
    "hero.cta.coming": "Disponibile su App Store",
    "hero.cta.github": "Vedi su GitHub",
    "hero.meta.platform": "iPhone",
    "hero.meta.noads": "Niente ads",
    "hero.meta.local": "Sul dispositivo",
    "feat.eyebrow": "Funzioni",
    "feat.6.title": "Privacy by design",
    "feat.6.body": "Nessuna registrazione, nessun server, nessun SDK di tracking di terze parti.",
    "lang.label": "Lingue UI",
    "priv.eyebrow": "Privacy",
    "priv.links": "Testo completo:",
    "priv.link.privacy": "Informativa privacy",
    "priv.link.terms": "Termini di servizio",
    "foot.app": "App",
    "foot.legal": "Legale",
    "foot.links": "Link",
    "foot.repo": "GitHub",
    "foot.feedback": "Feedback",
    "foot.contact": "Contatto",
    "hero.meta.ios": "iOS 17+",
    "dir": "ltr"
  },
  "ja": {
    "htmlLang": "ja",
    "page.title": "禪藝マージャン Sumi Mahjong — 水墨タイル合わせ · 広告なし",
    "hero.title.l1": "水墨タイル合わせ · 広告なし",
    "hero.lede": "手作業で調整した水墨麻雀牌で遊ぶ、静かな iPhone 向けタイル合わせゲーム。広告 SDK、アカウント、第三者トラッキングはありません。",
    "feat.title": "すっきり遊べるタイル合わせ",
    "feat.lede": "広告、強制サブスク、アカウント登録、毎日のノルマなし。盤面を開いて、牌を合わせて、好きな時に離れられます。",
    "feat.1.title": "144 枚の水墨麻雀牌",
    "feat.1.body": "一般的な光沢素材ではなく、静かな水墨調に合わせて調整した一式の牌です。",
    "feat.2.title": "標準でオフライン",
    "feat.2.body": "アカウント、サーバー依存、解析 SDK、第三者トラッキングはありません。",
    "feat.3.title": "2 回まで曲がる定番ルール",
    "feat.3.body": "同じ空き牌を 2 枚選び、2 回以内に曲がる線でつながれば消えます。",
    "feat.4.title": "水墨は無料、プレミアムテーマは一度で解放",
    "feat.4.body": "基本ゲームは無料のまま。任意の全テーマ解放で、すべてのプレミアムビジュアルセットを利用できます。",
    "feat.5.title": "買い切り。サブスクなし。",
    "feat.5.body": "$2.99 の非消耗型購入で、現在と今後のプレミアムテーマをすべて解放します。",
    "priv.title": "ゲームはあなたのデータを収集しません",
    "priv.body": "禪藝マージャンにはアカウント、広告 SDK、解析 SDK、第三者トラッキングがありません。セーブ、設定、ベストタイム、好みは端末内に保存されます。",
    "cta.title": "App Store で配信中",
    "cta.body": "Sumi Mahjong Solitaire は iPhone で配信中です。Ink Wash のゲームプレイ、アンロック可能なテーマ、端末内保存に対応しています。",
    "foot.tagline": "水墨タイル合わせ · 広告なし",
    "foot.copyright": "© 2026 Sumi Mahjong · hooosberg 制作",
    "nav.features": "機能",
    "nav.screenshots": "画面",
    "nav.privacy": "プライバシー",
    "nav.github": "GitHub",
    "hero.cta.coming": "App Store で配信中",
    "hero.cta.github": "GitHub で見る",
    "hero.meta.platform": "iPhone",
    "hero.meta.noads": "広告なし",
    "hero.meta.local": "端末内保存",
    "feat.eyebrow": "機能",
    "feat.6.title": "プライバシー重視の設計",
    "feat.6.body": "アカウントもサーバーも第三者 SDK もありません。",
    "lang.label": "対応 UI 言語",
    "priv.eyebrow": "プライバシー",
    "priv.links": "全文：",
    "priv.link.privacy": "プライバシーポリシー",
    "priv.link.terms": "利用規約",
    "foot.app": "アプリ",
    "foot.legal": "法的",
    "foot.links": "リンク",
    "foot.repo": "GitHub",
    "foot.feedback": "フィードバック",
    "foot.contact": "お問い合わせ",
    "hero.meta.ios": "iOS 17+",
    "dir": "ltr"
  },
  "ko": {
    "htmlLang": "ko",
    "page.title": "선예 마작 Sumi Mahjong — 광고 없는 수묵 타일 매치",
    "hero.title.l1": "광고 없는 수묵 타일 매치",
    "hero.lede": "손수 조정한 수묵 마작 타일로 즐기는 조용한 iPhone 타일 매칭 게임. 광고 SDK, 계정, 제3자 추적이 없습니다.",
    "feat.title": "깔끔한 한 판을 위해 만든 게임",
    "feat.lede": "광고, 강제 구독, 계정, 매일 해야 하는 압박이 없습니다. 보드를 열고 타일을 맞춘 뒤 언제든 나가세요.",
    "feat.1.title": "144장의 손수 조정한 수묵 타일",
    "feat.1.body": "번쩍이는 일반 에셋 대신 차분한 수묵 느낌에 맞춘 마작 타일 세트입니다.",
    "feat.2.title": "기본 오프라인",
    "feat.2.body": "계정, 서버 의존, 분석 SDK, 제3자 추적이 없습니다.",
    "feat.3.title": "두 번 꺾이는 클래식 매칭",
    "feat.3.body": "같은 빈 타일 두 개를 탭하세요. 두 번 이하로 꺾이는 경로가 있으면 사라집니다.",
    "feat.4.title": "수묵 무료, 프리미엄 테마 한 번에 해금",
    "feat.4.body": "핵심 게임은 무료입니다. 선택 가능한 전체 테마 해금 하나로 모든 프리미엄 비주얼 세트를 사용할 수 있습니다.",
    "feat.5.title": "한 번 결제. 구독 없음.",
    "feat.5.body": "$2.99 비소모성 구매 한 번으로 현재와 향후 모든 프리미엄 테마를 해금합니다.",
    "priv.title": "게임은 데이터를 수집하지 않습니다",
    "priv.body": "계정, 광고 SDK, 분석 SDK, 제3자 추적이 없습니다. 저장, 설정, 최고 기록, 선호도는 기기에 남습니다.",
    "cta.title": "App Store에서 이용 가능",
    "cta.body": "Sumi Mahjong Solitaire가 iPhone용으로 출시되었습니다. Ink Wash 플레이, 잠금 해제 테마, 로컬 저장을 지원합니다.",
    "foot.tagline": "광고 없는 수묵 타일 매치",
    "foot.copyright": "© 2026 Sumi Mahjong · hooosberg 제작",
    "nav.features": "기능",
    "nav.screenshots": "화면",
    "nav.privacy": "개인정보",
    "nav.github": "GitHub",
    "hero.cta.coming": "App Store에서 받기",
    "hero.cta.github": "GitHub에서 보기",
    "hero.meta.platform": "iPhone",
    "hero.meta.noads": "광고 없음",
    "hero.meta.local": "기기 내 저장",
    "feat.eyebrow": "기능",
    "feat.6.title": "개인정보 중심 설계",
    "feat.6.body": "가입 없음, 서버 없음, 제3자 추적 SDK 없음.",
    "lang.label": "지원 UI 언어",
    "priv.eyebrow": "개인정보",
    "priv.links": "전체 문서:",
    "priv.link.privacy": "개인정보처리방침",
    "priv.link.terms": "이용약관",
    "foot.app": "앱",
    "foot.legal": "법적 고지",
    "foot.links": "링크",
    "foot.repo": "GitHub",
    "foot.feedback": "피드백",
    "foot.contact": "문의",
    "hero.meta.ios": "iOS 17+",
    "dir": "ltr"
  },
  "pt-BR": {
    "htmlLang": "pt-BR",
    "page.title": "Sumi Mahjong — Peças em tinta sem anúncios",
    "hero.title.l1": "Peças em tinta sem anúncios",
    "hero.lede": "Um jogo tranquilo de combinar peças no iPhone, com Mahjong sumi ajustado à mão, sem SDK de anúncios, conta ou rastreamento de terceiros.",
    "feat.title": "Feito para uma partida limpa",
    "feat.lede": "Sem anúncios, assinatura forçada, contas ou pressão diária. Abra o tabuleiro, combine peças e saia quando quiser.",
    "feat.1.title": "144 peças sumi ajustadas à mão",
    "feat.1.body": "Um conjunto Mahjong completo com visual de tinta tranquilo, não recursos brilhantes genéricos.",
    "feat.2.title": "Offline por padrão",
    "feat.2.body": "Sem conta, servidor, analytics SDK ou rastreador de terceiros.",
    "feat.3.title": "Combinação clássica de duas curvas",
    "feat.3.body": "Toque em duas peças livres iguais. Se um caminho com até duas curvas as conectar, elas somem.",
    "feat.4.title": "Ink Wash grátis, temas premium em compra única",
    "feat.4.body": "O jogo principal continua grátis. Uma compra opcional de todos os temas cobre cada conjunto visual premium.",
    "feat.5.title": "Compre uma vez. Sem assinatura.",
    "feat.5.body": "$2.99 libera todos os temas premium atuais e futuros como uma compra não consumível.",
    "priv.title": "O jogo não coleta seus dados",
    "priv.body": "Sumi Mahjong não tem conta, SDK de anúncios, analytics ou rastreamento de terceiros. Salvamentos e ajustes ficam no dispositivo.",
    "cta.title": "Disponível na App Store",
    "cta.body": "Sumi Mahjong Solitaire já está disponível para iPhone com gameplay Ink Wash, temas desbloqueáveis e salvamentos locais.",
    "foot.tagline": "Peças em tinta sem anúncios",
    "foot.copyright": "© 2026 Sumi Mahjong · Criado por hooosberg",
    "nav.features": "Recursos",
    "nav.screenshots": "Telas",
    "nav.privacy": "Privacidade",
    "nav.github": "GitHub",
    "hero.cta.coming": "Disponível na App Store",
    "hero.cta.github": "Ver no GitHub",
    "hero.meta.platform": "iPhone",
    "hero.meta.noads": "Sem anúncios",
    "hero.meta.local": "No dispositivo",
    "feat.eyebrow": "Recursos",
    "feat.6.title": "Privado por design",
    "feat.6.body": "Sem cadastro, sem servidor e sem SDKs de rastreamento de terceiros.",
    "lang.label": "Idiomas da interface",
    "priv.eyebrow": "Privacidade",
    "priv.links": "Texto completo:",
    "priv.link.privacy": "Política de privacidade",
    "priv.link.terms": "Termos de serviço",
    "foot.app": "App",
    "foot.legal": "Legal",
    "foot.links": "Links",
    "foot.repo": "GitHub",
    "foot.feedback": "Feedback",
    "foot.contact": "Contato",
    "hero.meta.ios": "iOS 17+",
    "dir": "ltr"
  },
  "ru": {
    "htmlLang": "ru",
    "page.title": "Sumi Mahjong — Плитки тушью без рекламы",
    "hero.title.l1": "Плитки тушью без рекламы",
    "hero.lede": "Спокойная iPhone-игра на сопоставление плиток с вручную настроенными плитками маджонга в стиле суми, без рекламы, аккаунта и стороннего трекинга.",
    "feat.title": "Для чистой партии с плитками",
    "feat.lede": "Без рекламы, подписки, аккаунта и ежедневного давления. Откройте поле, соединяйте плитки и уходите когда хотите.",
    "feat.1.title": "144 плитки суми, настроенные вручную",
    "feat.1.body": "Полный набор маджонга со спокойным видом туши вместо типовых глянцевых ассетов.",
    "feat.2.title": "Офлайн по умолчанию",
    "feat.2.body": "Без аккаунта, сервера, аналитики и сторонних трекеров.",
    "feat.3.title": "Классическое соединение с двумя поворотами",
    "feat.3.body": "Коснитесь двух одинаковых свободных плиток. Если путь с двумя поворотами или меньше соединяет их, они исчезают.",
    "feat.4.title": "Ink Wash бесплатно, премиум-темы открываются одной покупкой",
    "feat.4.body": "Основная игра остаётся бесплатной. Одна опциональная покупка всех тем покрывает каждый премиальный визуальный набор.",
    "feat.5.title": "Одна покупка. Без подписки.",
    "feat.5.body": "$2.99 открывает все текущие и будущие премиальные темы как одну нерасходуемую покупку.",
    "priv.title": "Игра не собирает ваши данные",
    "priv.body": "В Sumi Mahjong нет аккаунтов, рекламных SDK, аналитики и стороннего трекинга. Сохранения и настройки остаются на устройстве.",
    "cta.title": "Уже в App Store",
    "cta.body": "Sumi Mahjong Solitaire уже доступна для iPhone: стиль Ink Wash, открываемые темы и локальные сохранения.",
    "foot.tagline": "Плитки тушью без рекламы",
    "foot.copyright": "© 2026 Sumi Mahjong · Создано hooosberg",
    "nav.features": "Функции",
    "nav.screenshots": "Экраны",
    "nav.privacy": "Приватность",
    "nav.github": "GitHub",
    "hero.cta.coming": "Доступно в App Store",
    "hero.cta.github": "Смотреть на GitHub",
    "hero.meta.platform": "iPhone",
    "hero.meta.noads": "Без рекламы",
    "hero.meta.local": "На устройстве",
    "feat.eyebrow": "Функции",
    "feat.6.title": "Приватность по умолчанию",
    "feat.6.body": "Без регистрации, сервера и сторонних SDK для трекинга.",
    "lang.label": "Языки интерфейса",
    "priv.eyebrow": "Приватность",
    "priv.links": "Полный текст:",
    "priv.link.privacy": "Политика конфиденциальности",
    "priv.link.terms": "Условия использования",
    "foot.app": "Приложение",
    "foot.legal": "Правовые",
    "foot.links": "Ссылки",
    "foot.repo": "GitHub",
    "foot.feedback": "Обратная связь",
    "foot.contact": "Контакт",
    "hero.meta.ios": "iOS 17+",
    "dir": "ltr"
  },
  "zh-Hans": {
    "htmlLang": "zh-Hans",
    "page.title": "禅艺麻将 Sumi Mahjong — 水墨连连看 · 零广告",
    "hero.title.l1": "水墨连连看 · 零广告 · 纯单机",
    "hero.lede": "一款安静的 iPhone 水墨麻将连连看。手工调色牌面，零广告 SDK，无账号，无第三方追踪；离线可玩，一次解锁主题，规则保持不变。",
    "feat.title": "为一局干净的连连看而做",
    "feat.lede": "没有广告、没有订阅、没有账号、没有每日压力。打开棋盘，配对消除，随时离开。",
    "feat.1.title": "144 张手工调色水墨牌面",
    "feat.1.body": "完整麻将牌组，围绕水墨质感统一调色，不使用普通素材套壳。",
    "feat.2.title": "默认离线可玩",
    "feat.2.body": "无账号、无服务器依赖、无分析 SDK、无第三方追踪。",
    "feat.3.title": "经典两拐连线规则",
    "feat.3.body": "点击两张相同且可移除的牌；如果中间通路不超过两次转弯，就能消除。",
    "feat.4.title": "水墨免费，进阶主题一次解锁",
    "feat.4.body": "核心玩法免费完整。一个可选全部主题买断覆盖所有进阶视觉主题。",
    "feat.5.title": "一次买断，无订阅",
    "feat.5.body": "$2.99 作为非消耗型购买，一次解锁当前与未来所有进阶主题。",
    "priv.title": "游戏不收集你的数据",
    "priv.body": "禅艺麻将没有账号系统、没有广告 SDK、没有分析 SDK、没有第三方追踪。存档、设置、最佳时间与偏好都留在你的设备上。",
    "cta.title": "已上架 App Store",
    "cta.body": "Sumi Mahjong Solitaire 已经上架 iPhone，包含完整水墨玩法、可解锁主题与纯本地存档。",
    "foot.tagline": "水墨连连看 · 零广告 · 纯单机",
    "foot.copyright": "© 2026 Sumi Mahjong · 由 hooosberg 制作",
    "nav.features": "功能",
    "nav.screenshots": "截图",
    "nav.privacy": "隐私",
    "nav.github": "GitHub",
    "hero.cta.coming": "已上架 App Store",
    "hero.cta.github": "在 GitHub 上查看",
    "hero.meta.platform": "iPhone",
    "hero.meta.noads": "无广告",
    "hero.meta.local": "本地存储",
    "feat.eyebrow": "功能",
    "feat.6.title": "私密设计",
    "feat.6.body": "无注册、无服务器、无第三方追踪 SDK。",
    "lang.label": "支持的界面语言",
    "priv.eyebrow": "隐私",
    "priv.links": "完整版本：",
    "priv.link.privacy": "隐私政策",
    "priv.link.terms": "服务条款",
    "foot.app": "应用",
    "foot.legal": "法律",
    "foot.links": "链接",
    "foot.repo": "GitHub",
    "foot.feedback": "反馈与建议",
    "foot.contact": "联系",
    "hero.meta.ios": "iOS 17+",
    "dir": "ltr"
  },
  "zh-Hant": {
    "htmlLang": "zh-Hant",
    "page.title": "禪藝麻將 Sumi Mahjong — 水墨連連看 · 零廣告",
    "hero.title.l1": "水墨連連看 · 零廣告 · 純單機",
    "hero.lede": "一款安靜的 iPhone 水墨麻將連連看。手工調色牌面，零廣告 SDK，無帳號，無第三方追蹤；離線可玩，一次解鎖主題，規則保持不變。",
    "feat.title": "為一局乾淨的連連看而做",
    "feat.lede": "沒有廣告、沒有訂閱、沒有帳號、沒有每日壓力。打開棋盤，配對消除，隨時離開。",
    "feat.1.title": "144 張手工調色水墨牌面",
    "feat.1.body": "完整麻將牌組，圍繞水墨質感統一調色，不使用普通素材套殼。",
    "feat.2.title": "預設離線可玩",
    "feat.2.body": "無帳號、無伺服器依賴、無分析 SDK、無第三方追蹤。",
    "feat.3.title": "經典兩拐連線規則",
    "feat.3.body": "點擊兩張相同且可移除的牌；如果中間通路不超過兩次轉彎，就能消除。",
    "feat.4.title": "水墨免費，進階主題一次解鎖",
    "feat.4.body": "核心玩法免費完整。一個可選全部主題買斷覆蓋所有進階視覺主題。",
    "feat.5.title": "一次買斷，無訂閱",
    "feat.5.body": "$2.99 作為非消耗型購買，一次解鎖目前與未來所有進階主題。",
    "priv.title": "遊戲不收集你的資料",
    "priv.body": "禪藝麻將沒有帳號系統、沒有廣告 SDK、沒有分析 SDK、沒有第三方追蹤。存檔、設定、最佳時間與偏好都留在你的裝置上。",
    "cta.title": "已上架 App Store",
    "cta.body": "Sumi Mahjong Solitaire 已上架 iPhone，包含完整水墨玩法、可解鎖主題與純本地存檔。",
    "foot.tagline": "水墨連連看 · 零廣告 · 純單機",
    "foot.copyright": "© 2026 Sumi Mahjong · 由 hooosberg 製作",
    "nav.features": "功能",
    "nav.screenshots": "截圖",
    "nav.privacy": "隱私",
    "nav.github": "GitHub",
    "hero.cta.coming": "已上架 App Store",
    "hero.cta.github": "在 GitHub 上查看",
    "hero.meta.platform": "iPhone",
    "hero.meta.noads": "無廣告",
    "hero.meta.local": "本地儲存",
    "feat.eyebrow": "功能",
    "feat.6.title": "私密設計",
    "feat.6.body": "無註冊、無伺服器、無第三方追蹤 SDK。",
    "lang.label": "支援的介面語言",
    "priv.eyebrow": "隱私",
    "priv.links": "完整版本：",
    "priv.link.privacy": "隱私政策",
    "priv.link.terms": "服務條款",
    "foot.app": "應用",
    "foot.legal": "法律",
    "foot.links": "連結",
    "foot.repo": "GitHub",
    "foot.feedback": "回饋與建議",
    "foot.contact": "聯絡",
    "hero.meta.ios": "iOS 17+",
    "dir": "ltr"
  }
};
  const langDisplayNames = {
  "ar": "العربية",
  "de": "Deutsch",
  "en": "English",
  "es": "Español",
  "fr": "Français",
  "it": "Italiano",
  "ja": "日本語",
  "ko": "한국어",
  "pt-BR": "Português (Brasil)",
  "ru": "Русский",
  "zh-Hans": "简体中文",
  "zh-Hant": "繁體中文"
};

  function normalize(raw) {
    if (!raw) return '';
    const lower = String(raw).replace('_', '-').toLowerCase();
    if (lower.startsWith('zh')) {
      if (lower.includes('hant') || lower.includes('tw') || lower.includes('hk') || lower.includes('mo')) return 'zh-Hant';
      return 'zh-Hans';
    }
    if (lower === 'pt-br' || lower.startsWith('pt-br')) return 'pt-BR';
    if (lower.startsWith('pt')) return 'pt-BR';
    const base = lower.split('-')[0];
    const found = SUPPORTED.find(lang => lang.toLowerCase() === lower || lang.toLowerCase() === base);
    return found || '';
  }

  function detectLang() {
    const hash = normalize((location.hash || '').replace('#lang=', ''));
    if (hash && SUPPORTED.includes(hash)) return hash;
    try {
      const stored = normalize(localStorage.getItem(STORAGE_KEY));
      if (stored && SUPPORTED.includes(stored)) return stored;
    } catch (_) {}
    const navList = navigator.languages || [navigator.language || 'en'];
    for (const raw of navList) {
      const lang = normalize(raw);
      if (lang && SUPPORTED.includes(lang)) return lang;
    }
    return 'en';
  }

  function t(lang, key) {
    return (dict[lang] && dict[lang][key]) || dict.en[key] || dict['zh-Hans'][key] || key;
  }

  function applyLang(lang) {
    if (!SUPPORTED.includes(lang)) lang = 'en';
    document.documentElement.lang = dict[lang].htmlLang || lang;
    document.documentElement.dir = dict[lang].dir || 'ltr';
    document.title = t(lang, 'page.title');
    document.querySelectorAll('[data-i18n]').forEach(el => {
      el.textContent = t(lang, el.getAttribute('data-i18n'));
    });
    document.querySelectorAll('[data-i18n-html]').forEach(el => {
      el.innerHTML = t(lang, el.getAttribute('data-i18n-html'));
    });
    const triggerLabel = document.querySelector('[data-lang-current]');
    if (triggerLabel) triggerLabel.textContent = langDisplayNames[lang];
    document.querySelectorAll('[data-lang-pill]').forEach(el => {
      el.classList.toggle('active', el.getAttribute('data-lang-pill') === lang);
    });
    swapHeroPosters(lang);
    try { localStorage.setItem(STORAGE_KEY, lang); } catch (_) {}
  }

  function swapHeroPosters(lang) {
    const folder = SUPPORTED.includes(lang) ? lang : 'en';
    document.querySelectorAll('[data-poster-img]').forEach(img => {
      const slide = img.getAttribute('data-poster-img') || '';
      img.src = `./posters/${folder}/${slide}.webp`;
      img.onerror = () => {
        img.onerror = null;
        img.src = './icons/app-icon-rounded-512.png';
      };
    });
  }

  function buildLangSwitcher() {
    const host = document.querySelector('[data-lang-switcher]');
    if (!host) return;
    const trigger = document.createElement('button');
    trigger.className = 'lang-dropdown-trigger';
    trigger.setAttribute('aria-haspopup', 'true');
    trigger.setAttribute('aria-expanded', 'false');
    trigger.innerHTML = `
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <circle cx="12" cy="12" r="10"></circle>
        <line x1="2" y1="12" x2="22" y2="12"></line>
        <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path>
      </svg>
      <span data-lang-current>English</span>
      <span class="caret">▾</span>
    `;
    const menu = document.createElement('div');
    menu.className = 'lang-dropdown-menu';
    menu.setAttribute('role', 'menu');
    SUPPORTED.forEach(lang => {
      const item = document.createElement('button');
      item.className = 'lang-dropdown-item';
      item.setAttribute('data-lang-pill', lang);
      item.setAttribute('role', 'menuitem');
      item.textContent = langDisplayNames[lang];
      item.addEventListener('click', e => {
        e.stopPropagation();
        applyLang(lang);
        menu.classList.remove('open');
        trigger.setAttribute('aria-expanded', 'false');
      });
      menu.appendChild(item);
    });
    trigger.addEventListener('click', e => {
      e.stopPropagation();
      const open = menu.classList.toggle('open');
      trigger.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    document.addEventListener('click', e => {
      if (!host.contains(e.target)) {
        menu.classList.remove('open');
        trigger.setAttribute('aria-expanded', 'false');
      }
    });
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape') {
        menu.classList.remove('open');
        trigger.setAttribute('aria-expanded', 'false');
      }
    });
    host.appendChild(trigger);
    host.appendChild(menu);
  }

  function boot() {
    buildLangSwitcher();
    applyLang(detectLang());
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
