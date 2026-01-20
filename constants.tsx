
import React from 'react';
import { MannaVerse } from './types';

export const MANNA_VERSES: MannaVerse[] = [
  { text: "For I know the plans I have for you, declares the Lord, plans for welfare and not for evil, to give you a future and a hope.", reference: "Jeremiah 29:11" },
  { text: "I can do all things through him who strengthens me.", reference: "Philippians 4:13" },
  { text: "The Lord is my shepherd; I shall not want.", reference: "Psalm 23:1" },
  { text: "Be strong and courageous. Do not be frightened, and do not be dismayed, for the Lord your God is with you wherever you go.", reference: "Joshua 1:9" },
  { text: "Because your steadfast love is better than life, my lips will praise you.", reference: "Psalm 63:3" }
];

export const BIBLE_BOOKS = {
  en: [
    "Genesis", "Exodus", "Leviticus", "Numbers", "Deuteronomy", "Joshua", "Judges", "Ruth", "1 Samuel", "2 Samuel", "1 Kings", "2 Kings", "1 Chronicles", "2 Chronicles", "Ezra", "Nehemiah", "Esther", "Job", "Psalms", "Proverbs", "Ecclesiastes", "Song of Solomon", "Isaiah", "Jeremiah", "Lamentations", "Ezekiel", "Daniel", "Hoseا", "Joel", "Amos", "Obadiah", "Jonah", "Micah", "Nahum", "Habakkuk", "Zephaniah", "Haggai", "Zechariah", "Malachi",
    "Matthew", "Mark", "Luke", "John", "Acts", "Romans", "1 Corinthians", "2 Corinthians", "Galatians", "Ephesians", "Philippians", "Colossians", "1 Thessalonians", "2 Thessalonians", "1 Timothy", "2 Timothy", "Titus", "Philemon", "Hebrews", "James", "1 Peter", "2 Peter", "1 John", "2 John", "3 John", "Jude", "Revelation"
  ],
  ar: [
    "تكوين", "خروج", "لاويين", "عدد", "تثنية", "يشوع", "قضاة", "راعوث", "صموئيل الأول", "صموئيل الثاني", "ملوك الأول", "ملوك الثاني", "أخبار الأيام الأول", "أخبار الأيام الثاني", "عزرا", "نحميا", "أستير", "أيوب", "مزامير", "أمثال", "جامعة", "نشيد الأنشاد", "إشعياء", "إرميا", "مراثي إرميا", "حزقيال", "دانيال", "هوشع", "يوئيل", "عاموس", "عوبديا", "يونان", "ميخا", "ناحوم", "حبقوق", "صفنيا", "حجي", "زكريا", "ملاخي",
    "متى", "مرقس", "لوقا", "يوحنا", "أعمال الرسل", "رومية", "كورنثوس الأولى", "كورنثوس الثانية", "غلاطية", "أفسس", "فيلبي", "كولوسي", "تسالونيكي الأولى", "تسالونيكي الثانية", "تيموثاوس الأولى", "تيموثاوس الثانية", "تيطس", "فليمون", "عبرانيين", "يعقوب", "بطرس الأولى", "بطرس الثانية", "يوحنا الأولى", "يوحنا الثانية", "يوحنا الثالثة", "يهوذا", "رؤيا يوحنا"
  ]
};

export const TRANSLATIONS = {
  en: {
    title: "LightShepherd",
    slogan: "Your Divine Companion",
    auth: {
      login: "Enter the Cathedral",
      email: "Spiritual Email",
      password: "Sacred Key",
      welcome: "Welcome back, Faithful Servant",
      guest: "Open as Guest Profile",
      google: "Sign in with Google",
      or: "or",
      passwordError: "Key must be at least 8 characters"
    },
    onboarding: {
      question: "What is your spiritual goal for this season?",
      placeholder: "e.g., I want to find inner peace through the Psalms...",
      loading: "Analyzing your soul's path...",
      category: "Spiritual Archetype",
      focus: "Primary Objective"
    },
    nav: {
      dashboard: "Sacred Dashboard",
      scripture: "Scripture",
      companion: "Companion",
      search: "Divine Search",
      agpeya: "Agpeya",
      kids: "Kids Corner",
      prayer: "Prayer Corner",
      live: "Live Voice",
      liturgics: "Liturgy",
      advice: "Reflection",
      calendar: "Calendar",
      settings: "Profile Hub",
      teacher: "The Teacher",
      pulse: "Spiritual Pulse"
    },
    live: {
      title: "Live Voice",
      subtitle: "Online Spiritual Interaction",
      voiceSelect: "Choose a Divine Voice",
      listening: "Listening to your heart...",
      processing: "Consulting the Cloud...",
      voices: {
        Zephyr: { name: "Zephyr", desc: "Calm & Serene" },
        Kore: { name: "Kore", desc: "Wise & Steady" },
        Puck: { name: "Puck", desc: "Cheerful & Bright" },
        Charon: { name: "Charon", desc: "Deep & Solemn" }
      }
    },
    profile: {
      identity: "Divine Identity",
      spirit: "Spiritual Path",
      system: "System & Sanctum",
      security: "Sanctuary Security",
      updateBtn: "Update Sanctum",
      success: "Your profile has been updated, Faithful Servant.",
      verify: "Verified Soul",
      unverify: "Seeker",
      linked: "Sanctuary Links",
      notifications: "Holy Whispers Frequency"
    },
    insight: {
      title: "Divine Insight",
      loading: "Analyzing spiritual path...",
      interest: "Current focus",
      score: "Relevance",
      refresh: "Refresh Insight"
    },
    agpeya: {
      title: "Holy Agpeya",
      instruction: "Select an hour to pray the canonical text.",
      notifyTitle: "Spiritual Pulse",
      readPrayer: "Begin Prayer",
      loading: "Opening the Book of Hours...",
      hours: {
        prime: "First Hour (Prime)",
        terce: "Third Hour (Terce)",
        sext: "Sixth Hour (Sext)",
        none: "Ninth Hour (None)",
        vespers: "Eleventh Hour (Vespers)",
        compline: "Twelfth Hour (Compline)",
        midnight: "Midnight Prayer"
      }
    },
    manna: { title: "Daily Manna", share: "Share Blessing", whisper: "A whisper for you", loading: "Gathering Manna..." },
    bible: { title: "Holy Bible", search: "Enter Book & Chapter (e.g., Genesis 1)", read: "Read", tts: "Listen", paper: "Divine Paper", selectBook: "Select Book", selectChapter: "Select Chapter", fontFamily: "Font Style", translations: { kjv: "KJV English", svd: "Smith & Van Dyke Arabic" } },
    companion: { title: "Christian GPT", placeholder: "Ask anything about faith...", verified: "Verified Sources", modes: { general: "General Guidance", study: "Bible Study", patristics: "Patristics", youth: "Youth Corner" } },
    spiritualSearch: { title: "Divine Search", placeholder: "How do you feel? (e.g., Joy, Doubt, Peace...)", loading: "Seeking the Holy Breath...", instruction: "Find the Word that heals your heart." },
    pulse: {
      title: "Spiritual Pulse",
      subtitle: "Heart Analyzer",
      instruction: "How is your heart today? Start typing or select a prompt...",
      starts: ["I feel...", "I need...", "Today is...", "I am seeking..."],
      loading: "Scanning Spiritual Intent...",
      resultTitle: "Heavenly Insight",
      emotion: "Identified State",
      message: "Heavenly Whisper"
    },
    kids: { title: "Little Shepherd", riddle: "Bible Riddle", trivia: "Trivia Challenge", points: "Points", reveal: "Reveal Answer", whoAmI: "Who Am I?", correct: "Excellent!", wrong: "Keep searching..." },
    art: { title: "Holy Art Studio", generate: "Invoke Sacred Art", edit: "Refine Sacred Image", loading: "Crafting Divine Vision...", presets: ["Iconographic", "Renaissance", "Stained Glass", "Mosaic", "Oil Painting", "Modern Spiritual"] },
    prayer: { title: "Prayer Corner", candleText: "Light a virtual candle with your intention", lightBtn: "Light Candle", totalLit: "Candles Lit", placeholder: "Enter intention..." },
    liturgy: { title: "Holy Liturgics", menu: ["St. Basil", "St. Cyril", "Agpeya Hours"], instruction: "Word-for-word liturgical precision." },
    advice: { title: "Spiritual Advice", states: ["Anxiety", "Grief", "Joy", "Patience", "Doubt", "Peace"], heading: "How is your heart today?", adviceTitle: "Divine Comfort" },
    calendar: { title: "Coptic Calendar", synaxarium: "Synaxarium", loading: "Fetching sacred history...", today: "Today's Commemoration", hero: "Hero of the Day", story: "The Story", strength: "Source of Strength", practice: "Practice" },
    teacher: { title: "Al-Moallem", subtitle: "Liturgical Teacher", placeholder: "Ask about a rite...", loading: "Consulting Traditions...", linguistic: "Root", church: "Practice", funFact: "Fact" },
    settings: { title: "Your Profile", name: "Name", lang: "Language", denom: "Denomination", fontSize: "Font Size" },
    disclaimer: "AI Assistant: Not a replacement for Clergy/Priests."
  },
  ar: {
    title: "الراعي النوراني",
    slogan: "رفيقك الإلهي",
    auth: {
      login: "دخول الكاتدرائية",
      email: "البريد الروحي",
      password: "المفتاح المقدس",
      welcome: "مرجباً بك يا خادم الله",
      guest: "فتح كملف ضيف",
      google: "تسجيل الدخول باستخدام جوجل",
      or: "أو",
      passwordError: "يجب أن يكون المفتاح 8 أحرف على الأقل"
    },
    onboarding: {
      question: "ما هو هدفك الروحي لهذا الموسم؟",
      placeholder: "مثلاً: أريد أن أجد السلام الداخلي من خلال المزامير...",
      loading: "جاري تحليل مسار روحك...",
      category: "النمط الروحي",
      focus: "الهدف الأساسي"
    },
    nav: {
      dashboard: "لوحة التحكم المقدسة",
      scripture: "الكتاب المقدس",
      companion: "الرفيق",
      search: "البحث الإلهي",
      agpeya: "الأجبية",
      kids: "ركن الأطفال",
      prayer: "ركن الصلاة",
      live: "صوت حي",
      liturgics: "الليتورجيا",
      advice: "تأمل",
      calendar: "التقويم",
      settings: "مركز الملف الشخصي",
      teacher: "المعلم",
      pulse: "نبض الروح"
    },
    live: {
      title: "صوت حي",
      subtitle: "تفاعل روحي مباشر أونلاين",
      voiceSelect: "اختر صوتاً نورانياً",
      listening: "جاري الاستماع لقلبك...",
      processing: "استشارة السحابة الإلهية...",
      voices: {
        Zephyr: { name: "زيفير", desc: "هادئ وساكن" },
        Kore: { name: "كوري", desc: "حكيم ووقور" },
        Puck: { name: "باك", desc: "مبتهج ومشرق" },
        Charon: { name: "شارون", desc: "عميق ومهيب" }
      }
    },
    profile: {
      identity: "الهوية النورانية",
      spirit: "المسار الروحي",
      system: "النظام والمقدس",
      security: "أمان المخدع",
      updateBtn: "تحديث البيانات",
      success: "تم تحديث ملفك بنجاح يا خادم الله.",
      verify: "روح مباركة",
      unverify: "باحث",
      linked: "روابط المخدع",
      notifications: "تكرار الهمسات المقدسة"
    },
    insight: {
      title: "رؤية نورانية",
      loading: "جاري تحليل مسارك الروحي...",
      interest: "التركيز الحالي",
      score: "درجة الملاءمة",
      refresh: "تحديث الرؤية"
    },
    agpeya: {
      title: "الأجبية المقدسة",
      instruction: "اختر ساعة للصلاة من النص الطقسي الكامل.",
      notifyTitle: "نبض روحي",
      readPrayer: "بدء الصلاة",
      loading: "جاري فتح كتاب السواعي...",
      hours: {
        prime: "باكر",
        terce: "الثالثة",
        sext: "السادسة",
        none: "التاسعة",
        vespers: "الغروب (الحادية عشر)",
        compline: "النوم (الثانية عشر)",
        midnight: "نصف الليل"
      }
    },
    manna: { title: "منّاً يومياً", share: "شارك البركة", whisper: "همسة لك", loading: "جاري جلب المنّ..." },
    bible: { title: "الكتاب المقدس", search: "أدخل السفر والإصحاح (مثلاً: تكوين ١)", read: "اقرأ", tts: "استمع", paper: "ورق إلهي", selectBook: "اختر السفر", selectChapter: "اختر الإصحاح", fontFamily: "نمط الخط", translations: { kjv: "KJV إنجليزي", svd: "سميث وفاندايك عربي" } },
    companion: { title: "جي بي تي المسيحي", placeholder: "اسأل أي شيء عن الإيمان...", verified: "مصادر موثقة", modes: { general: "إرشاد عام", study: "دراسة الكتاب", patristics: "آبائيات", youth: "ركن الشباب" } },
    spiritualSearch: { title: "البحث الإلهي", placeholder: "بماذا تشعر؟ (مثلاً: فرح، ضيق، سلام...)", loading: "جاري البحث في الروح القدس...", instruction: "جد الكلمة التي تشفي قلبك." },
    pulse: {
      title: "نبض الروح",
      subtitle: "محلل نبضات القلب",
      instruction: "كيف هو قلبك اليوم؟ ابدأ الكتابة أو اختر اقتراحاً...",
      starts: ["أشعر بـ...", "أحتاج إلى...", "اليوم هو...", "أبحث عن..."],
      loading: "جاري مسح النية الروحية...",
      resultTitle: "رؤية سماوية",
      emotion: "الحالة المحددة",
      message: "همسة سماوية"
    },
    kids: { title: "الراعي الصغير", riddle: "لغز الكتاب", trivia: "تحدي المعلومات", points: "نقاط", reveal: "كشف الإجابة", whoAmI: "من أنا؟", correct: "ممتاز!", wrong: "استمر في البحث..." },
    art: { title: "استوديو الفن المقدس", generate: "استدعاء فن مقدس", edit: "تعديل صورة مقدسة", loading: "جاري صياغة الرؤية...", presets: ["أيقوني", "نهضة", "زجاج ملون", "فسيفساء", "زيتي", "روحي حديث"] },
    prayer: { title: "ركن الصلاة", candleText: "أشعل شمعة افتراضية مع طلبتك", lightBtn: "إشعال شمعة", totalLit: "شموع مضيئة", placeholder: "أدخل نيتك..." },
    liturgy: { title: "الليتورجيا المقدسة", menu: ["القداس الباسيلي", "القداس الكيرلسي", "سواعي الأجبية"], instruction: "دقة ليتورجية كلمة بكلمة." },
    advice: { title: "نصيحة روحية", states: ["قلق", "حزن", "فرح", "صبر", "شك", "سلام"], heading: "كيف هو قلبك اليوم؟", adviceTitle: "تعزية إلهية" },
    calendar: { title: "التقويم القبطي", synaxarium: "السنكسار", loading: "جاري جلب التاريخ المقدس...", today: "تذكار اليوم", hero: "بطل اليوم", story: "القصة في سطور", strength: "مصدر القوة", practice: "ممارسة اليوم" },
    teacher: { title: "المعلم", subtitle: "معلم طقوس الكنيسة", placeholder: "اسأل عن طقس...", loading: "استشارة التقاليد...", linguistic: "الجذر اللغوي", church: "الممارسة الكنسية", funFact: "حقيقة ممتعة" },
    settings: { title: "ملفك الشخصي", name: "الاسم", lang: "اللغة", denom: "الطائفة", fontSize: "حجم الخط" },
    disclaimer: "مساعد الذكاء الاصطناعي: ليس بديلاً عن الكهنوت."
  }
};
