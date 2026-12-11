/* Demo dental clinic site data (fictitious clinic, sample copy for a portfolio)
   Every value here comes from the clinic's own public Facebook page (or the
   logo the doctor sent). Nothing is invented: if a value is unknown it stays
   empty and the page marks it as missing. */

var SITE = {
  build: 'v1',
  demo: true,   /* demo copy: fictitious clinic, no real phone, nothing can be sent */

  clinic: {
    nameAr: 'د. سارة فؤاد',
    nameEn: 'Dr Sara Fouad',
    subAr: 'طب وتجميل الأسنان',
    subEn: 'Dental Clinic',
    areaAr: 'الإسكندرية · سموحة',
    areaEn: 'Alexandria · Smouha',

    phone: '',
    whatsapp: '',
    email: 'clinic@example.com',

    addressAr: 'شارع الزهور، سموحة، الإسكندرية',
    addressEn: 'El Zohour St, Smouha, Alexandria',
    addressNoteAr: 'الدور الثالث، أعلى صيدلية النور',
    addressNoteEn: 'Third floor, above El Nour pharmacy',
    mapQuery: '',

    hoursAr: 'بتتأكد مع العيادة وقت الحجز',
    hoursEn: 'Confirmed with the clinic when you book',
    hoursNoteAr: 'في النسخة الحقيقية بتتأكد من العيادة على واتساب.',
    hoursNoteEn: 'In the real version the clinic confirms it on WhatsApp.',

    facebook: ''
  },

  credentials: [
    { ar: 'أخصائية طب وتجميل الأسنان', en: 'Dental and cosmetic dentist' },
    { ar: 'تأهيل الفم الكامل وتركيبات الزيركون', en: 'Full mouth rehabilitation and zirconia crowns' },
    { ar: 'متابعة دورية وتنظيف', en: 'Regular check-ups and cleaning' }
  ],

  /* Only treatments named in the clinic's own posts. */
  services: [
    {
      id: 'laser', icon: 'laser',
      ar: { t: 'حشو ليزر تجميلي', d: 'حشو تجميلي بالليزر، مع إزالة الحشوات القديمة والتسوس.' },
      en: { t: 'Cosmetic laser fillings', d: 'Cosmetic laser fillings, including removal of old fillings and decay.' }
    },
    {
      id: 'root', icon: 'root',
      ar: { t: 'علاج العصب وتيجان الزيركون', d: 'علاج وحشو العصب، وتركيب تاج زيركون لحماية السن.' },
      en: { t: 'Root canal and zirconia crowns', d: 'Root canal treatment, finished with a zirconia crown to protect the tooth.' }
    },
    {
      id: 'scaling', icon: 'scaling',
      ar: { t: 'إزالة الجير والتلميع', d: 'إزالة الجير وتلميع الأسنان، شامل الكشف.' },
      en: { t: 'Scaling and polishing', d: 'Tartar removal and tooth polishing, examination included.' }
    },
    {
      id: 'airflow', icon: 'airflow',
      ar: { t: 'التنظيف بالهواء (Air flow)', d: 'إزالة تصبغات الشاي والقهوة والتدخين بالتنظيف والتلميع بالهواء.' },
      en: { t: 'Air flow polishing', d: 'Clears tea, coffee and smoking stains with air polishing.' }
    },
    {
      id: 'rehab', icon: 'rehab',
      ar: { t: 'تأهيل الفم الكامل', d: 'تأهيل كامل للفك: حشوات وعصب وليزر ودعامات، مع ضبط العضة واللثة.' },
      en: { t: 'Full mouth rehabilitation', d: 'Full jaw rehabilitation: fillings, root canals, laser work and posts, with bite and gum adjustment.' }
    },
    {
      id: 'save', icon: 'save',
      ar: { t: 'إنقاذ السن من الخلع', d: 'علاج التسوس العميق تحت مستوى اللثة لإنقاذ السن بدل خلعه.' },
      en: { t: 'Saving a tooth from extraction', d: 'Treating deep decay below the gum line to save the tooth instead of removing it.' }
    }
  ],

  /* first entry of the booking dropdown */
  exam: { id: 'exam', ar: 'كشف واستشارة', en: 'Examination and consultation' },

  i18n: {
    ar: {
      page_title: 'نسخة تجريبية — نموذج موقع حجز لعيادة أسنان',
      page_desc: 'نسخة تجريبية من موقع حجز لعيادة أسنان: بيانات وهمية، والحجز مش بيتبعت لأي عيادة.',
      strip_book: 'حجز المواعيد على واتساب',
      demo_strip: 'نسخة تجريبية — نموذج تصميم',
      demo_badge: 'بيانات وهمية',
      demo_pill: 'نسخة تجريبية',
      demo_note: 'نسخة تجريبية: الطلب مش بيتبعت لأي عيادة.',
      toast_demo_call: 'نسخة تجريبية — مفيش رقم اتصال.',
      brand: 'د. سارة فؤاد',
      brand_sub: 'طب وتجميل الأسنان',
      nav_services: 'الخدمات',
      nav_doctor: 'عن الطبيب',
      nav_contact: 'بيانات العيادة',
      nav_book: 'احجز موعد',
      call: 'اتصل بالعيادة',
      lang_switch: 'English',

      hero_eyebrow: 'الإسكندرية · سموحة',
      hero_h1: 'ابتسامتك تبدأ بموعد',
      hero_p: 'احجز مع د. سارة فؤاد في خطوتين: اختار الخدمة واليوم والوقت، وهنبعتلك رسالة حجز جاهزة على واتساب العيادة.',
      hero_cta: 'احجز موعدك',
      hero_call: 'اتصل بالعيادة',
      hero_note: 'الحجز على واتساب — من غير تحويل ولا تسجيل حساب.',
      hero_card_cap: 'عيادة أسنان',

      cred_h: 'نبذة سريعة',

      svc_eyebrow: 'الخدمات',
      svc_h: 'الخدمات المتاحة',
      svc_p: 'العلاجات اللي بتقدمها العيادة.',

      doc_eyebrow: 'عن الطبيب',
      doc_h: 'د. سارة فؤاد',
      doc_p: 'أخصائية أسنان في سموحة بالإسكندرية. بتقدم علاجات الأسنان التجميلية وتأهيل الفم الكامل.',
      doc_p2: 'الحجز بيتم على واتساب العيادة، والموعد بيتأكد من العيادة قبل الحضور.',
      doc_link: 'صفحة العيادة على فيسبوك',

      how_eyebrow: 'طريقة الحجز',
      how_h: '٣ خطوات بس',
      how_1_t: 'اختار الخدمة',
      how_1_d: 'من قائمة الخدمات المتاحة في العيادة.',
      how_2_t: 'حدد اليوم والوقت',
      how_2_d: 'اليوم المفضل والوقت اللي يناسبك.',
      how_3_t: 'ابعت على واتساب',
      how_3_d: 'الرسالة جاهزة — تفتح واتساب وتبعتها للعيادة.',

      bk_eyebrow: 'الحجز',
      bk_h: 'احجز موعدك',
      bk_p: 'املأ البيانات وهنجهزلك رسالة الحجز على واتساب العيادة.',
      f_name: 'الاسم بالكامل',
      f_name_ph: 'اكتب اسمك',
      f_phone: 'رقم الموبايل',
      f_phone_ph: '01xxxxxxxxx',
      f_service: 'الخدمة',
      f_day: 'اليوم المفضل',
      f_time: 'الوقت المفضل',
      f_today: 'النهاردة',
      f_tomorrow: 'بكرة',
      bk_submit: 'تجهيز طلب الحجز',
      bk_secure: 'بياناتك بتتبعت للعيادة على واتساب بس.',

      err_name: 'اكتب الاسم (٣ حروف على الأقل).',
      err_phone: 'رقم مصري لازم يكون ١١ رقم ويبدأ بـ 010 أو 011 أو 012 أو 015.',
      err_service: 'اختار الخدمة.',
      err_day: 'اختار اليوم المفضل.',
      err_day_past: 'اختار يوم من النهاردة أو بعده.',
      f_service_pick: 'اختار الخدمة',
      err_time: 'اختار الوقت المفضل.',

      sheet_h: 'طلب الحجز جاهز',
      sheet_p: 'افتح واتساب وابعت الرسالة للعيادة، وهي هتأكدلك الموعد.',
      sheet_send: 'إرسال على واتساب',
      sheet_copy: 'نسخ الرسالة',
      sheet_copied: 'تم النسخ',
      sheet_close: 'إغلاق',
      no_wa: 'نسخة تجريبية: زرار الإرسال متوقف، والطلب مش بيتبعت لأي عيادة.',

      ct_eyebrow: 'بيانات العيادة',
      ct_h: 'مكان العيادة والتواصل',
      ct_phone: 'الموبايل وواتساب',
      ct_addr: 'العنوان',
      ct_hours: 'المواعيد',
      ct_mail: 'الإيميل',
      ct_map: 'افتح على خرائط جوجل',
      ct_wa: 'افتح واتساب',

      ft_tag: 'عيادة أسنان — سموحة، الإسكندرية',
      ft_rights: 'كل الحقوق محفوظة',
      toast_call: 'رقم العيادة لسه مش متسجل على الموقع.',
      toast_copy_fail: 'مقدرتش أنسخ — اختار الرسالة وانسخها بنفسك.'
    },

    en: {
      page_title: 'Demo version — sample booking site for a dental clinic',
      page_desc: 'A demo copy of a dental clinic booking site: fictitious details, and no request is sent to any clinic.',
      strip_book: 'Book on WhatsApp',
      demo_strip: 'Demo version — design sample',
      demo_badge: 'Fictitious details',
      demo_pill: 'Demo',
      demo_note: 'Demo version: this request is not sent to any clinic.',
      toast_demo_call: 'Demo version — there is no phone number.',
      brand: 'Dr Sara Fouad',
      brand_sub: 'Dental Clinic',
      nav_services: 'Services',
      nav_doctor: 'About',
      nav_contact: 'Clinic details',
      nav_book: 'Book',
      call: 'Call the clinic',
      lang_switch: 'العربية',

      hero_eyebrow: 'Alexandria · Smouha',
      hero_h1: 'Your smile starts with a visit',
      hero_p: 'Book with Dr Sara Fouad in two steps: choose the service, day and time, and get a ready-made booking message for the clinic on WhatsApp.',
      hero_cta: 'Book an appointment',
      hero_call: 'Call the clinic',
      hero_note: 'Booking happens on WhatsApp — no account, no card.',
      hero_card_cap: 'Dental clinic',

      cred_h: 'At a glance',

      svc_eyebrow: 'Services',
      svc_h: 'Treatments at the clinic',
      svc_p: 'The treatments the clinic offers.',

      doc_eyebrow: 'About',
      doc_h: 'Dr Sara Fouad',
      doc_p: 'Dentist in Smouha, Alexandria, offering cosmetic dentistry and full mouth rehabilitation.',
      doc_p2: 'Booking runs through the clinic on WhatsApp, and the clinic confirms the appointment before you come in.',
      doc_link: 'The clinic page on Facebook',

      how_eyebrow: 'How booking works',
      how_h: 'Three steps',
      how_1_t: 'Pick the service',
      how_1_d: 'From the treatments offered at the clinic.',
      how_2_t: 'Choose day and time',
      how_2_d: 'The day and time that suit you.',
      how_3_t: 'Send on WhatsApp',
      how_3_d: 'The message is ready — open WhatsApp and send it.',

      bk_eyebrow: 'Booking',
      bk_h: 'Book an appointment',
      bk_p: 'Fill in the details and we will prepare your booking message for the clinic on WhatsApp.',
      f_name: 'Full name',
      f_name_ph: 'Your name',
      f_phone: 'Mobile number',
      f_phone_ph: '01xxxxxxxxx',
      f_service: 'Service',
      f_day: 'Preferred day',
      f_time: 'Preferred time',
      f_today: 'Today',
      f_tomorrow: 'Tomorrow',
      bk_submit: 'Prepare booking request',
      bk_secure: 'Your details go to the clinic on WhatsApp only.',

      err_name: 'Please write your name (at least 3 letters).',
      err_phone: 'An Egyptian mobile number is 11 digits starting 010, 011, 012 or 015.',
      err_service: 'Please choose the service.',
      err_day: 'Please choose the preferred day.',
      err_day_past: 'Please choose today or a later day.',
      f_service_pick: 'Choose a service',
      err_time: 'Please choose the preferred time.',

      sheet_h: 'Your request is ready',
      sheet_p: 'Open WhatsApp and send the message to the clinic; they will confirm the appointment.',
      sheet_send: 'Send on WhatsApp',
      sheet_copy: 'Copy message',
      sheet_copied: 'Copied',
      sheet_close: 'Close',
      no_wa: 'Demo version: sending is switched off, and nothing reaches a real clinic.',

      ct_eyebrow: 'Clinic details',
      ct_h: 'Where to find the clinic',
      ct_phone: 'Mobile and WhatsApp',
      ct_addr: 'Address',
      ct_hours: 'Hours',
      ct_mail: 'Email',
      ct_map: 'Open in Google Maps',
      ct_wa: 'Open WhatsApp',

      ft_tag: 'Dental clinic — Smouha, Alexandria',
      ft_rights: 'All rights reserved',
      toast_call: 'The clinic phone number is not set on the site yet.',
      toast_copy_fail: 'Copy failed — select the message and copy it yourself.'
    }
  }
};
