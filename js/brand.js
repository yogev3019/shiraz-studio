/* Shiraz Studio — brand details for Shiraz (Nails & Beauty), used by the shared Studio core (render.js, app.js).
   Olive & Gold palette taken from her own logo (S-002), Frank Ruhl Libre (S-003), her logo as supplied (S-001). */
window.BRAND = {
  APP: 'Shiraz Studio',
  KEY: 'shiraz-studio-v1',
  FILE_PREFIX: 'SHIRAZ',
  SHARE_TITLE: 'Shiraz Nails & Beauty',
  SIGN: 'שירז',
  HEART: '🤍',
  HANDLE_HINT: 'shiraz.nails.beauty',
  CLIENT_NOTES_HINT: 'צורה וגוון מועדפים, אירוע, רגישויות',
  PHOTO_BIAS: 0.4, // new portrait photo starts a little higher (hands usually sit above the middle)
  FONT: 'Frank Ruhl Libre', HW: 500, BW: 400,
  // her logo has the bottle above the name, and the app files keep a margin above and below it: drawn larger so the name reads as large as other brands'
  LOGO_SCALE: 1.6,
  // logo versions: deep gold for light designs, her own gold for olive, deep olive and black
  LOGOS: { light: 'assets/logo.png', dark: 'assets/logo-gold.png' },
  COL: { bg: '#F8F4E9', surface: '#ECE5D2', accent: '#F2D678', primary: '#6B6349', text: '#3B3828' },
  THEMES: {
    cream: { name: 'קרם', bg: '#F8F4E9', text: '#3B3828', accent: '#7E601F', logo: 'light', row: '#ECE5D2', rgb: '248,244,233', btn: '#5E5842', btnText: '#F8F4E9' },
    sand: { name: 'חול', bg: '#ECE5D2', text: '#3B3828', accent: '#7E601F', logo: 'light', row: '#F8F4E9', rgb: '236,229,210', btn: '#5E5842', btnText: '#F8F4E9' },
    // her logo's own background: headlines and big text (cream on olive is 3:1)
    olive: { name: 'זית', bg: '#9A9174', text: '#FFFDF8', accent: '#FFF3CC', logo: 'dark', row: 'rgba(255,253,248,.16)', rgb: '154,145,116', btn: '#FFFDF8', btnText: '#3B3828' },
    deepOlive: { name: 'זית כהה', bg: '#5E5842', text: '#F8F4E9', accent: '#F2D678', logo: 'dark', row: 'rgba(248,244,233,.12)', rgb: '94,88,66', btn: '#F2D678', btnText: '#3B3828' },
    // black, like AK Studio: text in cream or in her gold
    black: { name: 'שחור', bg: '#141210', text: '#F8F4E9', accent: '#E5C267', logo: 'dark', row: 'rgba(248,244,233,.10)', rgb: '20,18,16', btn: '#F8F4E9', btnText: '#141210' },
    blackGold: { name: 'שחור זהב', bg: '#141210', text: '#E5C267', accent: '#F8F4E9', logo: 'dark', row: 'rgba(229,194,103,.14)', rgb: '20,18,16', btn: '#E5C267', btnText: '#141210' },
  },
  DEFAULT_THEME: {
    'story:window': 'olive', 'story:full': 'olive', 'post:band': 'cream', 'post:window': 'olive', 'slots:main': 'deepOlive',
    'video:full': 'olive', 'video:window': 'olive', 'video:clean': 'cream',
    'prices:main': 'cream', 'promo:main': 'deepOlive', 'shade:main': 'sand', 'review:main': 'sand', 'tip:main': 'cream',
  },
  PLACEHOLDER: { stops: ['#F3EDDC', '#E2D8BC', '#C9BC95'], label: '#6B6349' },
  TILES: ['photo', 'video', 'slots', 'prices', 'promo', 'shade', 'review', 'tip'],
  // suggestions only: she keeps, edits or deletes them in the setup
  SVC_SUGGEST: ['בניית ציפורניים', 'לק ג׳ל', 'מילוי', 'הסרה', 'עיצוב לציפורן', 'מניקור', 'פדיקור', 'לק ג׳ל ברגליים', 'עיצוב גבות', 'הרמת ריסים'],
  PHRASES: ['עבודה חדשה ✨', 'הגוון של השבוע'], // her ready caption phrases (editable in the app)
  SERVICE_CHIP: name => 'עבודה חדשה · ' + name,
  TIPS: [
    ['איך שומרים על הג׳ל יותר זמן?', ['שמן לציפורניים, כל ערב', 'כפפות לכלים ולניקיון', 'לא פותחות קופסאות עם הציפורניים']],
    ['איך מתכוננים לתור?', ['מגיעות בלי לק ישן, אם אפשר', 'חושבות מראש על צורה וגוון', 'אפשר להביא תמונת השראה']],
    ['מתי מגיעים למילוי?', ['כשרואים רווח ליד העור', 'לא מחכות שציפורן תישבר', 'קובעות את התור הבא כבר ביציאה']],
  ],
  SHADES: [['#EBD9C6', 'ניוד'], ['#E3C2B4', 'ורוד ניוד'], ['#C9B79A', 'בז׳'], ['#9A9174', 'זית'], ['#5E5842', 'זית כהה'], ['#E5C267', 'זהב'],
    ['#A9823F', 'ברונזה'], ['#F4EFEA', 'לבן חלבי'], ['#F08A7E', 'קורל'], ['#D7263D', 'אדום'], ['#8E1B3A', 'בורדו'], ['#2B2622', 'שחור']],
  migrate(S) { if (!Array.isArray(S.biz.phrases)) S.biz.phrases = this.PHRASES.slice(); },
};
