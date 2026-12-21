import { LocalizedText } from '../context/LanguageContext';

/* ==========================================================================
   100% AUTHENTIC DATA CATALOG — SAHIB ALDAFTAR | THE ANALYST
   Strictly sourced from:
   - D:\البروتوفليو\تقاير (5 Coach Report PPTXs with 35 embedded MP4s)
   - D:\البروتوفليو\تحليلات فنيه (5 Voiced Tactical Analysis MP4s)
   - D:\البروتوفليو\داتا بيانات بس (3 Verified Data Report PDFs)
   ZERO fabricated statistics, xG values, conclusions, or extra sections.
   ========================================================================== */

export const BRAND = {
  ar: 'صاحب الدفتر',
  en: 'SAHIB ALDAFTAR',
  moniker: 'THE ANALYST',
  officialName: 'Ahmed Mahmoud',
  officialTitle: 'Ahmed Mahmoud | Football Analyst',
  analystAr: 'أحمد محمود',
  analystEn: 'Ahmed Mahmoud',
  emblem: '/brand/sahib-emblem.png',
  siteUrl: 'https://ahmedmmahmoud460-hub.github.io',
};

export const ANALYST_PROFILE = {
  fullNameAr: 'أحمد محمود محمد عزالدين',
  fullNameEn: 'Ahmed Mahmoud Mohamed Ezzeldin',
  educationAr: 'خريج حاسبات ونظم معلومات',
  educationEn: 'B.Sc. in Computer Science & Information Systems',
  specialization: 'Tactical Analysis & Performance Analysis',
  locationAr: 'محافظة قنا - مركز فرشوط - قرية القبيبة',
  locationEn: 'Qena Governorate · Farshout · Al-Qubaybah, Egypt',
  email: 'ahmedmmhmoud460@gmail.com',
  portrait: '/brand/ahmed-portrait.jpg',
};

export const SOCIAL_LINKS = [
  {
    id: 'email',
    label: 'Email',
    handle: 'ahmedmmhmoud460@gmail.com',
    href: 'mailto:ahmedmmhmoud460@gmail.com',
    color: '#DFB256',
  },
  {
    id: 'whatsapp',
    label: 'WhatsApp',
    handle: '01112864759',
    href: 'https://wa.me/201112864759',
    color: '#25D366',
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    handle: 'Ahmed Mahmoud',
    href: 'https://www.linkedin.com/in/ahmed-mahmoud-051789439',
    color: '#0A66C2',
  },
  {
    id: 'facebook',
    label: 'Facebook',
    handle: 'Sahib Aldaftar',
    href: 'https://www.facebook.com/share/19QSAtfG4o/',
    color: '#1877F2',
  },
  {
    id: 'tiktok',
    label: 'TikTok',
    handle: '@ahmedmahmoud.analysis',
    href: 'https://www.tiktok.com/@ahmedmahmoud.analysis',
    color: '#FF0050',
  },
] as const;

export interface PositionalClip {
  id: string;
  index: string;
  videoSrc: string;
  posterSrc: string;
  duration: string;
  title: LocalizedText;
  conceptTag?: string;
}

export interface PositionalCategory {
  slug: string;
  index: string;
  code: string;
  title: LocalizedText;
  subtitle: LocalizedText;
  description: LocalizedText;
  accent: string;
  coverPoster: string;
  clips: PositionalClip[];
}

export type SpecializationIconKey =
  | 'tactical'
  | 'match'
  | 'performance'
  | 'video'
  | 'opposition'
  | 'player'
  | 'buildup'
  | 'pressing'
  | 'defense'
  | 'transition'
  | 'setpiece'
  | 'data'
  | 'tagging'
  | 'structure';

export interface SpecializationItem {
  id: string;
  title: string;
  description: string;
  icon: SpecializationIconKey;
}

export interface CoachPhaseVideo {
  id: string;
  phaseCode: string;
  phaseTitle: LocalizedText;
  videoSrc: string;
  posterSrc: string;
  casesMeta?: LocalizedText;
  summary: LocalizedText;
  observations: LocalizedText[];
  statsBadges?: { label: LocalizedText; value: string }[];
  dataImages?: { src: string; caption: LocalizedText }[];
}

export interface CoachReport {
  slug: string;
  index: string;
  title: LocalizedText;
  matchBadge: string;
  competition: LocalizedText;
  date: string;
  score: string;
  formation?: string;
  focusTeam: LocalizedText;
  dataSource: LocalizedText;
  heroPoster: string;
  slidesCount: number;
  videosCount: number;
  overview: LocalizedText;
  headlineStats: { value: string; label: LocalizedText }[];
  phases: CoachPhaseVideo[];
  keyTakeaways: LocalizedText[];
  coachingPoints: LocalizedText[];
  galleryImages: { src: string; caption: LocalizedText }[];
}

export interface TacticalVideoAnalysis {
  slug: string;
  index: string;
  title: LocalizedText;
  matchLabel: LocalizedText;
  videoSrc: string;
  posterSrc: string;
  duration: string;
  aspect: 'landscape' | 'vertical';
  formatNote: LocalizedText;
  focusQuestion?: LocalizedText;
}

export interface DataReportItem {
  slug: string;
  index: string;
  title: LocalizedText;
  match: LocalizedText;
  competition: LocalizedText;
  date: string;
  sourceEngine: LocalizedText;
  pagesCount: number;
  pdfSrc: string;
  coverImage: string;
  kpis: { value: string; label: LocalizedText; sub?: string }[];
  playerRows: {
    player: string;
    col1: string;
    col2: string;
    col3: string;
    col4: string;
    col5: string;
  }[];
  tableHeaders: [LocalizedText, LocalizedText, LocalizedText, LocalizedText, LocalizedText, LocalizedText];
  visualPlates: { src: string; title: LocalizedText }[];
}

export interface PlayerDossier {
  slug: string;
  matchGroupId: string;
  matchLabel: LocalizedText;
  competition: LocalizedText;
  matchDate: string;
  sourceEngine: LocalizedText;
  number: string;
  nameAr: string;
  nameEn: string;
  teamAr: string;
  teamEn: string;
  touches: string;
  progPass: string;
  passesPct: string;
  accent: string;
  metrics: { label: LocalizedText; value: string }[];
  relatedReportSlug: string;
  relatedCoachSlug: string;
  reportImage: string;
  reportPdf: string;
}

/* ==========================================================================
   SECTION 1: تقارير المدرب — COACH REPORTS (5 REAL REPORTS · 35 VIDEOS)
   ========================================================================== */
export const COACH_REPORTS: CoachReport[] = [
  {
    slug: 'ahly-vs-zamalek',
    index: '01',
    title: { ar: 'تحليل أداء الأهلي أمام الزمالك', en: 'Al Ahly vs Zamalek — Match Performance Analysis' },
    matchBadge: 'CAF CHAMPIONS LEAGUE FINAL',
    competition: { ar: 'نهائي دوري أبطال أفريقيا', en: 'CAF Champions League Final' },
    date: '27 / 11 / 2020',
    score: '2 – 1',
    formation: '4-2-1-3',
    focusTeam: { ar: 'النادي الأهلي', en: 'Al Ahly' },
    dataSource: { ar: 'فيديو المباراة (8 مقاطع) + بيانات iQStats', en: 'Match Video (8 Clips) + iQStats Data' },
    heroPoster: '/media/coach/ahly-zamalek/videos/media-5-1.jpg',
    slidesCount: 35,
    videosCount: 8,
    overview: {
      ar: 'تقرير فني موجه للجهاز الفني يغطي 58 حالة فيديو موزعة على 8 مقاطع: بناء اللعب، التقدم، الثلث الهجومي، التحول الهجومي والدفاعي، ومستويات الضغط الثلاثة، مدعومًا ببيانات iQStats.',
      en: 'Coach-directed performance report covering 58 video cases across 8 phase clips: Build-up, Progression, Final Third, Transitions, and three pressing blocks backed by iQStats data.',
    },
    headlineStats: [
      { value: '94%', label: { ar: 'دقة تمرير حمدي فتحي (37/39)', en: 'Hamdy Fathy Pass Acc. (37/39)' } },
      { value: '128', label: { ar: 'إجمالي ضغطات الفريق (حمدي 32)', en: 'Team Pressures (Hamdy 32)' } },
      { value: '70%', label: { ar: 'نجاح المراوغات (16 من 23)', en: 'Dribbles Won (16/23)' } },
      { value: '7 / 10', label: { ar: 'تسديدات على المرمى', en: 'Shots on Target' } },
    ],
    phases: [
      {
        id: 'az-buildup',
        phaseCode: '01 · BUILD UP',
        phaseTitle: { ar: 'بناء اللعب (8 حالات · 2:13)', en: 'Build-Up Play (8 Cases · 2:13)' },
        videoSrc: '/media/coach/ahly-zamalek/videos/media-5-1.mp4',
        posterSrc: '/media/coach/ahly-zamalek/videos/media-5-1.jpg',
        casesMeta: { ar: '8 حالات موزعة على المباراة (12′ – 68′)', en: '8 cases across match timeline (12′–68′)' },
        summary: {
          ar: 'البناء من الخط الخلفي لجذب ضغط الزمالك ثم كسره بنقل الكرة للمساحة، بدور محوري لحمدي فتحي في منطقة الـ6 لنقل الكرة من الثلث الأول للثاني.',
          en: 'Building from the back to attract Zamalek pressure and break it into space, anchored by Hamdy Fathy (#6) linking First to Middle Third.',
        },
        observations: [
          { ar: 'حمدي فتحي مرّر 37 تمريرة داخل شبكة البناء بدقة تمرير أرضي 94% (37/39).', en: 'Hamdy Fathy completed 37 passes inside the build-up network (94% ground pass accuracy: 37/39).' },
          { ar: 'حلول الخروج: الأطراف والكرات العالية، ونزول الجناح أو صانع الألعاب (10).', en: 'Progression outlets: flanks, lofted passes, and dropping winger / #10.' },
          { ar: 'ثِقل واضح على الجهة اليسرى (أجاي + علي معلول).', en: 'Pronounced left-side weight via Ajayi and Ali Maaloul.' },
        ],
        dataImages: [
          { src: '/media/coach/ahly-zamalek/images/image-6-1.png', caption: { ar: 'شبكة التمرير — الثلث الأول (iQStats)', en: 'Pass Network — First Third (iQStats)' } },
          { src: '/media/coach/ahly-zamalek/images/image-6-2.png', caption: { ar: 'شبكة التمرير — الثلث الأوسط (iQStats)', en: 'Pass Network — Middle Third (iQStats)' } },
          { src: '/media/coach/ahly-zamalek/images/image-6-3.png', caption: { ar: 'شبكة التمرير — الثلث الأخير (iQStats)', en: 'Pass Network — Final Third (iQStats)' } },
        ],
      },
      {
        id: 'az-progression',
        phaseCode: '02 · PROGRESSION',
        phaseTitle: { ar: 'التقدم بالكرة (9 حالات · 2:33)', en: 'Ball Progression (9 Cases · 2:33)' },
        videoSrc: '/media/coach/ahly-zamalek/videos/media-9-1.mp4',
        posterSrc: '/media/coach/ahly-zamalek/videos/media-9-1.jpg',
        casesMeta: { ar: '9 حالات (3′ – 85′)', en: '9 cases (3′–85′)' },
        summary: {
          ar: 'الأجنحة هي المسار الرئيسي للتقدم بالكرة: نمط اليمين يعتمد على نزول الشحات وتحرك هاني خلفه مع دعم لاعب الوسط لخلق لاعب زيادة.',
          en: 'Flanks serve as the main progression channel: El Shahat drops while Hany overlaps with central midfielder support to create an extra man.',
        },
        observations: [
          { ar: '16 مراوغة ناجحة من 23 للأهلي (70%) — 6/9 للشحات وهاني معًا على اليمين (67%).', en: '16/23 dribbles completed (70%) — El Shahat & Hany combined 6/9 on the right flank (67%).' },
          { ar: 'الشحات وأفشة الأكثر محاولات مراوغة (6 محاولات، 4 ناجحة لكل منهما).', en: 'El Shahat and Afsha topped dribble volume (6 attempts, 4 successful each).' },
        ],
      },
      {
        id: 'az-finalthird',
        phaseCode: '03 · FINAL THIRD',
        phaseTitle: { ar: 'الثلث الهجومي (5 حالات · 0:47)', en: 'Final Third (5 Cases · 0:47)' },
        videoSrc: '/media/coach/ahly-zamalek/videos/media-13-1.mp4',
        posterSrc: '/media/coach/ahly-zamalek/videos/media-13-1.jpg',
        summary: {
          ar: 'اللعب على الأطراف والاعتماد على العرضيات كحل أساسي للوصول لمنطقة الجزاء مع تقدم الأظهرة.',
          en: 'Wide-channel focus relying on crosses supported by advancing full-backs to enter the box.',
        },
        observations: [
          { ar: '10 تسديدات للأهلي منها 7 على المرمى — مروان محسن 3/3 وأفشة 2/2.', en: '10 shots total, 7 on target — Marwan Mohsen 3/3 and Afsha 2/2.' },
        ],
      },
      {
        id: 'az-att-trans',
        phaseCode: '04 · ATTACKING TRANSITION',
        phaseTitle: { ar: 'التحول الهجومي (10 حالات · 2:02)', en: 'Attacking Transition (10 Cases · 2:02)' },
        videoSrc: '/media/coach/ahly-zamalek/videos/media-17-1.mp4',
        posterSrc: '/media/coach/ahly-zamalek/videos/media-17-1.jpg',
        summary: {
          ar: 'مروان محسن كمحطة متقدمة بعد الاستعادة وأفشة حلقة الربط نحو الأطراف، لكن فقدان الكرة على المحطة سمح باستمرار ضغط المنافس أحيانًا.',
          en: 'Marwan Mohsen acted as the central outlet linked by Afsha toward wide lanes, though occasional miscontrols allowed Zamalek to sustain pressure.',
        },
        observations: [
          { ar: '7 حالات Miscontrol لمروان محسن (الأعلى مع أجاي) ودقة تمرير أرضي 62% (5/8).', en: 'Marwan Mohsen recorded 7 miscontrols (joint highest with Ajayi) and 62% ground passing (5/8).' },
          { ar: 'أفشة حقق دقة تمرير أرضي 87% (28 من 32).', en: 'Afsha posted 87% ground pass accuracy (28/32).' },
        ],
      },
      {
        id: 'az-def-trans',
        phaseCode: '05 · DEFENSIVE TRANSITION',
        phaseTitle: { ar: 'التحول الدفاعي (8 حالات · 1:39)', en: 'Defensive Transition (8 Cases · 1:39)' },
        videoSrc: '/media/coach/ahly-zamalek/videos/media-21-1.mp4',
        posterSrc: '/media/coach/ahly-zamalek/videos/media-21-1.jpg',
        summary: {
          ar: 'رد فعل سريع فور فقدان الكرة لكنه غالبًا بلاعب واحد فقط، ما سمح للمنافس بالمراوغة وكسر الضغط الأول والوصول السريع للثلث الأول.',
          en: 'Quick initial reaction after turnover, yet typically led by a single presser—allowing opponents to dribble past and exit into transition.',
        },
        observations: [
          { ar: '33 حالة تخطٍّ بالمراوغة (Dribbled Past) ضد لاعبي الأهلي في المباراة.', en: '33 dribbled-past incidents across the match.' },
          { ar: 'عمرو السولية وعلي معلول الأكثر تعرضًا للتخطي (8 مرات لكل منهما) وحمدي فتحي 7 مرات.', en: 'El Solia and Maaloul dribbled past 8 times each; Hamdy Fathy 7 times.' },
        ],
      },
      {
        id: 'az-high-press',
        phaseCode: '06A · HIGH PRESS',
        phaseTitle: { ar: 'الضغط العالي (6 حالات · 1:02)', en: 'High Press (6 Cases · 1:02)' },
        videoSrc: '/media/coach/ahly-zamalek/videos/media-26-1.mp4',
        posterSrc: '/media/coach/ahly-zamalek/videos/media-26-1.jpg',
        summary: {
          ar: 'الضغط العالي محدود وليس مستمرًا (7% فقط من الأفعال الدفاعية في ثلث الخصم) ويبدؤه مروان محسن لتوجيه المنافس لقرار محدد.',
          en: 'Selective high pressing (7% of defensive actions in opponent third), triggered by Marwan Mohsen to funnel build-up.',
        },
        observations: [
          { ar: '7% من الأفعال الدفاعية في ثلث الخصم مقابل 66% في الثلث الأوسط و27% في ثلث الأهلي.', en: 'Defensive action distribution: 7% opp. third, 66% middle third, 27% own third.' },
        ],
      },
      {
        id: 'az-mid-press',
        phaseCode: '06B · MEDIUM PRESS',
        phaseTitle: { ar: 'الضغط في الثلث الأوسط (6 حالات · 2:03)', en: 'Medium Press (6 Cases · 2:03)' },
        videoSrc: '/media/coach/ahly-zamalek/videos/media-28-1.mp4',
        posterSrc: '/media/coach/ahly-zamalek/videos/media-28-1.jpg',
        summary: {
          ar: 'المرحلة الدفاعية الأوضح (66% من الأفعال الدفاعية): الأجنحة ترتد للمساندة والـ10 يشارك في الضغط ومروان يبقى في Rest Attack.',
          en: 'Most prominent defensive block (66% of defensive actions): wingers drop in, #10 presses, while Marwan holds Rest Attack.',
        },
        observations: [
          { ar: 'حمدي فتحي قاد الضغط بـ32 ضغطة (25% من إجمالي 128 ضغطة للفريق).', en: 'Hamdy Fathy led pressing with 32 pressures (25% of team total 128).' },
        ],
      },
      {
        id: 'az-low-block',
        phaseCode: '06C · LOW BLOCK',
        phaseTitle: { ar: 'الضغط المنخفض (6 حالات · 1:27)', en: 'Low Block (6 Cases · 1:27)' },
        videoSrc: '/media/coach/ahly-zamalek/videos/media-30-1.mp4',
        posterSrc: '/media/coach/ahly-zamalek/videos/media-30-1.jpg',
        summary: {
          ar: 'تراجع بعدد كبير يقترب أحيانًا من 5 لاعبين في الخط الأخير لتقليص المساحات ودفع الزمالك للأطراف والعرضيات.',
          en: 'Compact low block occasionally forming a back 5 with dropping wingers to compress central space and force wide crosses.',
        },
        observations: [
          { ar: 'نسبة نجاح 100% في الصراعات الهوائية للاعبين المسجلين في بيانات iQStats.', en: '100% aerial duel success rate among logged players in iQStats report.' },
        ],
      },
    ],
    keyTakeaways: [
      { ar: 'البناء من الخلف لجذب ضغط الزمالك وكسره عبر حمدي فتحي (37 تمريرة، دقة 94%) مع تقدم عبر الأجنحة.', en: 'Build-up designed to bait pressure via Hamdy Fathy (37 passes, 94%) followed by flank progression.' },
      { ar: 'الضغط في الثلث الأوسط هو الشكل الدفاعي الأوضح (66% من الأفعال الدفاعية).', en: 'Mid-third pressing formed the primary defensive structure (66% of defensive actions).' },
    ],
    coachingPoints: [
      { ar: 'التحول الدفاعي: زيادة عدد اللاعبين القريبين من حامل الكرة لحظة الفقد لمعالجة 33 حالة Dribbled Past.', en: 'Defensive transition: add immediate numerical support around the ball carrier to address 33 dribbled-past events.' },
      { ar: 'التحول الهجومي: تنويع الحلول بدل الاعتماد على مروان محسن كمحطة وحيدة (7 Miscontrol) واستثمار أفشة والأطراف.', en: 'Attacking transition: diversify outlets beyond a single target (7 miscontrols) by leveraging Afsha and wide runners.' },
    ],
    galleryImages: [
      { src: '/media/coach/ahly-zamalek/images/image-6-1.png', caption: { ar: 'شبكة التمرير — الثلث الأول', en: 'Pass Network — First Third' } },
      { src: '/media/coach/ahly-zamalek/images/image-6-2.png', caption: { ar: 'شبكة التمرير — الثلث الأوسط', en: 'Pass Network — Middle Third' } },
      { src: '/media/coach/ahly-zamalek/images/image-6-3.png', caption: { ar: 'شبكة التمرير — الثلث الأخير', en: 'Pass Network — Final Third' } },
    ],
  },
  {
    slug: 'zamalek-vs-ahly',
    index: '02',
    title: { ar: 'تحليل أداء الزمالك أمام الأهلي', en: 'Zamalek vs Al Ahly — Match Performance Analysis' },
    matchBadge: 'CAF CHAMPIONS LEAGUE FINAL',
    competition: { ar: 'نهائي دوري أبطال أفريقيا', en: 'CAF Champions League Final' },
    date: '27 / 11 / 2020',
    score: '1 – 2',
    formation: '4-2-3-1 → 4-2-4 / 5-4-1',
    focusTeam: { ar: 'نادي الزمالك', en: 'Zamalek SC' },
    dataSource: { ar: 'فيديو المباراة (8 مقاطع) + iQStats الشوط الأول', en: 'Match Video (8 Clips) + iQStats 1st Half' },
    heroPoster: '/media/coach/zamalek-ahly/videos/media-5-1.jpg',
    slidesCount: 37,
    videosCount: 8,
    overview: {
      ar: 'عرض فني مفصّل من 37 شريحة و8 مقاطع فيديو مدمجة (48 حالة تكتيكية) يحلل مرونة تشكيل الزمالك بين 4-2-3-1 و4-2-4 و4-3-3 و5-4-1 أمام الأهلي مع خرائط وبيانات iQStats للشوط الأول.',
      en: '37-slide coach report with 8 embedded phase videos (48 tactical cases) dissecting Zamalek’s shifting shape (4-2-3-1 / 4-2-4 / 4-3-3 / 5-4-1) backed by 1st-half iQStats maps.',
    },
    headlineStats: [
      { value: '214', label: { ar: 'تمريرات شبكة البناء (ساسي 40)', en: 'Build-Up Network Passes (Sassi 40)' } },
      { value: '77%', label: { ar: 'نجاح المراوغات (20/26 · شيكابالا 4/4)', en: 'Dribbles Won (20/26 · Shikabala 4/4)' } },
      { value: '76%', label: { ar: 'من الضغطات في الثلث الأوسط', en: 'Pressures in Middle Third' } },
      { value: '22 (9)', label: { ar: 'استخلاص كرة (41% بنصف الأهلي)', en: 'Ball Recoveries (41% Opp. Half)' } },
    ],
    phases: [
      {
        id: 'za-buildup',
        phaseCode: '01 · BUILD UP',
        phaseTitle: { ar: 'بناء اللعب (7 حالات · 3:04)', en: 'Build-Up Play (7 Cases · 3:04)' },
        videoSrc: '/media/coach/zamalek-ahly/videos/media-5-1.mp4',
        posterSrc: '/media/coach/zamalek-ahly/videos/media-5-1.jpg',
        summary: {
          ar: 'إخراج الكرة عبر ثنائي الارتكاز طارق حامد (32 تمريرة) وفرجاني ساسي (40 تمريرة واستقبال 36) مع اللعب المباشر تحت الضغط.',
          en: 'Build-up orchestrated by pivot duo Tarek Hamed (32 passes) and Ferjani Sassi (40 passes, 36 received), shifting direct under heavy pressure.',
        },
        observations: [
          { ar: 'أقوى الروابط: فرجاني ساسي ↔ إسلام جابر (14 تمريرة) وساسي ↔ بن شرقي (13).', en: 'Top passing links: Sassi ↔ Islam Gaber (14) and Sassi ↔ Bencharki (13).' },
          { ar: 'الحارس شارك بـ5 تمريرات؛ نسبة نجاح الكرات العالية للحارس 25% (1/4).', en: 'GK logged 5 passes; 25% long/high pass accuracy (1/4).' },
        ],
        dataImages: [
          { src: '/media/coach/zamalek-ahly/images/image-6-1.png', caption: { ar: 'شبكة التمرير — الثلث الأول', en: 'Pass Network — First Third' } },
          { src: '/media/coach/zamalek-ahly/images/image-6-2.png', caption: { ar: 'شبكة التمرير — الثلث الأوسط', en: 'Pass Network — Middle Third' } },
          { src: '/media/coach/zamalek-ahly/images/image-6-3.png', caption: { ar: 'شبكة التمرير — الثلث الأخير', en: 'Pass Network — Final Third' } },
        ],
      },
      {
        id: 'za-progression',
        phaseCode: '02 · PROGRESSION',
        phaseTitle: { ar: 'التقدم بالكرة (6 حالات · 1:42)', en: 'Progression (6 Cases · 1:42)' },
        videoSrc: '/media/coach/zamalek-ahly/videos/media-10-1.mp4',
        posterSrc: '/media/coach/zamalek-ahly/videos/media-10-1.jpg',
        summary: {
          ar: 'تدوير المراكز بين الـ10 والأجنحة لخلق مساحات، مع لعب أرضي في العمق ومهارة فردية وتقدم الأظهرة.',
          en: 'Rotations between #10 and wingers opening pockets, paired with vertical ground play, 1v1 dribbling, and overlapping full-backs.',
        },
        observations: [
          { ar: '20 مراوغة ناجحة من 26 في الشوط الأول (77%): زيزو 5/7، شيكابالا 4/4 (100%).', en: '20/26 dribbles completed in 1st half (77%): Zizo 5/7, Shikabala 4/4 (100%).' },
        ],
        dataImages: [
          { src: '/media/coach/zamalek-ahly/images/image-11-1.png', caption: { ar: 'خريطة المراوغات — الشوط الأول (iQStats)', en: 'Dribbles Map — 1st Half (iQStats)' } },
        ],
      },
      {
        id: 'za-finalthird',
        phaseCode: '03 · FINAL THIRD',
        phaseTitle: { ar: 'الثلث الهجومي (10 حالات · 2:08)', en: 'Final Third (10 Cases · 2:08)' },
        videoSrc: '/media/coach/zamalek-ahly/videos/media-14-1.mp4',
        posterSrc: '/media/coach/zamalek-ahly/videos/media-14-1.jpg',
        summary: {
          ar: 'ثلاثة حلول رئيسية أمام تكتل الأهلي: العرضيات، التسديد من خارج المنطقة (6 من 9 تسديدات)، والمهارة الفردية كما في هدف شيكابالا.',
          en: 'Three main final-third tools against Ahly’s block: crosses, long-range shooting (6 of 9 shots outside the box), and 1v1 skill (Shikabala goal).',
        },
        observations: [
          { ar: '9 تسديدات للزمالك في الشوط الأول (4 على المرمى — شيكابالا 2/2).', en: '9 first-half shots (4 on target — Shikabala 2/2).' },
        ],
        dataImages: [
          { src: '/media/coach/zamalek-ahly/images/image-15-1.png', caption: { ar: 'خريطة التسديدات — الشوط الأول (iQStats)', en: 'Shots Map — 1st Half (iQStats)' } },
        ],
      },
      {
        id: 'za-att-trans',
        phaseCode: '04 · ATTACKING TRANSITION',
        phaseTitle: { ar: 'التحول الهجومي (7 حالات · 1:49)', en: 'Attacking Transition (7 Cases · 1:49)' },
        videoSrc: '/media/coach/zamalek-ahly/videos/media-18-1.mp4',
        posterSrc: '/media/coach/zamalek-ahly/videos/media-18-1.jpg',
        summary: {
          ar: 'استخدام المهارة الفردية ومصطفى محمد كنقطة متقدمة للخروج من الضغط السريع للأهلي بعد الاستعادة.',
          en: 'Using individual skill and Mostafa Mohamed as forward reference to escape Ahly’s immediate counter-press.',
        },
        observations: [
          { ar: '22 استخلاص كرة منها 9 في نصف الأهلي (41%)، ومصطفى محمد نجح في 3/4 مراوغات.', en: '22 ball recoveries (9 in Ahly’s half — 41%); Mostafa Mohamed 3/4 dribbles.' },
        ],
        dataImages: [
          { src: '/media/coach/zamalek-ahly/images/image-19-1.png', caption: { ar: 'خريطة استخلاص الكرة (iQStats)', en: 'Ball Recovery Map (iQStats)' } },
        ],
      },
      {
        id: 'za-def-trans',
        phaseCode: '05 · DEFENSIVE TRANSITION',
        phaseTitle: { ar: 'التحول الدفاعي (7 حالات · 1:11)', en: 'Defensive Transition (7 Cases · 1:11)' },
        videoSrc: '/media/coach/zamalek-ahly/videos/media-22-1.mp4',
        posterSrc: '/media/coach/zamalek-ahly/videos/media-22-1.jpg',
        summary: {
          ar: 'رد فعل يتغيّر حسب مكان الفقد: ضغط عالٍ فوري عند الفقد في الثلث الأخير، مقابل ارتداد وتنظيم بـ3 لاعبي Rest Defense عند الفقد في الثلث الأول/الثاني.',
          en: 'Zone-dependent reaction: aggressive immediate counter-press in final third vs dropping into 3-man rest defence after deeper turnovers.',
        },
        observations: [
          { ar: '11 حالة Dribbled Past، و8 أخطاء مرتكبة (مصطفى محمد 4)، ونجاح تدخلات 58% (11/19).', en: '11 dribbled-past incidents, 8 fouls committed (Mostafa Mohamed 4), 58% tackle success (11/19).' },
        ],
        dataImages: [
          { src: '/media/coach/zamalek-ahly/images/image-23-1.png', caption: { ar: 'خريطة المخالفات والتدخلات (iQStats)', en: 'Fouls & Tackles Map (iQStats)' } },
        ],
      },
      {
        id: 'za-high-press',
        phaseCode: '06A · HIGH PRESS',
        phaseTitle: { ar: 'الضغط العالي (3 حالات · 0:42)', en: 'High Press (3 Cases · 0:42)' },
        videoSrc: '/media/coach/zamalek-ahly/videos/media-27-1.mp4',
        posterSrc: '/media/coach/zamalek-ahly/videos/media-27-1.jpg',
        summary: {
          ar: 'أوضح صور الضغط العالي عند ضربة مرمى الأهلي بتقارب شبه Man-to-Man لإجباره على الكرة الطويلة.',
          en: 'Sharpest high-press trigger on Ahly goal kicks using tight man-oriented marking to force long balls.',
        },
        observations: [
          { ar: '8% من ضغطات الشوط الأول في ثلث الأهلي (3 من 38 ضغطة).', en: '8% of 1st-half pressures occurred in Ahly’s defensive third (3/38).' },
        ],
      },
      {
        id: 'za-mid-press',
        phaseCode: '06B · MEDIUM PRESS',
        phaseTitle: { ar: 'الضغط المتوسط (6 حالات · 2:15)', en: 'Medium Press (6 Cases · 2:15)' },
        videoSrc: '/media/coach/zamalek-ahly/videos/media-29-1.mp4',
        posterSrc: '/media/coach/zamalek-ahly/videos/media-29-1.jpg',
        summary: {
          ar: 'تنظيم واضح قريب من 4-3-3 بين الدفاع والوسط لتقليص المساحات — 76% من ضغطات الشوط الأول (29 من 38).',
          en: 'Organized 4-3-3 mid-block closing central lanes — accounting for 76% of 1st-half pressures (29/38).',
        },
        observations: [
          { ar: 'مصطفى محمد وأحمد عيد الأكثر ضغطًا في الشوط الأول (7 ضغطات لكل منهما).', en: 'Mostafa Mohamed and Ahmed Eid topped 1st-half pressures (7 each).' },
        ],
      },
      {
        id: 'za-low-block',
        phaseCode: '06C · LOW BLOCK',
        phaseTitle: { ar: 'الضغط المنخفض (حالتان · 0:26)', en: 'Low Block (2 Cases · 0:26)' },
        videoSrc: '/media/coach/zamalek-ahly/videos/media-31-1.mp4',
        posterSrc: '/media/coach/zamalek-ahly/videos/media-31-1.jpg',
        summary: {
          ar: 'تحوّل التنظيم حتى 5-4-1 مع ارتداد الأجنحة لمنع الاختراق من العمق وإجبار الأهلي على العرضيات.',
          en: 'Compressing into a 5-4-1 low block with tracking wingers to seal central penetration.',
        },
        observations: [
          { ar: 'توزيع الأفعال الدفاعية: 16% في ثلث الأهلي، 53% في الوسط، 32% في ثلث الزمالك.', en: 'Defensive actions split: 16% opp. third, 53% middle, 32% own third.' },
        ],
        dataImages: [
          { src: '/media/coach/zamalek-ahly/images/image-32-1.png', caption: { ar: 'خريطة حرارة الضغط (iQStats)', en: 'Pressure Heatmap (iQStats)' } },
          { src: '/media/coach/zamalek-ahly/images/image-32-2.png', caption: { ar: 'توزيع الأفعال الدفاعية', en: 'Defensive Actions Distribution' } },
          { src: '/media/coach/zamalek-ahly/images/image-32-3.png', caption: { ar: 'خريطة الصراعات الهوائية', en: 'Air Challenges Map' } },
        ],
      },
    ],
    keyTakeaways: [
      { ar: 'ساسي (40 تمريرة) وطارق حامد (32) قادا البناء، وتدوير المراكز والمهارة الفردية (77% مراوغات) صنعت الاختراق.', en: 'Sassi (40) & Hamed (32) anchored build-up, while front-line rotations & 77% dribble success unlocked progression.' },
      { ar: 'الضغط المتوسط بشكل 4-3-3 شكّل 76% من ضغطات الشوط الأول مقابل 5-4-1 عند التراجع المنخفض.', en: '4-3-3 mid-block generated 76% of 1st-half pressures, morphing into 5-4-1 in deep defending.' },
    ],
    coachingPoints: [
      { ar: 'بحث فجوة التحول الدفاعي عند الفقد في الثلث الأول أو الثاني (11 حالة Dribbled Past).', en: 'Evaluate defensive transition drop-off on deep/mid turnovers (11 dribbled-past events).' },
      { ar: 'بدائل البناء عند فرض رقابة لصيقة على ساسي وطارق حامد بدل الاكتفاء بالكرات الطويلة.', en: 'Develop build-up alternatives when Sassi and Tarek Hamed are tightly marked.' },
    ],
    galleryImages: [
      { src: '/media/coach/zamalek-ahly/images/image-6-1.png', caption: { ar: 'شبكة التمرير — الثلث الأول', en: 'Pass Network — First Third' } },
      { src: '/media/coach/zamalek-ahly/images/image-32-1.png', caption: { ar: 'خريطة الضغط الحرارية', en: 'Pressure Heatmap' } },
      { src: '/media/coach/zamalek-ahly/images/image-15-1.png', caption: { ar: 'خريطة التسديدات', en: 'Shots Map' } },
    ],
  },
  {
    slug: 'real-madrid-vs-leipzig',
    index: '03',
    title: { ar: 'ريال مدريد × آر بي لايبزيج', en: 'Real Madrid vs RB Leipzig — UCL Performance Report' },
    matchBadge: 'UEFA CHAMPIONS LEAGUE',
    competition: { ar: 'دوري أبطال أوروبا', en: 'UEFA Champions League' },
    date: '22 / 10 / 2026',
    score: '4 – 1',
    formation: '4-4-2 Mid Block',
    focusTeam: { ar: 'ريال مدريد', en: 'Real Madrid' },
    dataSource: { ar: '5 فيديوهات مراحل كاملة + تقرير iQStats', en: '5 Full Phase Videos + iQStats Report' },
    heroPoster: '/media/coach/real-madrid-leipzig/videos/media1.jpg',
    slidesCount: 18,
    videosCount: 5,
    overview: {
      ar: 'قراءة تكتيكية للمراحل الخمس لفوز ريال مدريد 4–1 على لايبزيج: كل مرحلة تجمع بين فيديو كامل وشرح تكتيكي و3 أرقام موثقة من تقرير iQStats مع توضيح صريح لأي جانب يُثبته الفيديو لا البيانات.',
      en: 'Five-phase tactical report of Real Madrid’s 4–1 win over RB Leipzig: every phase pairs full video evidence with tactical explanation and 3 verified iQStats figures.',
    },
    headlineStats: [
      { value: '94%', label: { ar: 'دقة التمرير الأرضي (382/405)', en: 'Ground Pass Accuracy (382/405)' } },
      { value: '74', label: { ar: 'تمريرة داخل مثلث اليمين (8–15–20)', en: 'Passes in Right Triangle (8–15–20)' } },
      { value: '99', label: { ar: 'حالة ضغط (كامافينجا وكاريراس 18)', en: 'Pressures (Camavinga & Carreras 18)' } },
      { value: '73%', label: { ar: 'نجاح الصراعات الهوائية (8/11)', en: 'Aerial Duels Won (8/11)' } },
    ],
    phases: [
      {
        id: 'rm-buildup',
        phaseCode: '01 · BUILD-UP & PROGRESSION',
        phaseTitle: { ar: 'بناء اللعب وتطوير الهجمة', en: 'Build-Up & Progression' },
        videoSrc: '/media/coach/real-madrid-leipzig/videos/media1.mp4',
        posterSrc: '/media/coach/real-madrid-leipzig/videos/media1.jpg',
        summary: {
          ar: 'نزول سيلفا (20) وكامافينجا (6) لقاعدة البناء، وتكرار نمط مثلث اليمين فالفيردي ↔ جولر ↔ سيلفا (74 تمريرة) لكسر الضغط.',
          en: 'Silva (#20) and Camavinga (#6) drop into the base while the right-side triangle Valverde ↔ Güler ↔ Silva (74 passes) breaks pressure.',
        },
        observations: [
          { ar: '419 تمريرة في الشبكة الكاملة؛ فالفيردي وهاوسن الأكثر تمريرًا (55 لكل منهما)، هاوسن 51/51 تمرير أرضي (100%).', en: '419 network passes; Valverde & Huijsen led with 55 each (Huijsen 51/51 ground passes, 100%).' },
          { ar: 'أقوى رابط: فالفيردي ← جولر (20 تمريرة) وجولر ← فالفيردي (14) بإجمالي 34 تمريرة.', en: 'Strongest link: Valverde ↔ Güler (34 combined passes: 20 + 14).' },
          { ar: 'يسارًا: كاريراس ← فينيسيوس (11) وفينيسيوس ← بيلنجهام (12).', en: 'Left flank triangle: Carreras → Vinicius (11) and Vinicius → Bellingham (12).' },
        ],
        dataImages: [
          { src: '/media/coach/real-madrid-leipzig/images/image3.jpeg', caption: { ar: 'شبكة التمرير حسب الأثلاث (iQStats)', en: 'Pass Network by Third (iQStats)' } },
          { src: '/media/coach/real-madrid-leipzig/images/image4.jpeg', caption: { ar: 'شبكة التمرير الكاملة (419 تمريرة)', en: 'Full Pass Network (419 Passes)' } },
        ],
      },
      {
        id: 'rm-highpress',
        phaseCode: '02 · HIGH PRESS',
        phaseTitle: { ar: 'الضغط العالي (Man-to-Man)', en: 'High Press (Man-to-Man)' },
        videoSrc: '/media/coach/real-madrid-leipzig/videos/media2.mp4',
        posterSrc: '/media/coach/real-madrid-leipzig/videos/media2.jpg',
        summary: {
          ar: 'ضغط رجل لرجل على خط بناء لايبزيج لتقليص الخيارات القصيرة وإجباره على الكرات الطويلة ثم الفوز بالصراع الهوائي (8/11) والكرة الثانية.',
          en: 'Man-to-man pressing on Leipzig’s build-up forcing direct long balls won at 73% aerially (8/11).',
        },
        observations: [
          { ar: '99 ضغطة في المباراة: كامافينجا (18)، كاريراس (18)، سيلفا (16)؛ و73 ضغطة في الحارتين اليسريين.', en: '99 pressures led by Camavinga (18), Carreras (18), Silva (16); 73 on the two left corridors.' },
          { ar: '8 من 11 صراعًا هوائيًا ناجحًا (73%)؛ فالفيردي 2/2.', en: '8/11 aerial duels won (73%); Valverde 2/2.' },
        ],
        dataImages: [
          { src: '/media/coach/real-madrid-leipzig/images/image6.jpeg', caption: { ar: 'خريطة حرارة الضغط (الشوطان)', en: 'Pressure Heatmap (Both Halves)' } },
          { src: '/media/coach/real-madrid-leipzig/images/image7.jpeg', caption: { ar: 'خريطة الصراعات الهوائية (8/11)', en: 'Aerial Challenges Map (8/11)' } },
        ],
      },
      {
        id: 'rm-midblock',
        phaseCode: '03 · MID BLOCK',
        phaseTitle: { ar: 'الضغط المتوسط (كتلة 4-4-2)', en: 'Mid Block (4-4-2 Compactness)' },
        videoSrc: '/media/coach/real-madrid-leipzig/videos/media3.mp4',
        posterSrc: '/media/coach/real-madrid-leipzig/videos/media3.jpg',
        summary: {
          ar: 'تنظيم 4-4-2 يقلل المسافات بين الخطوط ويخلق تفوقًا عدديًا في جهة الكرة لحماية العمق.',
          en: 'Compact 4-4-2 block compressing vertical distances and shifting ball-side to protect central lanes.',
        },
        observations: [
          { ar: '182 فعلًا دفاعيًا: 44% في ثلث مدريد، 32% في الوسط، 24% في ثلث لايبزيج (أعلى كثافة 25% أمام المنطقة).', en: '182 defensive actions: 44% own third, 32% mid third, 24% opp. third (25% peak in front of box).' },
        ],
        dataImages: [
          { src: '/media/coach/real-madrid-leipzig/images/image9.jpeg', caption: { ar: 'توزيع الأفعال الدفاعية (182 فعلًا)', en: 'Defensive Actions Distribution (182)' } },
        ],
      },
      {
        id: 'rm-att-trans',
        phaseCode: '04 · ATTACKING TRANSITIONS',
        phaseTitle: { ar: 'التحولات الهجومية', en: 'Attacking Transitions' },
        videoSrc: '/media/coach/real-madrid-leipzig/videos/media4.mp4',
        posterSrc: '/media/coach/real-madrid-leipzig/videos/media4.jpg',
        summary: {
          ar: 'سرعة نقل الكرة بعد الاستعادة واستغلال المهارات الفردية وسرعة الأجنحة خلف دفاع لايبزيج غير المنظم.',
          en: 'Rapid vertical release after recovery leveraging 1v1 ball carrying and wing speed behind Leipzig’s unorganized backline.',
        },
        observations: [
          { ar: '14/21 دريبل ناجح (67%): جولر 5/5، كامافينجا 3/3، فينيسيوس 2/2 مقابل مبابي 1/6 (16%).', en: '14/21 dribbles won (67%): Güler 5/5, Camavinga 3/3, Vinicius 2/2; Mbappé 1/6 (16%).' },
          { ar: '10 تسديدات منها 6 على المرمى (جولر 2/3، فينيسيوس 2/2، سيلفا 1/1، فالفيردي 1/1).', en: '10 shots, 6 on target (Güler 2/3, Vinicius 2/2, Silva 1/1, Valverde 1/1).' },
        ],
        dataImages: [
          { src: '/media/coach/real-madrid-leipzig/images/image11.jpeg', caption: { ar: 'خريطة المراوغات (14/21)', en: 'Dribbles Map (14/21)' } },
          { src: '/media/coach/real-madrid-leipzig/images/image12.jpeg', caption: { ar: 'خريطة التسديدات (6/10 على المرمى)', en: 'Shots Map (6/10 On Target)' } },
        ],
      },
      {
        id: 'rm-def-trans',
        phaseCode: '05 · DEFENSIVE TRANSITIONS',
        phaseTitle: { ar: 'التحولات الدفاعية والضغط العكسي', en: 'Defensive Transitions & Counter-Press' },
        videoSrc: '/media/coach/real-madrid-leipzig/videos/media5.mp4',
        posterSrc: '/media/coach/real-madrid-leipzig/videos/media5.jpg',
        summary: {
          ar: 'ضغط عكسي فوري بمشاركة خط الهجوم (فينيسيوس 10 ضغطات، جولر 7)، وعند فشل الضغط العكسي يُلجأ للمخالفة التكتيكية.',
          en: 'Immediate counter-pressing including front-line workrate (Vinicius 10 pressures, Güler 7), backed by tactical fouls when bypassed.',
        },
        observations: [
          { ar: '24 استعادة كرة (6 في نصف لايبزيج: كاريراس 2، جولر وكامافينجا وفينيسيوس وروديجر 1 لكل منهم).', en: '24 recoveries (6 in Leipzig’s half).' },
          { ar: '11 مخالفة مرتكبة (5 منها في نصف لايبزيج بالشوط الأول — كامافينجا 3).', en: '11 fouls committed (5 in opponent half during 1st half — Camavinga 3).' },
        ],
        dataImages: [
          { src: '/media/coach/real-madrid-leipzig/images/image14.jpeg', caption: { ar: 'خريطة المخالفات المرتكبة (11)', en: 'Fouls Committed Map (11)' } },
          { src: '/media/coach/real-madrid-leipzig/images/image15.jpeg', caption: { ar: 'خريطة استعادات الكرة (24)', en: 'Ball Recoveries Map (24)' } },
        ],
      },
    ],
    keyTakeaways: [
      { ar: 'بناء هادئ من الجبهة اليمنى بمثلث جولر–فالفيردي–سيلفا (74 تمريرة) ودقة تمرير أرضي 94%.', en: 'Composed right-channel build-up via Güler–Valverde–Silva triangle (74 passes) and 94% ground pass accuracy.' },
      { ar: '42% من الأفعال الهجومية في الثلث الأخير و97 فعلًا على حدود منطقة الجزاء مع 6/10 تسديدات على المرمى.', en: '42% of attacking actions in final third with 6/10 shots on target and 73% aerial win rate.' },
    ],
    coachingPoints: [
      { ar: 'متابعة أرقام مبابي في المباراة: 1/6 دريبل (16%) و0/2 تسديد على المرمى ودقة تمرير أرضي 78%.', en: 'Review Mbappé’s output in this fixture: 1/6 dribbles (16%), 0/2 shots on target, 78% ground passing.' },
    ],
    galleryImages: [
      { src: '/media/coach/real-madrid-leipzig/images/image3.jpeg', caption: { ar: 'شبكة التمرير حسب الأثلاث', en: 'Pass Network by Third' } },
      { src: '/media/coach/real-madrid-leipzig/images/image4.jpeg', caption: { ar: 'شبكة التمرير الكاملة (419 تمريرة)', en: 'Full Pass Network (419)' } },
      { src: '/media/coach/real-madrid-leipzig/images/image6.jpeg', caption: { ar: 'خريطة حرارة الضغط', en: 'Pressure Heatmap' } },
      { src: '/media/coach/real-madrid-leipzig/images/image12.jpeg', caption: { ar: 'خريطة التسديدات', en: 'Shots Map' } },
    ],
  },
  {
    slug: 'chelsea-vs-brighton',
    index: '04',
    title: { ar: 'تشيلسي × برايتون — تقرير تكتيكي', en: 'Chelsea vs Brighton — Tactical Match Report' },
    matchBadge: 'PREMIER LEAGUE',
    competition: { ar: 'الدوري الإنجليزي الممتاز', en: 'Premier League' },
    date: '30 / 08 / 2026',
    score: '4 – 3',
    formation: '3-4-2-1 / 5-3-2',
    focusTeam: { ar: 'تشيلسي', en: 'Chelsea' },
    dataSource: { ar: '6 فيديوهات مراحل كاملة + بيانات صاحب الدفتر / iQStats', en: '6 Full Phase Videos + Sahib Aldaftar / iQStats' },
    heroPoster: '/media/coach/chelsea-brighton/videos/media1.jpg',
    slidesCount: 16,
    videosCount: 6,
    overview: {
      ar: 'تقرير تحليل تكتيكي من 16 شريحة و6 مقاطع فيديو مدمجة كاملة لمباراة تشيلسي 4–3 برايتون، يتناول التحول من البناء الأرضي قبل الهدف الأول إلى الكرات الطويلة والكرة الثانية، والـCut-backs، والضغط العالي والمتوسط (5-3-2) وخرائط 3D.',
      en: '16-slide tactical report with 6 complete embedded phase videos dissecting Chelsea’s 4–3 win over Brighton: ground build-up shift to long balls & second balls, cut-backs, high press, 5-3-2 mid block, and 3D spatial towers.',
    },
    headlineStats: [
      { value: '101', label: { ar: 'التمريرات (دقة 65%)', en: 'Passes (65% Accuracy)' } },
      { value: '61', label: { ar: 'الضغط الدفاعي (هاتو وبالمر 11)', en: 'Pressures (Hato & Palmer 11)' } },
      { value: '75%', label: { ar: 'نجاح المراوغات (6/8)', en: 'Dribbles Won (6/8)' } },
      { value: '20%', label: { ar: 'المواجهات الهوائية (4/20)', en: 'Aerial Duels Won (4/20)' } },
    ],
    phases: [
      {
        id: 'cb-buildup',
        phaseCode: '01 · BUILD-UP',
        phaseTitle: { ar: 'بناء اللعب', en: 'Build-Up Play' },
        videoSrc: '/media/coach/chelsea-brighton/videos/media1.mp4',
        posterSrc: '/media/coach/chelsea-brighton/videos/media1.jpg',
        summary: {
          ar: 'قبل الهدف الأول بدأ تشيلسي بالتمريرات الأرضية من اليمين عبر نيتو وفوفانا مع هبوط لافيا بين المدافعين ودعم بالمر، ثم زاد الاعتماد على الكرات الطويلة والمنافسة على الكرة الثانية تحت ضغط برايتون.',
          en: 'Initial right-flank ground build-up (Neto, Fofana, dropping Lavia & Palmer) shifted toward direct long balls and second-ball organization under Brighton’s press.',
        },
        observations: [
          { ar: 'العامل الأبرز في زيادة اللعب المباشر كان ضغط برايتون القوي، بينما جعل تنظيم الكرة الثانية الحل قابلاً للتنفيذ.', en: 'Brighton’s pressing intensity drove more direct play, made viable by Chelsea’s second-ball positioning.' },
        ],
        dataImages: [
          { src: '/media/coach/chelsea-brighton/images/image2.png', caption: { ar: 'بيانات وخريطة بناء اللعب', en: 'Build-Up Data Visual' } },
        ],
      },
      {
        id: 'cb-prog',
        phaseCode: '02 · PROGRESSION & FINAL THIRD',
        phaseTitle: { ar: 'تطوير الهجمة والثلث الأخير', en: 'Progression & Final Third' },
        videoSrc: '/media/coach/chelsea-brighton/videos/media2.mp4',
        posterSrc: '/media/coach/chelsea-brighton/videos/media2.jpg',
        summary: {
          ar: 'الاعتماد على المهارة الفردية والعرضيات الأرضية والتمريرات العكسية المنخفضة (Cut-backs) خاصة من اليمين، مع وصول حتى 4 لاعبين داخل منطقة الجزاء.',
          en: 'Progression through 1v1 dribbling and low cut-backs from the right, populating the box with up to four attackers.',
        },
        observations: [
          { ar: '12 تسديدة بالمرحلة المسجلة منها 1 على المرمى (هدف بالمر 74\')، و6/8 مراوغات ناجحة (جواو بيدرو 3/3).', en: '12 shots (1 on target — Palmer 74\') and 6/8 dribbles (Joao Pedro 3/3).' },
        ],
      },
      {
        id: 'cb-att-trans',
        phaseCode: '03 · ATTACKING TRANSITIONS',
        phaseTitle: { ar: 'التحولات الهجومية', en: 'Attacking Transitions' },
        videoSrc: '/media/coach/chelsea-brighton/videos/media3.mp4',
        posterSrc: '/media/coach/chelsea-brighton/videos/media3.jpg',
        summary: {
          ar: 'استعادات متعددة في الثلث الدفاعي مع محاولة الخروج بالتمرير أو المهارة الفردية، لكن الفاعلية لم تكن ثابتة مع فقدان الكرة أحيانًا أثناء الخروج.',
          en: 'Frequent defensive-third recoveries transitioning via passing or carrying, though inconsistent retention occasionally surrendered possession early.',
        },
        observations: [
          { ar: '14 استخلاص كرة منها 7 في نصف ملعب المنافس (50%).', en: '14 ball recoveries with 7 inside Brighton’s half (50%).' },
        ],
      },
      {
        id: 'cb-def-trans',
        phaseCode: '04 · DEFENSIVE TRANSITIONS',
        phaseTitle: { ar: 'التحولات الدفاعية', en: 'Defensive Transitions' },
        videoSrc: '/media/coach/chelsea-brighton/videos/media4.mp4',
        posterSrc: '/media/coach/chelsea-brighton/videos/media4.jpg',
        summary: {
          ar: 'محاولة تأخير هجمة المنافس فور الفقدان حتى يستعيد بقية اللاعبين مواقعهم الدفاعية.',
          en: 'Delaying opponent progression immediately upon turnover to allow recovery runs into defensive shape.',
        },
        observations: [
          { ar: 'استقبال 3 أهداف بعد التقدم 3–0 (35\'، 63\' عكسي، 96\') ونجاح المواجهات الأرضية 69% (9/13).', en: 'Conceded 3 goals after leading 3–0 (35\', 63\' OG, 96\'); ground duels 69% (9/13).' },
        ],
      },
      {
        id: 'cb-highpress',
        phaseCode: '05 · HIGH PRESS',
        phaseTitle: { ar: 'الضغط العالي', en: 'High Press' },
        videoSrc: '/media/coach/chelsea-brighton/videos/media5.mp4',
        posterSrc: '/media/coach/chelsea-brighton/videos/media5.jpg',
        summary: {
          ar: 'الضغط بـ3 لاعبين في البداية وخلق تفوق عددي لاعتراض التمريرات، مقابل كشف مساحات خطرة عندما يكسر برايتون الخط الأول.',
          en: 'Initial 3-player high press producing interceptions via local overloads, while exposing space whenever Brighton played through.',
        },
        observations: [
          { ar: '61 حالة ضغط دفاعي بقيادة بالمر (11) وهاتو (11) وغوستو (8).', en: '61 defensive pressures led by Palmer (11), Hato (11), and Gusto (8).' },
        ],
      },
      {
        id: 'cb-midpress',
        phaseCode: '06 · MID PRESS',
        phaseTitle: { ar: 'الضغط المتوسط (شكل 5-3-2)', en: 'Mid Press (5-3-2 Compactness)' },
        videoSrc: '/media/coach/chelsea-brighton/videos/media6.mp4',
        posterSrc: '/media/coach/chelsea-brighton/videos/media6.jpg',
        summary: {
          ar: 'اعتماد شكل 5-3-2 لإغلاق خطوط التمرير والانكماش المتماسك داخل المنطقة أثناء فترات الضغط المستمر والركنيات.',
          en: 'Settling into a 5-3-2 mid-block closing central passing lanes and defending compactly inside the box during sustained spells.',
        },
        observations: [
          { ar: 'المواجهات الهوائية مثّلت التحدي الأكبر: فوز 4 من 20 فقط (20%).', en: 'Aerial contests remained the biggest vulnerability: 4/20 won (20%).' },
        ],
      },
    ],
    keyTakeaways: [
      { ar: 'اللعب الطويل جمع بين استغلال المساحات والكرة الثانية وبين كونه حلاً عمليًا لضغط برايتون القوي.', en: 'Direct play combined space exploitation and second-ball control as a pragmatic response to Brighton’s press.' },
      { ar: 'فاعلية الجبهة اليمنى في البناء الأرضي والـCut-backs مقابل ثغرة المواجهات الهوائية (20%).', en: 'Strong right-flank build-up and cut-backs contrasted with a 20% aerial duel win rate.' },
    ],
    coachingPoints: [
      { ar: 'معالجة الصراعات الهوائية (4/20) وتأمين الاحتفاظ بالكرة في التحولات الهجومية.', en: 'Address aerial duel deficit (4/20) and ball retention immediately after defensive-third recoveries.' },
    ],
    galleryImages: [
      { src: '/media/coach/chelsea-brighton/images/image16.png', caption: { ar: 'خريطة دبابيس التسديد ثلاثية الأبعاد (iQStats)', en: '3D Shot Pins View' } },
      { src: '/media/coach/chelsea-brighton/images/image17.png', caption: { ar: 'أبراج استخلاص الكرة ثلاثية الأبعاد', en: '3D Ball Recovery Towers' } },
      { src: '/media/coach/chelsea-brighton/images/image18.png', caption: { ar: 'أبراج المواجهات المكسوبة ثلاثية الأبعاد', en: '3D Duels Won Towers' } },
    ],
  },
  {
    slug: 'aluminium-vs-sohag',
    index: '05',
    title: { ar: 'الألمنيوم × سوهاج — تحليل أداء المباراة', en: 'Aluminium FC vs Sohag FC — Match Analysis' },
    matchBadge: 'SECOND DIVISION · EGYPT',
    competition: { ar: 'دوري ممتاز ب', en: 'Egyptian Second Division' },
    date: '04 / 11 / 2026',
    score: '3 – 2',
    formation: '4-3-3 → 4-2-4 (2nd Half)',
    focusTeam: { ar: 'نادي الألمنيوم', en: 'Aluminium FC' },
    dataSource: { ar: '8 مقاطع فيديو حالات + تقرير iQStats', en: '8 Case Videos + iQStats Report' },
    heroPoster: '/media/coach/aluminium-sohag/videos/media1.jpg',
    slidesCount: 15,
    videosCount: 8,
    overview: {
      ar: 'تقرير أداء فني شامل لفوز الألمنيوم 3–2 على سوهاج عبر 8 مقاطع فيديو مدمجة: بناء اللعب والتفوق العددي 5 ضد 4 (هدفان من الجبهة اليمنى)، التحولات (Rest Defence 3v2 وثغرة الظهير الأيسر)، مرجعيات اللاعبين، والضغط العالي Man-to-Man.',
      en: 'Comprehensive match report of Aluminium FC’s 3–2 victory over Sohag FC with 8 embedded video cases covering 5v4 build-up superiority (2 right-flank goals), 3v2 rest defence, left-back exposure, player references, and man-to-man press errors.',
    },
    headlineStats: [
      { value: '3 – 2', label: { ar: 'فوز الألمنيوم (هدفان من اليمين)', en: 'Aluminium Win (2 Right-Flank Goals)' } },
      { value: '5v4', label: { ar: 'تفوق عددي بدخول الظهير الأيمن للعمق', en: 'Numerical Superiority via Inverted RB' } },
      { value: '3v2', label: { ar: 'تأمين الـ Rest Defence في التحول', en: 'Rest Defence Structure (3v2)' } },
      { value: '8 Clips', label: { ar: 'حالات فيديو مصورة ومشروحة', en: 'Embedded Match Case Videos' } },
    ],
    phases: [
      {
        id: 'as-buildup-1',
        phaseCode: '01A · BUILD-UP SUPERIORITY',
        phaseTitle: { ar: 'شكل بناء اللعب والتفوق العددي (5 ضد 4)', en: 'Build-Up Shape & 5v4 Superiority' },
        videoSrc: '/media/coach/aluminium-sohag/videos/media1.mp4',
        posterSrc: '/media/coach/aluminium-sohag/videos/media1.jpg',
        summary: {
          ar: 'البناء من قلبي الدفاع والارتكاز رقم 6 مع دخول الظهير الأيمن للعمق وتبادل المراكز — نتج عن الجبهة اليمنى هدفان.',
          en: 'CBs + #6 build-up with inverted RB creating 5v4 superiority and rotations yielding 2 goals from the right corridor.',
        },
        observations: [
          { ar: 'شبكة iQStats تؤكد أقوى روابط الثلث الأول بين الحارس (1) وقلبي الدفاع (2، 3) والارتكاز رقم 6.', en: 'iQStats network confirms strongest 1st-third links between GK (#1), CBs (#2, #3), and #6.' },
        ],
        dataImages: [
          { src: '/media/coach/aluminium-sohag/images/image2.png', caption: { ar: 'شبكة التمرير حسب الأثلاث (iQStats)', en: 'Build-Up Pass Network (iQStats)' } },
        ],
      },
      {
        id: 'as-buildup-2',
        phaseCode: '01B · LONG BALLS FOR #10',
        phaseTitle: { ar: 'الكرات الطويلة لكسر الخطوط وفتح المساحة للـ10', en: 'Line-Breaking Long Balls for #10' },
        videoSrc: '/media/coach/aluminium-sohag/videos/media2.mp4',
        posterSrc: '/media/coach/aluminium-sohag/videos/media2.jpg',
        summary: {
          ar: 'كرة عالية من المدافع بالتزامن مع حركة الجناح لسحب الظهير المنافس وخلق مساحة مباشرة للاعب رقم 10.',
          en: 'Defender lofts ball over lines as the winger pins/drags the opposing full-back, opening space for #10.',
        },
        observations: [
          { ar: 'ملاحظة توقيت تحرك الجناح قبل خروج الكرة من قدم المدافع.', en: 'Key trigger: winger’s decoy movement timed ahead of the long pass release.' },
        ],
      },
      {
        id: 'as-buildup-3',
        phaseCode: '01C · 2ND HALF 4-2-4',
        phaseTitle: { ar: 'الشوط الثاني: كرات طويلة من الحارس وشكل 4-2-4', en: '2nd Half: GK Long Balls & 4-2-4' },
        videoSrc: '/media/coach/aluminium-sohag/videos/media3.mp4',
        posterSrc: '/media/coach/aluminium-sohag/videos/media3.jpg',
        summary: {
          ar: 'زيادة الاعتماد على الكرات الطويلة من الحارس بتشكيل 4-2-4 للقتال على الكرة الثانية.',
          en: 'Shift to 4-2-4 shape off goalkeeper long balls targeting second-ball duels.',
        },
        observations: [
          { ar: 'رصد كثافة اللاعبين حول منطقة سقوط الكرة الثانية.', en: 'Observe numerical clustering around the second-ball landing zone.' },
        ],
      },
      {
        id: 'as-att-trans',
        phaseCode: '02A · ATTACKING TRANSITION',
        phaseTitle: { ar: 'التحول الهجومي وتأمين 3v2', en: 'Attacking Transition & 3v2 Rest Defence' },
        videoSrc: '/media/coach/aluminium-sohag/videos/media4.mp4',
        posterSrc: '/media/coach/aluminium-sohag/videos/media4.jpg',
        summary: {
          ar: 'الحفاظ على 3 مدافعين أمام مهاجمَين (3v2) في الـRest Defence لتأمين الفريق أثناء الانطلاق الهجومي.',
          en: 'Maintaining a 3v2 rest-defence shield during attacking transitions.',
        },
        observations: [
          { ar: 'توجيه المدرب للظهير الأيمن بالتقدم لتخفيف الضغط عن المهاجم والتحكم في الإيقاع.', en: 'Coach directs RB forward to relieve pressure on striker and regulate tempo.' },
        ],
      },
      {
        id: 'as-def-trans',
        phaseCode: '02B · DEFENSIVE TRANSITION',
        phaseTitle: { ar: 'التحول الدفاعي: المساحة خلف الظهير الأيسر', en: 'Defensive Transition: Space Behind LB' },
        videoSrc: '/media/coach/aluminium-sohag/videos/media5.mp4',
        posterSrc: '/media/coach/aluminium-sohag/videos/media5.jpg',
        summary: {
          ar: 'سوهاج استهدف المساحة خلف الظهير الأيسر عند تقدمه ووصل لمناطق العرضيات مع تأخر رد الفعل بعد الفقد.',
          en: 'Sohag repeatedly targeted vacated space behind the advancing LB to reach crossing zones.',
        },
        observations: [
          { ar: 'غياب التغطية العكسية والضغط الفوري فور فقدان الكرة.', en: 'Delayed counter-reaction and missing cover behind the left flank.' },
        ],
      },
      {
        id: 'as-references',
        phaseCode: '03 · PLAYER REFERENCES',
        phaseTitle: { ar: 'مرجعيات اللاعبين وتباعد الخطوط', en: 'Player References & Line Spacing' },
        videoSrc: '/media/coach/aluminium-sohag/videos/media6.mp4',
        posterSrc: '/media/coach/aluminium-sohag/videos/media6.jpg',
        summary: {
          ar: 'تأخر بعض اللاعبين في التمركز أدى لتباعد الخطوط واستغله سوهاج بتسجيل هدف، مع حالة سلوكية متكررة للرقم 6 في التوجيه.',
          en: 'Late positional adjustments stretched vertical distances—conceding a goal—with repeated vocal direction from #6 to the RB.',
        },
        observations: [
          { ar: 'التصحيح المقترح: تمركز مبكر وتقليص المسافات بين الخطوط الثلاثة.', en: 'Correction: earlier positioning cues to compress inter-line distances.' },
        ],
      },
      {
        id: 'as-press-1',
        phaseCode: '04A · HIGH PRESS MAN-TO-MAN',
        phaseTitle: { ar: 'الضغط العالي: أخطاء تنفيذ Man-to-Man', en: 'High Press: Man-to-Man Execution Errors' },
        videoSrc: '/media/coach/aluminium-sohag/videos/media7.mp4',
        posterSrc: '/media/coach/aluminium-sohag/videos/media7.jpg',
        summary: {
          ar: 'محاولة تطبيق ضغط رجل لرجل مع غياب التنسيق بين بعض اللاعبين ما خلق ثغرات فردية.',
          en: 'Man-to-man pressing attempts undermined by inconsistent coordination between pressers.',
        },
        observations: [
          { ar: 'أخطاء فردية في توقيت الخروج للضغط.', en: 'Individual timing errors when jumping out to press.' },
        ],
      },
      {
        id: 'as-press-2',
        phaseCode: '04B · OVER-COMMITTING PRESS',
        phaseTitle: { ar: 'ضغط أكثر من لاعب على لاعب واحد', en: 'Multiple Pressers on One Ball Carrier' },
        videoSrc: '/media/coach/aluminium-sohag/videos/media8.mp4',
        posterSrc: '/media/coach/aluminium-sohag/videos/media8.jpg',
        summary: {
          ar: 'تكرّر خروج أكثر من لاعب على نفس حامل الكرة، ما ترك لاعبين من سوهاج بلا رقابة ومنحهم مساحات سهلة للخروج.',
          en: 'Repeated double-jumping onto one carrier left free opponents and clean passing exits for Sohag.',
        },
        observations: [
          { ar: 'القاعدة التدريبية: لاعب واحد على الكرة وبقية اللاعبين يغلقون خيارات التمرير.', en: 'Coaching rule: one player engages the ball while teammates screen passing lanes.' },
        ],
        dataImages: [
          { src: '/media/coach/aluminium-sohag/images/image11.png', caption: { ar: 'خريطة حرارة الضغط (iQStats)', en: 'Pressure Heatmap (iQStats)' } },
        ],
      },
    ],
    keyTakeaways: [
      { ar: 'قوة هجومية واضحة في البناء من الجبهة اليمنى والتفوق العددي 5 ضد 4 (هدفان) وتأمين 3v2.', en: 'Clear attacking strength in right-flank 5v4 build-up (2 goals) and 3v2 rest defence.' },
      { ar: 'الثغرات المتكررة: المساحة خلف الظهير الأيسر، تباعد الخطوط، وضغط أكثر من لاعب على حامل كرة واحد.', en: 'Recurring issues: space behind LB, vertical stretching, and uncoordinated double-pressing.' },
    ],
    coachingPoints: [
      { ar: 'تحديد لاعب لتغطية المساحة خلف الظهير الأيسر وتدريب الضغط الفوري بعد فقدان الكرة.', en: 'Assign dedicated cover behind advancing LB and drill immediate counter-pressing.' },
      { ar: 'تحديد محفزات الضغط العالي (لاعب واحد على الكرة والباقي يغطون الخيارات).', en: 'Clarify pressing triggers: one on the ball, teammates covering passing options.' },
    ],
    galleryImages: [
      { src: '/media/coach/aluminium-sohag/images/image2.png', caption: { ar: 'شبكة التمرير حسب الأثلاث (iQStats)', en: 'Pass Network by Third (iQStats)' } },
      { src: '/media/coach/aluminium-sohag/images/image11.png', caption: { ar: 'خريطة الضغط الحرارية (iQStats)', en: 'Pressure Heatmap (iQStats)' } },
    ],
  },
  {
    slug: 'liverpool-vs-man-city',
    index: '06',
    title: { ar: 'تحليل أداء ليفربول أمام مانشستر سيتي', en: 'Liverpool vs Manchester City — Tactical Match Report' },
    matchBadge: 'PREMIER LEAGUE',
    competition: { ar: 'الدوري الإنجليزي الممتاز', en: 'Premier League' },
    date: '11 / 10 / 2026',
    score: '0 – 3',
    formation: '4-2-3-1',
    focusTeam: { ar: 'ليفربول', en: 'Liverpool' },
    dataSource: { ar: 'فيديو المباراة (5 مقاطع) + بيانات iQStats و Sahib Aldaftar', en: 'Match Video (5 Clips) + iQStats & Sahib Aldaftar Data' },
    heroPoster: '/media/coach/liverpool-man-city/videos/media1.jpg',
    slidesCount: 12,
    videosCount: 5,
    overview: {
      ar: 'تقرير فني موجه للجهاز الفني لتحليل أداء ليفربول أمام مانشستر سيتي (0–3) عبر 5 مراحل فيديو كاملة: بناء اللعب وتطوير الهجمة، الضغط العالي، الضغط المتوسط (قبل وبعد طرد جرافنبيرخ)، والتحولات الهجومية والدفاعية مع اختبار كل ملاحظة بالبيانات.',
      en: 'Coach-directed tactical analysis of Liverpool vs Manchester City (0–3) across 5 full video phases: Build-up & Progression, High Press, Mid Block (pre/post Gravenberch red card), and Transitions — cross-checked against iQStats data.',
    },
    headlineStats: [
      { value: '84%', label: { ar: 'دقة التمرير (263 تمريرة)', en: 'Pass Accuracy (263 Passes)' } },
      { value: '129', label: { ar: 'ضغطة دفاعية (56% بنصف الخصم)', en: 'Pressures (56% Opp. Half)' } },
      { value: '80%', label: { ar: 'نجاح المراوغات (16 من 20)', en: 'Dribbles Won (16/20)' } },
      { value: '9 / 15', label: { ar: 'تجاوز بالمراوغة على الجبهة اليمنى', en: 'Dribbled Past — Right Flank' } },
    ],
    phases: [
      {
        id: 'lmc-buildup',
        phaseCode: '01 · BUILD-UP & PROGRESSION',
        phaseTitle: { ar: 'بناء اللعب وتطوير الهجمة (02:13)', en: 'Build-up & Progression (02:13)' },
        videoSrc: '/media/coach/liverpool-man-city/videos/media1.mp4',
        posterSrc: '/media/coach/liverpool-man-city/videos/media1.jpg',
        casesMeta: { ar: 'بناء من الجبهة اليسرى + تطوير يميناً · 02:13', en: 'Left-flank build-up & right-side progression · 02:13' },
        summary: {
          ar: 'اعتمد ليفربول في بناء اللعب على الخروج بالكرة من الجبهة اليسرى ثم تحويل اللعب إلى الجبهة اليمنى، مع نزول ماك أليستر للمساعدة في الخروج وقدرة جرافنبيرخ على التقدم بالمراوغات الفردية (5/5). بعد طرد جرافنبيرخ زاد الاعتماد على الكرات الطويلة.',
          en: 'Liverpool built out down the left before switching right, with Mac Allister dropping to assist and Gravenberch breaking pressure via dribbles (5/5). After Gravenberch’s dismissal, Liverpool shifted heavily to long balls.',
        },
        observations: [
          { ar: 'الخروج من اليسار: أقوى الروابط بين فان دايك وكيركيز (16 تمريرة متبادلة)، فان دايك وماك أليستر (16)، وأليسون وفان دايك (15).', en: 'Left build-up links: Van Dijk–Kerkez (16), Van Dijk–Mac Allister (16), Alisson–Van Dijk (15).' },
          { ar: 'المحور والمراوغة: ماك أليستر 36 تمريرة، وجرافنبيرخ 5/5 مراوغات ناجحة.', en: 'Pivot & carrying: Mac Allister 36 passes; Gravenberch 5/5 successful dribbles.' },
          { ar: 'الثقل يميناً في التطوير: 10 من 20 محاولة مراوغة في العمود الأيمن (7 ناجحة) مقابل 5 يساراً، و3 أخطاء مكتسبة هجومياً كلها يميناً.', en: 'Right-lane progression load: 10 of 20 dribble attempts down the right channel (7 won) vs 5 left; all 3 attacking fouls won on the right.' },
        ],
      },
      {
        id: 'lmc-highpress',
        phaseCode: '02 · HIGH PRESS',
        phaseTitle: { ar: 'الضغط العالي (02:20)', en: 'High Press (02:20)' },
        videoSrc: '/media/coach/liverpool-man-city/videos/media2.mp4',
        posterSrc: '/media/coach/liverpool-man-city/videos/media2.jpg',
        casesMeta: { ar: '129 ضغطة دفاعية · 56% في نصف المنافس · 02:20', en: '129 pressures · 56% in opp. half · 02:20' },
        summary: {
          ar: 'اعتمد الضغط العالي على ثلاثة لاعبين (المهاجم كوماس، صانع الألعاب فيرتز، وجرافنبيرخ) بينما عاد الجناحان لمساندة الظهيرين، مع رقابة ماك أليستر لرودري وجرافنبيرخ لإنزو. قطع ليفربول الكرة أحياناً لكن الجبهة اليمنى كانت أبرز مشكلات الضغط.',
          en: 'Three-man high press led by Koumas, Wirtz, and Gravenberch with wingers tracking full-backs and man-orientation on City’s pivots. City bypassed the press in key spells, exposing Liverpool’s right flank.',
        },
        observations: [
          { ar: 'الثلاثي الضاغط: فيرتز (27) وكوماس (22) أعلى ضغطات الفريق، وجرافنبيرخ (9 قبل الطرد).', en: 'Pressing trio: Wirtz (27) and Koumas (22) led team pressures, with Gravenberch at 9 prior to dismissal.' },
          { ar: 'عودة الجناحين: مونيوز 11 وباركولا 15 ضغطة، و56% من الـ129 ضغطة في نصف المنافس.', en: 'Winger tracking: Munoz (11) and Barcola (15) pressures; 56% of 129 pressures occurred in opponent’s half.' },
          { ar: 'اليمين الأضعف ضغطاً: العمود الأيمن 28 ضغطة (22%) مقابل 37 (29%) في الأيسر، وأراوخو 6 ضغطات فقط.', en: 'Weakest pressing lane on right: 28 pressures (22%) vs 37 (29%) left; Araujo recorded only 6 pressures.' },
        ],
      },
      {
        id: 'lmc-midblock',
        phaseCode: '03 · MID BLOCK',
        phaseTitle: { ar: 'الضغط المتوسط — قبل وبعد الطرد (01:20)', en: 'Mid Block — Pre & Post Red Card (01:20)' },
        videoSrc: '/media/coach/liverpool-man-city/videos/media3.mp4',
        posterSrc: '/media/coach/liverpool-man-city/videos/media3.jpg',
        casesMeta: { ar: '4-4-2 → 4-4-1 بعد الطرد · الأهداف 62′ و65′ و75′ · 01:20', en: '4-4-2 → 4-4-1 after dismissal · Goals 62′, 65′, 75′ · 01:20' },
        summary: {
          ar: 'اعتمد ليفربول على شكل 4-4-2 في الضغط المتوسط، وبعد طرد جرافنبيرخ تحول الفريق إلى 4-4-1 ما خلق نقصاً عددياً بالوسط وكشف الجبهة اليمنى التي كان جرافنبيرخ يغطيها — لتأتي الأهداف الثلاثة كلها من تلك الجبهة خلال 13 دقيقة.',
          en: 'Liverpool defended in a 4-4-2 mid-block before dropping into 4-4-1 after Gravenberch’s dismissal. Losing his right-side shuttle cover left the right flank exposed, conceding all 3 goals from that lane inside 13 minutes.',
        },
        observations: [
          { ar: 'تراجع الضغط: 96 ضغطة في الشوط الأول مقابل 33 في الثاني، وتراجع الصراعات من 23 إلى 11.', en: 'Pressing drop-off: 96 pressures in H1 vs 33 in H2; duels dropped from 23 to 11.' },
          { ar: 'العبء على اليمين: تجاوز اللاعبين بالمراوغة 9 مرات من 15 على أراوخو ومونيوز (60%) مقابل 3 على كيركيز.', en: 'Right-flank overload: 9 of 15 dribbled-past events occurred against Araujo & Munoz (60%) vs 3 on Kerkez.' },
          { ar: 'الانهيار السريع: أهداف مانشستر سيتي جاءت في الدقائق 62′ و65′ و75′ خلال 13 دقيقة فقط.', en: 'Rapid collapse: City scored at 62′, 65′, and 75′ — three goals inside 13 minutes.' },
        ],
      },
      {
        id: 'lmc-att-trans',
        phaseCode: '04 · ATTACKING TRANSITION',
        phaseTitle: { ar: 'التحول الهجومي (02:18)', en: 'Attacking Transition (02:18)' },
        videoSrc: '/media/coach/liverpool-man-city/videos/media4.mp4',
        posterSrc: '/media/coach/liverpool-man-city/videos/media4.jpg',
        casesMeta: { ar: '80% نجاح مراوغات · 14/16 كرات عالية ناجحة · 02:18', en: '80% dribble success · 14/16 lofted passes · 02:18' },
        summary: {
          ar: 'اعتمد ليفربول في التحولات الهجومية على استغلال سرعة الأجنحة (مونيوز وباركولا)، والكرات الطويلة التي تغيّر اتجاه اللعب لاستهداف المساحات خلف دفاع مانشستر سيتي.',
          en: 'Attacking transitions focused on wide pace (Munoz & Barcola) and diagonal long switches attacking the space in behind Manchester City’s defensive line.',
        },
        observations: [
          { ar: 'الأجنحة والمراوغة: 16 من 20 مراوغة ناجحة (80%): مونيوز 4/5 وباركولا 3/4 وجرافنبيرخ 5/5.', en: 'Wide dribbling threat: 16/20 dribbles completed (80%) — Munoz 4/5, Barcola 3/4, Gravenberch 5/5.' },
          { ar: 'الكرات العالية فعّالة: 14 من 16 ناجحة (3/3 لكل من فان دايك وماك أليستر وجرافنبيرخ).', en: 'Effective switches: 14/16 high passes completed (3/3 each by Van Dijk, Mac Allister, and Gravenberch).' },
        ],
      },
      {
        id: 'lmc-def-trans',
        phaseCode: '05 · DEFENSIVE TRANSITION',
        phaseTitle: { ar: 'التحول الدفاعي (01:15)', en: 'Defensive Transition (01:15)' },
        videoSrc: '/media/coach/liverpool-man-city/videos/media5.mp4',
        posterSrc: '/media/coach/liverpool-man-city/videos/media5.jpg',
        casesMeta: { ar: '63% استعادات في نصف ليفربول · 22 تشتيتة · 01:15', en: '63% recoveries in own half · 22 clearances · 01:15' },
        summary: {
          ar: 'لم يعتمد ليفربول بصورة مستمرة على الضغط العكسي فور فقدان الكرة؛ بل تراجع خط الدفاع ليكوّن خطاً دفاعياً واحداً مع عودة الجناحين لمساندة الخط الخلفي.',
          en: 'Rather than sustained immediate counter-pressing, Liverpool’s back line dropped into a single defensive line with both wingers recovering deep to support.',
        },
        observations: [
          { ar: 'التراجع: 19 من 30 استعادة (63%) داخل نصف ملعب ليفربول، و15 من 22 تشتيتة لخط الدفاع الرباعي.', en: 'Deep recovery profile: 19/30 recoveries (63%) inside Liverpool’s half; 15/22 clearances by the back four.' },
          { ar: 'لا ضغط فوري لإيقاف المرتدة: 0 أخطاء تكتيكية مسجّلة ضمن 11 خطأ مرتكباً، وأليسون تصدّى لـ 2 من 5 تسديدات (40%).', en: 'Zero tactical fouls recorded among 11 fouls committed; Alisson saved 2 of 5 shots on target (40%).' },
        ],
      },
    ],
    keyTakeaways: [
      { ar: 'الجبهة اليمنى هي القاسم المشترك: ظهرت مشكلتها في الضغط العالي، وتضاعفت في الكتلة المتوسطة بعد طرد جرافنبيرخ الذي كان يساعد في تغطيتها، وانتهت بالأهداف الثلاثة (62′، 65′، 75′).', en: 'The right flank was the decisive structural fault line: vulnerable in the high press, compounded after Gravenberch’s dismissal, and the source of all three conceded goals (62′, 65′, 75′).' },
      { ar: '60% من حالات تجاوز اللاعبين بالمراوغة (9 من 15) وقعت على أراوخو ومونيوز، وتضاعفت مسافة التغطية عن أراوخو من ≈15م بوجود جرافنبيرخ إلى ≈28م بعد خروجه.', en: '60% of dribbled-past events (9/15) targeted Araujo & Munoz, with average pivot cover distance to Araujo stretching from ~15m to ~28m after Gravenberch’s exit.' },
    ],
    coachingPoints: [
      { ar: 'تأمين التغطية العرضية على الجبهة اليمنى في الضغط العالي والكتلة المتوسطة خاصة عند النقص العددي (4-4-1).', en: 'Reinforce horizontal cover on the right flank across both high press and 4-4-1 mid-block phases.' },
      { ar: 'استثمار جودة التحولات الهجومية (80% مراوغات و14/16 كرات عالية) بإنهاء هجومي أكثر فاعلية (8 تسديدات فقط، 3 على المرمى).', en: 'Convert high transition efficiency (80% dribbles, 14/16 switches) into higher-quality shot creation (only 8 shots, 3 on target).' },
    ],
    galleryImages: [
      { src: '/media/coach/liverpool-man-city/images/01-match-overview.jpg', caption: { ar: 'نظرة عامة على المباراة وسياق الأهداف الثلاثة (62′، 65′، 75′)', en: 'Match Overview & Three-Goal Timeline (62′, 65′, 75′)' } },
      { src: '/media/coach/liverpool-man-city/images/02-starting-formation.jpg', caption: { ar: 'التشكيل الأساسي لليفربول (4-2-3-1)', en: 'Liverpool Starting XI & 4-2-3-1 Shape' } },
      { src: '/media/coach/liverpool-man-city/images/03-tactical-problems.jpg', caption: { ar: 'أبرز المشكلات التكتيكية — قبل وبعد الطرد (تجاوز بالمراوغة 9/15 يميناً)', en: 'Key Tactical Problems — Pre/Post Red Card (9/15 Dribbled Past Right)' } },
      { src: '/media/coach/liverpool-man-city/images/04-final-assessment.jpg', caption: { ar: 'التقييم التكتيكي النهائي: الفكرة × ما نجح × ما لم ينجح', en: 'Final Tactical Assessment: The Plan vs What Worked vs What Failed' } },
      { src: '/media/coach/liverpool-man-city/images/05-iqstats-appendix.jpg', caption: { ar: 'ملحق رسوم مرجعية من iQStats (الضغطات والمراوغات والتسديدات)', en: 'iQStats Appendix Charts (Pressures, Dribbles & Shots)' } },
    ],
  },
  {
    slug: 'psg-vs-man-city',
    index: '07',
    title: { ar: 'تحليل أداء باريس سان جيرمان أمام مانشستر سيتي', en: 'PSG vs Manchester City — Tactical Match Report' },
    matchBadge: 'UEFA CHAMPIONS LEAGUE',
    competition: { ar: 'دوري أبطال أوروبا', en: 'UEFA Champions League' },
    date: '14 / 10 / 2026',
    score: '4 – 2',
    formation: '4-3-3',
    focusTeam: { ar: 'باريس سان جيرمان', en: 'Paris Saint-Germain' },
    dataSource: { ar: 'فيديو المباراة (5 مقاطع) + بيانات iQStats و Sahib Aldaftar', en: 'Match Video (5 Clips) + iQStats & Sahib Aldaftar Data' },
    heroPoster: '/media/coach/psg-man-city/videos/media1.jpg',
    slidesCount: 14,
    videosCount: 5,
    overview: {
      ar: 'تقرير تحليل أداء فني شامل لباريس سان جيرمان أمام مانشستر سيتي (4–2) عبر 14 شريحة و5 مراحل فيديو: بناء اللعب، تطوير الهجمة، التحولات الهجومية، التحول الدفاعي والضغط العكسي، والضغط العالي مع مطابقة كل ملاحظة بالأرقام.',
      en: 'Comprehensive 14-slide tactical performance report of PSG vs Manchester City (4–2) across 5 video phases: Build-Up, Progression, Attacking Transitions, Defensive Transition (counter-press), and High Press verified against iQStats telemetry.',
    },
    headlineStats: [
      { value: '62%', label: { ar: 'السيطرة الميدانية (Field Tilt)', en: 'Field Tilt (PSG)' } },
      { value: '163', label: { ar: 'ضغطة دفاعية (ديمبيلي 26)', en: 'Pressures (Dembélé 26)' } },
      { value: '91', label: { ar: 'تمريرة تقدمية (1.32 xT)', en: 'Progressive Passes (1.32 xT)' } },
      { value: '69', label: { ar: 'تحول هجومي (81% انطلاق +12م)', en: 'Attacking Transitions (81% +12m)' } },
    ],
    phases: [
      {
        id: 'psg-buildup',
        phaseCode: '01 · BUILD UP',
        phaseTitle: { ar: 'بناء اللعب: الكرات الطويلة والبناء من اليمين (04:42)', en: 'Build-Up: Direct Relief & Right-Side Rotations (04:42)' },
        videoSrc: '/media/coach/psg-man-city/videos/media1.mp4',
        posterSrc: '/media/coach/psg-man-city/videos/media1.jpg',
        casesMeta: { ar: '27 كرة لسافونوف (52%) · 42% بناء الثلث الأول يميناً · 04:42', en: 'Safonov 27 passes (52%) · 42% First-Third Right · 04:42' },
        summary: {
          ar: 'اعتمد باريس على طريقتين: الكرات الطويلة من سافونوف باتجاه الجبهة اليسرى والفوز بالكرة الثانية عبر ثلاثي الوسط، أو البناء من الخلف عبر جبهة حكيمي مع نزول ديمبيلي وأكليوش لخلق مساحات أمام وسط السيتي في الشوط الأول.',
          en: 'PSG alternated between direct long kicks from Safonov toward the left flank for second-ball recoveries and structured build-up down Hakimi’s right channel with Dembélé and Akliouche dropping into space.',
        },
        observations: [
          { ar: 'كرات سافونوف: 27 تمريرة (14 ناجحة · 52%) — 10 بالشوط الأول و17 بالثاني (13 غير ناجحة إجمالاً).', en: 'Safonov distribution: 27 passes (14 completed · 52%) — 10 in H1 and 17 in H2.' },
          { ar: 'بناء الثلث الأول: 42% من اليمين مقابل 34% من اليسار، بقيادة فيتينيا (23 مشاركة) وحكيمي.', en: 'First-third progression skewed 42% right vs 34% left, anchored by Vitinha (23 involvements) and Hakimi.' },
          { ar: 'تطور الشوط الثاني: قراءة مدرب السيتي وتعديلات الوسط قلّصت تمريرات الوسط الناجحة من 125 إلى 36 وتمريرات الثلث الأخير من 71 إلى 14.', en: 'Second-half adjustment: City’s midfield tweaks cut PSG’s middle-third passes from 125 to 36 and final-third passes from 71 to 14.' },
        ],
        dataImages: [
          { src: '/media/coach/psg-man-city/images/01-pass-networks-thirds.jpg', caption: { ar: 'شبكات التمرير حسب الأثلاث (iQStats)', en: 'Pass Networks by Pitch Third (iQStats)' } },
          { src: '/media/coach/psg-man-city/images/02-ball-loss-maps.jpg', caption: { ar: 'خرائط فقدان الكرة ومناطق الخطورة (iQStats)', en: 'Ball Loss & Turnover Zones (iQStats)' } },
        ],
      },
      {
        id: 'psg-progression',
        phaseCode: '02 · PROGRESSION',
        phaseTitle: { ar: 'تطوير الهجمة واستغلال 4-4-2 السيتي (02:28)', en: 'Attacking Progression vs City 4-4-2 Mid-Block (02:28)' },
        videoSrc: '/media/coach/psg-man-city/videos/media2.mp4',
        posterSrc: '/media/coach/psg-man-city/videos/media2.jpg',
        casesMeta: { ar: '91 تمريرة تقدمية · 1.32 xT · 11/21 مراوغة · 02:28', en: '91 Prog Passes · 1.32 xT · 11/21 Dribbles · 02:28' },
        summary: {
          ar: 'استغل باريس التفوق العددي والحركي بوسط الملعب أمام 4-4-2 السيتي، مع تحرك الأظهرة للعمق وطلب أكليوش لتقدم حكيمي، ونزول ديمبيلي ليفتح المساحة لانطلاق زاير إيمري خلفه.',
          en: 'PSG exploited numerical and dynamic superiority in midfield against City’s 4-4-2, combining Akliouche–Hakimi right-side rotations with Dembélé dropping to free Zaïre-Emery into vacated pockets.',
        },
        observations: [
          { ar: 'أقوى ثنائيات التمرير: أكليوش وحكيمي (17 تمريرة متبادلة)، وفيتينيا وزاير إيمري (16 تمريرة)، ومينديز ورويز (15 تمريرة).', en: 'Top passing links: Akliouche–Hakimi (17), Vitinha–Zaïre-Emery (16), Mendes–Ruiz (15).' },
          { ar: 'تأثير الأطراف: حكيمي محور الثلث الأخير (26)، ونونو مينديز الأعلى في التهديد المتوقع (0.38 xT) مع 6 أخطاء مكتسبة.', en: 'Full-back impact: Hakimi led final-third hub actions (26), while Nuno Mendes topped Expected Threat (0.38 xT) and fouls won (6).' },
          { ar: 'الفارق بين الشوطين: التمريرات 269 مقابل 113، التسديدات 10 مقابل 2، والمراوغات 13 مقابل 8.', en: 'Half-by-half split: 269 vs 113 passes, 10 vs 2 shots, and 13 vs 8 dribble attempts.' },
        ],
        dataImages: [
          { src: '/media/coach/psg-man-city/images/03-top-partnerships.jpg', caption: { ar: 'أقوى ثنائيات التمرير في المباراة (iQStats)', en: 'Top Passing Partnerships (iQStats)' } },
        ],
      },
      {
        id: 'psg-att-trans',
        phaseCode: '03 · ATTACKING TRANSITION',
        phaseTitle: { ar: 'التحولات الهجومية والانطلاق المباشر (01:04)', en: 'Attacking Transitions & Direct Breaks (01:04)' },
        videoSrc: '/media/coach/psg-man-city/videos/media3.mp4',
        posterSrc: '/media/coach/psg-man-city/videos/media3.jpg',
        casesMeta: { ar: '69 تحولاً هجومياً · 81% انطلاق +12م · متوسط 9.1 ث · 01:04', en: '69 Transitions · 81% +12m Launch · 9.1s avg · 01:04' },
        summary: {
          ar: 'مساران للتحول الهجومي: استعادة في ثلث باريس بانطلاقة دوي والأظهرة نحو المساحات، أو استعادة عالية في ثلث السيتي تنتهي بلعب سريع عبر الأطراف أو تسديد مباشر من خارج وحدود المنطقة (أهداف 14′ فيتينيا، 16′ دوي، 32′ ديمبيلي، 62′ أكليوش).',
          en: 'Two distinct transition channels: deep recoveries launched via Doué and surging full-backs, and high regains immediately punished via wide lanes or edge-of-box strikes (goals at 14′, 16′, 32′, 62′).',
        },
        observations: [
          { ar: '69 تحولاً هجومياً (51 بالشوط الأول مقابل 18 بالثاني): 81% انطلقوا للأمام +12م و61% وصلوا للثلث الأخير.', en: '69 attacking transitions (51 in H1 vs 18 in H2): 81% progressed +12m forward and 61% entered the final third.' },
          { ar: 'توزيع مناطق الاستعادة: 28 استعادة عالية، 26 بالوسط، و15 في ثلث باريس — بمتوسط زمن تحول 9.1 ثانية.', en: 'Regain height: 28 high, 26 middle-third, and 15 own-third recoveries at 9.1s average transition duration.' },
        ],
        dataImages: [
          { src: '/media/coach/psg-man-city/images/04-attacking-transitions.jpg', caption: { ar: 'خريطة وقمع التحولات الهجومية (iQStats)', en: 'Attacking Transitions Map & Funnel (iQStats)' } },
        ],
      },
      {
        id: 'psg-def-trans',
        phaseCode: '04 · DEFENSIVE TRANSITION',
        phaseTitle: { ar: 'التحول الدفاعي والضغط العكسي في أول 5 ثوانٍ (00:39)', en: 'Defensive Transition & 5-Second Counter-Press (00:39)' },
        videoSrc: '/media/coach/psg-man-city/videos/media4.mp4',
        posterSrc: '/media/coach/psg-man-city/videos/media4.jpg',
        casesMeta: { ar: '49% إيقاف تحولات السيتي · 11 استعادة ≤5ث · تسديدتان فقط · 00:39', en: '49% Transitions Stopped · 11 ≤5s Regains · 2 Shots Allowed · 00:39' },
        summary: {
          ar: 'الضغط العكسي كان أحد أهم أسلحة باريس؛ فور فقدان الكرة يغلق ثلاثي الوسط وديمبيلي حامل الكرة لاستعادتها خلال أول 5 ثوانٍ، ما أحبط تحولات مانشستر سيتي ولم يسمح سوى بتسديدتين فقط بعد الفقدان.',
          en: 'Immediate counter-pressing was a cornerstone weapon: PSG swarmed the ball carrier within 5 seconds of losing possession, halting 49% of transitions and restricting City to just 2 shots from turnovers.',
        },
        observations: [
          { ar: 'إيقاف 49% من تحولات السيتي (39 استعادة بعد الفقدان)، بينها 11 استعادة خلال أقل من 5 ثوانٍ (14%).', en: 'Stopped 49% of City transitions (39 regains after loss), including 11 regains inside 5 seconds (14%).' },
          { ar: 'استغلال السيتي محدود جداً: هجمتان فقط انتهتا بتسديدة من إجمالي حالات الفقدان (~2.5%).', en: 'Minimal opponent exploitation: City produced only 2 turnover-to-shot sequences (~2.5%).' },
        ],
      },
      {
        id: 'psg-highpress',
        phaseCode: '05 · HIGH PRESS',
        phaseTitle: { ar: 'الضغط العالي ومصائد الأطراف (03:15)', en: 'High Press & Wide Pressing Traps (03:15)' },
        videoSrc: '/media/coach/psg-man-city/videos/media5.mp4',
        posterSrc: '/media/coach/psg-man-city/videos/media5.jpg',
        casesMeta: { ar: '163 ضغطة · 21 استعادة بنصف السيتي · ديمبيلي 26 · 03:15', en: '163 Pressures · 21 Opp-Half Regains · Dembélé 26 · 03:15' },
        summary: {
          ar: 'توجيه الكرة للأطراف ثم الانقضاض بأكثر من لاعب مع خط دفاع متقدم واستغلال ضغط مستمر على حارس السيتي في البناء — وتراجع الضغط بالشوط الثاني من 103 إلى 60 ضغطة خاصة من ديمبيلي وزاير إيمري.',
          en: 'Funneling City wide into multi-player traps supported by a high back line and relentless pressure on City’s goalkeeper build-up — before intensity dropped in H2 (103 → 60 pressures).',
        },
        observations: [
          { ar: 'استعادة الكرة: 21 استعادة في منتصف ملعب السيتي (14 منها بالثلث الهجومي) مقابل 12 في نصف باريس.', en: 'High regains: 21 recoveries in City’s half (14 in the attacking third) vs 12 in PSG’s own half.' },
          { ar: 'أعلى منفذي الضغط وتراجع الشوط الثاني: ديمبيلي 26 (21→5)، زاير إيمري 24 (15→9)، ورويز 21 (11→10).', en: 'Top pressers & H1→H2 drop: Dembélé 26 (21→5), Zaïre-Emery 24 (15→9), and Fabián Ruiz 21 (11→10).' },
        ],
        dataImages: [
          { src: '/media/coach/psg-man-city/images/05-pressing-traps.jpg', caption: { ar: 'خريطة الضغط الحرارية ومصائد الضغط 5×3 (iQStats)', en: 'Pressing Heatmap & 5×3 Pressing Traps (iQStats)' } },
          { src: '/media/coach/psg-man-city/images/06-recoveries-zones.jpg', caption: { ar: 'خريطة استعادة الكرة حسب المناطق (iQStats)', en: 'Ball Recoveries by Pitch Zone (iQStats)' } },
        ],
      },
    ],
    keyTakeaways: [
      { ar: 'تفوق باريس الشامل في الشوط الأول (269 تمريرة مقابل 113، و10 تسديدات مقابل 2، و103 ضغطات مقابل 60) استثمر ضعف التنظيم والحركية في وسط مانشستر سيتي لحسم المباراة مبكراً.', en: 'PSG’s overwhelming first half (269 vs 113 passes, 10 vs 2 shots, 103 vs 60 pressures) exploited Manchester City’s static midfield to decide the match early.' },
      { ar: 'رغم فوز باريس 4–2، سجّل السيتي xG أعلى (2.59 مقابل 0.15) وعاد في الشوط الثاني بعد تعديلات خط الوسط (هدفا 53′ و75′ وتراجع تمريرات وسط باريس من 125 إلى 36).', en: 'Despite PSG’s 4–2 win, City generated higher xG (2.59 vs 0.15) and wrestled back control after half-time midfield adjustments (scoring at 53′ & 75′ while cutting PSG middle-third passes from 125 to 36).' },
    ],
    coachingPoints: [
      { ar: 'الحفاظ على استمرارية الضغط العكسي والضغط العالي في الشوط الثاني لتجنب الفجوة البدنية/التنظيمية (تراجع الاستعادات من 24 إلى 9).', en: 'Sustain counter-pressing and high-press intensity into the second half to prevent the drop-off in regains (24 → 9).' },
      { ar: 'تعزيز تنويع حلول بناء اللعب في الشوط الثاني عند إغلاق المنافس لمسارات الكرة الثانية وتضييق وسط الملعب.', en: 'Prepare secondary build-up solutions when opponents adjust to contest second balls and compress central lanes.' },
    ],
    galleryImages: [
      { src: '/media/coach/psg-man-city/images/01-pass-networks-thirds.jpg', caption: { ar: 'شبكات التمرير حسب الأثلاث — فيتينيا ورويز وحكيمي (iQStats)', en: 'Pass Networks by Third — Vitinha, Ruiz & Hakimi (iQStats)' } },
      { src: '/media/coach/psg-man-city/images/02-ball-loss-maps.jpg', caption: { ar: 'خرائط فقدان الكرة ومناطق الخطورة (71 فقدان)', en: 'Ball Loss & Turnover Maps (71 Losses)' } },
      { src: '/media/coach/psg-man-city/images/03-top-partnerships.jpg', caption: { ar: 'أقوى ثنائيات التمرير: أكليوش–حكيمي (17) · فيتينيا–إيمري (16)', en: 'Top Passing Partnerships: Akliouche–Hakimi (17) · Vitinha–Emery (16)' } },
      { src: '/media/coach/psg-man-city/images/04-attacking-transitions.jpg', caption: { ar: 'خريطة التحولات الهجومية الـ69 ومؤشر الانطلاق (+12م)', en: '69 Attacking Transitions & +12m Launch Funnel' } },
      { src: '/media/coach/psg-man-city/images/05-pressing-traps.jpg', caption: { ar: 'خريطة حرارة الضغط ومصائد الضغط 5×3 (163 ضغطة)', en: 'Pressing Heatmap & 5×3 Traps (163 Pressures)' } },
      { src: '/media/coach/psg-man-city/images/06-recoveries-zones.jpg', caption: { ar: 'توزيع استعادات الكرة (21 في نصف السيتي مقابل 12 في نصف باريس)', en: 'Ball Recovery Distribution (21 Opp Half vs 12 Own Half)' } },
    ],
  },
];

/* ==========================================================================
   SECTION 2: التحليلات التكتيكية — TACTICAL ANALYSIS (7 REAL VOICED VIDEOS)
   ========================================================================== */
export const TACTICAL_ANALYSES: TacticalVideoAnalysis[] = [
  {
    slug: 'psg-vs-barcelona',
    index: '01',
    title: { ar: 'تحليل باريس سان جيرمان × برشلونة', en: 'PSG vs Barcelona — Voiced Tactical Analysis' },
    matchLabel: { ar: 'باريس سان جيرمان × برشلونة', en: 'Paris Saint-Germain vs FC Barcelona' },
    videoSrc: '/media/tactical/psg-vs-barcelona.mp4',
    posterSrc: '/media/tactical/psg-vs-barcelona.jpg',
    duration: '01:55',
    aspect: 'landscape',
    formatNote: { ar: 'تحليل تكتيكي بصوت صاحب الدفتر · 16:9 HD', en: 'Voiced Tactical Analysis by Sahib Aldaftar · 16:9 HD' },
  },
  {
    slug: 'pyramids-vs-ahly',
    index: '02',
    title: { ar: 'تحليل بيراميدز × الأهلي (الحلقة المطوّلة)', en: 'Pyramids FC vs Al Ahly — Extended Voiced Analysis' },
    matchLabel: { ar: 'بيراميدز × الأهلي', en: 'Pyramids FC vs Al Ahly' },
    videoSrc: '/media/tactical/pyramids-vs-ahly.mp4',
    posterSrc: '/media/tactical/pyramids-vs-ahly.jpg',
    duration: '10:36',
    aspect: 'landscape',
    formatNote: { ar: 'تحليل تكتيكي مطوّل بصوت صاحب الدفتر · 16:9 HD', en: 'Extended Voiced Tactical Breakdown · 16:9 HD' },
  },
  {
    slug: 'ahly-vs-pyramids',
    index: '03',
    title: { ar: 'تحليل الأهلي × بيراميدز', en: 'Al Ahly vs Pyramids FC — Voiced Tactical Analysis' },
    matchLabel: { ar: 'الأهلي × بيراميدز', en: 'Al Ahly vs Pyramids FC' },
    videoSrc: '/media/tactical/ahly-vs-pyramids.mp4',
    posterSrc: '/media/tactical/ahly-vs-pyramids.jpg',
    duration: '01:22',
    aspect: 'landscape',
    formatNote: { ar: 'تحليل تكتيكي بصوت صاحب الدفتر · 16:9 HD', en: 'Voiced Tactical Analysis by Sahib Aldaftar · 16:9 HD' },
  },
  {
    slug: 'barcelona-vs-galatasaray',
    index: '04',
    title: { ar: 'تحليل برشلونة × جالاتا سراي', en: 'Barcelona vs Galatasaray — Voiced Tactical Analysis' },
    matchLabel: { ar: 'برشلونة × جالاتا سراي', en: 'FC Barcelona vs Galatasaray' },
    videoSrc: '/media/tactical/barcelona-vs-galatasaray.mp4',
    posterSrc: '/media/tactical/barcelona-vs-galatasaray.jpg',
    duration: '02:07',
    aspect: 'landscape',
    formatNote: { ar: 'تحليل تكتيكي بصوت صاحب الدفتر · 16:9 HD', en: 'Voiced Tactical Analysis by Sahib Aldaftar · 16:9 HD' },
  },
  {
    slug: 'real-madrid-vs-roma',
    index: '05',
    title: { ar: 'تحليل ريال مدريد × روما', en: 'Real Madrid vs AS Roma — Vertical Tactical Reel' },
    matchLabel: { ar: 'ريال مدريد × روما', en: 'Real Madrid vs AS Roma' },
    videoSrc: '/media/tactical/real-madrid-vs-roma.mp4',
    posterSrc: '/media/tactical/real-madrid-vs-roma.jpg',
    duration: '01:45',
    aspect: 'vertical',
    formatNote: { ar: 'تحليل تكتيكي طولي بصوت صاحب الدفتر · 9:16 Reel', en: 'Vertical Voiced Tactical Reel · 9:16 Portrait' },
  },
  {
    slug: 'sami-komsan-al-ahly',
    index: '06',
    title: {
      ar: 'إيه اللي غيّره سامي قمصان مع الأهلي خلال الـ4 مباريات؟',
      en: 'What Did Sami Komsan Change at Al Ahly Across 4 Matches?',
    },
    matchLabel: { ar: 'سامي قمصان × الأهلي (4 مباريات)', en: 'Sami Komsan · Al Ahly (4 Matches)' },
    videoSrc: '/media/tactical/sami-komsan-al-ahly.mp4',
    posterSrc: '/media/tactical/sami-komsan-al-ahly.jpg',
    duration: '01:47',
    aspect: 'landscape',
    formatNote: { ar: 'تحليل تكتيكي بصوت صاحب الدفتر · 16:9 HD', en: 'Voiced Tactical Analysis by Sahib Aldaftar · 16:9 HD' },
  },
  {
    slug: 'brighton-build-up',
    index: '07',
    title: {
      ar: 'تحليل خروج برايتون بالكرة',
      en: 'Brighton Build-Up Play — Breaking the Press',
    },
    matchLabel: { ar: 'خروج برايتون بالكرة (برايتون × تشيلسي)', en: 'Brighton Build-Up (vs Chelsea)' },
    videoSrc: '/media/tactical/brighton-build-up.mp4',
    posterSrc: '/media/tactical/brighton-build-up.jpg',
    duration: '01:47',
    aspect: 'landscape',
    formatNote: { ar: 'تحليل تكتيكي بصوت صاحب الدفتر · 16:9 HD', en: 'Voiced Tactical Analysis by Sahib Aldaftar · 16:9 HD' },
  },
];

/* ==========================================================================
   SECTION 3: تقارير البيانات — DATA REPORTS (3 VERIFIED PDFs)
   ========================================================================== */
export const DATA_REPORTS: DataReportItem[] = [
  {
    slug: 'chelsea-brighton-data',
    index: '01',
    title: { ar: 'تقرير بيانات تشيلسي × برايتون', en: 'Chelsea vs Brighton — Data Report' },
    match: { ar: 'تشيلسي × برايتون (من بداية هدف برايتون حتى النهاية)', en: 'Chelsea vs Brighton (From Brighton 1st Goal to FT)' },
    competition: { ar: 'الدوري الإنجليزي الممتاز', en: 'Premier League' },
    date: '30 / 08 / 2026',
    sourceEngine: { ar: 'برنامج صاحب الدفتر · 279 حدثًا مكوّدًا', en: 'Sahib Aldaftar Engine · 279 Events Tagged' },
    pagesCount: 17,
    pdfSrc: '/media/data-reports/chelsea-brighton-sahib-aldaftar.pdf',
    coverImage: '/media/chelsea-brighton/towers-pressure.png',
    kpis: [
      { value: '279', label: { ar: 'الأحداث المسجلة', en: 'Events Tagged' }, sub: '3-4-3' },
      { value: '101', label: { ar: 'التمريرات', en: 'Passes' }, sub: '65% دقة' },
      { value: '61', label: { ar: 'الضغط الدفاعي', en: 'Pressures' }, sub: '52 بالشوط 2' },
      { value: '12 (1)', label: { ar: 'التسديدات (مرمى)', en: 'Shots (OT)' }, sub: '8%' },
      { value: '14 (7)', label: { ar: 'استخلاص (نصف خصم)', en: 'Recoveries (Opp)' }, sub: '50%' },
      { value: '69%', label: { ar: 'المواجهات الأرضية', en: 'Ground Duels' }, sub: '9 / 13' },
      { value: '20%', label: { ar: 'المواجهات الهوائية', en: 'Aerial Duels' }, sub: '4 / 20' },
      { value: '75%', label: { ar: 'المراوغات الناجحة', en: 'Dribbles Won' }, sub: '6 / 8' },
    ],
    tableHeaders: [
      { ar: 'اللاعب', en: 'Player' },
      { ar: 'تسديدات (مرمى)', en: 'Shots (OT)' },
      { ar: 'تمرير أرضي', en: 'Ground Pass' },
      { ar: 'مراوغات', en: 'Dribbles' },
      { ar: 'ضغط', en: 'Pressures' },
      { ar: 'استخلاص', en: 'Recoveries' },
    ],
    playerRows: [
      { player: '10. بالمر', col1: '3 (1)', col2: '6 / 8', col3: '—', col4: '11', col5: '2 (2 خصم)' },
      { player: '21. هاتو', col1: '—', col2: '5 / 6', col3: '0 / 1', col4: '11', col5: '—' },
      { player: '27. غوستو', col1: '—', col2: '4 / 7', col3: '0 / 1', col4: '8', col5: '1 (1 خصم)' },
      { player: '17. روجرز', col1: '3 (0)', col2: '5 / 6', col3: '1 / 1', col4: '6', col5: '2 (0 خصم)' },
      { player: '45. لافيا', col1: '—', col2: '1 / 2', col3: '1 / 1', col4: '6', col5: '1 (1 خصم)' },
      { player: '7. نيتو', col1: '1 (0)', col2: '0 / 1', col3: '1 / 1', col4: '5', col5: '—' },
      { player: '9. بيدرو', col1: '2 (0)', col2: '4 / 6', col3: '3 / 3', col4: '3', col5: '1 (1 خصم)' },
      { player: '26. مارتينيز', col1: '—', col2: '4 / 19', col3: '—', col4: '—', col5: '3 (1 خصم)' },
    ],
    visualPlates: [
      { src: '/media/chelsea-brighton/pass-network-p2.png', title: { ar: 'شبكة التمرير حسب الأثلاث', en: 'Pass Network by Pitch Third' } },
      { src: '/media/chelsea-brighton/pressure-grid-heatmaps.png', title: { ar: 'شبكة الضغط 6×4 والخرائط الحرارية', en: '6×4 Pressure Grid & Heatmaps' } },
      { src: '/media/chelsea-brighton/shot-map-zones.png', title: { ar: 'خرائط التسديد ونسب المناطق', en: 'Shot Locations & Zone %' } },
      { src: '/media/chelsea-brighton/towers-pressure.png', title: { ar: 'أبراج الضغط ثلاثية الأبعاد (3D)', en: '3D Pressure Towers' } },
      { src: '/media/chelsea-brighton/towers-recovery.png', title: { ar: 'أبراج استخلاص الكرة ثلاثية الأبعاد (3D)', en: '3D Ball Recovery Towers' } },
    ],
  },
  {
    slug: 'real-madrid-leipzig-data',
    index: '02',
    title: { ar: 'تقرير بيانات ريال مدريد × لايبزيج', en: 'Real Madrid vs Leipzig — iQStats Data Report' },
    match: { ar: 'ريال مدريد × لايبزيج', en: 'Real Madrid vs RB Leipzig' },
    competition: { ar: 'دوري أبطال أوروبا', en: 'UEFA Champions League' },
    date: '22 / 10 / 2026',
    sourceEngine: { ar: 'تقرير iQStats · 15 صفحة إحصائية كاملة', en: 'iQStats Match Report · 15 Full Pages' },
    pagesCount: 15,
    pdfSrc: '/media/data-reports/real-madrid-leipzig-iqstats.pdf',
    coverImage: '/media/coach/real-madrid-leipzig/images/image4.jpeg',
    kpis: [
      { value: '419', label: { ar: 'تمريرات الشبكة', en: 'Network Passes' }, sub: '94% أرضي' },
      { value: '10 (6)', label: { ar: 'التسديدات (مرمى)', en: 'Shots (OT)' }, sub: '60% دقة' },
      { value: '99', label: { ar: 'الضغط الدفاعي', en: 'Pressures' }, sub: '18 كامافينجا/كاريراس' },
      { value: '14/21', label: { ar: 'المراوغات الناجحة', en: 'Dribbles Won' }, sub: '67%' },
      { value: '24 (6)', label: { ar: 'استعادات (نصف خصم)', en: 'Recoveries (Opp)' }, sub: '25% عالٍ' },
      { value: '8 / 11', label: { ar: 'الصراعات الهوائية', en: 'Aerial Duels' }, sub: '73%' },
    ],
    tableHeaders: [
      { ar: 'اللاعب', en: 'Player' },
      { ar: 'تمرير أرضي', en: 'Ground Pass' },
      { ar: 'تسديدات (مرمى)', en: 'Shots (OT)' },
      { ar: 'مراوغات', en: 'Dribbles' },
      { ar: 'تدخلات', en: 'Tackles' },
      { ar: 'ضغط', en: 'Pressures' },
    ],
    playerRows: [
      { player: '15. جولر', col1: '41/42 (97%)', col2: '3 (2)', col3: '5/5 (100%)', col4: '—', col5: '7' },
      { player: '8. فالفيردي', col1: '50/54 (92%)', col2: '1 (1)', col3: '1/2 (50%)', col4: '3/5 (60%)', col5: '3' },
      { player: '6. كامافينجا', col1: '37/38 (97%)', col2: '—', col3: '3/3 (100%)', col4: '1/2 (50%)', col5: '18' },
      { player: '18. كاريراس', col1: '41/44 (93%)', col2: '—', col3: '—', col4: '3/4 (75%)', col5: '18' },
      { player: '7. فينيسيوس', col1: '25/28 (89%)', col2: '2 (2)', col3: '2/2 (100%)', col4: '1/3 (33%)', col5: '10' },
      { player: '4. هاوسن', col1: '51/51 (100%)', col2: '—', col3: '—', col4: '3/6 (50%)', col5: '4' },
      { player: '20. سيلفا', col1: '38/41 (92%)', col2: '1 (1)', col3: '—', col4: '2/2 (100%)', col5: '16' },
      { player: '10. مبابي', col1: '18/23 (78%)', col2: '2 (0)', col3: '1/6 (16%)', col4: '—', col5: '4' },
    ],
    visualPlates: [
      { src: '/media/coach/real-madrid-leipzig/images/image3.jpeg', title: { ar: 'شبكة التمرير حسب الأثلاث', en: 'Pass Network by Third' } },
      { src: '/media/coach/real-madrid-leipzig/images/image4.jpeg', title: { ar: 'شبكة التمرير الكاملة (419)', en: 'Full Pass Network (419)' } },
      { src: '/media/coach/real-madrid-leipzig/images/image6.jpeg', title: { ar: 'خريطة الضغط الحرارية', en: 'Pressure Heatmap' } },
      { src: '/media/coach/real-madrid-leipzig/images/image12.jpeg', title: { ar: 'خريطة التسديدات', en: 'Shots Map' } },
    ],
  },
  {
    slug: 'aluminium-sohag-data',
    index: '03',
    title: { ar: 'تقرير بيانات الألمنيوم × سوهاج', en: 'Aluminium vs Sohag — iQStats Data Report' },
    match: { ar: 'الألمنيوم × سوهاج', en: 'Aluminium FC vs Sohag FC' },
    competition: { ar: 'دوري ممتاز ب', en: 'Egyptian Second Division' },
    date: '04 / 11 / 2026',
    sourceEngine: { ar: 'تقرير iQStats · 15 صفحة إحصائية كاملة', en: 'iQStats Match Report · 15 Full Pages' },
    pagesCount: 15,
    pdfSrc: '/media/data-reports/aluminium-sohag-iqstats.pdf',
    coverImage: '/media/coach/aluminium-sohag/images/image2.png',
    kpis: [
      { value: '195', label: { ar: 'تمريرات الشبكة', en: 'Network Passes' }, sub: 'مدافع 2 الأعلى (28)' },
      { value: '10 (4)', label: { ar: 'التسديدات (مرمى)', en: 'Shots (OT)' }, sub: '40% دقة' },
      { value: '34', label: { ar: 'الضغط الدفاعي', en: 'Pressures' }, sub: 'المهاجم 12 الأعلى (9)' },
      { value: '23/37', label: { ar: 'الصراعات الهوائية', en: 'Aerial Duels' }, sub: '62%' },
      { value: '27 (11)', label: { ar: 'استعادات (نصف خصم)', en: 'Recoveries (Opp)' }, sub: '41%' },
      { value: '8 / 22', label: { ar: 'المراوغات الناجحة', en: 'Dribbles Won' }, sub: '36%' },
    ],
    tableHeaders: [
      { ar: 'اللاعب / المركز', en: 'Player / Role' },
      { ar: 'تمرير أرضي', en: 'Ground Pass' },
      { ar: 'تسديدات (مرمى)', en: 'Shots (OT)' },
      { ar: 'هوائي', en: 'Aerials' },
      { ar: 'استخلاص', en: 'Recoveries' },
      { ar: 'ضغط', en: 'Pressures' },
    ],
    playerRows: [
      { player: '6. خط نص 1', col1: '20/22 (90%)', col2: '2 (1)', col3: '7/9 (77%)', col4: '3 (2 خصم)', col5: '2' },
      { player: '8. خط نص 3', col1: '20/23 (86%)', col2: '1 (0)', col3: '0/2 (0%)', col4: '5 (3 خصم)', col5: '3' },
      { player: '7. خط نص 2', col1: '21/21 (100%)', col2: '2 (1)', col3: '2/4 (50%)', col4: '3 (1 خصم)', col5: '6' },
      { player: '5. عبدالله', col1: '5/5 (100%)', col2: '—', col3: '5/6 (83%)', col4: '3 (2 خصم)', col5: '3' },
      { player: '12. مهاجم', col1: '9/10 (90%)', col2: '2 (1)', col3: '0/3 (0%)', col4: '1 (0 خصم)', col5: '9' },
      { player: '2. مدافع 1', col1: '23/24 (95%)', col2: '1 (0)', col3: '1/4 (25%)', col4: '2 (0 خصم)', col5: '2' },
      { player: '11. وينج شمال', col1: '10/10 (100%)', col2: '2 (1)', col3: '1/1 (100%)', col4: '3 (2 خصم)', col5: '3' },
    ],
    visualPlates: [
      { src: '/media/coach/aluminium-sohag/images/image2.png', title: { ar: 'شبكة التمرير حسب الأثلاث', en: 'Pass Network by Third' } },
      { src: '/media/coach/aluminium-sohag/images/image11.png', title: { ar: 'خريطة حرارة الضغط (الشوطان)', en: 'Pressure Heatmap (Both Halves)' } },
    ],
  },
  {
    slug: 'liverpool-man-city-data',
    index: '04',
    title: { ar: 'تقرير بيانات ليفربول × مانشستر سيتي', en: 'Liverpool vs Manchester City — Data Report' },
    match: { ar: 'ليفربول 0–3 مانشستر سيتي', en: 'Liverpool 0–3 Manchester City' },
    competition: { ar: 'الدوري الإنجليزي الممتاز', en: 'Premier League' },
    date: '11 / 10 / 2026',
    sourceEngine: { ar: 'برنامج صاحب الدفتر · 587 حدثاً مسجلاً', en: 'Sahib Aldaftar Engine · 587 Events Tagged' },
    pagesCount: 17,
    pdfSrc: '/media/data-reports/liverpool-man-city-sahib-aldaftar.pdf',
    coverImage: '/media/liverpool-man-city/shots-pressure-3d.png',
    kpis: [
      { value: '587', label: { ar: 'إجمالي الأحداث المسجلة', en: 'Events Tagged' }, sub: '4-2-3-1' },
      { value: '263', label: { ar: 'التمريرات (دقة 84%)', en: 'Passes (84% Acc.)' }, sub: '74 H1 / 189 H2' },
      { value: '129', label: { ar: 'الضغط الدفاعي', en: 'Pressures' }, sub: 'فيرتز 27 · كوماس 22' },
      { value: '30 (15)', label: { ar: 'الاستعادات (نصف الخصم)', en: 'Recoveries (Opp.)' }, sub: '50% متقدمة' },
      { value: '8 (3)', label: { ar: 'التسديدات (مرمى)', en: 'Shots (OT)' }, sub: '38% على المرمى' },
      { value: '16 / 20', label: { ar: 'المراوغات الناجحة', en: 'Dribbles Won' }, sub: '80% نجاح' },
    ],
    tableHeaders: [
      { ar: 'اللاعب', en: 'Player' },
      { ar: 'تمرير أرضي', en: 'Ground Pass' },
      { ar: 'مراوغات', en: 'Dribbles' },
      { ar: 'تسديدات (مرمى)', en: 'Shots (OT)' },
      { ar: 'ضغط', en: 'Pressures' },
      { ar: 'استخلاص', en: 'Recoveries' },
    ],
    playerRows: [
      { player: '4. فان دايك', col1: '35/36', col2: '—', col3: '—', col4: '3', col5: '2 (0 خصم)' },
      { player: '10. ماك أليستر', col1: '27/30', col2: '1/1', col3: '3 (0)', col4: '16', col5: '1 (1 خصم)' },
      { player: '7. فيرتز', col1: '16/24', col2: '1/1', col3: '2 (0)', col4: '27', col5: '5 (3 خصم)' },
      { player: '38. جرافنبيرخ', col1: '14/18', col2: '5/5', col3: '2 (2)', col4: '9', col5: '4 (1 خصم)' },
      { player: '1. أليسون', col1: '18/21', col2: '1/1', col3: '—', col4: '—', col5: '5 (2 خصم)' },
      { player: '6. كيركيز', col1: '22/30', col2: '1/1', col3: '—', col4: '12', col5: '2 (2 خصم)' },
      { player: '23. مونيوز', col1: '10/11', col2: '4/5', col3: '1 (1)', col4: '11', col5: '1 (0 خصم)' },
      { player: '29. باركولا', col1: '11/12', col2: '3/4', col3: '—', col4: '15', col5: '3 (2 خصم)' },
      { player: '33. أراوخو', col1: '19/21', col2: '0/1', col3: '—', col4: '6', col5: '4 (3 خصم)' },
      { player: '67. كوماس', col1: '6/6', col2: '0/1', col3: '—', col4: '22', col5: '2 (1 خصم)' },
    ],
    visualPlates: [
      { src: '/media/liverpool-man-city/pressure-heatmap.png', title: { ar: 'خريطة حرارة الضغط الدفاعي', en: 'Pressure Heatmap' } },
      { src: '/media/liverpool-man-city/pass-network.png', title: { ar: 'شبكة التمرير حسب الأثلاث', en: 'Pass Network by Third' } },
      { src: '/media/liverpool-man-city/shots-pressure-3d.png', title: { ar: 'أبراج التسديدات والضغط 3D', en: '3D Shots & Pressure Towers' } },
      { src: '/media/liverpool-man-city/recoveries-duels-3d.png', title: { ar: 'أبراج الاستخلاص والصراعات 3D', en: '3D Recoveries & Duels Towers' } },
    ],
  },
  {
    slug: 'psg-man-city-data',
    index: '05',
    title: { ar: 'تقرير بيانات باريس × مانشستر سيتي', en: 'PSG vs Manchester City — Data Report' },
    match: { ar: 'باريس 4–2 مانشستر سيتي', en: 'PSG 4–2 Manchester City' },
    competition: { ar: 'دوري أبطال أوروبا', en: 'UEFA Champions League' },
    date: '14 / 10 / 2026',
    sourceEngine: { ar: 'برنامج صاحب الدفتر · 739 حدثاً مسجلاً', en: 'Sahib Aldaftar Engine · 739 Events Tagged' },
    pagesCount: 21,
    pdfSrc: '/media/data-reports/psg-man-city-sahib-aldaftar.pdf',
    coverImage: '/media/psg-man-city/shots-pressure-3d.png',
    kpis: [
      { value: '739', label: { ar: 'إجمالي الأحداث المسجلة', en: 'Events Tagged' }, sub: '4-3-3 · Tilt 62%' },
      { value: '382', label: { ar: 'التمريرات (دقة 88%)', en: 'Passes (88% Acc.)' }, sub: '91 Prog · 1.32 xT' },
      { value: '163', label: { ar: 'الضغط الدفاعي', en: 'Pressures' }, sub: 'Line 48.9m · ديمبيلي 26' },
      { value: '33 (21)', label: { ar: 'الاستعادات (نصف الخصم)', en: 'Recoveries (Opp.)' }, sub: '25% ≤5s regain' },
      { value: '12 (9)', label: { ar: 'التسديدات (مرمى)', en: 'Shots (OT)' }, sub: 'xG 0.15 · xGA 2.59' },
      { value: '56%', label: { ar: 'الصراعات والمراوغات', en: 'Duels & Dribbles' }, sub: 'Tkl 20/36 · Drb 11/21' },
    ],
    tableHeaders: [
      { ar: 'اللاعب', en: 'Player' },
      { ar: 'تمرير أرضي', en: 'Ground Pass' },
      { ar: 'تسديدات · xG', en: 'Shots · xG' },
      { ar: 'مراوغات', en: 'Dribbles' },
      { ar: 'ضغط', en: 'Pressures' },
      { ar: 'استخلاص', en: 'Recoveries' },
    ],
    playerRows: [
      { player: '17. فيتينيا', col1: '33/37 (89%)', col2: '3/3 · 0.03', col3: '—', col4: '14', col5: '6' },
      { player: '8. رويز', col1: '38/41 (93%)', col2: '—', col3: '3/3 (100%)', col4: '21', col5: '5' },
      { player: '2. حكيمي', col1: '32/35 (91%)', col2: '1/3 · 0.03', col3: '—', col4: '16', col5: '2' },
      { player: '11. أكليوش', col1: '33/34 (97%)', col2: '1/1 · 0.04', col3: '2/5 (40%)', col4: '17', col5: '2' },
      { player: '25. مينديز', col1: '27/29 (93%)', col2: '1/1 · 0.01', col3: '3/5 (60%)', col4: '6', col5: '6' },
      { player: '10. ديمبيلي', col1: '29/34 (85%)', col2: '1/1 · 0.01', col3: '0/1 (0%)', col4: '26', col5: '—' },
      { player: '33. زاير إيمري', col1: '27/28 (96%)', col2: '1/2 · 0.02', col3: '3/5 (60%)', col4: '24', col5: '3' },
      { player: '14. دوي', col1: '20/23 (87%)', col2: '1/1 · 0.01', col3: '0/2 (0%)', col4: '20', col5: '2' },
      { player: '5. ماركينيوس', col1: '31/33 (94%)', col2: '—', col3: '—', col4: '7', col5: '2' },
      { player: '51. باتشو', col1: '15/17 (88%)', col2: '—', col3: '—', col4: '8', col5: '3' },
      { player: '39. سافونوف', col1: '10/19 (53%)', col2: '—', col3: '—', col4: '—', col5: '2' },
    ],
    visualPlates: [
      { src: '/media/psg-man-city/xg-race-shots.png', title: { ar: 'سباق الأهداف المتوقعة xG وخريطة التسديدات', en: 'xG Race Timeline & Shot Map' } },
      { src: '/media/psg-man-city/pressing-block.png', title: { ar: 'الضغط الجماعي ومصائد الضغط 5×3', en: 'Team Pressing & 5×3 Traps' } },
      { src: '/media/psg-man-city/transitions-intelligence.png', title: { ar: 'ذكاء التحولات الهجومية والدفاعية', en: 'Tactical Transitions Intelligence' } },
      { src: '/media/psg-man-city/shots-pressure-3d.png', title: { ar: 'أبراج التسديدات والضغط 3D', en: '3D Shots & Pressure Towers' } },
    ],
  },
];

/* ==========================================================================
   SECTION 4: تحليل اللاعبين — PLAYER ANALYSIS (5 PLAYERS PER MATCH)
   100% verified from the 10 Individual Player Report PDFs in D:\البروتوفليو\xG لاعيبه
   ========================================================================== */
export const PLAYER_ANALYSES: PlayerDossier[] = [
  // MATCH SET 1: Real Madrid 4-1 RB Leipzig (5 Players — Sahib Aldaftar Individual Player Reports)
  {
    slug: 'arda-guler-real-madrid-leipzig',
    matchGroupId: 'rm-leipzig',
    matchLabel: { ar: 'ريال مدريد 4–1 لايبزيج', en: 'Real Madrid 4–1 RB Leipzig' },
    competition: { ar: 'دوري أبطال أوروبا', en: 'UEFA Champions League' },
    matchDate: '19 / 11 / 2026',
    sourceEngine: { ar: 'تقرير اللاعب الفردي · SAHIB ALDAFTAR', en: 'Individual Player Report · SAHIB ALDAFTAR' },
    number: '15',
    nameAr: 'أردا جولر',
    nameEn: 'Arda Güler',
    teamAr: 'ريال مدريد',
    teamEn: 'Real Madrid',
    touches: '71 (H1:52 / H2:19)',
    progPass: '11',
    passesPct: '98% (45/46)',
    accent: '#DFB256',
    metrics: [
      { label: { ar: 'اللمسات (Touches)', en: 'Touches' }, value: '71 (H1:52 · H2:19)' },
      { label: { ar: 'دقة التمرير (Passes)', en: 'Passes' }, value: '98% (45/46)' },
      { label: { ar: 'تمريرات تقدمية (Prog Pass)', en: 'Prog Pass' }, value: '11' },
      { label: { ar: 'المراوغات (Dribbles)', en: 'Dribbles' }, value: '5 / 5 (100%)' },
      { label: { ar: 'الصراعات (Duels)', en: 'Duels' }, value: '1 / 1' },
      { label: { ar: 'الضغط والعرضيات والتسديد', en: 'Press / Cross / Shot' }, value: '7 · 7 · 3' },
    ],
    relatedReportSlug: 'real-madrid-leipzig-data',
    relatedCoachSlug: 'real-madrid-vs-leipzig',
    reportImage: '/media/players/arda-guler-real-madrid-leipzig.png',
    reportPdf: '/media/players/arda-guler-real-madrid-leipzig.pdf',
  },
  {
    slug: 'federico-valverde-real-madrid-leipzig',
    matchGroupId: 'rm-leipzig',
    matchLabel: { ar: 'ريال مدريد 4–1 لايبزيج', en: 'Real Madrid 4–1 RB Leipzig' },
    competition: { ar: 'دوري أبطال أوروبا', en: 'UEFA Champions League' },
    matchDate: '19 / 11 / 2026',
    sourceEngine: { ar: 'تقرير اللاعب الفردي · SAHIB ALDAFTAR', en: 'Individual Player Report · SAHIB ALDAFTAR' },
    number: '8',
    nameAr: 'فيديريكو فالفيردي',
    nameEn: 'Federico Valverde',
    teamAr: 'ريال مدريد',
    teamEn: 'Real Madrid',
    touches: '86 (H1:68 / H2:18)',
    progPass: '13',
    passesPct: '92% (54/59)',
    accent: '#3B82F6',
    metrics: [
      { label: { ar: 'اللمسات (Touches)', en: 'Touches' }, value: '86 (H1:68 · H2:18)' },
      { label: { ar: 'دقة التمرير (Passes)', en: 'Passes' }, value: '92% (54/59)' },
      { label: { ar: 'تمريرات تقدمية (Prog Pass)', en: 'Prog Pass' }, value: '13' },
      { label: { ar: 'الصراعات (Duels)', en: 'Duels' }, value: '5 / 7' },
      { label: { ar: 'المراوغات (Dribbles)', en: 'Dribbles' }, value: '1 / 2' },
      { label: { ar: 'الإبعادات والاستخلاص', en: 'Clearances / Recoveries' }, value: '5 · 3' },
    ],
    relatedReportSlug: 'real-madrid-leipzig-data',
    relatedCoachSlug: 'real-madrid-vs-leipzig',
    reportImage: '/media/players/federico-valverde-real-madrid-leipzig.png',
    reportPdf: '/media/players/federico-valverde-real-madrid-leipzig.pdf',
  },
  {
    slug: 'eduardo-camavinga-real-madrid-leipzig',
    matchGroupId: 'rm-leipzig',
    matchLabel: { ar: 'ريال مدريد 4–1 لايبزيج', en: 'Real Madrid 4–1 RB Leipzig' },
    competition: { ar: 'دوري أبطال أوروبا', en: 'UEFA Champions League' },
    matchDate: '19 / 11 / 2026',
    sourceEngine: { ar: 'تقرير اللاعب الفردي · SAHIB ALDAFTAR', en: 'Individual Player Report · SAHIB ALDAFTAR' },
    number: '6',
    nameAr: 'إدواردو كامافينجا',
    nameEn: 'Eduardo Camavinga',
    teamAr: 'ريال مدريد',
    teamEn: 'Real Madrid',
    touches: '74 (H1:61 / H2:13)',
    progPass: '12',
    passesPct: '95% (40/42)',
    accent: '#00E5A0',
    metrics: [
      { label: { ar: 'اللمسات (Touches)', en: 'Touches' }, value: '74 (H1:61 · H2:13)' },
      { label: { ar: 'دقة التمرير (Passes)', en: 'Passes' }, value: '95% (40/42)' },
      { label: { ar: 'تمريرات تقدمية (Prog Pass)', en: 'Prog Pass' }, value: '12' },
      { label: { ar: 'الضغط الدفاعي (Pressure)', en: 'Pressures' }, value: '18 (الأعلى)' },
      { label: { ar: 'المراوغات (Dribbles)', en: 'Dribbles' }, value: '3 / 3 (100%)' },
      { label: { ar: 'الصراعات (Duels)', en: 'Duels' }, value: '2 / 5' },
    ],
    relatedReportSlug: 'real-madrid-leipzig-data',
    relatedCoachSlug: 'real-madrid-vs-leipzig',
    reportImage: '/media/players/eduardo-camavinga-real-madrid-leipzig.png',
    reportPdf: '/media/players/eduardo-camavinga-real-madrid-leipzig.pdf',
  },
  {
    slug: 'alvaro-carreras-real-madrid-leipzig',
    matchGroupId: 'rm-leipzig',
    matchLabel: { ar: 'ريال مدريد 4–1 لايبزيج', en: 'Real Madrid 4–1 RB Leipzig' },
    competition: { ar: 'دوري أبطال أوروبا', en: 'UEFA Champions League' },
    matchDate: '19 / 11 / 2026',
    sourceEngine: { ar: 'تقرير اللاعب الفردي · SAHIB ALDAFTAR', en: 'Individual Player Report · SAHIB ALDAFTAR' },
    number: '18',
    nameAr: 'ألفارو كاريراس',
    nameEn: 'Álvaro Carreras',
    teamAr: 'ريال مدريد',
    teamEn: 'Real Madrid',
    touches: '79 (H1:56 / H2:23)',
    progPass: '14',
    passesPct: '94% (44/47)',
    accent: '#F05A3E',
    metrics: [
      { label: { ar: 'اللمسات (Touches)', en: 'Touches' }, value: '79 (H1:56 · H2:23)' },
      { label: { ar: 'دقة التمرير (Passes)', en: 'Passes' }, value: '94% (44/47)' },
      { label: { ar: 'تمريرات تقدمية (Prog Pass)', en: 'Prog Pass' }, value: '14 (الأعلى)' },
      { label: { ar: 'الضغط الدفاعي (Pressure)', en: 'Pressures' }, value: '18 (الأعلى)' },
      { label: { ar: 'الصراعات (Duels)', en: 'Duels' }, value: '4 / 5' },
      { label: { ar: 'استخلاص الكرة (Recovery)', en: 'Ball Recoveries' }, value: '5' },
    ],
    relatedReportSlug: 'real-madrid-leipzig-data',
    relatedCoachSlug: 'real-madrid-vs-leipzig',
    reportImage: '/media/players/alvaro-carreras-real-madrid-leipzig.png',
    reportPdf: '/media/players/alvaro-carreras-real-madrid-leipzig.pdf',
  },
  {
    slug: 'vinicius-jr-real-madrid-leipzig',
    matchGroupId: 'rm-leipzig',
    matchLabel: { ar: 'ريال مدريد 4–1 لايبزيج', en: 'Real Madrid 4–1 RB Leipzig' },
    competition: { ar: 'دوري أبطال أوروبا', en: 'UEFA Champions League' },
    matchDate: '19 / 11 / 2026',
    sourceEngine: { ar: 'تقرير اللاعب الفردي · SAHIB ALDAFTAR', en: 'Individual Player Report · SAHIB ALDAFTAR' },
    number: '7',
    nameAr: 'فينيسيوس جونيور',
    nameEn: 'Vinícius Jr.',
    teamAr: 'ريال مدريد',
    teamEn: 'Real Madrid',
    touches: '54 (H1:34 / H2:20)',
    progPass: '3',
    passesPct: '85% (28/33)',
    accent: '#D7FF3F',
    metrics: [
      { label: { ar: 'اللمسات (Touches)', en: 'Touches' }, value: '54 (H1:34 · H2:20)' },
      { label: { ar: 'دقة التمرير (Passes)', en: 'Passes' }, value: '85% (28/33)' },
      { label: { ar: 'تمريرات تقدمية (Prog Pass)', en: 'Prog Pass' }, value: '3' },
      { label: { ar: 'المراوغات (Dribbles)', en: 'Dribbles' }, value: '2 / 2 (100%)' },
      { label: { ar: 'الضغط الدفاعي (Pressure)', en: 'Pressures' }, value: '10' },
      { label: { ar: 'التسديدات (Shots)', en: 'Shots' }, value: '2' },
    ],
    relatedReportSlug: 'real-madrid-leipzig-data',
    relatedCoachSlug: 'real-madrid-vs-leipzig',
    reportImage: '/media/players/vinicius-jr-real-madrid-leipzig.png',
    reportPdf: '/media/players/vinicius-jr-real-madrid-leipzig.pdf',
  },

  // MATCH SET 2: Chelsea 4-3 Brighton (5 Players — Sahib Aldaftar Individual Player Reports)
  {
    slug: 'cole-palmer-chelsea-brighton',
    matchGroupId: 'che-bha',
    matchLabel: { ar: 'تشيلسي 4–3 برايتون', en: 'Chelsea 4–3 Brighton' },
    competition: { ar: 'الدوري الإنجليزي الممتاز', en: 'Premier League' },
    matchDate: '30 / 08 / 2026',
    sourceEngine: { ar: 'تقرير اللاعب الفردي · SAHIB ALDAFTAR', en: 'Individual Player Report · SAHIB ALDAFTAR' },
    number: '10',
    nameAr: 'كول بالمر',
    nameEn: 'Cole Palmer',
    teamAr: 'تشيلسي',
    teamEn: 'Chelsea',
    touches: '30 (H1:2 / H2:28)',
    progPass: '3',
    passesPct: '80% (8/10)',
    accent: '#3B82F6',
    metrics: [
      { label: { ar: 'اللمسات (Touches)', en: 'Touches' }, value: '30 (H1:2 · H2:28)' },
      { label: { ar: 'دقة التمرير (Passes)', en: 'Passes' }, value: '80% (8/10)' },
      { label: { ar: 'تمريرات تقدمية (Prog Pass)', en: 'Prog Pass' }, value: '3' },
      { label: { ar: 'الضغط الدفاعي (Pressure)', en: 'Pressures' }, value: '11 (الأعلى)' },
      { label: { ar: 'التسديدات والعرضيات', en: 'Shots / Crosses' }, value: '3 · 2' },
      { label: { ar: 'استخلاص الكرة (Recovery)', en: 'Ball Recoveries' }, value: '2' },
    ],
    relatedReportSlug: 'chelsea-brighton-data',
    relatedCoachSlug: 'chelsea-vs-brighton',
    reportImage: '/media/players/cole-palmer-chelsea-brighton.png',
    reportPdf: '/media/players/cole-palmer-chelsea-brighton.pdf',
  },
  {
    slug: 'morgan-rogers-chelsea-brighton',
    matchGroupId: 'che-bha',
    matchLabel: { ar: 'تشيلسي 4–3 برايتون', en: 'Chelsea 4–3 Brighton' },
    competition: { ar: 'الدوري الإنجليزي الممتاز', en: 'Premier League' },
    matchDate: '30 / 08 / 2026',
    sourceEngine: { ar: 'تقرير اللاعب الفردي · SAHIB ALDAFTAR', en: 'Individual Player Report · SAHIB ALDAFTAR' },
    number: '17',
    nameAr: 'مورجان روجرز',
    nameEn: 'Morgan Rogers',
    teamAr: 'تشيلسي',
    teamEn: 'Chelsea',
    touches: '28 (H1:13 / H2:15)',
    progPass: '1',
    passesPct: '88% (7/8)',
    accent: '#DFB256',
    metrics: [
      { label: { ar: 'اللمسات (Touches)', en: 'Touches' }, value: '28 (H1:13 · H2:15)' },
      { label: { ar: 'دقة التمرير (Passes)', en: 'Passes' }, value: '88% (7/8)' },
      { label: { ar: 'تمريرات تقدمية (Prog Pass)', en: 'Prog Pass' }, value: '1' },
      { label: { ar: 'المراوغات والصراعات', en: 'Dribbles / Duels' }, value: '1/1 · 1/1' },
      { label: { ar: 'الضغط والتسديدات', en: 'Pressures / Shots' }, value: '6 · 3' },
      { label: { ar: 'استخلاص الكرة (Recovery)', en: 'Ball Recoveries' }, value: '2' },
    ],
    relatedReportSlug: 'chelsea-brighton-data',
    relatedCoachSlug: 'chelsea-vs-brighton',
    reportImage: '/media/players/morgan-rogers-chelsea-brighton.png',
    reportPdf: '/media/players/morgan-rogers-chelsea-brighton.pdf',
  },
  {
    slug: 'joao-pedro-chelsea-brighton',
    matchGroupId: 'che-bha',
    matchLabel: { ar: 'تشيلسي 4–3 برايتون', en: 'Chelsea 4–3 Brighton' },
    competition: { ar: 'الدوري الإنجليزي الممتاز', en: 'Premier League' },
    matchDate: '30 / 08 / 2026',
    sourceEngine: { ar: 'تقرير اللاعب الفردي · SAHIB ALDAFTAR', en: 'Individual Player Report · SAHIB ALDAFTAR' },
    number: '9',
    nameAr: 'جواو بيدرو',
    nameEn: 'Joao Pedro',
    teamAr: 'تشيلسي',
    teamEn: 'Chelsea',
    touches: '28 (H1:9 / H2:19)',
    progPass: '1',
    passesPct: '58% (7/12)',
    accent: '#F05A3E',
    metrics: [
      { label: { ar: 'اللمسات (Touches)', en: 'Touches' }, value: '28 (H1:9 · H2:19)' },
      { label: { ar: 'دقة التمرير (Passes)', en: 'Passes' }, value: '58% (7/12)' },
      { label: { ar: 'المراوغات (Dribbles)', en: 'Dribbles' }, value: '3 / 3 (100%)' },
      { label: { ar: 'تمريرات تقدمية (Prog Pass)', en: 'Prog Pass' }, value: '1' },
      { label: { ar: 'الصراعات (Duels)', en: 'Duels' }, value: '1 / 4' },
      { label: { ar: 'الضغط والتسديدات', en: 'Pressures / Shots' }, value: '3 · 2' },
    ],
    relatedReportSlug: 'chelsea-brighton-data',
    relatedCoachSlug: 'chelsea-vs-brighton',
    reportImage: '/media/players/joao-pedro-chelsea-brighton.png',
    reportPdf: '/media/players/joao-pedro-chelsea-brighton.pdf',
  },
  {
    slug: 'jorrel-hato-chelsea-brighton',
    matchGroupId: 'che-bha',
    matchLabel: { ar: 'تشيلسي 4–3 برايتون', en: 'Chelsea 4–3 Brighton' },
    competition: { ar: 'الدوري الإنجليزي الممتاز', en: 'Premier League' },
    matchDate: '30 / 08 / 2026',
    sourceEngine: { ar: 'تقرير اللاعب الفردي · SAHIB ALDAFTAR', en: 'Individual Player Report · SAHIB ALDAFTAR' },
    number: '21',
    nameAr: 'جوريل هاتو',
    nameEn: 'Jorrel Hato',
    teamAr: 'تشيلسي',
    teamEn: 'Chelsea',
    touches: '27 (H1:6 / H2:21)',
    progPass: '1',
    passesPct: '78% (7/9)',
    accent: '#00E5A0',
    metrics: [
      { label: { ar: 'اللمسات (Touches)', en: 'Touches' }, value: '27 (H1:6 · H2:21)' },
      { label: { ar: 'دقة التمرير (Passes)', en: 'Passes' }, value: '78% (7/9)' },
      { label: { ar: 'الضغط الدفاعي (Pressure)', en: 'Pressures' }, value: '11 (الأعلى)' },
      { label: { ar: 'تمريرات تقدمية (Prog Pass)', en: 'Prog Pass' }, value: '1' },
      { label: { ar: 'الصراعات (Duels)', en: 'Duels' }, value: '1 / 4' },
      { label: { ar: 'الإبعادات (Clearances)', en: 'Clearances' }, value: '2' },
    ],
    relatedReportSlug: 'chelsea-brighton-data',
    relatedCoachSlug: 'chelsea-vs-brighton',
    reportImage: '/media/players/jorrel-hato-chelsea-brighton.png',
    reportPdf: '/media/players/jorrel-hato-chelsea-brighton.pdf',
  },
  {
    slug: 'romeo-lavia-chelsea-brighton',
    matchGroupId: 'che-bha',
    matchLabel: { ar: 'تشيلسي 4–3 برايتون', en: 'Chelsea 4–3 Brighton' },
    competition: { ar: 'الدوري الإنجليزي الممتاز', en: 'Premier League' },
    matchDate: '30 / 08 / 2026',
    sourceEngine: { ar: 'تقرير اللاعب الفردي · SAHIB ALDAFTAR', en: 'Individual Player Report · SAHIB ALDAFTAR' },
    number: '45',
    nameAr: 'روميو لافيا',
    nameEn: 'Romeo Lavia',
    teamAr: 'تشيلسي',
    teamEn: 'Chelsea',
    touches: '15 (H1:7 / H2:8)',
    progPass: '0',
    passesPct: '67% (2/3)',
    accent: '#D7FF3F',
    metrics: [
      { label: { ar: 'اللمسات (Touches)', en: 'Touches' }, value: '15 (H1:7 · H2:8)' },
      { label: { ar: 'دقة التمرير (Passes)', en: 'Passes' }, value: '67% (2/3)' },
      { label: { ar: 'الضغط الدفاعي (Pressure)', en: 'Pressures' }, value: '6' },
      { label: { ar: 'المراوغات (Dribbles)', en: 'Dribbles' }, value: '1 / 1 (100%)' },
      { label: { ar: 'الصراعات (Duels)', en: 'Duels' }, value: '1 / 1 (100%)' },
      { label: { ar: 'الاستخلاص والاعتراض', en: 'Recovery / Int.' }, value: '1 · 1' },
    ],
    relatedReportSlug: 'chelsea-brighton-data',
    relatedCoachSlug: 'chelsea-vs-brighton',
    reportImage: '/media/players/romeo-lavia-chelsea-brighton.png',
    reportPdf: '/media/players/romeo-lavia-chelsea-brighton.pdf',
  },

  // MATCH SET 3: Liverpool 0-3 Manchester City (5 Players — Sahib Aldaftar Individual Player Reports)
  {
    slug: 'alisson-liverpool-man-city',
    matchGroupId: 'liv-mci',
    matchLabel: { ar: 'ليفربول 0–3 مانشستر سيتي', en: 'Liverpool 0–3 Manchester City' },
    competition: { ar: 'الدوري الإنجليزي الممتاز', en: 'Premier League' },
    matchDate: '11 / 10 / 2026',
    sourceEngine: { ar: 'تقرير اللاعب الفردي · SAHIB ALDAFTAR', en: 'Individual Player Report · SAHIB ALDAFTAR' },
    number: '1',
    nameAr: 'أليسون بيكر',
    nameEn: 'Alisson Becker',
    teamAr: 'ليفربول',
    teamEn: 'Liverpool',
    touches: '36 (H1:20 / H2:16)',
    progPass: '4',
    passesPct: '79% (19/24)',
    accent: '#DFB256',
    metrics: [
      { label: { ar: 'اللمسات (Touches)', en: 'Touches' }, value: '36 (H1:20 · H2:16)' },
      { label: { ar: 'دقة التمرير (Passes)', en: 'Passes' }, value: '79% (19/24)' },
      { label: { ar: 'تمريرات تقدمية (Prog Pass)', en: 'Prog Pass' }, value: '4' },
      { label: { ar: 'تصديات الحارس (Saves)', en: 'GK Saved Shots' }, value: '2' },
      { label: { ar: 'استخلاص الكرة (Recovery)', en: 'Ball Recoveries' }, value: '5' },
      { label: { ar: 'المراوغات والأهداف المستقبلة', en: 'Dribbles / Conceded' }, value: '1/1 · 3' },
    ],
    relatedReportSlug: 'liverpool-man-city-data',
    relatedCoachSlug: 'liverpool-vs-man-city',
    reportImage: '/media/players/alisson-liverpool-man-city.png',
    reportPdf: '/media/players/alisson-liverpool-man-city.pdf',
  },
  {
    slug: 'van-dijk-liverpool-man-city',
    matchGroupId: 'liv-mci',
    matchLabel: { ar: 'ليفربول 0–3 مانشستر سيتي', en: 'Liverpool 0–3 Manchester City' },
    competition: { ar: 'الدوري الإنجليزي الممتاز', en: 'Premier League' },
    matchDate: '11 / 10 / 2026',
    sourceEngine: { ar: 'تقرير اللاعب الفردي · SAHIB ALDAFTAR', en: 'Individual Player Report · SAHIB ALDAFTAR' },
    number: '4',
    nameAr: 'فيرجيل فان دايك',
    nameEn: 'Virgil van Dijk',
    teamAr: 'ليفربول',
    teamEn: 'Liverpool',
    touches: '54 (H1:44 / H2:10)',
    progPass: '7',
    passesPct: '98% (40/41)',
    accent: '#00E5A0',
    metrics: [
      { label: { ar: 'اللمسات (Touches)', en: 'Touches' }, value: '54 (H1:44 · H2:10)' },
      { label: { ar: 'دقة التمرير (Passes)', en: 'Passes' }, value: '98% (40/41)' },
      { label: { ar: 'تمريرات تقدمية (Prog Pass)', en: 'Prog Pass' }, value: '7' },
      { label: { ar: 'الصراعات (Duels)', en: 'Duels' }, value: '2 / 2 (100%)' },
      { label: { ar: 'التمرير الأرضي والعالي', en: 'Ground / High Pass' }, value: '35/36 · 3/3' },
      { label: { ar: 'الإبعادات والضغط', en: 'Clearances / Press' }, value: '3 · 3' },
    ],
    relatedReportSlug: 'liverpool-man-city-data',
    relatedCoachSlug: 'liverpool-vs-man-city',
    reportImage: '/media/players/van-dijk-liverpool-man-city.png',
    reportPdf: '/media/players/van-dijk-liverpool-man-city.pdf',
  },
  {
    slug: 'gravenberch-liverpool-man-city',
    matchGroupId: 'liv-mci',
    matchLabel: { ar: 'ليفربول 0–3 مانشستر سيتي', en: 'Liverpool 0–3 Manchester City' },
    competition: { ar: 'الدوري الإنجليزي الممتاز', en: 'Premier League' },
    matchDate: '11 / 10 / 2026',
    sourceEngine: { ar: 'تقرير اللاعب الفردي · SAHIB ALDAFTAR', en: 'Individual Player Report · SAHIB ALDAFTAR' },
    number: '38',
    nameAr: 'ريان جرافنبيرخ',
    nameEn: 'Ryan Gravenberch',
    teamAr: 'ليفربول',
    teamEn: 'Liverpool',
    touches: '57 (H1:45 / H2:12)',
    progPass: '3',
    passesPct: '83% (20/24)',
    accent: '#F05A3E',
    metrics: [
      { label: { ar: 'اللمسات (Touches)', en: 'Touches' }, value: '57 (H1:45 · H2:12)' },
      { label: { ar: 'دقة التمرير (Passes)', en: 'Passes' }, value: '83% (20/24)' },
      { label: { ar: 'المراوغات (Dribbles)', en: 'Dribbles' }, value: '5 / 5 (100%)' },
      { label: { ar: 'تمريرات تقدمية (Prog Pass)', en: 'Prog Pass' }, value: '3' },
      { label: { ar: 'الضغط والاستخلاص', en: 'Press / Recovery' }, value: '9 · 4' },
      { label: { ar: 'التسديدات والاعتراضات', en: 'Shots / Interceptions' }, value: '2 · 2' },
    ],
    relatedReportSlug: 'liverpool-man-city-data',
    relatedCoachSlug: 'liverpool-vs-man-city',
    reportImage: '/media/players/gravenberch-liverpool-man-city.png',
    reportPdf: '/media/players/gravenberch-liverpool-man-city.pdf',
  },
  {
    slug: 'mac-allister-liverpool-man-city',
    matchGroupId: 'liv-mci',
    matchLabel: { ar: 'ليفربول 0–3 مانشستر سيتي', en: 'Liverpool 0–3 Manchester City' },
    competition: { ar: 'الدوري الإنجليزي الممتاز', en: 'Premier League' },
    matchDate: '11 / 10 / 2026',
    sourceEngine: { ar: 'تقرير اللاعب الفردي · SAHIB ALDAFTAR', en: 'Individual Player Report · SAHIB ALDAFTAR' },
    number: '10',
    nameAr: 'أليكسيس ماك أليستر',
    nameEn: 'Alexis Mac Allister',
    teamAr: 'ليفربول',
    teamEn: 'Liverpool',
    touches: '67 (H1:44 / H2:23)',
    progPass: '10',
    passesPct: '89% (32/36)',
    accent: '#3B82F6',
    metrics: [
      { label: { ar: 'اللمسات (Touches)', en: 'Touches' }, value: '67 (H1:44 · H2:23)' },
      { label: { ar: 'دقة التمرير (Passes)', en: 'Passes' }, value: '89% (32/36)' },
      { label: { ar: 'تمريرات تقدمية (Prog Pass)', en: 'Prog Pass' }, value: '10 (الأعلى)' },
      { label: { ar: 'الضغط الدفاعي (Pressure)', en: 'Pressures' }, value: '16' },
      { label: { ar: 'التسديدات والإبعادات', en: 'Shots / Clearances' }, value: '3 · 3' },
      { label: { ar: 'المراوغات والاعتراضات', en: 'Dribbles / Int.' }, value: '1/1 · 2' },
    ],
    relatedReportSlug: 'liverpool-man-city-data',
    relatedCoachSlug: 'liverpool-vs-man-city',
    reportImage: '/media/players/mac-allister-liverpool-man-city.png',
    reportPdf: '/media/players/mac-allister-liverpool-man-city.pdf',
  },
  {
    slug: 'wirtz-liverpool-man-city',
    matchGroupId: 'liv-mci',
    matchLabel: { ar: 'ليفربول 0–3 مانشستر سيتي', en: 'Liverpool 0–3 Manchester City' },
    competition: { ar: 'الدوري الإنجليزي الممتاز', en: 'Premier League' },
    matchDate: '11 / 10 / 2026',
    sourceEngine: { ar: 'تقرير اللاعب الفردي · SAHIB ALDAFTAR', en: 'Individual Player Report · SAHIB ALDAFTAR' },
    number: '7',
    nameAr: 'فلوريان فيرتز',
    nameEn: 'Florian Wirtz',
    teamAr: 'ليفربول',
    teamEn: 'Liverpool',
    touches: '80 (H1:68 / H2:12)',
    progPass: '4',
    passesPct: '63% (17/27)',
    accent: '#D7FF3F',
    metrics: [
      { label: { ar: 'اللمسات (Touches)', en: 'Touches' }, value: '80 (H1:68 · H2:12)' },
      { label: { ar: 'الضغط الدفاعي (Pressure)', en: 'Pressures' }, value: '27 (الأعلى)' },
      { label: { ar: 'دقة التمرير (Passes)', en: 'Passes' }, value: '63% (17/27)' },
      { label: { ar: 'تمريرات تقدمية (Prog Pass)', en: 'Prog Pass' }, value: '4' },
      { label: { ar: 'الاستخلاص والعرضيات', en: 'Recoveries / Crosses' }, value: '5 · 5' },
      { label: { ar: 'المراوغات والصراعات', en: 'Dribbles / Duels' }, value: '1/1 · 2/3' },
    ],
    relatedReportSlug: 'liverpool-man-city-data',
    relatedCoachSlug: 'liverpool-vs-man-city',
    reportImage: '/media/players/wirtz-liverpool-man-city.png',
    reportPdf: '/media/players/wirtz-liverpool-man-city.pdf',
  },

  // MATCH SET 4: PSG 4-2 Manchester City (5 Players — Sahib Aldaftar Individual Player Reports with xG / xT / Radar)
  {
    slug: 'vitinha-psg-man-city',
    matchGroupId: 'psg-mci',
    matchLabel: { ar: 'باريس 4–2 مانشستر سيتي', en: 'PSG 4–2 Manchester City' },
    competition: { ar: 'دوري أبطال أوروبا', en: 'UEFA Champions League' },
    matchDate: '14 / 10 / 2026',
    sourceEngine: { ar: 'تقرير اللاعب الفردي · SAHIB ALDAFTAR', en: 'Individual Player Report · SAHIB ALDAFTAR' },
    number: '17',
    nameAr: 'فيتينيا',
    nameEn: 'Vitinha',
    teamAr: 'باريس سان جيرمان',
    teamEn: 'Paris Saint-Germain',
    touches: '76 (H1:56 / H2:20)',
    progPass: '13',
    passesPct: '91% (40/44)',
    accent: '#DFB256',
    metrics: [
      { label: { ar: 'الأهداف المتوقعة (xG)', en: 'Expected Goals (xG)' }, value: '0.03 (G-xG +0.97)' },
      { label: { ar: 'صناعة التهديد (xA / xT)', en: 'xA / xT' }, value: '0.01 · 0.07' },
      { label: { ar: 'اللمسات (Touches)', en: 'Touches' }, value: '76 (H1:56 · H2:20)' },
      { label: { ar: 'دقة التمرير (Passes)', en: 'Passes' }, value: '91% (40/44)' },
      { label: { ar: 'تمريرات تقدمية (Prog Pass)', en: 'Prog Pass' }, value: '13 (الأعلى)' },
      { label: { ar: 'التدخلات والهوائي والضغط', en: 'Tackles / Air / Press' }, value: '4/5 · 3/3 · 14' },
    ],
    relatedReportSlug: 'psg-man-city-data',
    relatedCoachSlug: 'psg-vs-man-city',
    reportImage: '/media/players/vitinha-psg-man-city.png',
    reportPdf: '/media/players/vitinha-psg-man-city.pdf',
  },
  {
    slug: 'hakimi-psg-man-city',
    matchGroupId: 'psg-mci',
    matchLabel: { ar: 'باريس 4–2 مانشستر سيتي', en: 'PSG 4–2 Manchester City' },
    competition: { ar: 'دوري أبطال أوروبا', en: 'UEFA Champions League' },
    matchDate: '14 / 10 / 2026',
    sourceEngine: { ar: 'تقرير اللاعب الفردي · SAHIB ALDAFTAR', en: 'Individual Player Report · SAHIB ALDAFTAR' },
    number: '2',
    nameAr: 'أشرف حكيمي',
    nameEn: 'Achraf Hakimi',
    teamAr: 'باريس سان جيرمان',
    teamEn: 'Paris Saint-Germain',
    touches: '74 (H1:51 / H2:23)',
    progPass: '11',
    passesPct: '93% (37/40)',
    accent: '#00E5A0',
    metrics: [
      { label: { ar: 'الأهداف المتوقعة (xG)', en: 'Expected Goals (xG)' }, value: '0.03 (G-xG -0.03)' },
      { label: { ar: 'صناعة التهديد (xA / xT)', en: 'xA / xT' }, value: '0.00 · 0.06' },
      { label: { ar: 'اللمسات (Touches)', en: 'Touches' }, value: '74 (H1:51 · H2:23)' },
      { label: { ar: 'دقة التمرير (Passes)', en: 'Passes' }, value: '93% (37/40)' },
      { label: { ar: 'تمريرات تقدمية (Prog Pass)', en: 'Prog Pass' }, value: '11' },
      { label: { ar: 'التدخلات والضغط', en: 'Tackles / Pressures' }, value: '3/4 · 16' },
    ],
    relatedReportSlug: 'psg-man-city-data',
    relatedCoachSlug: 'psg-vs-man-city',
    reportImage: '/media/players/hakimi-psg-man-city.png',
    reportPdf: '/media/players/hakimi-psg-man-city.pdf',
  },
  {
    slug: 'nuno-mendes-psg-man-city',
    matchGroupId: 'psg-mci',
    matchLabel: { ar: 'باريس 4–2 مانشستر سيتي', en: 'PSG 4–2 Manchester City' },
    competition: { ar: 'دوري أبطال أوروبا', en: 'UEFA Champions League' },
    matchDate: '14 / 10 / 2026',
    sourceEngine: { ar: 'تقرير اللاعب الفردي · SAHIB ALDAFTAR', en: 'Individual Player Report · SAHIB ALDAFTAR' },
    number: '25',
    nameAr: 'نونو مينديز',
    nameEn: 'Nuno Mendes',
    teamAr: 'باريس سان جيرمان',
    teamEn: 'Paris Saint-Germain',
    touches: '71 (H1:44 / H2:27)',
    progPass: '9',
    passesPct: '91% (31/34)',
    accent: '#3B82F6',
    metrics: [
      { label: { ar: 'التهديد المتوقع (xT / xA)', en: 'xT / xA' }, value: '0.38 (الأعلى) · 0.04' },
      { label: { ar: 'الأهداف المتوقعة (xG)', en: 'Expected Goals (xG)' }, value: '0.01' },
      { label: { ar: 'اللمسات (Touches)', en: 'Touches' }, value: '71 (H1:44 · H2:27)' },
      { label: { ar: 'دقة التمرير (Passes)', en: 'Passes' }, value: '91% (31/34)' },
      { label: { ar: 'تمريرات تقدمية والمراوغات', en: 'Prog Pass / Dribbles' }, value: '9 · 3/5' },
      { label: { ar: 'الضغط الدفاعي (Line 62m)', en: 'Pressures (Line 62m)' }, value: '6' },
    ],
    relatedReportSlug: 'psg-man-city-data',
    relatedCoachSlug: 'psg-vs-man-city',
    reportImage: '/media/players/nuno-mendes-psg-man-city.png',
    reportPdf: '/media/players/nuno-mendes-psg-man-city.pdf',
  },
  {
    slug: 'dembele-psg-man-city',
    matchGroupId: 'psg-mci',
    matchLabel: { ar: 'باريس 4–2 مانشستر سيتي', en: 'PSG 4–2 Manchester City' },
    competition: { ar: 'دوري أبطال أوروبا', en: 'UEFA Champions League' },
    matchDate: '14 / 10 / 2026',
    sourceEngine: { ar: 'تقرير اللاعب الفردي · SAHIB ALDAFTAR', en: 'Individual Player Report · SAHIB ALDAFTAR' },
    number: '10',
    nameAr: 'عثمان ديمبيلي',
    nameEn: 'Ousmane Dembélé',
    teamAr: 'باريس سان جيرمان',
    teamEn: 'Paris Saint-Germain',
    touches: '68 (H1:53 / H2:15)',
    progPass: '8',
    passesPct: '83% (29/35)',
    accent: '#F05A3E',
    metrics: [
      { label: { ar: 'الأهداف المتوقعة (xG)', en: 'Expected Goals (xG)' }, value: '0.01 (G-xG +0.99)' },
      { label: { ar: 'صناعة التهديد (xA / xT)', en: 'xA / xT' }, value: '0.02 · 0.06' },
      { label: { ar: 'الضغط الدفاعي (Pressure)', en: 'Pressures' }, value: '26 (الأعلى)' },
      { label: { ar: 'اللمسات (Touches)', en: 'Touches' }, value: '68 (H1:53 · H2:15)' },
      { label: { ar: 'دقة التمرير (Passes)', en: 'Passes' }, value: '83% (29/35)' },
      { label: { ar: 'تمريرات تقدمية وفقدان', en: 'Prog Pass / Loss' }, value: '8 · 11' },
    ],
    relatedReportSlug: 'psg-man-city-data',
    relatedCoachSlug: 'psg-vs-man-city',
    reportImage: '/media/players/dembele-psg-man-city.png',
    reportPdf: '/media/players/dembele-psg-man-city.pdf',
  },
  {
    slug: 'safonov-psg-man-city',
    matchGroupId: 'psg-mci',
    matchLabel: { ar: 'باريس 4–2 مانشستر سيتي', en: 'PSG 4–2 Manchester City' },
    competition: { ar: 'دوري أبطال أوروبا', en: 'UEFA Champions League' },
    matchDate: '14 / 10 / 2026',
    sourceEngine: { ar: 'تقرير اللاعب الفردي · SAHIB ALDAFTAR', en: 'Individual Player Report · SAHIB ALDAFTAR' },
    number: '39',
    nameAr: 'ماتفي سافونوف',
    nameEn: 'Matvey Safonov',
    teamAr: 'باريس سان جيرمان',
    teamEn: 'Paris Saint-Germain',
    touches: '37 (H1:15 / H2:22)',
    progPass: '5',
    passesPct: '52% (14/27)',
    accent: '#D7FF3F',
    metrics: [
      { label: { ar: 'اللمسات (Touches)', en: 'Touches' }, value: '37 (H1:15 · H2:22)' },
      { label: { ar: 'دقة التمرير (Passes)', en: 'Passes' }, value: '52% (14/27)' },
      { label: { ar: 'تمريرات تقدمية (Prog Pass)', en: 'Prog Pass' }, value: '5' },
      { label: { ar: 'فقدان الكرة (Loss)', en: 'Ball Loss' }, value: '13 (Def3:1)' },
      { label: { ar: 'الأهداف المتوقعة (xG)', en: 'Expected Goals (xG)' }, value: '0.00' },
      { label: { ar: 'توزيع اللمسات (الشوطان)', en: 'Box Touches' }, value: '20 دفاع · 14 هجوم' },
    ],
    relatedReportSlug: 'psg-man-city-data',
    relatedCoachSlug: 'psg-vs-man-city',
    reportImage: '/media/players/safonov-psg-man-city.png',
    reportPdf: '/media/players/safonov-psg-man-city.pdf',
  },
];

export const PLAYER_MATCH_GROUPS = [
  { id: 'rm-leipzig', label: { ar: 'ريال مدريد 4–1 لايبزيج (5 لاعبين)', en: 'Real Madrid 4–1 RB Leipzig (5 Players)' } },
  { id: 'che-bha', label: { ar: 'تشيلسي 4–3 برايتون (5 لاعبين)', en: 'Chelsea 4–3 Brighton (5 Players)' } },
  { id: 'liv-mci', label: { ar: 'ليفربول 0–3 مانشستر سيتي (5 لاعبين)', en: 'Liverpool 0–3 Man City (5 Players)' } },
  { id: 'psg-mci', label: { ar: 'باريس 4–2 مانشستر سيتي (5 لاعبين)', en: 'PSG 4–2 Man City (5 Players)' } },
];

/* ==========================================================================
   SECTION 5: مرجعيات المراكز — POSITIONAL REFERENCES (54 REAL VIDEO CLIPS)
   Strictly sourced from D:\شغل ميديا\مرجعيات المراكز
   ========================================================================== */
export const POSITIONAL_REFERENCES: PositionalCategory[] = [
  {
    slug: 'defenders',
    index: '01',
    code: 'CB · CENTER-BACKS',
    title: { ar: 'مرجعيات قلب الدفاع', en: 'Center-Backs References' },
    subtitle: { ar: 'المدافعين · 12 حالة فيديو تعليمية', en: 'Defenders · 12 Annotated Video Cases' },
    description: {
      ar: 'مكتبة مرجعية تفاعلية توضح المهام التكتيكية المطلوبة من قلب الدفاع: توقيت صعود الخط الدفاعي، التغطية والرقابة، اتخاذ القرار الصحيح مقابل الخاطئ، وقراءة المساحات داخل وحول منطقة الجزاء.',
      en: 'Applied positional video library illustrating core center-back responsibilities: defensive line step-up timing, marking orientation, correct vs. incorrect interventions, and spatial protection.',
    },
    accent: '#DFB256',
    coverPoster: '/media/positions/defenders/def-01.jpg',
    clips: [
      { id: 'def-01', index: '01', videoSrc: '/media/positions/defenders/def-01.mp4', posterSrc: '/media/positions/defenders/def-01.jpg', duration: '00:09', title: { ar: 'توقيت صعود الخط الدفاعي', en: 'Defensive Line Step-Up' }, conceptTag: 'Defensive Line Step-Up' },
      { id: 'def-02', index: '02', videoSrc: '/media/positions/defenders/def-02.mp4', posterSrc: '/media/positions/defenders/def-02.jpg', duration: '00:13', title: { ar: 'مرجعية قلب الدفاع #02', en: 'Center-Back Reference #02' } },
      { id: 'def-03', index: '03', videoSrc: '/media/positions/defenders/def-03.mp4', posterSrc: '/media/positions/defenders/def-03.jpg', duration: '00:11', title: { ar: 'مرجعية قلب الدفاع #03', en: 'Center-Back Reference #03' } },
      { id: 'def-04', index: '04', videoSrc: '/media/positions/defenders/def-04.mp4', posterSrc: '/media/positions/defenders/def-04.jpg', duration: '00:08', title: { ar: 'مرجعية قلب الدفاع #04', en: 'Center-Back Reference #04' } },
      { id: 'def-05', index: '05', videoSrc: '/media/positions/defenders/def-05.mp4', posterSrc: '/media/positions/defenders/def-05.jpg', duration: '00:17', title: { ar: 'اتخاذ القرار الصحيح داخل المنطقة', en: 'Correct Action — Box Defending' }, conceptTag: 'Correct Action' },
      { id: 'def-06', index: '06', videoSrc: '/media/positions/defenders/def-06.mp4', posterSrc: '/media/positions/defenders/def-06.jpg', duration: '00:10', title: { ar: 'تصرف خاطئ مقابل المسار الصحيح', en: 'Incorrect Action vs Optimal Path' }, conceptTag: 'Incorrect Action' },
      { id: 'def-07', index: '07', videoSrc: '/media/positions/defenders/def-07.mp4', posterSrc: '/media/positions/defenders/def-07.jpg', duration: '00:25', title: { ar: 'مرجعية قلب الدفاع #07', en: 'Center-Back Reference #07' } },
      { id: 'def-08', index: '08', videoSrc: '/media/positions/defenders/def-08.mp4', posterSrc: '/media/positions/defenders/def-08.jpg', duration: '00:19', title: { ar: 'مرجعية قلب الدفاع #08', en: 'Center-Back Reference #08' } },
      { id: 'def-09', index: '09', videoSrc: '/media/positions/defenders/def-09.mp4', posterSrc: '/media/positions/defenders/def-09.jpg', duration: '00:12', title: { ar: 'مرجعية قلب الدفاع #09', en: 'Center-Back Reference #09' } },
      { id: 'def-10', index: '10', videoSrc: '/media/positions/defenders/def-10.mp4', posterSrc: '/media/positions/defenders/def-10.jpg', duration: '00:11', title: { ar: 'مرجعية قلب الدفاع #10', en: 'Center-Back Reference #10' } },
      { id: 'def-11', index: '11', videoSrc: '/media/positions/defenders/def-11.mp4', posterSrc: '/media/positions/defenders/def-11.jpg', duration: '00:23', title: { ar: 'مرجعية قلب الدفاع #11', en: 'Center-Back Reference #11' } },
      { id: 'def-12', index: '12', videoSrc: '/media/positions/defenders/def-12.mp4', posterSrc: '/media/positions/defenders/def-12.jpg', duration: '00:17', title: { ar: 'تصحيح التمركز الدفاعي', en: 'Incorrect Action — Positional Fix' }, conceptTag: 'Incorrect Action' },
    ],
  },
  {
    slug: 'fullbacks',
    index: '02',
    code: 'FB · FULL-BACKS',
    title: { ar: 'مرجعيات الأظهرة (الباكات)', en: 'Full-Backs References' },
    subtitle: { ar: 'الباكات · 15 حالة فيديو تعليمية', en: 'Full-Backs · 15 Annotated Video Cases' },
    description: {
      ar: 'مجموعة حالات مرجعية توضّح ما يُطلب من الظهيرين دفاعياً وهجومياً: وضعية الجسد الصحيحة والخاطئة، التوقيت المثالي مقابل التحرك المتأخر، حماية القائم البعيد وإغلاق المساحة خلف الخط.',
      en: 'Curated positional clips detailing full-back execution: correct vs. incorrect body orientation, timely vs. delayed movement triggers, wide 1v1 mechanics, and far-post protection.',
    },
    accent: '#00E5A0',
    coverPoster: '/media/positions/fullbacks/fb-09.jpg',
    clips: [
      { id: 'fb-01', index: '01', videoSrc: '/media/positions/fullbacks/fb-01.mp4', posterSrc: '/media/positions/fullbacks/fb-01.jpg', duration: '00:06', title: { ar: 'مرجعية الظهير #01', en: 'Full-Back Reference #01' } },
      { id: 'fb-02', index: '02', videoSrc: '/media/positions/fullbacks/fb-02.mp4', posterSrc: '/media/positions/fullbacks/fb-02.jpg', duration: '00:09', title: { ar: 'مرجعية الظهير #02', en: 'Full-Back Reference #02' } },
      { id: 'fb-03', index: '03', videoSrc: '/media/positions/fullbacks/fb-03.mp4', posterSrc: '/media/positions/fullbacks/fb-03.jpg', duration: '00:07', title: { ar: 'وضعية الجسد الصحيحة للظهير', en: 'Correct Body Position' }, conceptTag: 'Correct Body Position' },
      { id: 'fb-04', index: '04', videoSrc: '/media/positions/fullbacks/fb-04.mp4', posterSrc: '/media/positions/fullbacks/fb-04.jpg', duration: '00:12', title: { ar: 'مرجعية الظهير #04', en: 'Full-Back Reference #04' } },
      { id: 'fb-05', index: '05', videoSrc: '/media/positions/fullbacks/fb-05.mp4', posterSrc: '/media/positions/fullbacks/fb-05.jpg', duration: '00:11', title: { ar: 'التحرك المتأخر وتأثيره على الخط', en: 'Delayed Movement' }, conceptTag: 'Delayed Movement' },
      { id: 'fb-06', index: '06', videoSrc: '/media/positions/fullbacks/fb-06.mp4', posterSrc: '/media/positions/fullbacks/fb-06.jpg', duration: '00:13', title: { ar: 'مرجعية الظهير #06', en: 'Full-Back Reference #06' } },
      { id: 'fb-07', index: '07', videoSrc: '/media/positions/fullbacks/fb-07.mp4', posterSrc: '/media/positions/fullbacks/fb-07.jpg', duration: '00:12', title: { ar: 'التحرك في التوقيت المثالي', en: 'Timely Movement' }, conceptTag: 'Timely Movement' },
      { id: 'fb-08', index: '08', videoSrc: '/media/positions/fullbacks/fb-08.mp4', posterSrc: '/media/positions/fullbacks/fb-08.jpg', duration: '00:11', title: { ar: 'مرجعية الظهير #08', en: 'Full-Back Reference #08' } },
      { id: 'fb-09', index: '09', videoSrc: '/media/positions/fullbacks/fb-09.mp4', posterSrc: '/media/positions/fullbacks/fb-09.jpg', duration: '00:10', title: { ar: 'وضعية الجسد الصحيحة على الطرف', en: 'Correct Body Position — Wide 1v1' }, conceptTag: 'Correct Body Position' },
      { id: 'fb-10', index: '10', videoSrc: '/media/positions/fullbacks/fb-10.mp4', posterSrc: '/media/positions/fullbacks/fb-10.jpg', duration: '00:13', title: { ar: 'وضعية جسد خاطئة تكشف المساحة', en: 'Incorrect Body Position' }, conceptTag: 'Incorrect Body Position' },
      { id: 'fb-11', index: '11', videoSrc: '/media/positions/fullbacks/fb-11.mp4', posterSrc: '/media/positions/fullbacks/fb-11.jpg', duration: '00:12', title: { ar: 'مرجعية الظهير #11', en: 'Full-Back Reference #11' } },
      { id: 'fb-12', index: '12', videoSrc: '/media/positions/fullbacks/fb-12.mp4', posterSrc: '/media/positions/fullbacks/fb-12.jpg', duration: '00:19', title: { ar: 'القرار الصحيح في التغطية', en: 'Correct Action — Wide Cover' }, conceptTag: 'Correct Action' },
      { id: 'fb-13', index: '13', videoSrc: '/media/positions/fullbacks/fb-13.mp4', posterSrc: '/media/positions/fullbacks/fb-13.jpg', duration: '00:21', title: { ar: 'مرجعية الظهير #13', en: 'Full-Back Reference #13' } },
      { id: 'fb-14', index: '14', videoSrc: '/media/positions/fullbacks/fb-14.mp4', posterSrc: '/media/positions/fullbacks/fb-14.jpg', duration: '00:09', title: { ar: 'وضعية الجسد الصحيحة داخل المنطقة', en: 'Correct Body Position — Box' }, conceptTag: 'Correct Body Position' },
      { id: 'fb-15', index: '15', videoSrc: '/media/positions/fullbacks/fb-15.mp4', posterSrc: '/media/positions/fullbacks/fb-15.jpg', duration: '00:26', title: { ar: 'وضعية الجسد في المواجهة الفردية', en: 'Correct Body Position — 1v1 Duel' }, conceptTag: 'Correct Body Position' },
    ],
  },
  {
    slug: 'midfielders',
    index: '03',
    code: 'MF · MIDFIELDERS',
    title: { ar: 'مرجعيات خط الوسط', en: 'Midfielders References' },
    subtitle: { ar: 'خط النص · 27 حالة فيديو تعليمية', en: 'Midfielders · 27 Annotated Video Cases' },
    description: {
      ar: 'أوسع مكتبة مرجعية لدور لاعبي خط الوسط: التضييق والضغط، التمركز بين الخطوط، إغلاق زوايا التمرير وظل التغطية، تغطية مساحة المدافع، وتوجيه الجسد قبل الاستلام.',
      en: 'Comprehensive midfield reference archive covering narrowing & pressing, cover-shadow zones, body orientation before reception, good positioning, and covering vacated defender space.',
    },
    accent: '#D7FF3F',
    coverPoster: '/media/positions/midfielders/mid-11.jpg',
    clips: [
      { id: 'mid-01', index: '01', videoSrc: '/media/positions/midfielders/mid-01.mp4', posterSrc: '/media/positions/midfielders/mid-01.jpg', duration: '00:07', title: { ar: 'مرجعية خط الوسط #01', en: 'Midfielder Reference #01' } },
      { id: 'mid-02', index: '02', videoSrc: '/media/positions/midfielders/mid-02.mp4', posterSrc: '/media/positions/midfielders/mid-02.jpg', duration: '00:10', title: { ar: 'مرجعية خط الوسط #02', en: 'Midfielder Reference #02' } },
      { id: 'mid-03', index: '03', videoSrc: '/media/positions/midfielders/mid-03.mp4', posterSrc: '/media/positions/midfielders/mid-03.jpg', duration: '00:11', title: { ar: 'مرجعية خط الوسط #03', en: 'Midfielder Reference #03' } },
      { id: 'mid-04', index: '04', videoSrc: '/media/positions/midfielders/mid-04.mp4', posterSrc: '/media/positions/midfielders/mid-04.jpg', duration: '00:11', title: { ar: 'وضعية الجسد الخاطئة في الوسط', en: 'Incorrect Body Position' }, conceptTag: 'Incorrect Body Position' },
      { id: 'mid-05', index: '05', videoSrc: '/media/positions/midfielders/mid-05.mp4', posterSrc: '/media/positions/midfielders/mid-05.jpg', duration: '00:15', title: { ar: 'إغلاق المساحة المركزية', en: 'Central Zone Screening' } },
      { id: 'mid-06', index: '06', videoSrc: '/media/positions/midfielders/mid-06.mp4', posterSrc: '/media/positions/midfielders/mid-06.jpg', duration: '00:08', title: { ar: 'مرجعية خط الوسط #06', en: 'Midfielder Reference #06' } },
      { id: 'mid-07', index: '07', videoSrc: '/media/positions/midfielders/mid-07.mp4', posterSrc: '/media/positions/midfielders/mid-07.jpg', duration: '00:22', title: { ar: 'مرجعية خط الوسط #07', en: 'Midfielder Reference #07' } },
      { id: 'mid-08', index: '08', videoSrc: '/media/positions/midfielders/mid-08.mp4', posterSrc: '/media/positions/midfielders/mid-08.jpg', duration: '00:13', title: { ar: 'مرجعية خط الوسط #08', en: 'Midfielder Reference #08' } },
      { id: 'mid-09', index: '09', videoSrc: '/media/positions/midfielders/mid-09.mp4', posterSrc: '/media/positions/midfielders/mid-09.jpg', duration: '00:16', title: { ar: 'مرجعية خط الوسط #09', en: 'Midfielder Reference #09' } },
      { id: 'mid-10', index: '10', videoSrc: '/media/positions/midfielders/mid-10.mp4', posterSrc: '/media/positions/midfielders/mid-10.jpg', duration: '00:08', title: { ar: 'مرجعية خط الوسط #10', en: 'Midfielder Reference #10' } },
      { id: 'mid-11', index: '11', videoSrc: '/media/positions/midfielders/mid-11.mp4', posterSrc: '/media/positions/midfielders/mid-11.jpg', duration: '00:21', title: { ar: 'التضييق والضغط الجماعي', en: 'Narrowing & Pressing' }, conceptTag: 'Narrowing & Pressing' },
      { id: 'mid-12', index: '12', videoSrc: '/media/positions/midfielders/mid-12.mp4', posterSrc: '/media/positions/midfielders/mid-12.jpg', duration: '00:11', title: { ar: 'تنسيق تحركات ثلاثي الوسط', en: 'Midfield Trio Compactness' } },
      { id: 'mid-13', index: '13', videoSrc: '/media/positions/midfielders/mid-13.mp4', posterSrc: '/media/positions/midfielders/mid-13.jpg', duration: '00:14', title: { ar: 'تغطية المساحة المركزية بين الخطوط', en: 'Inter-Line Space Control' } },
      { id: 'mid-14', index: '14', videoSrc: '/media/positions/midfielders/mid-14.mp4', posterSrc: '/media/positions/midfielders/mid-14.jpg', duration: '00:27', title: { ar: 'مرجعية خط الوسط #14', en: 'Midfielder Reference #14' } },
      { id: 'mid-15', index: '15', videoSrc: '/media/positions/midfielders/mid-15.mp4', posterSrc: '/media/positions/midfielders/mid-15.jpg', duration: '00:12', title: { ar: 'مرجعية خط الوسط #15', en: 'Midfielder Reference #15' } },
      { id: 'mid-16', index: '16', videoSrc: '/media/positions/midfielders/mid-16.mp4', posterSrc: '/media/positions/midfielders/mid-16.jpg', duration: '00:13', title: { ar: 'التمركز الجيد للارتكاز', en: 'Good Positioning' }, conceptTag: 'Good Positioning' },
      { id: 'mid-17', index: '17', videoSrc: '/media/positions/midfielders/mid-17.mp4', posterSrc: '/media/positions/midfielders/mid-17.jpg', duration: '00:13', title: { ar: 'مرجعية خط الوسط #17', en: 'Midfielder Reference #17' } },
      { id: 'mid-18', index: '18', videoSrc: '/media/positions/midfielders/mid-18.mp4', posterSrc: '/media/positions/midfielders/mid-18.jpg', duration: '00:08', title: { ar: 'مرجعية خط الوسط #18', en: 'Midfielder Reference #18' } },
      { id: 'mid-19', index: '19', videoSrc: '/media/positions/midfielders/mid-19.mp4', posterSrc: '/media/positions/midfielders/mid-19.jpg', duration: '00:24', title: { ar: 'مرجعية خط الوسط #19', en: 'Midfielder Reference #19' } },
      { id: 'mid-20', index: '20', videoSrc: '/media/positions/midfielders/mid-20.mp4', posterSrc: '/media/positions/midfielders/mid-20.jpg', duration: '00:10', title: { ar: 'مرجعية خط الوسط #20', en: 'Midfielder Reference #20' } },
      { id: 'mid-21', index: '21', videoSrc: '/media/positions/midfielders/mid-21.mp4', posterSrc: '/media/positions/midfielders/mid-21.jpg', duration: '00:14', title: { ar: 'تغطية مساحة المدافع', en: "Covering the Defender's Space" }, conceptTag: "Covering the Defender's Space" },
      { id: 'mid-22', index: '22', videoSrc: '/media/positions/midfielders/mid-22.mp4', posterSrc: '/media/positions/midfielders/mid-22.jpg', duration: '00:08', title: { ar: 'مرجعية خط الوسط #22', en: 'Midfielder Reference #22' } },
      { id: 'mid-23', index: '23', videoSrc: '/media/positions/midfielders/mid-23.mp4', posterSrc: '/media/positions/midfielders/mid-23.jpg', duration: '00:13', title: { ar: 'مرجعية خط الوسط #23', en: 'Midfielder Reference #23' } },
      { id: 'mid-24', index: '24', videoSrc: '/media/positions/midfielders/mid-24.mp4', posterSrc: '/media/positions/midfielders/mid-24.jpg', duration: '00:08', title: { ar: 'مرجعية خط الوسط #24', en: 'Midfielder Reference #24' } },
      { id: 'mid-25', index: '25', videoSrc: '/media/positions/midfielders/mid-25.mp4', posterSrc: '/media/positions/midfielders/mid-25.jpg', duration: '00:10', title: { ar: 'مرجعية خط الوسط #25', en: 'Midfielder Reference #25' } },
      { id: 'mid-26', index: '26', videoSrc: '/media/positions/midfielders/mid-26.mp4', posterSrc: '/media/positions/midfielders/mid-26.jpg', duration: '00:08', title: { ar: 'مرجعية خط الوسط #26', en: 'Midfielder Reference #26' } },
      { id: 'mid-27', index: '27', videoSrc: '/media/positions/midfielders/mid-27.mp4', posterSrc: '/media/positions/midfielders/mid-27.jpg', duration: '00:17', title: { ar: 'مرجعية خط الوسط #27', en: 'Midfielder Reference #27' } },
    ],
  },
];

/* ==========================================================================
   AREAS OF SPECIALIZATION — 14 FOOTBALL PERFORMANCE ANALYSIS DISCIPLINES
   ========================================================================== */
export const SPECIALIZATIONS: SpecializationItem[] = [
  {
    id: 'tactical-analysis',
    title: 'Tactical Analysis',
    description:
      'Decoding collective game models, spatial hierarchies, and in-game tactical adjustments across all four phases of play.',
    icon: 'tactical',
  },
  {
    id: 'match-analysis',
    title: 'Match Analysis',
    description:
      'Delivering end-to-end fixture dossiers that connect decisive match moments, video evidence, and actionable coaching takeaways.',
    icon: 'match',
  },
  {
    id: 'performance-analysis',
    title: 'Performance Analysis',
    description:
      'Benchmarking team and individual execution against tactical KPIs to surface recurring efficiency gaps and competitive edges.',
    icon: 'performance',
  },
  {
    id: 'video-analysis',
    title: 'Video Analysis',
    description:
      'Curating frame-accurate clip sequences and telestrated match cutups built for rapid coach briefings and player feedback.',
    icon: 'video',
  },
  {
    id: 'opposition-analysis',
    title: 'Opposition Analysis',
    description:
      'Mapping upcoming opponents’ preferred progression lanes, pressing traps, and structural weak points prior to matchday.',
    icon: 'opposition',
  },
  {
    id: 'player-analysis',
    title: 'Player Analysis',
    description:
      'Evaluating role-specific habits including pre-reception scanning, body orientation, decision speed, and off-ball movement.',
    icon: 'player',
  },
  {
    id: 'build-up-analysis',
    title: 'Build-up Analysis',
    description:
      'Examining first-phase progression shapes, goalkeeper distribution, pivot drop-ins, and reliable solutions to bypass pressure.',
    icon: 'buildup',
  },
  {
    id: 'pressing-analysis',
    title: 'Pressing Analysis',
    description:
      'Assessing high-press triggers, cover shadows, ball-side shifts, and vertical compactness when contesting possession high up.',
    icon: 'pressing',
  },
  {
    id: 'defensive-organization',
    title: 'Defensive Organization',
    description:
      'Auditing mid- and low-block spacing, inter-line distances, half-space protection, and box-defending coordination.',
    icon: 'defense',
  },
  {
    id: 'transition-analysis',
    title: 'Transition Analysis',
    description:
      'Tracking immediate counter-pressing reactions and vertical attacking outlets during the critical seconds after turnovers.',
    icon: 'transition',
  },
  {
    id: 'set-piece-analysis',
    title: 'Set-Piece Analysis',
    description:
      'Studying corner, free-kick, and throw-in routines across marking schemes, blocking runs, and second-phase recovery.',
    icon: 'setpiece',
  },
  {
    id: 'football-data-analysis',
    title: 'Football Data Analysis',
    description:
      'Transforming match event streams, pass networks, and spatial heatmaps into clean visual evidence that validates the eye test.',
    icon: 'data',
  },
  {
    id: 'individual-player-tagging',
    title: 'Individual Player Tagging',
    description:
      'Coding granular player-level actions—touches, progressive passes, duels, and pressures—through dedicated tagging workflows.',
    icon: 'tagging',
  },
  {
    id: 'team-tactical-structure',
    title: 'Team Tactical Structure',
    description:
      'Analyzing rest-defence formations, positional rotations, numerical overloads, and morphing shapes between possession states.',
    icon: 'structure',
  },
];
