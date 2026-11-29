// Per-language differentiation config for all 20 XiaoMie Tools languages:
// - Distinct visual theme & accent palette
// - Distinct section layoutOrder (prevents doorway/duplicate template footprint)
// - Localized regional e-commerce playbook & platform case study
// - Fully localized SVG labels for the 4 Before/After visual comparison cards

export const LOCALE_PROFILES_20 = {
  "zh-CN": {
    theme: "cn-emerald", accent: "#059669",
    layoutOrder: ["features", "ba", "market", "compare", "pricing", "install", "faq"],
    marketTitle: "中国大陆与出海供应链实战专区",
    marketSub: "针对 1688 / 淘宝 / 拼多多货源直发海外独立站、Amazon、Shopee 的高频痛点定制。",
    platforms: ["1688 货源", "Amazon 欧美站", "TikTok Shop", "Shopify 独立站"],
    caseStudy: { title: "箱包卖家真实提效：30 秒净化 1688 长图与工厂水印", desc: "某义乌箱包团队将原带「义乌工厂直发」「XX商贸盗图必究」及中文厂牌视频的商品页，经网页插件一键净化后直接生成纯正英文故事与尺寸箱规表，上架审核零驳回。" },
    ba: {
      c1Title: "1. 带公司水印 / 店铺角标 → 自动去除", c1Desc: "自动识别图片角落的企业名称、店铺 Logo 与防盗水印，输出洁净可上架主图。",
      c1Before1: "XX商贸公司·盗图必究", c1Before2: "旗舰店专供", c1After: "✓ 洁净主图",
      c2Title: "2. 带产地 / 工厂直发水印 → 自动去除", c2Desc: "自动清除「义乌直发 / 工厂货源 / 产地大字」等水印，守护海外独立站品牌调性。",
      c2Before: "⚠ 义乌工厂直发 · 产地批发货源", c2After: "✓ 无产地杂标",
      c3Title: "3. 敏感词 & 品牌词 → 智能净化重写", c3Desc: "自动识别并剔除违禁极限词与第三方品牌词，结合产品参数重写合规独家故事。",
      c3Before1: "✕ 全网第一 / 医疗级效果", c3Before2: "✕ 某大牌同款 / 平替", c3BeforeSub: "极易触发平台下架/侵权",
      c3After1: "✓ 轻量防水 · 24H 长效保温", c3After2: "✓ 独家卖点 + 原创品牌故事", c3AfterSub: "合规安全 · 高转化表达",
      c4Title: "4. 公司介绍视频 / 中文视频 → 智能过滤", c4Desc: "自动过滤掉工厂企业宣传片、中文口播讲解视频，精准保留纯净产品演示视频。",
      c4V1: "✕ 工厂实力宣传片 (60s)", c4V2: "✕ 中文主播口播介绍", c4V3: "✓ 纯产品细节演示",
      c4After1: "✓ 仅留纯净产品演示视频", c4After2: "宣传片与中文讲解已自动过滤", c4AfterSub: "直接用于海外站 / 轮播视频"
    }
  },
  "zh-TW": {
    theme: "tw-azure", accent: "#0284c7",
    layoutOrder: ["ba", "features", "market", "pricing", "compare", "install", "faq"],
    marketTitle: "台灣與港澳跨境賣家實戰專區",
    marketSub: "專為蝦皮 Shopee、Momo、Pinkoi 與歐美獨立站賣家設計的素材淨化與賣點生成方案。",
    platforms: ["Shopee 蝦皮", "Momo 購物網", "Pinkoi 設計館", "Amazon / Shopify"],
    caseStudy: { title: "台灣選品賣家實測：去除簡體貨源浮水印與品牌字眼", desc: "自動清除貨源圖上的工廠浮水印與大陸廠商介紹影片，並改寫為地道繁體中文品牌故事，避免消費者混淆。" },
    ba: {
      c1Title: "1. 公司浮水印 / 店鋪角標 → 自動去除", c1Desc: "自動辨識圖片角落的企業名稱與防盜浮水印，輸出潔淨主圖。",
      c1Before1: "XX商貿公司·盜圖必究", c1Before2: "旗艦店專供", c1After: "✓ 潔淨主圖",
      c2Title: "2. 產地 / 工廠直發浮水印 → 自動去除", c2Desc: "清除產地批發大字與工廠標記，維持品牌獨立站一致性。",
      c2Before: "⚠ 工廠直發 · 產地批發貨源", c2After: "✓ 無產地雜標",
      c3Title: "3. 敏感詞 & 品牌詞 → 淨化重寫", c3Desc: "自動移除誇大違禁詞與第三方品牌字眼，撰寫專屬品牌故事。",
      c3Before1: "✕ 全網第一 / 醫療級效果", c3Before2: "✕ 某大牌同款 / 平替", c3BeforeSub: "高風險觸發平台下架",
      c3After1: "✓ 輕量防潑水 · 24H 保溫", c3After2: "✓ 獨家賣點 + 原創品牌故事", c3AfterSub: "合規安全 · 高轉換表達",
      c4Title: "4. 公司介紹影片 / 中文口播 → 智慧過濾", c4Desc: "自動過濾工廠宣傳片與口播介紹影片，僅保留純產品展示影片。",
      c4V1: "✕ 工廠實力宣傳片 (60s)", c4V2: "✕ 中文口播介紹影片", c4V3: "✓ 純產品細節展示",
      c4After1: "✓ 僅留純淨產品展示影片", c4After2: "宣傳片與口播影片已自動過濾", c4AfterSub: "可直接用於商品頁與短影音"
    }
  },
  "en": {
    theme: "en-indigo", accent: "#4f46e5",
    layoutOrder: ["market", "ba", "features", "compare", "pricing", "install", "faq"],
    marketTitle: "US, UK, AU & Global DTC Playbook",
    marketSub: "Built for Amazon US/UK, Shopify DTC stores, and TikTok Shop sellers avoiding IP strikes and messy supplier media.",
    platforms: ["Amazon US / UK", "Shopify DTC", "TikTok Shop", "Walmart / eBay"],
    caseStudy: { title: "DTC Brand Case: Zero Watermarks & Compliant Copy in 30s", desc: "A US home-goods seller stripped supplier corner logos, 'Factory Direct' stamps, and risky trademark words from 40 supplier pages—producing clean English brand stories ready for Shopify." },
    ba: {
      c1Title: "1. Company Watermarks & Corner Logos → Removed", c1Desc: "Detects and clears corporate stamps and store badges for clean hero images.",
      c1Before1: "ABC Trading Co. Ltd", c1Before2: "Official Store", c1After: "✓ Clean Hero",
      c2Title: "2. Origin & Factory Stamps → Removed", c2Desc: "Strips wholesale origin banners so visuals match premium DTC aesthetics.",
      c2Before: "⚠ Factory Direct · Origin Stamp", c2After: "✓ Brand-Ready",
      c3Title: "3. Sensitive & Brand Terms → Rewritten", c3Desc: "Replaces risky superlatives and third-party brands with compliant USPs & stories.",
      c3Before1: "✕ #1 Best / Medical Grade", c3Before2: "✕ Brand-X Dupe / Copy", c3BeforeSub: "High listing suspension risk",
      c3After1: "✓ Lightweight · 24H Insulated", c3After2: "✓ Unique USPs + Brand Story", c3AfterSub: "100% Compliant Copy",
      c4Title: "4. Intro & Chinese Voiceover Videos → Filtered", c4Desc: "Drops factory promo reels and Chinese-narrated clips, keeping pure product demos.",
      c4V1: "✕ Factory Intro Reel (60s)", c4V2: "✕ Chinese Voiceover Clip", c4V3: "✓ Pure Product Demo",
      c4After1: "✓ Clean Product Demo Kept", c4After2: "Intro & CN-audio clips filtered", c4AfterSub: "Ready for global listings"
    }
  },
  "ru": {
    theme: "ru-cobalt", accent: "#2563eb",
    layoutOrder: ["ba", "market", "features", "compare", "pricing", "install", "faq"],
    marketTitle: "Решения для Ozon, Wildberries и Яндекс Маркета",
    marketSub: "Учитывает строгие требования российских маркетплейсов к отсутствию водяных знаков, чужих брендов и китайских роликов.",
    platforms: ["Ozon", "Wildberries", "Яндекс Маркет", "Avito / Мегамаркет"],
    caseStudy: { title: "Кейс селлера на Ozon: очистка карточек от водяных знаков и иероглифов", desc: "Плагин автоматически удалил логотипы поставщиков, штампы фабрик и видео с китайской озвучкой, сформировав чистый русский текст без запрещённых слов." },
    ba: {
      c1Title: "1. Водяные знаки компаний → Удалены", c1Desc: "Убирает угловые логотипы поставщиков и чужие штампы магазина.",
      c1Before1: "ООО Торг · Копировать запрещено", c1Before2: "Флагман", c1After: "✓ Чистое фото",
      c2Title: "2. Штампы фабрик и происхождения → Удалены", c2Desc: "Удаляет надписи о прямых поставках с завода для премиального вида карточки.",
      c2Before: "⚠ Прямо с фабрики · Опт", c2After: "✓ Готово к бренду",
      c3Title: "3. Стоп-слова и чужие бренды → Заменены", c3Desc: "Исключает запрещённые фразы и бренды, создавая уникальную историю товара.",
      c3Before1: "✕ №1 в мире / Лечебный эффект", c3Before2: "✕ Аналог Brand-X", c3BeforeSub: "Риск блокировки на Ozon/WB",
      c3After1: "✓ Лёгкий · Держит тепло 24ч", c3After2: "✓ Уникальные УТП + история", c3AfterSub: "Безопасно для модерации",
      c4Title: "4. Видео о заводе и на китайском → Отфильтрованы", c4Desc: "Оставляет только чистые обзоры товара без промо-роликов фабрик.",
      c4V1: "✕ Промо-ролик завода (60с)", c4V2: "✕ Видео с китайской речью", c4V3: "✓ Чистый обзор товара",
      c4After1: "✓ Только обзор товара", c4After2: "Лишние видео удалены", c4AfterSub: "Готово для карточки WB/Ozon"
    }
  },
  "es": {
    theme: "es-amber", accent: "#d97706",
    layoutOrder: ["features", "market", "ba", "pricing", "compare", "install", "faq"],
    marketTitle: "Estrategia para Mercado Libre, Amazon ES y México",
    marketSub: "Optimizado para vendedores hispanohablantes que necesitan fichas limpias sin marcas ajenas ni textos prohibidos.",
    platforms: ["Mercado Libre", "Amazon ES / MX", "Shopee Latam", "Shopify"],
    caseStudy: { title: "Caso Mercado Libre: eliminación de sellos de fábrica y palabras restringidas", desc: "Un equipo de electrónica limpió 60 páginas de producto en minutos, generando historias originales en español neutro listas para publicar." },
    ba: {
      c1Title: "1. Marcas de agua de empresa → Eliminadas", c1Desc: "Detecta y borra logotipos de proveedores en las esquinas de las fotos.",
      c1Before1: "Comercial XX · Prohibido copiar", c1Before2: "Tienda Oficial", c1After: "✓ Foto Limpia",
      c2Title: "2. Sellos de origen y fábrica → Eliminados", c2Desc: "Quita textos mayoristas para proteger la imagen de tu marca propia.",
      c2Before: "⚠ Directo de fábrica · Origen", c2After: "✓ Lista para marca",
      c3Title: "3. Palabras sensibles y marcas → Reescritas", c3Desc: "Sustituye términos prohibidos por beneficios reales y una historia única.",
      c3Before1: "✕ #1 Mejor / Grado Médico", c3Before2: "✕ Clon de Marca-X", c3BeforeSub: "Alto riesgo de suspensión",
      c3After1: "✓ Ligero · Térmico 24H", c3After2: "✓ Diferenciales + Historia propia", c3AfterSub: "100% Seguro y Persuasivo",
      c4Title: "4. Videos de fábrica y en chino → Filtrados", c4Desc: "Descarta clips corporativos y deja solo demostraciones limpias del producto.",
      c4V1: "✕ Video corporativo (60s)", c4V2: "✕ Clip con voz en chino", c4V3: "✓ Demo pura del producto",
      c4After1: "✓ Solo demo del producto", c4After2: "Videos de fábrica filtrados", c4AfterSub: "Listo para tu tienda"
    }
  },
  "pt-BR": {
    theme: "br-teal", accent: "#0d9488",
    layoutOrder: ["market", "features", "ba", "compare", "pricing", "install", "faq"],
    marketTitle: "Estratégia para Mercado Livre, Shopee BR e Amazon BR",
    marketSub: "Focado em vendedores brasileiros que precisam limpar fotos de fornecedores e criar histórias exclusivas em português.",
    platforms: ["Mercado Livre", "Shopee Brasil", "Amazon BR", "Nuvemshop / Shopify"],
    caseStudy: { title: "Caso Shopee BR: remoção automática de vídeos em chinês e marcas de terceiros", desc: "Lojista de utilidades domésticas limpou marcas d'água e gerou descrições B2C envolventes sem risco de denúncia por propriedade intelectual." },
    ba: {
      c1Title: "1. Marca d'água de empresa → Removida", c1Desc: "Remove selos de lojas e logotipos de fornecedores automaticamente.",
      c1Before1: "Comercial XX · Proibido copiar", c1Before2: "Loja Oficial", c1After: "✓ Foto Limpa",
      c2Title: "2. Selos de origem / fábrica → Removidos", c2Desc: "Elimina avisos de atacado para manter o padrão visual da sua marca.",
      c2Before: "⚠ Direto da fábrica · Atacado", c2After: "✓ Padrão Marca",
      c3Title: "3. Termos sensíveis e marcas → Reescritos", c3Desc: "Substitui palavras proibidas por diferenciais reais e história exclusiva.",
      c3Before1: "✕ #1 Melhor / Uso Médico", c3Before2: "✕ Igual à Marca-X", c3BeforeSub: "Risco de bloqueio de anúncio",
      c3After1: "✓ Leve · Térmico 24H", c3After2: "✓ Diferenciais + História única", c3AfterSub: "100% Seguro para publicar",
      c4Title: "4. Vídeos de fábrica / em chinês → Filtrados", c4Desc: "Descarta vídeos institucionais e mantém apenas demonstrações do produto.",
      c4V1: "✕ Vídeo da fábrica (60s)", c4V2: "✕ Vídeo narrado em chinês", c4V3: "✓ Demo pura do produto",
      c4After1: "✓ Só demo do produto", c4After2: "Vídeos irrelevantes filtrados", c4AfterSub: "Pronto para anúncios"
    }
  },
  "pt-PT": {
    theme: "pt-slate", accent: "#0369a1",
    layoutOrder: ["ba", "market", "pricing", "features", "compare", "install", "faq"],
    marketTitle: "Estratégia para Amazon Europa, Worten e Shopify PT",
    marketSub: "Adaptado ao português europeu e às exigências de conformidade e propriedade intelectual da União Europeia.",
    platforms: ["Amazon ES / EU", "Worten Marketplace", "KuantoKusta", "Shopify Europa"],
    caseStudy: { title: "Caso União Europeia: fichas limpas sem marcas registadas de terceiros", desc: "Equipa em Lisboa converteu catálogos extensos em argumentos de venda seguros e alinhados com as normas europeias." },
    ba: {
      c1Title: "1. Marcas de água empresariais → Removidas", c1Desc: "Elimina selos e logótipos de fornecedores das imagens principais.",
      c1Before1: "Empresa XX · Cópia proibida", c1Before2: "Loja Oficial", c1After: "✓ Imagem Limpa",
      c2Title: "2. Selos de origem fabril → Removidos", c2Desc: "Retira faixas de venda por grosso para valorizar a sua marca própria.",
      c2Before: "⚠ Direto da fábrica · Origem", c2After: "✓ Pronto para marca",
      c3Title: "3. Termos sensíveis e marcas → Reescritos", c3Desc: "Remove alegações proibidas na UE e escreve uma história autoral.",
      c3Before1: "✕ #1 Melhor / Grau Médico", c3Before2: "✕ Tipo Marca-X", c3BeforeSub: "Risco de suspensão na UE",
      c3After1: "✓ Leve · Térmico 24H", c3After2: "✓ Argumentos + História única", c3AfterSub: "100% Conforme e Eficaz",
      c4Title: "4. Vídeos de fábrica e em chinês → Filtrados", c4Desc: "Filtra clipes promocionais e mantém apenas demonstrações puras do artigo.",
      c4V1: "✕ Vídeo institucional (60s)", c4V2: "✕ Clipe com voz chinesa", c4V3: "✓ Demo pura do artigo",
      c4After1: "✓ Só demo do artigo", c4After2: "Vídeos supérfluos filtrados", c4AfterSub: "Pronto para publicar"
    }
  },
  "de": {
    theme: "de-charcoal", accent: "#1d4ed8",
    layoutOrder: ["market", "compare", "ba", "features", "pricing", "install", "faq"],
    marketTitle: "DACH-Compliance für Amazon.de, Otto & Kaufland",
    marketSub: "Speziell für den strengen deutschen Markt: Abmahnrisiken durch fremde Markennamen, Heilaussagen und Wasserzeichen vermeiden.",
    platforms: ["Amazon.de", "OTTO Market", "Kaufland.de", "Shopify DACH"],
    caseStudy: { title: "Praxisbeispiel Deutschland: Abmahnsichere Produkttexte & saubere Medien", desc: "Automatische Entfernung fremder Markennamen, Ursprungsstempel und unzulässiger Werbeversprechen vor dem Export in den DACH-Shop." },
    ba: {
      c1Title: "1. Firmen-Wasserzeichen → Automatisch entfernt", c1Desc: "Erkennt und entfernt Lieferanten-Logos sowie störende Eckstempel.",
      c1Before1: "Firma XX · Kopierschutz", c1Before2: "Offiziell", c1After: "✓ Sauberes Bild",
      c2Title: "2. Herkunfts- & Fabrikstempel → Entfernt", c2Desc: "Entfernt Großhandels-Banner für ein stimmiges deutsches Markenbild.",
      c2Before: "⚠ Direkt ab Fabrik · Großhandel", c2After: "✓ Markenfertig",
      c3Title: "3. Verbotene Begriffe & Marken → Bereinigt", c3Desc: "Eliminiert abmahngefährdete Claims und fremde Marken, schreibt eigene Story.",
      c3Before1: "✕ Testsieger #1 / Medizinisch", c3Before2: "✕ Wie Marke-X", c3BeforeSub: "Hohes Abmahnrisiko in DE",
      c3After1: "✓ Leicht · 24h Isolierung", c3After2: "✓ Klare USPs + Markenstory", c3AfterSub: "Abmahnsicher & Konversionsstark",
      c4Title: "4. Firmen- & chinesische Videos → Gefiltert", c4Desc: "Filtert Fabrik-Imagefilme und chinesische Sprechervideos automatisch heraus.",
      c4V1: "✕ Fabrik-Imagefilm (60s)", c4V2: "✕ Chinesischer Sprecherclip", c4V3: "✓ Reine Produktdemo",
      c4After1: "✓ Nur Produktdemo behalten", c4After2: "Imagefilme automatisch gefiltert", c4AfterSub: "Direkt für Amazon.de nutzbar"
    }
  },
  "fr": {
    theme: "fr-violet", accent: "#7c3aed",
    layoutOrder: ["features", "ba", "compare", "market", "pricing", "install", "faq"],
    marketTitle: "Stratégie Amazon FR, Cdiscount & Shopify France",
    marketSub: "Conçu pour l'e-commerce francophone : fiches élégantes, sans filigranes ni termes interdits.",
    platforms: ["Amazon.fr", "Cdiscount", "Fnac / Darty", "Shopify FR"],
    caseStudy: { title: "Cas France : narration de marque et suppression des mentions grossistes", desc: "Une boutique parisienne a transformé 50 fiches fournisseurs en récits de marque soignés et visuels sans aucun logo tiers." },
    ba: {
      c1Title: "1. Filigranes d'entreprise → Supprimés", c1Desc: "Détecte et retire les logos fournisseurs et badges commerciaux.",
      c1Before1: "Société XX · Copie interdite", c1Before2: "Officiel", c1After: "✓ Visuel Propre",
      c2Title: "2. Mentions d'origine / usine → Supprimées", c2Desc: "Supprime les bandeaux grossistes pour préserver votre image de marque.",
      c2Before: "⚠ Direct Usine · Origine", c2After: "✓ Prêt pour marque",
      c3Title: "3. Mots sensibles & marques → Réécrits", c3Desc: "Remplace les termes à risque par des atouts uniques et une histoire originale.",
      c3Before1: "✕ N°1 Mondial / Qualité Médicale", c3Before2: "✕ Copie Marque-X", c3BeforeSub: "Risque élevé de blocage",
      c3After1: "✓ Léger · Isotherme 24H", c3After2: "✓ Atouts uniques + Histoire", c3AfterSub: "100% Conforme & Persuasif",
      c4Title: "4. Vidéos d'usine & en chinois → Filtrées", c4Desc: "Écarte les films d'entreprise et voix chinoises pour garder la démo produit.",
      c4V1: "✕ Film d'usine (60s)", c4V2: "✕ Vidéo audio chinois", c4V3: "✓ Démo produit pure",
      c4After1: "✓ Démo produit conservée", c4After2: "Clips inutiles filtrés", c4AfterSub: "Prêt pour votre boutique"
    }
  },
  "it": {
    theme: "it-rose", accent: "#e11d48",
    layoutOrder: ["ba", "features", "market", "compare", "pricing", "install", "faq"],
    marketTitle: "Strategia Amazon IT, eBay Italia & Shopify",
    marketSub: "Pensato per venditori italiani che puntano su estetica pulita, storytelling curato e zero rischi di marchio.",
    platforms: ["Amazon.it", "eBay Italia", "Subito / ManoMano", "Shopify IT"],
    caseStudy: { title: "Caso Italia: immagini pulite e storytelling sartoriale in pochi secondi", desc: "Rimozione automatica di timbri cinesi e parole a rischio, trasformando schede grezze in testi persuasivi in italiano naturale." },
    ba: {
      c1Title: "1. Filigrane aziendali → Rimosse", c1Desc: "Elimina loghi dei fornitori e badge negli angoli delle foto.",
      c1Before1: "Azienda XX · Vietato copiare", c1Before2: "Ufficiale", c1After: "✓ Foto Pulita",
      c2Title: "2. Timbri di origine / fabbrica → Rimossi", c2Desc: "Toglie scritte all'ingrosso per valorizzare il tuo brand.",
      c2Before: "⚠ Diretto da fabbrica · Origine", c2After: "✓ Pronto per brand",
      c3Title: "3. Parole sensibili e marchi → Riscritti", c3Desc: "Sostituisce termini vietati e brand terzi con una storia esclusiva.",
      c3Before1: "✕ Migliore #1 / Uso Medico", c3Before2: "✕ Simile a Marca-X", c3BeforeSub: "Alto rischio di sospensione",
      c3After1: "✓ Leggero · Termico 24H", c3After2: "✓ Punti di forza + Storia", c3AfterSub: "100% Sicuro e Coinvolgente",
      c4Title: "4. Video aziendali e in cinese → Filtrati", c4Desc: "Scarta video di fabbrica e audio in cinese lasciando solo la demo prodotto.",
      c4V1: "✕ Video fabbrica (60s)", c4V2: "✕ Clip con audio cinese", c4V3: "✓ Demo pura prodotto",
      c4After1: "✓ Solo demo prodotto", c4After2: "Video aziendali filtrati", c4AfterSub: "Pronto per lo store"
    }
  },
  "pl": {
    theme: "pl-crimson", accent: "#dc2626",
    layoutOrder: ["market", "ba", "compare", "features", "pricing", "install", "faq"],
    marketTitle: "Rozwiązania dla Allegro, Amazon PL i Erli",
    marketSub: "Dostosowane do wymogów Allegro dotyczących czystych miniatur bez napisów i znaków wodnych.",
    platforms: ["Allegro", "Amazon.pl", "Erli.pl", "Empik Marketplace"],
    caseStudy: { title: "Przykład Allegro: miniatury w 100% zgodne z regulaminem bez znaków wodnych", desc: "Wtyczka automatycznie oczyszcza zdjęcia ze znaków firmowych i filtruje chińskie filmy instruktażowe, generując czysty polski opis." },
    ba: {
      c1Title: "1. Znaki wodne firm → Usunięte", c1Desc: "Usuwa logotypy dostawców i etykiety z narożników zdjęć.",
      c1Before1: "Firma XX · Zakaz kopiowania", c1Before2: "Oficjalny", c1After: "✓ Czyste Zdjęcie",
      c2Title: "2. Napisy fabryczne i pochodzenia → Usunięte", c2Desc: "Eliminuje hurtowe napisy psujące miniaturę na Allegro.",
      c2Before: "⚠ Prosto z fabryki · Hurt", c2After: "✓ Zgodne z Allegro",
      c3Title: "3. Zakazane frazy i obce marki → Oczyszczone", c3Desc: "Zastępuje ryzykowne hasła unikalnymi zaletami i historią marki.",
      c3Before1: "✕ Nr 1 / Właściwości medyczne", c3Before2: "✕ Zamiennik Marki-X", c3BeforeSub: "Ryzyko blokady oferty",
      c3After1: "✓ Lekki · Termos 24H", c3After2: "✓ Unikalne zalety + Historia", c3AfterSub: "Bezpieczny opis PL",
      c4Title: "4. Filmy o firmie i po chińsku → Odfiltrowane", c4Desc: "Odrzuca filmy reklamowe fabryk i zostawia czystą prezentację produktu.",
      c4V1: "✕ Film o fabryce (60s)", c4V2: "✕ Klip z lektorem CN", c4V3: "✓ Czysty pokaz produktu",
      c4After1: "✓ Tylko pokaz produktu", c4After2: "Zbędne wideo odfiltrowane", c4AfterSub: "Gotowe do publikacji"
    }
  },
  "nl": {
    theme: "nl-orange", accent: "#ea580c",
    layoutOrder: ["features", "market", "ba", "pricing", "compare", "install", "faq"],
    marketTitle: "Strategie voor Bol.com, Amazon NL & Benelux",
    marketSub: "Voldoet aan de strenge beeldeisen en merkbescherming van Bol.com en Nederlandse webshops.",
    platforms: ["Bol.com", "Amazon.nl", "Shopify Benelux", "Blokker Connect"],
    caseStudy: { title: "Bol.com Case: binnen 30 seconden watermerkvrije beelden en unieke USPs", desc: "Verwijdert groothandel-stempels en Chinese fabrieksvideo's automatisch voor directe plaatsing op Bol.com." },
    ba: {
      c1Title: "1. Bedrijfswatermerken → Verwijderd", c1Desc: "Spoort leverancierslogo's op en maakt hoofdafbeeldingen brandschoon.",
      c1Before1: "Bedrijf XX · Niet kopiëren", c1Before2: "Officieel", c1After: "✓ Schone Foto",
      c2Title: "2. Fabrieks- & herkomststempels → Verwijderd", c2Desc: "Verwijdert groothandelslabels voor een sterke merkuitstraling.",
      c2Before: "⚠ Direct uit fabriek · Groothandel", c2After: "✓ Merkklaar",
      c3Title: "3. Gevoelige woorden & merken → Herschreven", c3Desc: "Vervangt risicovolle claims door unieke voordelen en een eigen verhaal.",
      c3Before1: "✕ #1 Beste / Medisch effect", c3Before2: "✕ Zoals Merk-X", c3BeforeSub: "Risico op schorsing",
      c3After1: "✓ Lichtgewicht · 24u Warm", c3After2: "✓ Unieke USPs + Merkverhaal", c3AfterSub: "100% Veilig & Overtuigend",
      c4Title: "4. Bedrijfs- & Chinese video's → Gefilterd", c4Desc: "Filtert fabriekspromo's weg en bewaart alleen zuivere productdemo's.",
      c4V1: "✕ Fabrieksvideo (60s)", c4V2: "✕ Chinese voice-over", c4V3: "✓ Zuivere productdemo",
      c4After1: "✓ Alleen productdemo bewaard", c4After2: "Promo's automatisch gefilterd", c4AfterSub: "Direct klaar voor Bol.com"
    }
  },
  "tr": {
    theme: "tr-red", accent: "#e11d48",
    layoutOrder: ["ba", "compare", "market", "features", "pricing", "install", "faq"],
    marketTitle: "Trendyol, Hepsiburada ve Amazon TR Çözümü",
    marketSub: "Türkiye pazar yerlerinin sıkı telif, filigran ve yasaklı kelime denetimleri için özel geliştirildi.",
    platforms: ["Trendyol", "Hepsiburada", "Amazon.com.tr", "N11 / Shopify"],
    caseStudy: { title: "Trendyol Başarısı: Çince video ve şirket filigranı olmadan temiz katalog", desc: "Satıcı, eklenti sayesinde yabancı marka isimlerini ve fabrika tanıtım videolarını saniyeler içinde temizleyerek Türkçe özgün hikaye üretti." },
    ba: {
      c1Title: "1. Şirket Filigranları → Otomatik Silindi", c1Desc: "Köşelerdeki tedarikçi logolarını ve mağaza damgalarını temizler.",
      c1Before1: "XX Ticaret · Kopyalanamaz", c1Before2: "Resmi Mağaza", c1After: "✓ Temiz Görsel",
      c2Title: "2. Üretim Yeri / Fabrika Damgası → Silindi", c2Desc: "Toptan üretim yazılarını kaldırarak kendi marka imajınızı korur.",
      c2Before: "⚠ Fabrikadan Doğrudan · Toptan", c2After: "✓ Markaya Hazır",
      c3Title: "3. Hassas Kelimeler & Markalar → Yeniden Yazıldı", c3Desc: "Yasaklı iddiaları ve rakip markaları temizleyip özgün hikaye yazar.",
      c3Before1: "✕ En İyi #1 / Tıbbi Etki", c3Before2: "✕ X-Marka Muadili", c3BeforeSub: "İlan kapatma riski yüksek",
      c3After1: "✓ Hafif · 24 Saat Sıcak", c3After2: "✓ Benzersiz Avantaj + Hikaye", c3AfterSub: "%100 Güvenli Türkçe Metin",
      c4Title: "4. Şirket & Çince Videolar → Filtrelendi", c4Desc: "Fabrika tanıtım filmlerini eler, yalnızca net ürün videolarını bırakır.",
      c4V1: "✕ Fabrika Tanıtım Filmi (60s)", c4V2: "✕ Çince Anlatımlı Klip", c4V3: "✓ Saf Ürün Demosu",
      c4After1: "✓ Sadece Ürün Demosu Kaldı", c4After2: "Gereksiz videolar filtrelendi", c4AfterSub: "Trendyol için hazır"
    }
  },
  "ar": {
    theme: "ar-gold", accent: "#0f766e",
    layoutOrder: ["market", "ba", "features", "pricing", "compare", "install", "faq"],
    marketTitle: "حلول أمازون السعودية والإمارات ونون (RTL)",
    marketSub: "مصمم خصيصاً لمتطلبات أسواق الخليج: إزالة العلامات الصينية والكلمات المحظورة وصياغة قصص عربية أصيلة.",
    platforms: ["Amazon SA & AE", "Noon نون", "سلة Salla", "زد Zid"],
    caseStudy: { title: "قصة نجاح في الخليج: تجهيز 35 منتجاً بدون علامات مائية أو فيديوهات مصانع", desc: "تمكّن متجر سعودي من تنظيف الصور من شعارات الموردين وحذف فيديوهات الترويج الصينية وإنتاج قصص بيعية عربية متوافقة خلال دقائق." },
    ba: {
      c1Title: "1. العلامات المائية للشركات ← إزالة تلقائية", c1Desc: "يزيل شعارات الموردين وعلامات الزوايا لإخراج صور نظيفة وجاهزة للعرض.",
      c1Before1: "شركة XX · ممنوع النسخ", c1Before2: "متجر رسمي", c1After: "✓ صورة نظيفة",
      c2Title: "2. أختام المنشأ والمصانع ← إزالة تلقائية", c2Desc: "يحذف عبارات الجملة والمصنع للحفاظ على هوية علامتك التجارية.",
      c2Before: "⚠ من المصنع مباشرة · جملة", c2After: "✓ جاهز للعلامة",
      c3Title: "3. الكلمات الحساسة والماركات ← إعادة صياغة", c3Desc: "يستبدل العبارات الممنوعة وأسماء الماركات بقصة فريدة ومزايا حقيقية.",
      c3Before1: "✕ الأفضل رقم 1 / علاج طبي", c3Before2: "✕ بديل ماركة X", c3BeforeSub: "خطر إيقاف الإعلان",
      c3After1: "✓ خفيف · حفظ حرارة 24 ساعة", c3After2: "✓ مزايا فريدة + قصة حصرية", c3AfterSub: "آمن 100% وعالي التحويل",
      c4Title: "4. فيديوهات المصانع والصينية ← تصفية ذكية", c4Desc: "يستبعد المقاطع التعريفية بالشركات ويبقي فقط فيديو عرض المنتج.",
      c4V1: "✕ فيلم تعريفي بالمصنع (60ث)", c4V2: "✕ فيديو بتعليق صيني", c4V3: "✓ عرض نقي للمنتج",
      c4After1: "✓ إبقاء فيديو المنتج فقط", c4After2: "تمت تصفية الفيديوهات الزائدة", c4AfterSub: "جاهز لأمازون ونون"
    }
  },
  "ja": {
    theme: "ja-indigo", accent: "#4338ca",
    layoutOrder: ["compare", "ba", "market", "features", "pricing", "install", "faq"],
    marketTitle: "楽天市場・Amazon JP・メルカリ向け高品質対策",
    marketSub: "日本の消費者が重視する正確な寸法・梱包仕様、そしてブランド毀損を防ぐクリーンな画像と自然な日本語ストーリーを両立。",
    platforms: ["Amazon.co.jp", "楽天市場", "Yahoo!ショッピング", "BASE / Shopify JP"],
    caseStudy: { title: "日本市場事例：中国語動画と工場透かしを自動除外し、自然な日本語ストーリーへ", desc: "仕入れ元ページの工場紹介動画や「産地直送」透かしを自動で取り除き、日本市場向けの丁寧な訴求文とサイズ表を30秒で生成。" },
    ba: {
      c1Title: "1. 企業透かし・店舗ロゴ → 自動除去", c1Desc: "画像隅の企業名や転載禁止ロゴを自動除去し、清潔な商品画像を出力。",
      c1Before1: "XX商事・無断転載禁止", c1Before2: "公式店舗", c1After: "✓ クリーン画像",
      c2Title: "2. 産地・工場直送スタンプ → 自動除去", c2Desc: "卸売・工場スタンプを取り除き、自社ブランドの世界観を守ります。",
      c2Before: "⚠ 工場直送・産地卸売", c2After: "✓ ブランド対応",
      c3Title: "3. 禁止表現・他社ブランド名 → 自動浄化", c3Desc: "薬機法・景表法リスクのある語句や他社ブランド名を除外し独自ストーリーを生成。",
      c3Before1: "✕ 業界No.1 / 医療レベル効果", c3Before2: "✕ ○○ブランド風", c3BeforeSub: "規約違反・出品停止リスク",
      c3After1: "✓ 軽量撥水・24時間保温", c3After2: "✓ 独自強み＋ブランド物語", c3AfterSub: "規約準拠・自然な日本語",
      c4Title: "4. 会社紹介動画・中国語音声 → 自動フィルタ", c4Desc: "工場PR動画や中国語ナレーション動画を除外し、純粋な商品デモ動画のみ残します。",
      c4V1: "✕ 工場PR動画 (60秒)", c4V2: "✕ 中国語解説クリップ", c4V3: "✓ 純粋な商品デモ",
      c4After1: "✓ 商品デモ動画のみ保持", c4After2: "不要な紹介動画を自動除外", c4AfterSub: "そのまま商品ページへ"
    }
  },
  "ko": {
    theme: "ko-sky", accent: "#0284c7",
    layoutOrder: ["features", "ba", "compare", "market", "pricing", "install", "faq"],
    marketTitle: "쿠팡 · 네이버 스마트스토어 셀러 최적화",
    marketSub: "상세페이지 내 중국어 워터마크, 금지어 및 공장 홍보 영상을 자동 제거하여 쿠팡·스마트스토어 심사 통과율을 높입니다.",
    platforms: ["쿠팡 (Coupang)", "네이버 스마트스토어", "11번가", "G마켓"],
    caseStudy: { title: "쿠팡 셀러 실전 사례: 브랜드명·금지어 자동 정화로 지재권 클레임 예방", desc: "소싱 페이지의 타사 브랜드명과 원산지 도장, 중국어 소개 영상을 자동 필터링하고 자연스러운 한국어 셀링포인트를 완성했습니다." },
    ba: {
      c1Title: "1. 기업 워터마크 / 상점 로고 → 자동 제거", c1Desc: "이미지 모서리의 도매상 로고와 도용 방지 문구를 깔끔하게 제거합니다.",
      c1Before1: "XX무역 · 무단복제 금지", c1Before2: "공식스토어", c1After: "✓ 깔끔한 대표이미지",
      c2Title: "2. 원산지 / 공장직송 스탬프 → 자동 제거", c2Desc: "도매·공장 직송 문구를 지워 자사 브랜드 톤앤매너를 유지합니다.",
      c2Before: "⚠ 공장 직발송 · 도매가", c2After: "✓ 브랜드 최적화",
      c3Title: "3. 민감어 & 타사 브랜드명 → 자동 정화", c3Desc: "과장 광고 금지어와 타사 상표를 제거하고 독자적인 스토리를 작성합니다.",
      c3Before1: "✕ 업계 1위 / 의학적 효능", c3Before2: "✕ 명품X 스타일", c3BeforeSub: "판매 정지 및 지재권 위험",
      c3After1: "✓ 초경량 방수 · 24시간 보온", c3After2: "✓ 핵심 소구점 + 브랜드 스토리", c3AfterSub: "규정 준수 · 높은 구매전환",
      c4Title: "4. 회사 소개 · 중국어 영상 → 자동 필터링", c4Desc: "공장 홍보 영상과 중국어 설명 클립을 걸러내고 순수 제품 시연 영상만 남깁니다.",
      c4V1: "✕ 공장 홍보 영상 (60초)", c4V2: "✕ 중국어 나레이션 영상", c4V3: "✓ 순수 제품 시연 영상",
      c4After1: "✓ 제품 시연 영상만 유지", c4After2: "불필요한 홍보 영상 필터링", c4AfterSub: "상세페이지 즉시 활용"
    }
  },
  "th": {
    theme: "th-purple", accent: "#9333ea",
    layoutOrder: ["ba", "market", "features", "pricing", "compare", "install", "faq"],
    marketTitle: "กลยุทธ์สำหรับ Shopee, Lazada และ TikTok Shop ไทย",
    marketSub: "ช่วยผู้ขายไทยลบลายน้ำจีน คำต้องห้าม และวิดีโอแนะนำโรงงาน พร้อมสร้างสตอรี่ภาษาไทยที่อ่านเป็นธรรมชาติ",
    platforms: ["Shopee Thailand", "Lazada TH", "TikTok Shop TH", "LINE Shopping"],
    caseStudy: { title: "เคสร้านค้าไทย: เปลี่ยนหน้าสินค้าจีนเป็นภาพคลีนและจุดขายภาษาไทยใน 30 วิ", desc: "คัดกรองวิดีโอพูดจีนและลบลายน้ำโรงงานอัตโนมัติ พร้อมเขียนเรื่องราวแบรนด์ภาษาไทยที่ดึงดูดลูกค้า" },
    ba: {
      c1Title: "1. ลายน้ำบริษัท / โลโก้ร้านค้า → ลบอัตโนมัติ", c1Desc: "ตรวจจับและลบลายน้ำมุมภาพของซัพพลายเออร์เพื่อภาพสินค้าที่สะอาดตา",
      c1Before1: "บริษัท XX · ห้ามคัดลอก", c1Before2: "ร้านค้าทางการ", c1After: "✓ ภาพสินค้าคลีน",
      c2Title: "2. ตราแหล่งผลิต / ส่งตรงจากโรงงาน → ลบอัตโนมัติ", c2Desc: "ลบข้อความราคาส่งหรือชื่อโรงงานเพื่อให้เหมาะกับภาพลักษณ์แบรนด์ของคุณ",
      c2Before: "⚠ ส่งตรงจากโรงงาน · ราคาส่ง", c2After: "✓ พร้อมสร้างแบรนด์",
      c3Title: "3. คำต้องห้าม & ชื่อแบรนด์อื่น → แก้ไขปลอดภัย", c3Desc: "ล้างคำโฆษณาเกินจริงและชื่อแบรนด์อื่น พร้อมเขียนเรื่องราวสินค้าใหม่",
      c3Before1: "✕ อันดับ 1 / รักษาโรคได้", c3Before2: "✕ เกรดเทียบแบรนด์ X", c3BeforeSub: "เสี่ยงโดนระงับสินค้า",
      c3After1: "✓ น้ำหนักเบา · เก็บอุณหภูมิ 24 ชม.", c3After2: "✓ จุดเด่นเฉพาะ + สตอรี่แบรนด์", c3AfterSub: "ปลอดภัย 100% ปิดการขายง่าย",
      c4Title: "4. วิดีโอแนะนำบริษัท / พูดจีน → กรองออก", c4Desc: "คัดวิดีโอโปรโมทโรงงานและคลิปบรรยายภาษาจีนออก เหลือเฉพาะคลิปสาธิตสินค้า",
      c4V1: "✕ วิดีโอแนะนำโรงงาน (60วิ)", c4V2: "✕ คลิปบรรยายภาษาจีน", c4V3: "✓ คลิปสาธิตสินค้าล้วน",
      c4After1: "✓ เก็บเฉพาะคลิปสาธิตสินค้า", c4After2: "กรองวิดีโอไม่เกี่ยวข้องออกแล้ว", c4AfterSub: "ใช้ลงร้านค้าได้ทันที"
    }
  },
  "vi": {
    theme: "vi-emerald", accent: "#059669",
    layoutOrder: ["market", "features", "ba", "pricing", "compare", "install", "faq"],
    marketTitle: "Tối ưu cho Shopee, TikTok Shop & Lazada Việt Nam",
    marketSub: "Loại bỏ logo xưởng Trung Quốc, từ khóa nhạy cảm và video nói tiếng Trung để đăng bán mượt mà tại Việt Nam.",
    platforms: ["Shopee VN", "TikTok Shop VN", "Lazada VN", "Tiki / Haravan"],
    caseStudy: { title: "Thực tế nhà bán hàng VN: sạch watermark & video tiếng Trung trong 30 giây", desc: "Tiện ích trình duyệt tự động lọc bỏ video giới thiệu nhà máy, xóa dấu bản quyền và viết câu chuyện sản phẩm thuần Việt." },
    ba: {
      c1Title: "1. Watermark công ty / logo shop → Tự động xóa", c1Desc: "Nhận diện và loại bỏ logo nhà cung cấp ở góc ảnh để có ảnh bìa sạch đẹp.",
      c1Before1: "Công ty XX · Cấm sao chép", c1Before2: "Shop Chính Hãng", c1After: "✓ Ảnh Sạch Đẹp",
      c2Title: "2. Tem nguồn gốc / giá sỉ xưởng → Tự động xóa", c2Desc: "Xóa chữ giao thẳng từ xưởng để bảo vệ hình ảnh thương hiệu riêng.",
      c2Before: "⚠ Giao từ xưởng · Nguồn sỉ", c2After: "✓ Chuẩn Thương Hiệu",
      c3Title: "3. Từ nhạy cảm & tên thương hiệu → Viết lại chuẩn", c3Desc: "Loại bỏ từ cấm và tên hãng thứ ba, tạo điểm bán hàng và câu chuyện độc quyền.",
      c3Before1: "✕ Số 1 / Trị bệnh y tế", c3Before2: "✕ Hàng giống Hãng-X", c3BeforeSub: "Nguy cơ khóa sản phẩm cao",
      c3After1: "✓ Siêu nhẹ · Giữ nhiệt 24H", c3After2: "✓ Điểm mạnh + Câu chuyện riêng", c3AfterSub: "An toàn 100% · Chốt đơn cao",
      c4Title: "4. Video giới thiệu xưởng / tiếng Trung → Lọc bỏ", c4Desc: "Tự động loại bỏ clip quảng cáo nhà máy, chỉ giữ lại video quay chi tiết sản phẩm.",
      c4V1: "✕ Video giới thiệu xưởng (60s)", c4V2: "✕ Clip thuyết minh tiếng Trung", c4V3: "✓ Video demo sản phẩm thuần",
      c4After1: "✓ Chỉ giữ video demo sản phẩm", c4After2: "Đã lọc video thừa tự động", c4AfterSub: "Đăng ngay lên Shopee/TikTok"
    }
  },
  "id": {
    theme: "id-teal", accent: "#0f766e",
    layoutOrder: ["ba", "features", "compare", "market", "pricing", "install", "faq"],
    marketTitle: "Strategi Shopee, Tokopedia & TikTok Shop Indonesia",
    marketSub: "Dirancang untuk seller Indonesia: hapus watermark pabrik, filter video berbahasa Mandarin, dan buat cerita produk bahasa Indonesia.",
    platforms: ["Shopee ID", "Tokopedia", "TikTok Shop ID", "Lazada ID"],
    caseStudy: { title: "Studi Kasus Seller Jakarta: Bebas Watermark & Klaim Merek dalam 30 Detik", desc: "Ekstensi otomatis membuang video profil pabrik dan menyusun narasi keunggulan produk berbahasa Indonesia yang aman dari pelanggaran." },
    ba: {
      c1Title: "1. Watermark Perusahaan / Logo Toko → Dihapus", c1Desc: "Menghapus stempel dan logo pemasok di sudut foto agar tampilan bersih.",
      c1Before1: "PT XX · Dilarang Salin", c1Before2: "Toko Resmi", c1After: "✓ Foto Bersih",
      c2Title: "2. Stempel Asal / Pabrik → Dihapus", c2Desc: "Menghilangkan tulisan grosir pabrik demi menjaga citra merek Anda.",
      c2Before: "⚠ Langsung Pabrik · Grosir", c2After: "✓ Siap Branding",
      c3Title: "3. Kata Sensitif & Merek Lain → Ditulis Ulang", c3Desc: "Menghapus kata terlarang dan merek pihak ketiga lalu membuat cerita unik.",
      c3Before1: "✕ Terbaik #1 / Efek Medis", c3Before2: "✕ Mirip Merek-X", c3BeforeSub: "Berisiko kena blokir produk",
      c3After1: "✓ Ringan · Tahan Panas 24J", c3After2: "✓ USP Unik + Cerita Merek", c3AfterSub: "100% Aman & Persuasif",
      c4Title: "4. Video Pabrik & Bahasa Mandarin → Difilter", c4Desc: "Membuang video profil pabrik dan audio Mandarin, menyisakan demo produk murni.",
      c4V1: "✕ Video Profil Pabrik (60d)", c4V2: "✕ Klip Suara Mandarin", c4V3: "✓ Demo Produk Murni",
      c4After1: "✓ Hanya Demo Produk", c4After2: "Video tak relevan difilter", c4AfterSub: "Siap unggah ke marketplace"
    }
  },
  "ms": {
    theme: "ms-blue", accent: "#1d4ed8",
    layoutOrder: ["features", "ba", "market", "pricing", "compare", "install", "faq"],
    marketTitle: "Strategi Shopee MY, Lazada MY & TikTok Shop",
    marketSub: "Membantu penjual Malaysia membuang tera air pembekal, menapis video bahasa Cina dan membina cerita produk Bahasa Melayu tulen.",
    platforms: ["Shopee Malaysia", "Lazada MY", "TikTok Shop MY", "PG Mall"],
    caseStudy: { title: "Kes Penjual KL: Kandungan Bersih & Bebas Jenama Luar dalam 30 Saat", desc: "Sambungan pelayar menapis klip kilang secara automatik dan menulis kelebihan produk Bahasa Melayu yang sedia dimuat naik." },
    ba: {
      c1Title: "1. Tera Air Syarikat / Logo Kedai → Dibuang", c1Desc: "Mengesan dan memadam logo pembekal pada sudut gambar secara automatik.",
      c1Before1: "Syarikat XX · Dilarang Salin", c1Before2: "Kedai Rasmi", c1After: "✓ Gambar Bersih",
      c2Title: "2. Cop Asal / Terus Dari Kilang → Dibuang", c2Desc: "Membuang label borong kilang untuk mengekalkan imej jenama anda.",
      c2Before: "⚠ Terus Kilang · Harga Borong", c2After: "✓ Sedia Jenama",
      c3Title: "3. Kata Sensitif & Jenama Luar → Ditulis Semula", c3Desc: "Menyingkirkan istilah larangan dan jenama lain serta menulis cerita eksklusif.",
      c3Before1: "✕ Terbaik #1 / Kesan Perubatan", c3Before2: "✕ Sama Jenama-X", c3BeforeSub: "Risiko tinggi sekatan penyenaraian",
      c3After1: "✓ Ringan · Tahan Suhu 24J", c3After2: "✓ Kelebihan Unik + Cerita", c3AfterSub: "100% Patuh & Meyakinkan",
      c4Title: "4. Video Kilang & Bahasa Cina → Ditapis", c4Desc: "Menapis klip korporat dan suara Cina, hanya mengekalkan video demo produk.",
      c4V1: "✕ Video Korporat Kilang (60s)", c4V2: "✕ Klip Suara Cina", c4V3: "✓ Demo Produk Tulen",
      c4After1: "✓ Hanya Demo Produk", c4After2: "Video tidak berkaitan ditapis", c4AfterSub: "Sedia untuk Shopee & TikTok"
    }
  }
};
