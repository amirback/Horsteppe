import type { Lang } from "./i18n";

/**
 * Портфолио: работы из папки «Horsteppe - Video Portfolio» на Google Drive.
 * Ролики пережаты до 720p и лежат в public/portfolio. Казахский — машинный
 * перевод со сверкой смысла, нужна вычитка носителем (docs/STATUS.md).
 */
export type Tier = "premium" | "medium" | "budget";

type Work = {
  slug: string;
  tier: Tier;
  sec: number;
  format: string;
  sound: boolean;
  vertical: boolean;
  /** Видео 3:4 показывается в вертикальной сетке целиком, с полями. */
  contain?: boolean;
};

export const WORKS: Work[] = [
  { slug: "commercial", tier: "premium", sec: 30, format: "9:16", sound: true, vertical: true },
  { slug: "books-nurtaro", tier: "premium", sec: 42, format: "9:16", sound: true, vertical: true },
  { slug: "easyspeak", tier: "premium", sec: 13, format: "9:16", sound: true, vertical: true },
  { slug: "onda", tier: "premium", sec: 13, format: "9:16", sound: true, vertical: true },
  { slug: "promo", tier: "premium", sec: 15, format: "9:16", sound: true, vertical: true },
  { slug: "alesha", tier: "premium", sec: 15, format: "9:16", sound: true, vertical: true },
  { slug: "lipsync-duo", tier: "medium", sec: 15, format: "3:4", sound: true, vertical: true, contain: true },
  { slug: "cartoon", tier: "premium", sec: 14, format: "16:9", sound: false, vertical: false },
  { slug: "magic-world", tier: "medium", sec: 10, format: "16:9", sound: false, vertical: false },
  { slug: "boiage", tier: "budget", sec: 7, format: "16:9", sound: true, vertical: false },
  { slug: "gaba-serum", tier: "budget", sec: 5, format: "16:9", sound: true, vertical: false },
];

export type PortfolioDict = {
  nav: string;
  title: string;
  eyebrow: string;
  h1: string;
  lead: string;
  slate: string[];
  aboutEyebrow: string;
  aboutTitle: string;
  about: string[];
  facts: [string, string][];
  kindsEyebrow: string;
  kindsTitle: string;
  examples: string;
  kinds: { title: string; text: string; ex: string[] }[];
  worksEyebrow: string;
  worksTitle: string;
  all: string;
  tiers: Record<Tier, string>;
  vertical: string;
  horizontal: string;
  sec: string;
  withSound: string;
  noSound: string;
  works: Record<string, [string, string]>;
  tiersEyebrow: string;
  tiersTitle: string;
  tierText: Record<Tier, [string, string]>;
  note: string;
  stepsEyebrow: string;
  stepsTitle: string;
  steps: [string, string][];
  contactEyebrow: string;
  contactTitle: string;
  copy: string;
  copied: string;
  selected: string;
  cta: string;
};

const ru: PortfolioDict = {
  nav: "Портфолио",
  title: "Портфолио",
  eyebrow: "Портфолио · ИИ-видео",
  h1: "Ролики для бизнеса, сделанные с ИИ",
  lead: "Horsteppe пишет сценарий, генерирует видео на моделях Kling, Seedance и Wan, озвучивает и монтирует готовый ролик. Ниже — наши работы: реклама товаров, промо приложений, ведущие и говорящие персонажи, анимация.",
  slate: ["11 работ", "9:16 · 16:9 · 1:1 · 4:5", "русский · казахский · английский"],
  aboutEyebrow: "Кто мы",
  aboutTitle: "Команда из Казахстана, которая делает видео без съёмок",
  about: [
    "Horsteppe — участник акселератора Startup Orda 2. Мы делаем короткие ролики для брендов, приложений и малого бизнеса: от идеи и сценария до готового MP4.",
    "Под каждый кадр берём подходящую модель. Сложные кадры с людьми и движением — Kling 4.0 и Seedance 2.5, простые сцены — модели дешевле. Так ролик выходит качественным и не дороже, чем нужно.",
  ],
  facts: [
    ["Сценарий", "пишет ИИ-режиссёр по вашей идее или фото товара"],
    ["Видео", "Kling 4.0, Seedance 2.5, Kling 3.0, Wan 3.0"],
    ["Звук", "закадровый голос на русском, казахском и английском"],
    ["Результат", "смонтированный MP4 с субтитрами, 1080p"],
  ],
  kindsEyebrow: "Что можно сделать",
  kindsTitle: "Шесть видов роликов",
  examples: "Примеры:",
  kinds: [
    { title: "Реклама товара", text: "Кофе, косметика, парфюм: товар в кадре, атмосфера и логотип в финале.", ex: ["boiage", "gaba-serum", "commercial"] },
    { title: "Ролик с ведущим", text: "Ведущая рассказывает о товаре на камеру, как блогер, и показывает его в деле.", ex: ["books-nurtaro"] },
    { title: "Промо приложения", text: "Экран приложения, герой, которому оно помогает, и призыв попробовать.", ex: ["easyspeak", "onda"] },
    { title: "Говорящий персонаж", text: "Персонаж или пара героев произносят ваш текст, губы двигаются в такт речи.", ex: ["alesha", "lipsync-duo"] },
    { title: "Анимация", text: "2D в стиле аниме или 3D-персонаж, как в мультфильме.", ex: ["cartoon", "onda"] },
    { title: "Кино и фэнтези", text: "Имиджевые сцены, которые дорого или невозможно снять камерой.", ex: ["magic-world", "promo"] },
  ],
  worksEyebrow: "Работы",
  worksTitle: "Смотрите со звуком",
  all: "Все",
  tiers: { premium: "Премиум", medium: "Медиум", budget: "Бюджет" },
  vertical: "Вертикальные · для Reels, TikTok и Shorts",
  horizontal: "Горизонтальные · для YouTube и сайта",
  sec: "с",
  withSound: "со звуком",
  noSound: "без звука",
  works: {
    commercial: ["Horsteppe — имиджевый ролик", "Усталость от рутины, флакон в золотых брызгах, пентхаус на закате и логотип в финале."],
    "books-nurtaro": ["Детские книги nurtaro", "Ведущая рассказывает о книжках для малышей и показывает их в деле."],
    easyspeak: ["EasySpeak.kz", "Реклама онлайн-обучения: от уставшей студентки до приложения с барсом-маскотом."],
    onda: ["Onda", "Промо танцевальной игры: QR-код на телевизоре, трекинг движений и 3D-героиня."],
    promo: ["Промо-ролик", "Герой за компьютером, коридор экранов и сцена внутри стеклянного флакона."],
    alesha: ["Алёша", "Сказочный богатырь говорит текст на камеру."],
    "lipsync-duo": ["Диалог на набережной", "Два героя разговаривают на фоне небоскрёбов, речь совпадает с движением губ."],
    cartoon: ["Мультфильм", "2D-экшен в стиле аниме: героиня в маске против монстра в переулке с граффити."],
    "magic-world": ["Волшебный мир", "Белый конь мчится по пустыне из гигантских кристаллов, над ним летит радужный дракон."],
    boiage: ["Кофейня Boiage", "Фирменный стакан в парке на закате и бариста за стойкой."],
    "gaba-serum": ["GABA Serum", "Сыворотка для проблемной кожи: до, продукт, текстура, после."],
  },
  tiersEyebrow: "Уровни качества",
  tiersTitle: "Бюджет, Медиум и Премиум",
  tierText: {
    budget: ["Короткие ролики и простые сцены: товар, интерьер, природа.", "Wan 3.0, Kling 3.0 Standard"],
    medium: ["Регулярный контент: сильные модели на важных кадрах, простые сцены — дешевле.", "Kling 3.0 Pro, Seedance 2.0, Wan 3.0"],
    premium: ["Реклама и ключевые ролики: люди, движение, детали.", "Kling 4.0 и Seedance 2.5 на сложных кадрах"],
  },
  note: "Цены — в коммерческом предложении, напишите нам. Любой ролик можно сделать в формате 9:16, 16:9, 1:1 или 4:5, длиной 15, 30 или 60 секунд.",
  stepsEyebrow: "Как заказать",
  stepsTitle: "Три шага до готового ролика",
  steps: [
    ["Опишите идею", "Одной-двумя фразами или фото товара."],
    ["Выберите уровень и длину", "Бюджет, Медиум или Премиум; 15, 30 или 60 секунд."],
    ["Получите ролик", "Сценарий, озвучка, субтитры и монтаж — готовый MP4."],
  ],
  contactEyebrow: "Контакты",
  contactTitle: "Расскажите, какой ролик нужен",
  copy: "Скопировать почту",
  copied: "Скопировано",
  selected: "Выделено — скопируйте",
  cta: "Создать ролик",
};

const kk: PortfolioDict = {
  nav: "Портфолио",
  title: "Портфолио",
  eyebrow: "Портфолио · ЖИ-бейне",
  h1: "Бизнеске арналған, ЖИ көмегімен жасалған роликтер",
  lead: "Horsteppe сценарий жазады, Kling, Seedance және Wan модельдерінде бейне жасайды, дыбыстайды және дайын роликті монтаждайды. Төменде — біздің жұмыстарымыз: тауар жарнамасы, қосымшалар промосы, жүргізушілер мен сөйлейтін кейіпкерлер, анимация.",
  slate: ["11 жұмыс", "9:16 · 16:9 · 1:1 · 4:5", "орыс · қазақ · ағылшын"],
  aboutEyebrow: "Біз кімбіз",
  aboutTitle: "Түсірілімсіз бейне жасайтын қазақстандық команда",
  about: [
    "Horsteppe — Startup Orda 2 акселераторының қатысушысы. Біз брендтерге, қосымшаларға және шағын бизнеске арналған қысқа роликтер жасаймыз: идея мен сценарийден дайын MP4-ке дейін.",
    "Әр кадрға лайық модельді таңдаймыз. Адамдар мен қозғалысы бар күрделі кадрлар — Kling 4.0 және Seedance 2.5, қарапайым көріністер — арзанырақ модельдер. Осылайша ролик сапалы әрі қажетінен қымбат емес болады.",
  ],
  facts: [
    ["Сценарий", "ЖИ-режиссёр сіздің идеяңыз немесе тауар фотосы бойынша жазады"],
    ["Бейне", "Kling 4.0, Seedance 2.5, Kling 3.0, Wan 3.0"],
    ["Дыбыс", "орыс, қазақ және ағылшын тілдеріндегі дикторлық мәтін"],
    ["Нәтиже", "субтитрлері бар монтажланған MP4, 1080p"],
  ],
  kindsEyebrow: "Не жасауға болады",
  kindsTitle: "Роликтердің алты түрі",
  examples: "Мысалдар:",
  kinds: [
    { title: "Тауар жарнамасы", text: "Кофе, косметика, парфюм: кадрдағы тауар, атмосфера және соңында логотип.", ex: ["boiage", "gaba-serum", "commercial"] },
    { title: "Жүргізушісі бар ролик", text: "Жүргізуші тауар туралы блогер сияқты камераға айтып, оны іс жүзінде көрсетеді.", ex: ["books-nurtaro"] },
    { title: "Қосымша промосы", text: "Қосымша экраны, ол көмектесетін кейіпкер және байқап көруге шақыру.", ex: ["easyspeak", "onda"] },
    { title: "Сөйлейтін кейіпкер", text: "Кейіпкер немесе екі кейіпкер сіздің мәтініңізді айтады, ерін сөзге сай қозғалады.", ex: ["alesha", "lipsync-duo"] },
    { title: "Анимация", text: "Аниме стиліндегі 2D немесе мультфильмдегідей 3D-кейіпкер.", ex: ["cartoon", "onda"] },
    { title: "Кино және фэнтези", text: "Камерамен түсіру қымбат немесе мүмкін емес имидждік көріністер.", ex: ["magic-world", "promo"] },
  ],
  worksEyebrow: "Жұмыстар",
  worksTitle: "Дыбысымен көріңіз",
  all: "Барлығы",
  tiers: { premium: "Премиум", medium: "Медиум", budget: "Бюджет" },
  vertical: "Тік · Reels, TikTok және Shorts үшін",
  horizontal: "Көлденең · YouTube және сайт үшін",
  sec: "с",
  withSound: "дыбысымен",
  noSound: "дыбыссыз",
  works: {
    commercial: ["Horsteppe — имидждік ролик", "Күнделікті шаршау, алтын шашыраған флакон, күн батқандағы пентхаус және соңында логотип."],
    "books-nurtaro": ["nurtaro балалар кітаптары", "Жүргізуші сәбилерге арналған кітаптар туралы айтып, оларды іс жүзінде көрсетеді."],
    easyspeak: ["EasySpeak.kz", "Онлайн оқу жарнамасы: шаршаған студенттен барыс-маскоты бар қосымшаға дейін."],
    onda: ["Onda", "Би ойынының промосы: теледидардағы QR-код, қозғалысты бақылау және 3D-кейіпкер."],
    promo: ["Промо-ролик", "Компьютер алдындағы кейіпкер, экрандар дәлізі және шыны флакон ішіндегі көрініс."],
    alesha: ["Алёша", "Ертегі батыры камераға мәтін айтады."],
    "lipsync-duo": ["Жағалаудағы диалог", "Екі кейіпкер зәулім үйлер аясында сөйлеседі, сөз ерін қозғалысымен сәйкес келеді."],
    cartoon: ["Мультфильм", "Аниме стиліндегі 2D-экшн: маска киген кейіпкер граффитиі бар көшеде құбыжыққа қарсы."],
    "magic-world": ["Сиқырлы әлем", "Ақ ат алып кристалдар шөлінде шауып келеді, үстінде кемпірқосақ айдаһар ұшады."],
    boiage: ["Boiage кофеханасы", "Күн батқандағы саябақтағы брендтік стақан және сөре артындағы бариста."],
    "gaba-serum": ["GABA Serum", "Проблемалы теріге арналған сарысу: дейін, өнім, текстура, кейін."],
  },
  tiersEyebrow: "Сапа деңгейлері",
  tiersTitle: "Бюджет, Медиум және Премиум",
  tierText: {
    budget: ["Қысқа роликтер мен қарапайым көріністер: тауар, интерьер, табиғат.", "Wan 3.0, Kling 3.0 Standard"],
    medium: ["Тұрақты контент: маңызды кадрларда күшті модельдер, қарапайым көріністер — арзанырақ.", "Kling 3.0 Pro, Seedance 2.0, Wan 3.0"],
    premium: ["Жарнама және негізгі роликтер: адамдар, қозғалыс, бөлшектер.", "күрделі кадрларда Kling 4.0 және Seedance 2.5"],
  },
  note: "Бағалар — коммерциялық ұсыныста, бізге жазыңыз. Кез келген роликті 9:16, 16:9, 1:1 немесе 4:5 форматында, 15, 30 немесе 60 секунд ұзақтықта жасауға болады.",
  stepsEyebrow: "Қалай тапсырыс беру",
  stepsTitle: "Дайын роликке дейін үш қадам",
  steps: [
    ["Идеяны сипаттаңыз", "Бір-екі сөйлеммен немесе тауар фотосымен."],
    ["Деңгей мен ұзақтықты таңдаңыз", "Бюджет, Медиум немесе Премиум; 15, 30 немесе 60 секунд."],
    ["Роликті алыңыз", "Сценарий, дыбыстау, субтитрлер және монтаж — дайын MP4."],
  ],
  contactEyebrow: "Байланыс",
  contactTitle: "Қандай ролик керек екенін айтыңыз",
  copy: "Поштаны көшіру",
  copied: "Көшірілді",
  selected: "Белгіленді — көшіріңіз",
  cta: "Ролик жасау",
};

const en: PortfolioDict = {
  nav: "Portfolio",
  title: "Portfolio",
  eyebrow: "Portfolio · AI video",
  h1: "Videos for business, made with AI",
  lead: "Horsteppe writes the script, generates video with Kling, Seedance and Wan, adds the voice-over and edits the finished video. Below is our work: product ads, app promos, presenters and talking characters, animation.",
  slate: ["11 works", "9:16 · 16:9 · 1:1 · 4:5", "Russian · Kazakh · English"],
  aboutEyebrow: "About us",
  aboutTitle: "A team from Kazakhstan making video without a film shoot",
  about: [
    "Horsteppe is part of the Startup Orda 2 accelerator. We make short videos for brands, apps and small businesses, from the idea and script to a finished MP4.",
    "We pick the right model for each shot. Complex shots with people and motion go to Kling 4.0 and Seedance 2.5, simple scenes to cheaper models. The video comes out high quality and costs no more than it should.",
  ],
  facts: [
    ["Script", "written by an AI director from your idea or product photo"],
    ["Video", "Kling 4.0, Seedance 2.5, Kling 3.0, Wan 3.0"],
    ["Sound", "voice-over in Russian, Kazakh and English"],
    ["Result", "an edited MP4 with subtitles, 1080p"],
  ],
  kindsEyebrow: "What we make",
  kindsTitle: "Six kinds of video",
  examples: "Examples:",
  kinds: [
    { title: "Product ads", text: "Coffee, cosmetics, perfume: the product on screen, the mood, and your logo at the end.", ex: ["boiage", "gaba-serum", "commercial"] },
    { title: "Presenter video", text: "A presenter talks about the product to camera, like a blogger, and shows it in use.", ex: ["books-nurtaro"] },
    { title: "App promo", text: "The app screen, a hero it helps, and a call to try it.", ex: ["easyspeak", "onda"] },
    { title: "Talking character", text: "A character or a pair of heroes speaks your script, lips moving in sync.", ex: ["alesha", "lipsync-duo"] },
    { title: "Animation", text: "2D in anime style or a 3D character like in a cartoon.", ex: ["cartoon", "onda"] },
    { title: "Cinematic and fantasy", text: "Brand scenes that would be expensive or impossible to shoot with a camera.", ex: ["magic-world", "promo"] },
  ],
  worksEyebrow: "Work",
  worksTitle: "Watch with sound on",
  all: "All",
  tiers: { premium: "Premium", medium: "Medium", budget: "Budget" },
  vertical: "Vertical · for Reels, TikTok and Shorts",
  horizontal: "Horizontal · for YouTube and websites",
  sec: "s",
  withSound: "with sound",
  noSound: "no sound",
  works: {
    commercial: ["Horsteppe brand film", "Everyday fatigue, a bottle in a golden splash, a penthouse at sunset and the logo at the end."],
    "books-nurtaro": ["nurtaro baby books", "A presenter talks about books for babies and shows them in use."],
    easyspeak: ["EasySpeak.kz", "An online learning ad: from a tired student to the app with its snow leopard mascot."],
    onda: ["Onda", "A dance game promo: a QR code on the TV, motion tracking and a 3D heroine."],
    promo: ["Promo film", "A hero at his computer, a corridor of screens and a scene inside a glass bottle."],
    alesha: ["Alyosha", "A fairy-tale hero speaks to camera."],
    "lipsync-duo": ["Riverside dialogue", "Two heroes talk against a skyline, their speech matching their lips."],
    cartoon: ["Cartoon", "2D anime-style action: a masked heroine against a monster in a graffiti alley."],
    "magic-world": ["Magic world", "A white horse races across a desert of giant crystals while a rainbow dragon flies overhead."],
    boiage: ["Boiage coffee shop", "A branded cup in the park at sunset and the barista at work."],
    "gaba-serum": ["GABA Serum", "A serum for problem skin: before, product, texture, after."],
  },
  tiersEyebrow: "Quality levels",
  tiersTitle: "Budget, Medium and Premium",
  tierText: {
    budget: ["Short videos and simple scenes: product, interior, nature.", "Wan 3.0, Kling 3.0 Standard"],
    medium: ["Regular content: strong models on key shots, simple scenes cost less.", "Kling 3.0 Pro, Seedance 2.0, Wan 3.0"],
    premium: ["Ads and key videos: people, motion, detail.", "Kling 4.0 and Seedance 2.5 on complex shots"],
  },
  note: "Prices are in our commercial proposal, just write to us. Any video can be made in 9:16, 16:9, 1:1 or 4:5, 15, 30 or 60 seconds long.",
  stepsEyebrow: "How to order",
  stepsTitle: "Three steps to a finished video",
  steps: [
    ["Describe your idea", "In a sentence or two, or with a product photo."],
    ["Choose the level and length", "Budget, Medium or Premium; 15, 30 or 60 seconds."],
    ["Get your video", "Script, voice-over, subtitles and editing: a finished MP4."],
  ],
  contactEyebrow: "Contact",
  contactTitle: "Tell us what video you need",
  copy: "Copy email",
  copied: "Copied",
  selected: "Selected, copy it",
  cta: "Create a video",
};

export const portfolio: Record<Lang, PortfolioDict> = { ru, kk, en };
