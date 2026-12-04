export type BlogCategory = {
  slug: string;
  title: string;
  description: string;
};

export type ContentBlock =
  | { type: "p"; text: string }
  | { type: "h2"; text: string; id: string }
  | { type: "h3"; text: string; id: string }
  | { type: "ul"; items: string[] };

export type BlogArticle = {
  slug: string;
  title: string;
  excerpt: string;
  content: ContentBlock[];
  featuredImage: string;
  featuredImageAlt: string;
  author: {
    name: string;
    role: string;
  };
  categorySlug: string;
  tags: string[];
  publishedAt: string;
  modifiedAt: string;
  seoTitle: string;
  seoDescription: string;
  status: "draft" | "published";
  featured?: boolean;
  readingTimeMinutes: number;
};

export const blogCategories: BlogCategory[] = [
  {
    slug: "techniques",
    title: "تکنیک‌های سفال",
    description: "روش‌های کار با گل، چرخ و پرداخت فرم‌های سرامیکی.",
  },
  {
    slug: "materials",
    title: "مواد و ابزار",
    description: "آشنایی با گل، لعاب، ابزار کارگاه و نگهداری آن‌ها.",
  },
  {
    slug: "education",
    title: "آموزش سرامیک",
    description: "نکته‌های آموزشی برای هنرجویان مبتدی و متوسط.",
  },
  {
    slug: "studio-life",
    title: "زندگی آتلیه",
    description: "تجربه کارگاه، فضای استودیو و الهام هنری.",
  },
];

export const blogArticles: BlogArticle[] = [
  {
    slug: "beginning-on-the-wheel",
    title: "شروع کار روی چرخ سفالگری: از ترس گل تا اولین کاسه",
    excerpt:
      "راهنمای آرام برای اولین جلسه‌های کار روی چرخ؛ آماده‌سازی گل، مرکز‌کردن و ساخت یک فرم ساده.",
    featuredImage: "/images/process/process-hands-wheel-01.jpg",
    featuredImageAlt: "دست‌ها در حال شکل‌دادن گل روی چرخ سفالگری",
    author: { name: "الهام صداقتی", role: "سرامیک‌ساز و مدرس" },
    categorySlug: "techniques",
    tags: ["چرخ سفالگری", "مبتدی", "کاسه"],
    publishedAt: "2025-11-10T09:00:00.000Z",
    modifiedAt: "2025-11-18T12:00:00.000Z",
    seoTitle: "شروع کار روی چرخ سفالگری | معبد رنگ",
    seoDescription:
      "آموزش مقدماتی کار روی چرخ سفالگری: آماده‌سازی گل، مرکز‌کردن و ساخت اولین کاسه. محتوای آموزشی آتلیه معبد رنگ.",
    status: "published",
    featured: true,
    readingTimeMinutes: 7,
    content: [
      {
        type: "p",
        text: "اولین بار که پشت چرخ می‌نشینید، گل ممکن است لجوج به‌نظر برسد. این حس کاملاً طبیعی است. هدف جلسهٔ اول، تسلط کامل نیست؛ آشنایی آرام با ریتم چرخ و تماس دست با خاک است. این مطلب نمونه محتوای قابل ویرایش وبلاگ معبد رنگ است.",
      },
      {
        type: "h2",
        id: "prepare-clay",
        text: "آماده‌سازی گل",
      },
      {
        type: "p",
        text: "پیش از روشن‌کردن چرخ، گل را ورز دهید تا حباب هوا کم شود و بافت یکدست شود. مقدار گل را متناسب با اندازهٔ فرم انتخاب کنید؛ برای تمرین اول، یک گوی متوسط کافی است.",
      },
      {
        type: "ul",
        items: [
          "سطح کار و چرخ را کمی مرطوب نگه دارید، نه غرق در آب.",
          "دست‌ها را آرام و نزدیک به بدن نگه دارید تا کنترل بیشتری داشته باشید.",
          "اگر گل از مرکز خارج شد، توقف کنید، دوباره ورز دهید و شروع کنید.",
        ],
      },
      {
        type: "h2",
        id: "centering",
        text: "مرکز‌کردن؛ پایهٔ همهٔ فرم‌ها",
      },
      {
        type: "p",
        text: "مرکز‌کردن یعنی آوردن گل به نقطه‌ای پایدار روی صفحهٔ چرخ. فشار باید پیوسته و بدون عجله باشد. بسیاری از هنرجویان این مرحله را دشوار می‌دانند، اما با تمرین کوتاه‌مدت، بدن ریتم را یاد می‌گیرد.",
      },
      {
        type: "h3",
        id: "common-mistakes",
        text: "اشتباه‌های رایج",
      },
      {
        type: "ul",
        items: [
          "فشار ناگهانی و قطع‌شده به جای فشار پیوسته",
          "استفاده از آب بیش از حد که گل را شل می‌کند",
          "علاقه به کشیدن دیواره قبل از پایدارشدن مرکز",
        ],
      },
      {
        type: "h2",
        id: "first-bowl",
        text: "ساخت اولین کاسه",
      },
      {
        type: "p",
        text: "پس از مرکز‌کردن، با انگشت شست یک فرورفتگی ایجاد کنید و دیواره را به‌آرامی بالا بکشید. ضخامت دیواره را یکنواخت نگه دارید و لبه را در پایان کمی پرداخت کنید. قطعه را برای خشک‌شدن کنار بگذارید و عجله برای لعاب‌کاری نداشته باشید.",
      },
      {
        type: "p",
        text: "اگر می‌خواهید این مسیر را با راهنمایی حضوری یا آنلاین ادامه دهید، کارگاه‌ها و دوره‌های معبد رنگ برای سطوح مختلف آماده شده‌اند.",
      },
    ],
  },
  {
    slug: "glaze-basics-for-beginners",
    title: "مبانی لعاب برای هنرجویان: بافت، لایه و صبر پخت",
    excerpt:
      "چطور بدون حدس‌زدن، لعاب را آزمایش کنید و نتایج پخت را منظم ثبت کنید.",
    featuredImage: "/images/process/process-glazing-01.jpg",
    featuredImageAlt: "لعاب‌کاری ظرف سرامیکی روی میز کار",
    author: { name: "الهام صداقتی", role: "سرامیک‌ساز و مدرس" },
    categorySlug: "materials",
    tags: ["لعاب", "پخت", "آزمایش"],
    publishedAt: "2025-11-22T10:00:00.000Z",
    modifiedAt: "2025-11-25T08:30:00.000Z",
    seoTitle: "مبانی لعاب سرامیک برای مبتدیان | معبد رنگ",
    seoDescription:
      "آشنایی با لایه‌گذاری لعاب، بافت سطح و ثبت نتایج پخت برای هنرجویان سرامیک در آتلیه معبد رنگ.",
    status: "published",
    featured: true,
    readingTimeMinutes: 6,
    content: [
      {
        type: "p",
        text: "لعاب فقط رنگ نهایی ظرف نیست؛ لایه‌ای است که بافت، عمق و رفتار سطح را در پخت شکل می‌دهد. برای شروع، بهتر است با چند لعاب پایه کار کنید و هر آزمایش را یادداشت کنید.",
      },
      {
        type: "h2",
        id: "safety",
        text: "ایمنی و آماده‌سازی",
      },
      {
        type: "p",
        text: "محیط کار را تمیز نگه دارید، از ماسک در صورت نیاز استفاده کنید و ظرف‌های لعاب را برچسب بزنید. این نکات نمونه و قابل تکمیل‌اند.",
      },
      {
        type: "h2",
        id: "layering",
        text: "لایه‌گذاری آگاهانه",
      },
      {
        type: "p",
        text: "ضخامت لایه روی رنگ نهایی اثر می‌گذارد. یک لایه نازک ممکن است بافت بدنه را نشان دهد و لایهٔ ضخیم‌تر سطح براق‌تری بسازد. همیشه روی نمونه‌های کوچک آزمایش کنید.",
      },
      {
        type: "h2",
        id: "journal",
        text: "دفتر ثبت نتایج",
      },
      {
        type: "ul",
        items: [
          "نام لعاب و نسبت ترکیب",
          "تعداد لایه‌ها و روش اجرا",
          "دمای پخت و مشاهدهٔ پس از کوره",
        ],
      },
      {
        type: "p",
        text: "ثبت منظم، حدس را کم و یادگیری را پایدار می‌کند. دورهٔ مبانی لعاب معبد رنگ همین مسیر را به‌صورت ساختاریافته دنبال می‌کند.",
      },
    ],
  },
  {
    slug: "why-slow-pottery-learning",
    title: "چرا یادگیری آهسته سفال، عمیق‌تر است؟",
    excerpt:
      "دربارهٔ ریتم تمرین، صبر خشک‌شدن و اهمیت تکرار آگاهانه در آموزش سرامیک.",
    featuredImage: "/images/workshop/workshop-learning-01.jpg",
    featuredImageAlt: "فضای آموزشی کارگاه سفال با چرخ‌ها و فرم‌های ناتمام",
    author: { name: "تیم تحریریه معبد رنگ", role: "محتوای آموزشی نمونه" },
    categorySlug: "education",
    tags: ["آموزش", "تمرین", "ذهنیت"],
    publishedAt: "2025-12-01T08:00:00.000Z",
    modifiedAt: "2025-12-01T08:00:00.000Z",
    seoTitle: "یادگیری آهسته سفالگری | معبد رنگ",
    seoDescription:
      "نگاهی به اهمیت ریتم آهسته، تکرار و صبر در آموزش سفال و سرامیک برای هنرجویان.",
    status: "published",
    featured: true,
    readingTimeMinutes: 5,
    content: [
      {
        type: "p",
        text: "در آموزش سفال، عجله معمولاً به دیوارهٔ نازک، ترک و ناامیدی ختم می‌شود. یادگیری آهسته یعنی احترام به زمان بدن، زمان گل و زمان پخت.",
      },
      {
        type: "h2",
        id: "repetition",
        text: "تکرار آگاهانه",
      },
      {
        type: "p",
        text: "ساخت ده کاسهٔ ساده بهتر از ساخت یک فرم پیچیدهٔ شتاب‌زده است. هر تکرار، یک لایهٔ مهارتی اضافه می‌کند.",
      },
      {
        type: "h2",
        id: "drying",
        text: "صبر خشک‌شدن",
      },
      {
        type: "p",
        text: "قطعه قبل از پرداخت و پخت باید به اندازهٔ کافی خشک شود. نادیده‌گرفتن این مرحله، آسیب‌های رایجی می‌سازد که قابل پیشگیری‌اند.",
      },
      {
        type: "h2",
        id: "atelier",
        text: "نقش فضای آتلیه",
      },
      {
        type: "p",
        text: "فضای آرام کارگاه کمک می‌کند تمرکز بماند. در معبد رنگ، کارگاه‌های حضوری با همین نگاه طراحی شده‌اند: ریتم انسانی، توجه فردی و مسیر تدریجی.",
      },
    ],
  },
  {
    slug: "studio-tools-essentials",
    title: "ابزارهای ضروری میز سفالگر تازه‌کار",
    excerpt:
      "فهرستی کاربردی از ابزارهای پایه برای شروع کار در خانه یا آتلیه، بدون خریدهای غیرضروری.",
    featuredImage: "/images/process/process-glaze-tools-01.jpg",
    featuredImageAlt: "ابزار و نمونه‌های لعاب روی میز کار سرامیک",
    author: { name: "تیم تحریریه معبد رنگ", role: "محتوای آموزشی نمونه" },
    categorySlug: "materials",
    tags: ["ابزار", "مبتدی", "کارگاه"],
    publishedAt: "2025-10-28T11:00:00.000Z",
    modifiedAt: "2025-11-02T09:00:00.000Z",
    seoTitle: "ابزارهای ضروری سفالگری | معبد رنگ",
    seoDescription:
      "لیست ابزارهای پایه برای هنرجویان تازه‌کار سفال و سرامیک؛ از سیم برش تا اسفنج و ابزار پرداخت.",
    status: "published",
    readingTimeMinutes: 4,
    content: [
      {
        type: "p",
        text: "شروع سفالگری نیاز به انبار ابزار ندارد. چند وسیلهٔ درست، تمرین منظم و فضای تمیز کافی است.",
      },
      {
        type: "h2",
        id: "basic-kit",
        text: "کیت پایه",
      },
      {
        type: "ul",
        items: [
          "سیم برش برای جداکردن قطعه از چرخ",
          "اسفنج طبیعی یا مصنوعی برای کنترل رطوبت",
          "ابزار چوبی پرداخت لبه و کف",
          "سوزن سوزنی برای هواگیری و علامت‌گذاری",
        ],
      },
      {
        type: "h2",
        id: "care",
        text: "نگهداری ابزار",
      },
      {
        type: "p",
        text: "ابزارها را پس از کار تمیز و خشک کنید. گل خشک‌شده روی فلز و چوب، دقت کار را کم می‌کند.",
      },
    ],
  },
  {
    slug: "ceramic-forms-everyday-life",
    title: "فرم‌های سرامیکی برای زندگی روزمره",
    excerpt:
      "چطور کاسه، فنجان و گلدان دست‌ساز می‌توانند بخشی از ریتم خانه باشند، نه فقط شیء تزئینی.",
    featuredImage: "/images/products/products-bowls-01.jpg",
    featuredImageAlt: "مجموعه کاسه‌های سرامیکی دست‌ساز",
    author: { name: "الهام صداقتی", role: "سرامیک‌ساز و مدرس" },
    categorySlug: "studio-life",
    tags: ["فرم", "کاربردی", "خانه"],
    publishedAt: "2025-10-15T09:30:00.000Z",
    modifiedAt: "2025-10-20T14:00:00.000Z",
    seoTitle: "سرامیک کاربردی در خانه | معبد رنگ",
    seoDescription:
      "نگاهی به طراحی فرم‌های سرامیکی روزمره مثل کاسه و فنجان و نقش آن‌ها در فضای خانه.",
    status: "published",
    readingTimeMinutes: 5,
    content: [
      {
        type: "p",
        text: "سرامیک دست‌ساز وقتی در زندگی روزمره استفاده شود، معنا پیدا می‌کند. وزن، بافت لبه و دمای سطح، تجربهٔ لمسی متفاوتی می‌سازند.",
      },
      {
        type: "h2",
        id: "bowl",
        text: "کاسه؛ ساده‌ترین معلم فرم",
      },
      {
        type: "p",
        text: "کاسه تمرین تعادل میان کف پایدار و دیوارهٔ نرم است. در فروشگاه معبد رنگ، نمونه‌هایی از این فرم‌ها برای مشاهده و الهام قرار گرفته‌اند.",
      },
      {
        type: "h2",
        id: "cup",
        text: "فنجان و لمس روزانه",
      },
      {
        type: "p",
        text: "دسته، ضخامت جداره و لعاب داخلی روی تجربهٔ نوشیدن اثر می‌گذارند. جزئیات کوچک، کیفیت حس را عوض می‌کنند.",
      },
    ],
  },
  {
    slug: "atelier-morning-ritual",
    title: "آیین صبحگاهی آتلیه: آماده‌سازی پیش از ساخت",
    excerpt:
      "چیدمان میز، آماده‌سازی گل و ایجاد تمرکز کوتاه قبل از شروع کار روی چرخ یا میز.",
    featuredImage: "/images/studio/studio-interior-01.jpg",
    featuredImageAlt: "فضای داخلی استودیو سرامیک با نور طبیعی",
    author: { name: "تیم تحریریه معبد رنگ", role: "محتوای آموزشی نمونه" },
    categorySlug: "studio-life",
    tags: ["آتلیه", "تمرکز", "روال کار"],
    publishedAt: "2025-09-30T07:00:00.000Z",
    modifiedAt: "2025-10-05T10:00:00.000Z",
    seoTitle: "آماده‌سازی آتلیه سرامیک | معبد رنگ",
    seoDescription:
      "پیشنهاد یک روال کوتاه صبحگاهی برای آماده‌سازی فضای کار و تمرکز پیش از ساخت سفال.",
    status: "published",
    readingTimeMinutes: 4,
    content: [
      {
        type: "p",
        text: "کیفیت ساخت اغلب از کیفیت آماده‌سازی شروع می‌شود. چند دقیقه نظم پیش از کار، خطاهای بعدی را کم می‌کند.",
      },
      {
        type: "h2",
        id: "space",
        text: "مرتب‌کردن میز",
      },
      {
        type: "p",
        text: "فقط ابزار همان جلسه را روی میز بگذارید. شلوغی دیداری، تمرکز دست را کم می‌کند.",
      },
      {
        type: "h2",
        id: "clay-check",
        text: "بررسی رطوبت گل",
      },
      {
        type: "p",
        text: "گل خیلی خشک ترک می‌خورد و گل خیلی خیس کنترل را سخت می‌کند. پیش از شروع، بافت را با دست بررسی کنید.",
      },
      {
        type: "h2",
        id: "intention",
        text: "یک هدف کوچک برای جلسه",
      },
      {
        type: "p",
        text: "به‌جای «امروز همه چیز»، یک هدف مشخص بگذارید: مرکز‌کردن بهتر، سه کاسهٔ هم‌ارتفاع، یا پرداخت لبه. مسیر کوتاه، پیشرفت پایدار می‌سازد.",
      },
    ],
  },
  {
    slug: "draft-upcoming-kiln-notes",
    title: "یادداشت‌های کوره (پیش‌نویس)",
    excerpt: "این مطلب هنوز منتشر نشده و فقط برای آماده‌سازی معماری پیش‌نویس است.",
    featuredImage: "/images/process/process-glaze-detail-01.jpg",
    featuredImageAlt: "جزئیات لعاب روی لبه ظرف سرامیکی",
    author: { name: "تیم تحریریه معبد رنگ", role: "پیش‌نویس" },
    categorySlug: "techniques",
    tags: ["کوره", "پیش‌نویس"],
    publishedAt: "2025-12-20T09:00:00.000Z",
    modifiedAt: "2025-12-20T09:00:00.000Z",
    seoTitle: "یادداشت‌های کوره | معبد رنگ",
    seoDescription: "پیش‌نویس منتشرنشده دربارهٔ پخت سرامیک.",
    status: "draft",
    readingTimeMinutes: 3,
    content: [{ type: "p", text: "این محتوا در وضعیت پیش‌نویس است و نباید ایندکس شود." }],
  },
];

export function getPublishedArticles(): BlogArticle[] {
  return blogArticles
    .filter((article) => article.status === "published")
    .sort(
      (a, b) =>
        new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime(),
    );
}

export function getFeaturedArticles(): BlogArticle[] {
  return getPublishedArticles().filter((article) => article.featured);
}

export function getArticleBySlug(slug: string): BlogArticle | undefined {
  return getPublishedArticles().find((article) => article.slug === slug);
}

export function getCategoryBySlug(slug: string): BlogCategory | undefined {
  return blogCategories.find((category) => category.slug === slug);
}

export function getArticlesByCategory(categorySlug: string): BlogArticle[] {
  return getPublishedArticles().filter(
    (article) => article.categorySlug === categorySlug,
  );
}

export function getRelatedArticles(slug: string, limit = 3): BlogArticle[] {
  const current = getArticleBySlug(slug);
  if (!current) return [];
  const sameCategory = getPublishedArticles().filter(
    (article) =>
      article.slug !== slug && article.categorySlug === current.categorySlug,
  );
  const others = getPublishedArticles().filter(
    (article) =>
      article.slug !== slug && article.categorySlug !== current.categorySlug,
  );
  return [...sameCategory, ...others].slice(0, limit);
}

export function getAdjacentArticles(slug: string): {
  previous: BlogArticle | null;
  next: BlogArticle | null;
} {
  const articles = getPublishedArticles();
  const index = articles.findIndex((article) => article.slug === slug);
  if (index === -1) return { previous: null, next: null };
  return {
    previous: articles[index + 1] ?? null,
    next: articles[index - 1] ?? null,
  };
}

export function getArticleHeadings(article: BlogArticle) {
  return article.content.filter(
    (block): block is Extract<ContentBlock, { type: "h2" | "h3" }> =>
      block.type === "h2" || block.type === "h3",
  );
}
