import type { Feature, L, Product, ProductOverview, FaqPage } from './types';

/**
 * Wathiqa (وثيقة): Genoa Systems' Arabic electronic archive for Iraqi government departments and companies.
 * Arabic first, then English. Plain text only.
 *
 * Facts: docs/superpowers/specs/2026-12-01-wathiqa-product-design.md §5 (F1–F13), from the WathiqaArchive repository
 * (README, docs/admin-guide.md, docs/install-guide.md, docs/training-checklist.md, ArabicNormalizer.cs), the owner's
 * promo video and the owner (1 Dec 2026). Every inference is listed in CLAIMS-TO-VERIFY.md, "Wathiqa".
 * Rules (CONTENT-GUIDE.md, "Wathiqa"): Genoa Systems' product only, never Academic Accountant's; no fingerprint or face
 * login; the Network features are part of every Network licence; Arabic text calls the product «وثيقة».
 */

const overview: L<ProductOverview> = {
  ar: {
    title: 'نظام أرشفة إلكترونية عربي للدوائر والشركات | وثيقة',
    description:
      '«وثيقة» نظام أرشفة إلكترونية عربي من Genoa Systems للدوائر الحكومية والشركات في العراق: مسح الكتب وقراءة نصها العربي، والصادر والوارد، والبحث، والإحالات.',
    h1: '«وثيقة»: نظام أرشفة إلكترونية عربي للدوائر الحكومية والشركات',
    productName: '«وثيقة»',
    answer:
      '«وثيقة» نظام أرشفة إلكترونية عربي من Genoa Systems، يحوّل الكتب الورقية في الدوائر الحكومية والشركات العراقية إلى أرشيف يمكن البحث فيه. يمسح الكتاب ضوئياً ويقرأ نصه العربي ويحفظه ملف PDF يمكن البحث داخله، ويسجّل الكتب الواردة والصادرة والداخلية مع مرفقاتها، ويجد أي كتاب بكلمة من داخله. ويعمل على حواسيب الجهة نفسها دون إنترنت بعد تفعيل الترخيص، بنسختين: نسخة الحاسوب الواحد، ونسخة الشبكة التي يخدم فيها خادم واحد كل أجهزة الجهة.',
    whatIs: {
      heading: 'ما هو نظام «وثيقة»؟',
      body: [
        '«وثيقة» برنامج أرشفة إلكترونية للورق العربي، يعمل على Windows ويُثبَّت على حواسيب الجهة نفسها. شعاره «الأرشيف الإلكتروني العربي»، لأنه مبني من أوله للكتب والمراسلات العربية: من مسحها وقراءة نصها، إلى تسجيلها في سجل الوارد والصادر، إلى البحث فيها بكلمة عربية.',
        'يُسجَّل كل كتاب في «وثيقة» دفعة واحدة: صفحاته الممسوحة أو ملفه، ومرفقاته، وبياناته، ورقم قيده من السجل الورقي. ثم يقرأ البرنامج النص العربي في كل صفحة، فيصبح الكتاب قابلاً للبحث بأي كلمة فيه، لا بعنوانه فقط.',
        'وفي نسخة الشبكة يتحوّل الأرشيف إلى بريد داخلي للجهة: يُحال الكتاب إلى وحدة أو موظف مع الإجراء المطلوب وتاريخ الاستحقاق، ويُتابَع مساره حتى يُنجَز.',
      ],
    },
    whoFor: {
      heading: 'لمن صُمّم «وثيقة»؟',
      body: [
        'صُمّم «وثيقة» للدوائر الحكومية والشركات في العراق التي تتعامل مع كتب ومراسلات ورقية بالعربية، وتحتاج إلى حفظها وإيجادها ومتابعتها.',
      ],
      bullets: [
        'شُعب الصادر والوارد والسكرتارية في الدوائر الحكومية',
        'الأقسام الإدارية في الشركات التي تستلم الكتب والمراسلات وتصدرها',
        'مسؤولو الأرشيف الذين ينقلون الأرشيف الورقي إلى أرشيف إلكتروني',
        'الموظفون الذين يحتاجون إلى إيجاد كتاب قديم بسرعة',
        'المديرون الذين يتابعون الكتب المحالة إلى وحداتهم ومواعيد إنجازها (نسخة الشبكة)',
      ],
    },
    modulesHeading: 'ماذا يقدّم «وثيقة»؟',
    modulesIntro:
      'لكل جزء من عمل الأرشيف صفحة تشرحه: من تسجيل الكتاب ومسحه، إلى البحث فيه، إلى إحالته ومتابعته، إلى حمايته ونسخه احتياطياً.',
    sections: [
      {
        heading: 'نسختان: الحاسوب الواحد والشبكة',
        body: [
          '«وثيقة» برنامج واحد بنسختين. نسخة الحاسوب الواحد تعمل على حاسوب واحد، وتناسب الجهة التي يتولى أرشيفها مكتب واحد. ونسخة الشبكة يخدم فيها خادم واحد كل أجهزة الجهة عبر شبكتها المحلية، فيعمل أكثر من موظف على الأرشيف في الوقت نفسه.',
          'وفي نسخة الشبكة أيضاً الهيكل التنظيمي للجهة والبريد الداخلي والإحالات، وهي مشمولة في كل ترخيص لنسخة الشبكة. وإذا كان المتوقَّع أن يتجاوز الأرشيف نحو 600 ألف صفحة، فالموصى به نسخة الشبكة.',
        ],
      },
      {
        heading: 'جرّب «وثيقة» مجاناً لمدة 30 يوماً',
        body: [
          'النسخة التجريبية من «وثيقة» مجانية لمدة 30 يوماً، وهي نسخة الحاسوب الواحد، لحاسوب واحد وحتى 500 صفحة.',
          'اطلبها على واتساب أو من نموذج الطلب في صفحة التواصل، فنرسل لك البرنامج ومفتاح التجربة.',
        ],
      },
      {
        heading: 'ماذا يحتاج تشغيل «وثيقة»؟',
        body: [
          'يعمل «وثيقة» على Windows 10 (الإصدار 1809 أو أحدث) أو Windows 11، بنظام 64 بت. ولنسخة الشبكة يكون الخادم Windows Server 2019 أو 2022 أو 2025 مع واجهة سطح المكتب، أو حاسوباً مكتبياً بنظام Windows 10 أو 11.',
          'وللمسح الضوئي يلزم ماسح بوحدة تغذية تلقائية للورق (ADF) مع تعريف TWAIN أو WIA من الشركة المصنّعة. أما الإنترنت فيلزم مرة واحدة لتفعيل الترخيص، ثم عند تجديده فقط.',
        ],
      },
      {
        heading: 'وثائقك تبقى عندك',
        body: [
          'يعمل «وثيقة» على حواسيب الجهة وخادمها، ولا يحتاج إلى الإنترنت بعد تفعيل الترخيص، فتبقى الوثائق داخل الجهة.',
          'ويحفظ البرنامج كل إجراء في سجل تدقيق لا يُعدَّل، ويأخذ نسخة احتياطية تلقائية كل ليلة.',
        ],
      },
    ],
    keyFacts: [
      { label: 'النوع', value: 'نظام أرشفة إلكترونية عربي' },
      { label: 'لمن', value: 'الدوائر الحكومية والشركات في العراق' },
      { label: 'النسخ', value: 'الحاسوب الواحد، والشبكة' },
      { label: 'نظام التشغيل', value: 'Windows 10 أو Windows 11' },
      { label: 'الإنترنت', value: 'لتفعيل الترخيص وتجديده فقط' },
      { label: 'النسخة التجريبية', value: 'مجانية لمدة 30 يوماً، لحاسوب واحد وحتى 500 صفحة' },
    ],
    screenshotAlt: 'صورة توضيحية مؤقتة لواجهة برنامج «وثيقة»',
    screenshotCaption: 'صورة توضيحية مؤقتة — ستُستبدل بلقطة شاشة حقيقية من «وثيقة» ببيانات تجريبية.',
    faqTeaserHeading: 'أسئلة شائعة عن «وثيقة»',
  },
  en: {
    title: 'Arabic Electronic Archive for Departments and Companies | Wathiqa',
    description:
      'Wathiqa is an Arabic electronic archive by Genoa Systems for Iraqi government departments and companies: scanning, Arabic OCR, letter registers, search and referrals.',
    h1: 'Wathiqa: an Arabic electronic archive for government departments and companies',
    productName: 'Wathiqa',
    answer:
      'Wathiqa (وثيقة) is an Arabic electronic archive by Genoa Systems that turns the paper letters of Iraqi government departments and companies into an archive you can search. It scans each letter, reads its Arabic text and keeps it as a searchable PDF, registers incoming, outgoing and internal letters with their attachments, and finds any letter by a word inside it. It runs on the organisation\'s own computers, offline once the licence is activated, in two editions: Standalone, on one PC, and Network, where one server serves every device in the organisation.',
    whatIs: {
      heading: 'What is Wathiqa?',
      body: [
        'Wathiqa is electronic archiving software for Arabic paper. It runs on Windows and is installed on the organisation\'s own computers. Its tagline is "The Arabic electronic archive", because it is built for Arabic letters and correspondence from the start: scanning them and reading their text, registering them in the incoming and outgoing register, and searching them with an Arabic word.',
        'Each letter is registered in Wathiqa in one go: its scanned pages or its file, its attachments, its details and its register number from the paper register. Wathiqa then reads the Arabic text of every page, so the letter can be found by any word in it, not only by its title.',
        'In the Network edition the archive also becomes the organisation\'s internal mail: a letter is referred to a unit or an employee with the action required and a due date, and its path is followed until it is done.',
      ],
    },
    whoFor: {
      heading: 'Who is Wathiqa for?',
      body: [
        'Wathiqa is for government departments and companies in Iraq that handle Arabic paper letters and correspondence and need to keep them, find them and follow them up.',
      ],
      bullets: [
        'Incoming and outgoing registries and secretariats in government departments',
        'Administration departments in companies that receive and send letters and correspondence',
        'Archive managers moving a paper archive to an electronic one',
        'Employees who need to find an old letter quickly',
        'Managers following the letters referred to their units and their due dates (Network edition)',
      ],
    },
    modulesHeading: 'What Wathiqa does',
    modulesIntro:
      'Each part of the archive\'s work has its own page: registering and scanning a letter, searching for it, referring and following it, protecting it and backing it up.',
    sections: [
      {
        heading: 'Two editions: Standalone and Network',
        body: [
          'Wathiqa is one program in two editions. The Standalone edition runs on one PC and suits an organisation whose archive is handled by one office. In the Network edition one server serves every device in the organisation over its local network, so several employees work on the archive at the same time.',
          'The Network edition also has the organisational structure, internal mail and referrals, included in every Network licence. If the archive is expected to grow beyond about 600,000 pages, the Network edition is recommended.',
        ],
      },
      {
        heading: 'Try Wathiqa free for 30 days',
        body: [
          'The Wathiqa trial is free for 30 days. It is the Standalone edition, for one PC and up to 500 pages.',
          'Ask for it on WhatsApp or through the request form on the contact page, and we will send you the program and a trial key.',
        ],
      },
      {
        heading: 'What Wathiqa needs',
        body: [
          'Wathiqa runs on Windows 10 (version 1809 or later) or Windows 11, 64-bit. For the Network edition the server runs Windows Server 2019, 2022 or 2025 with Desktop Experience, or is a desktop PC with Windows 10 or 11.',
          'Scanning needs a scanner with an automatic document feeder (ADF) and the manufacturer\'s TWAIN or WIA driver. The internet is needed once, to activate the licence, and again only to renew it.',
        ],
      },
      {
        heading: 'Your documents stay with you',
        body: [
          'Wathiqa runs on the organisation\'s own computers and server and needs no internet once the licence is activated, so the documents stay inside the organisation.',
          'It keeps every action in an audit log that cannot be edited, and takes an automatic backup every night.',
        ],
      },
    ],
    keyFacts: [
      { label: 'Type', value: 'Arabic electronic archive' },
      { label: 'For', value: 'Government departments and companies in Iraq' },
      { label: 'Editions', value: 'Standalone and Network' },
      { label: 'Operating system', value: 'Windows 10 or Windows 11' },
      { label: 'Internet', value: 'Only to activate and renew the licence' },
      { label: 'Trial', value: 'Free for 30 days, one PC, up to 500 pages' },
    ],
    screenshotAlt: 'Placeholder illustration of the Wathiqa interface',
    screenshotCaption: 'Placeholder image — to be replaced with a real Wathiqa screenshot using test data.',
    faqTeaserHeading: 'Common questions about Wathiqa',
  },
};

const features: Feature[] = [
  // 1. Registering letters: incoming, outgoing, internal (F4)
  {
    slug: 'incoming-outgoing',
    icon: 'mail',
    related: ['arabic-ocr', 'search', 'referrals'],
    content: {
      ar: {
        title: 'نظام الصادر والوارد: تسجيل الكتب الرسمية | وثيقة',
        description:
          'في «وثيقة» يُسجَّل كل كتاب وارد أو صادر أو داخلي دفعة واحدة: صفحاته ومرفقاته وبياناته ورقم قيده من السجل الورقي، مع تحذير عند تكرار رقم الكتاب وتاريخه.',
        h1: 'تسجيل الكتب الواردة والصادرة والداخلية في «وثيقة»',
        navLabel: 'الصادر والوارد',
        cardSummary: 'تسجيل كل كتاب وارد أو صادر أو داخلي مع صفحاته ومرفقاته وبياناته في شاشة واحدة.',
        answer:
          'تسجيل الكتب في «وثيقة» هو إدخال الكتاب الرسمي إلى الأرشيف دفعة واحدة: صفحاته الممسوحة أو ملفه، ومرفقاته، وبياناته، ورقم قيده. يختار الموظف نوع الكتاب (وارد أو صادر أو داخلي)، فتظهر الصفحة الأولى بجانب النموذج، ويكتب البيانات وهو يراها. ورقم الوارد أو الصادر يُكتب من السجل الورقي كما هو، فيبقى الأرشيف مطابقاً لسجل الجهة.',
        keyFacts: [
          { label: 'أنواع الكتب', value: 'وارد، صادر، داخلي' },
          { label: 'مصدر الكتاب', value: 'الماسح الضوئي، أو ملف PDF أو صورة' },
          { label: 'المرفقات', value: 'ملفات Word وExcel وPDF والصور وغيرها' },
          { label: 'رقم القيد', value: 'من السجل الورقي، ولا يتكرر في السنة نفسها' },
          { label: 'تحذير التكرار', value: 'كتاب وارد أو داخلي برقم الكتاب وتاريخه نفسيهما' },
        ],
        sections: [
          {
            heading: 'كيف يُسجَّل كتاب في «وثيقة»؟',
            body: [
              'يجمع «وثيقة» تسجيل الكتاب في شاشة واحدة اسمها «تسجيل كتاب»، فيُدخَل الكتاب بصفحاته وبياناته في خطوة واحدة بدل مسحه في مكان وفهرسته في مكان آخر.',
            ],
            bullets: [
              'اختر نوع الكتاب: وارد أو صادر أو داخلي، فتظهر الحقول التي يحتاجها هذا النوع فقط.',
              'امسح الصفحة الأولى من الماسح الضوئي، أو أرفق ملف الكتاب. الصفحة الأولى هي «الكتاب»، وتظهر بجانب النموذج.',
              'أضف باقي الصفحات بالمسح أو بإرفاق ملف آخر، ويمكن الجمع بين الطريقتين في الكتاب نفسه.',
              'اكتب البيانات: عنوان الكتاب أو موضوعه، والجهة الصادرة أو المرسل إليها، ورقم الكتاب وتاريخه، وتفاصيله.',
              'اكتب رقم الوارد أو الصادر وتاريخه من السجل الورقي، ثم التصنيف والوحدة والكلمات المفتاحية، واحفظ.',
            ],
          },
          {
            heading: 'رقم الوارد والصادر من السجل الورقي',
            body: [
              'لا يولّد «وثيقة» رقم القيد من عنده، بل يكتبه الموظف كما هو في السجل الورقي للجهة، فيبقى رقم الكتاب في الأرشيف الإلكتروني هو رقمه على الورق.',
              'ولا يقبل البرنامج رقم القيد نفسه مرتين لنوع الكتاب في السنة نفسها، ويُظهر آخر رقم مسجَّل للسنة تلميحاً يساعد الموظف. رقم الصادر وتاريخه مطلوبان دائماً، أما رقم الوارد وتاريخه فاختياريان: يُحفظ الكتاب الوارد بدونهما أو بالتاريخ وحده.',
            ],
          },
          {
            heading: 'تحذير عند تسجيل الكتاب نفسه مرتين',
            body: [
              'إذا سُجِّل كتاب وارد أو داخلي برقم الكتاب وتاريخه نفسيهما لكتاب سابق، يُظهر «وثيقة» تحذيراً باسم الكتاب المسجَّل من قبل، ويبقى الحفظ ممكناً إن كان التسجيل مقصوداً.',
              'وإن لم يكن للموظف حق رؤية ذلك الكتاب، يظهر التحذير بنص عام دون تفاصيل الكتاب.',
            ],
          },
          {
            heading: 'لا يضيع ما أدخلته',
            body: [
              'كل ما يُدخَل في شاشة التسجيل يُحفظ مسودةً على الجهاز تلقائياً. فإذا أُغلق البرنامج أو أُعيد تشغيل الحاسوب قبل الحفظ، تعود الصفحات والمرفقات والبيانات كما تُركت.',
              'وبعد الحفظ تبقى الشاشة جاهزة للكتاب التالي من النوع نفسه، فيتتابع تسجيل الكتب دون إعادة الخطوات.',
            ],
          },
        ],
        screenshotAlt: 'صورة توضيحية مؤقتة لشاشة تسجيل كتاب في «وثيقة»',
        screenshotCaption: 'صورة توضيحية مؤقتة لشاشة تسجيل الكتب — ستُستبدل بلقطة شاشة حقيقية ببيانات تجريبية.',
        faqs: [
          {
            q: 'هل يمكن إرفاق ملفات Word وExcel مع الكتاب في «وثيقة»؟',
            a: [
              'نعم. المرفقات في «وثيقة» تقبل أي نوع من الملفات، مثل Word وExcel وPDF والصور، ويمكن إرفاق أكثر من ملف معاً.',
              'ويرفض البرنامج الملفات التنفيذية والملفات الأكبر من الحد المسموح، ويمكن فتح أي مرفق ببرنامجه للمعاينة.',
            ],
          },
          {
            q: 'ماذا لو كان الماسح الضوئي معطّلاً؟',
            a: [
              'يمكن تسجيل الكتاب بإرفاق ملفه بدل مسحه: ملف PDF أو صورة بصيغة JPG أو PNG أو TIFF أو BMP، أو بسحب الملف وإفلاته في الشاشة.',
            ],
          },
        ],
      },
      en: {
        title: 'Incoming and Outgoing Letters Register | Wathiqa',
        description:
          'In Wathiqa each incoming, outgoing or internal letter is registered in one go: pages, attachments, details and paper-register number, with repeated letters flagged.',
        h1: 'Registering incoming, outgoing and internal letters in Wathiqa',
        navLabel: 'Incoming and outgoing letters',
        cardSummary: 'Register every incoming, outgoing or internal letter with its pages, attachments and details on one screen.',
        answer:
          'Registering a letter in Wathiqa means entering an official letter into the archive in one go: its scanned pages or its file, its attachments, its details and its register number. The employee chooses the type of letter (incoming, outgoing or internal), the first page appears beside the form, and the details are typed while looking at it. The incoming or outgoing number is typed from the paper register as it is, so the archive matches the organisation\'s register.',
        keyFacts: [
          { label: 'Types of letter', value: 'Incoming, outgoing, internal' },
          { label: 'Letter source', value: 'The scanner, or a PDF or image file' },
          { label: 'Attachments', value: 'Word, Excel, PDF, images and other files' },
          { label: 'Register number', value: 'From the paper register; never repeated in a year' },
          { label: 'Duplicate warning', value: 'Incoming or internal letter with the same letter number and date' },
        ],
        sections: [
          {
            heading: 'How is a letter registered in Wathiqa?',
            body: [
              'Wathiqa brings registration onto one screen, "Register a letter", so a letter goes in with its pages and its details in one step instead of being scanned in one place and indexed in another.',
            ],
            bullets: [
              'Choose the type of letter: incoming, outgoing or internal. Only the fields that type needs are shown.',
              'Scan the first page, or attach the letter\'s file. The first page is "the letter" and appears beside the form.',
              'Add the other pages by scanning or attaching another file; both can be mixed in one letter.',
              'Type the details: title or subject, sender or recipient, letter number and date, and the details of the letter.',
              'Type the incoming or outgoing number and date from the paper register, then the classification, unit and keywords, and save.',
            ],
          },
          {
            heading: 'Incoming and outgoing numbers from the paper register',
            body: [
              'Wathiqa does not make up the register number: the employee types it as it is in the organisation\'s paper register, so a letter keeps the same number in the electronic archive as on paper.',
              'Wathiqa does not accept the same register number twice for one type of letter in a year, and shows the last number registered that year as a hint. The outgoing number and date are always required; the incoming number and date are optional, so an incoming letter can be saved without them or with the date alone.',
            ],
          },
          {
            heading: 'A warning when the same letter is registered twice',
            body: [
              'If an incoming or internal letter is registered with the same letter number and date as an earlier one, Wathiqa shows a warning naming the letter registered before. Saving is still possible when the second entry is intended.',
              'If the employee may not see that letter, the warning appears in general terms, without its details.',
            ],
          },
          {
            heading: 'Nothing you enter is lost',
            body: [
              'Everything entered on the registration screen is saved automatically as a draft on the device. If the program is closed or the computer restarts before saving, the pages, attachments and details come back as they were.',
              'After saving, the screen is ready for the next letter of the same type, so letters can be registered one after another.',
            ],
          },
        ],
        screenshotAlt: 'Placeholder illustration of the letter registration screen in Wathiqa',
        screenshotCaption: 'Placeholder image of the registration screen — to be replaced with a real screenshot using test data.',
        faqs: [
          {
            q: 'Can Word and Excel files be attached to a letter in Wathiqa?',
            a: [
              'Yes. Attachments in Wathiqa accept any type of file, such as Word, Excel, PDF and images, and several files can be attached at once.',
              'Executable files and files over the size limit are refused, and any attachment can be opened in its own program to preview it.',
            ],
          },
          {
            q: 'What if the scanner is not working?',
            a: [
              'A letter can be registered by attaching its file instead of scanning it: a PDF, or a JPG, PNG, TIFF or BMP image, or by dragging the file onto the screen.',
            ],
          },
        ],
      },
    },
  },
  // 2. Scanning and reading Arabic text (F5)
  {
    slug: 'arabic-ocr',
    icon: 'scan',
    related: ['incoming-outgoing', 'search', 'backup-audit'],
    content: {
      ar: {
        title: 'قراءة النص العربي من الكتب الممسوحة (OCR) | وثيقة',
        description:
          '«وثيقة» يمسح الكتب من ماسح بوحدة تغذية تلقائية، ويقرأ نصها العربي ويحفظها PDF/A يمكن البحث فيه، وينقل أي سطر من صورة الكتاب إلى حقل البيانات بنقرة.',
        h1: 'المسح الضوئي وقراءة النص العربي في «وثيقة»',
        navLabel: 'المسح وقراءة النص العربي',
        cardSummary: 'مسح الكتب من ماسح بتغذية تلقائية، وقراءة نصها العربي، وحفظها PDF قابلاً للبحث.',
        answer:
          'يمسح «وثيقة» الكتب الورقية من ماسح ضوئي بوحدة تغذية تلقائية، ثم يقرأ النص العربي في كل صفحة، وهو ما يسمى التعرّف الضوئي على الحروف (OCR)، ويحفظ الصفحات ملف PDF/A يمكن البحث داخله. وأثناء التسجيل يحدّد الموظف أي سطر في صورة الكتاب، كالموضوع أو الجهة أو التاريخ، وينقله إلى حقله بنقرة بدل كتابته من جديد.',
        keyFacts: [
          { label: 'الماسح', value: 'ماسح بوحدة تغذية تلقائية (ADF)، بتعريف TWAIN أو WIA' },
          { label: 'بدلاً من المسح', value: 'ملفات PDF وJPG وPNG وTIFF وBMP' },
          { label: 'صيغة الحفظ', value: 'PDF/A يمكن البحث داخله' },
          { label: 'قبل الحفظ', value: 'تدوير الصفحة وقصّها وحذفها وإعادة مسحها' },
        ],
        sections: [
          {
            heading: 'ما هو التعرّف الضوئي على النص العربي (OCR)؟',
            body: [
              'الصفحة الممسوحة في الأصل صورة: يراها الإنسان نصاً، لكن الحاسوب لا يعرف ما فيها من كلمات. والتعرّف الضوئي على الحروف (OCR) يقرأ الصورة ويستخرج نصها، فيصبح البحث فيها ممكناً.',
              'وفي «وثيقة» تُقرأ كل صفحة ممسوحة بالعربية، ويُحفظ نصها مع صورتها، فيُعثر على الكتاب بكلمة من داخله.',
            ],
          },
          {
            heading: 'من الماسح إلى الأرشيف',
            body: [
              'يأخذ «وثيقة» الصفحات من الماسح الضوئي مباشرة. وقبل الحفظ يمكن تدوير الصفحة وقصّها وحذفها، أو إعادة مسحها إن لم تكن واضحة.',
              'وإن تعذّر المسح، يُرفَق ملف الكتاب بدلاً منه: ملف PDF أو صورة. ثم يحفظ البرنامج صفحات الكتاب ملف PDF/A، وهي صيغة PDF مخصصة للحفظ الطويل، ويمكن البحث داخل نصها.',
            ],
          },
          {
            heading: 'انقل السطر من الصورة إلى الحقل بنقرة',
            body: [
              'في شاشة تسجيل الكتاب تظهر الصفحة الأولى بجانب النموذج. يحدّد الموظف سطراً في صورة الكتاب، كسطر الموضوع أو الجهة أو التاريخ أو العدد، ويختار الحقل الذي ينتقل إليه، فيُكتب فيه دون إعادة طباعته.',
              'وهذا يختصر الكتابة ويقلّل أخطاء النقل. ويبقى على الموظف أن يراجع ما يُنقل، لأن وضوح الورقة يؤثر في القراءة.',
            ],
          },
        ],
        screenshotAlt: 'صورة توضيحية مؤقتة لتحديد سطر في صورة كتاب ونقله إلى حقل في «وثيقة»',
        screenshotCaption: 'صورة توضيحية مؤقتة لقراءة النص العربي — ستُستبدل بلقطة شاشة حقيقية ببيانات تجريبية.',
        faqs: [
          {
            q: 'هل يمكن البحث داخل الكتب الممسوحة في «وثيقة»؟',
            a: [
              'نعم. يقرأ «وثيقة» النص العربي في كل صفحة ممسوحة ويحفظه مع صورتها، فيُعثر على الكتاب بكلمة من نصه، لا بعنوانه فقط.',
            ],
          },
          {
            q: 'هل يمكن تصحيح الصفحة الممسوحة قبل حفظها؟',
            a: [
              'نعم. قبل حفظ الكتاب يمكن تدوير أي صفحة وقصّها وحذفها، أو إعادة مسحها.',
            ],
          },
        ],
      },
      en: {
        title: 'Reading Arabic Text from Scanned Letters (OCR) | Wathiqa',
        description:
          'Wathiqa scans letters on an automatic-feeder scanner, reads their Arabic text, keeps them as searchable PDF/A, and moves any line of a page into a field with a click.',
        h1: 'Scanning and reading Arabic text in Wathiqa',
        navLabel: 'Scanning and Arabic OCR',
        cardSummary: 'Scan letters from an automatic-feeder scanner, read their Arabic text, keep them as searchable PDF.',
        answer:
          'Wathiqa scans paper letters from a scanner with an automatic document feeder, reads the Arabic text of every page, which is called optical character recognition (OCR), and keeps the pages as a PDF/A file that can be searched. While registering a letter, the employee selects any line in the page image, such as the subject, the sender or the date, and moves it into its field with one click instead of typing it again.',
        keyFacts: [
          { label: 'Scanner', value: 'Automatic document feeder (ADF), TWAIN or WIA driver' },
          { label: 'Instead of scanning', value: 'PDF, JPG, PNG, TIFF and BMP files' },
          { label: 'Saved as', value: 'Searchable PDF/A' },
          { label: 'Before saving', value: 'Rotate, crop, delete or re-scan a page' },
        ],
        sections: [
          {
            heading: 'What is Arabic optical character recognition (OCR)?',
            body: [
              'A scanned page is an image: a person reads it as text, but the computer does not know the words in it. Optical character recognition (OCR) reads the image and extracts its text, so the page can be searched.',
              'In Wathiqa every scanned page is read in Arabic and its text is kept with its image, so a letter can be found by a word inside it.',
            ],
          },
          {
            heading: 'From the scanner to the archive',
            body: [
              'Wathiqa takes the pages straight from the scanner. Before saving, a page can be rotated, cropped, deleted, or scanned again if it is not clear.',
              'If scanning is not possible, the letter\'s file is attached instead: a PDF or an image. Wathiqa then keeps the letter\'s pages as a PDF/A file, a PDF format meant for long-term keeping, whose text can be searched.',
            ],
          },
          {
            heading: 'Move a line from the image to a field with a click',
            body: [
              'On the registration screen the first page appears beside the form. The employee selects a line in the page image, such as the subject, the sender, the date or the number, and chooses the field it goes to, so it is written there without being typed again.',
              'This saves typing and reduces copying mistakes. The employee should still check what is moved, because the clarity of the paper affects the reading.',
            ],
          },
        ],
        screenshotAlt: 'Placeholder illustration of selecting a line in a letter image and moving it to a field in Wathiqa',
        screenshotCaption: 'Placeholder image of Arabic text reading — to be replaced with a real screenshot using test data.',
        faqs: [
          {
            q: 'Can scanned letters be searched in Wathiqa?',
            a: [
              'Yes. Wathiqa reads the Arabic text of every scanned page and keeps it with the image, so a letter can be found by a word in its text, not only by its title.',
            ],
          },
          {
            q: 'Can a scanned page be corrected before it is saved?',
            a: ['Yes. Before the letter is saved, any page can be rotated, cropped, deleted or scanned again.'],
          },
        ],
      },
    },
  },
  // 3. Search (F6)
  {
    slug: 'search',
    icon: 'search',
    related: ['arabic-ocr', 'incoming-outgoing', 'permissions'],
    content: {
      ar: {
        title: 'البحث في الأرشيف الإلكتروني بالعربية | وثيقة',
        description:
          'ابحث في «وثيقة» بكلمة من نص أي صفحة، أو برقم الكتاب أو رقم القيد، مع اقتراحات أثناء الكتابة وبحث عربي لا تعيقه الهمزات والتاء المربوطة والتشكيل.',
        h1: 'البحث في الأرشيف بالعربية في «وثيقة»',
        navLabel: 'البحث في الأرشيف',
        cardSummary: 'كلمة من داخل الكتاب أو رقمه تكفي لإيجاده، مع بحث يفهم الكتابة العربية.',
        answer:
          'البحث في «وثيقة» يجد الكتاب بكلمة من نص أي صفحة فيه، لا من عنوانه فقط، أو برقم الكتاب، أو برقم القيد في سجل الوارد والصادر. تظهر الاقتراحات أثناء الكتابة، وتُعلَّم الكلمة المطابقة في النتيجة. والبحث يفهم الكتابة العربية: لا يفرّق بين أشكال الهمزة على الألف، ولا بين التاء المربوطة والهاء، ولا بين الألف المقصورة والياء، ويتجاهل التشكيل والتطويل.',
        keyFacts: [
          { label: 'البحث في', value: 'نص كل صفحة، وعنوان الكتاب وتفاصيله' },
          { label: 'البحث بالرقم', value: 'رقم الكتاب ورقم القيد' },
          { label: 'الكتابة العربية', value: 'الهمزات، ة وه، ى وي، التشكيل والتطويل' },
          { label: 'من النتيجة', value: 'فتح الكتاب وطباعته وتصديره PDF' },
        ],
        sections: [
          {
            heading: 'ما الذي يمكن البحث عنه في «وثيقة»؟',
            body: [
              'يبحث «وثيقة» في نص كل صفحة من صفحات الكتاب، بعد أن يقرأ نصها العربي، وفي عنوان الكتاب وتفاصيله. ويمكن البحث أيضاً برقم الكتاب، وبرقم القيد في سجل الوارد والصادر.',
              'وتظهر الاقتراحات أثناء الكتابة، فيصل الموظف إلى الكتاب قبل أن يكمل الكلمة أحياناً.',
            ],
          },
          {
            heading: 'بحث يفهم الكتابة العربية',
            body: [
              'تُكتب الكلمة العربية الواحدة بأكثر من شكل، فيُطابق «وثيقة» بين هذه الأشكال عند البحث، فلا يضيع كتاب لأن كلمة فيه كُتبت بإملاء آخر. مثلاً:',
            ],
            bullets: [
              'البحث عن «الإدارة» يجد «الاداره»، لأن الهمزات على الألف والتاء المربوطة لا تُفرّق.',
              'البحث عن «مؤسسة» يجد «مؤسسه».',
              'البحث عن «مصطفى» يجد «مصطفي».',
              'التشكيل والتطويل لا يؤثران في البحث.',
              'الأرقام العربية الهندية (١٢٣) تُعامَل مثل الأرقام 123.',
            ],
          },
          {
            heading: 'من النتيجة إلى الكتاب',
            body: [
              'تُعلَّم الكلمة المطابقة في معاينة النتيجة، ومنها يُفتح الكتاب، أو يُطبع، أو يُصدَّر ملف PDF، أو تُعدَّل بياناته، حسب صلاحيات المستخدم. وتُفتح المرفقات من المعاينة نفسها.',
            ],
          },
          {
            heading: 'يرى كل مستخدم ما يحق له فقط',
            body: [
              'نتائج البحث تحترم صلاحيات المستخدم: لا يظهر له إلا ما يحق له رؤيته. والوثائق السرية لا تظهر في نتائج البحث ولا في أعدادها إلا لمن سجّلها ولمن ظهر على إحالاتها.',
            ],
          },
        ],
        screenshotAlt: 'صورة توضيحية مؤقتة لنتائج البحث في «وثيقة»',
        screenshotCaption: 'صورة توضيحية مؤقتة لشاشة البحث — ستُستبدل بلقطة شاشة حقيقية ببيانات تجريبية.',
        faqs: [
          {
            q: 'هل يجد «وثيقة» الكلمة إذا كُتبت بإملاء مختلف؟',
            a: [
              'نعم في أكثر الاختلافات الشائعة. لا يفرّق البحث بين أشكال الهمزة على الألف، ولا بين التاء المربوطة والهاء، ولا بين الألف المقصورة والياء، ويتجاهل التشكيل والتطويل، فالبحث عن «الإدارة» يجد «الاداره».',
            ],
          },
          {
            q: 'هل تظهر الوثائق السرية في نتائج البحث؟',
            a: [
              'لا تظهر الوثيقة السرية في نتائج البحث ولا في أعدادها إلا لمن سجّلها ولمن ظهر على إحالاتها.',
            ],
          },
        ],
      },
      en: {
        title: 'Searching an Arabic Electronic Archive | Wathiqa',
        description:
          'Search Wathiqa by a word in any page, by letter or register number, with suggestions as you type and Arabic search that handles hamza, taa marbuta and diacritics.',
        h1: 'Searching the archive in Arabic in Wathiqa',
        navLabel: 'Searching the archive',
        cardSummary: 'A word from inside the letter, or its number, is enough to find it, with search that understands Arabic.',
        answer:
          'Search in Wathiqa finds a letter by a word in the text of any of its pages, not only its title, or by the letter number, or by its number in the incoming and outgoing register. Suggestions appear as you type, and the matching word is highlighted in the result. The search understands written Arabic: it treats the forms of hamza on alef alike, taa marbuta like haa and alef maqsura like yaa, and ignores diacritics and tatweel.',
        keyFacts: [
          { label: 'Searches', value: 'The text of every page, the title and details' },
          { label: 'By number', value: 'Letter number and register number' },
          { label: 'Written Arabic', value: 'Hamza forms, ة/ه, ى/ي, diacritics, tatweel' },
          { label: 'From a result', value: 'Open, print, export as PDF' },
        ],
        sections: [
          {
            heading: 'What can be searched in Wathiqa?',
            body: [
              'Wathiqa searches the text of every page of a letter, once it has read the Arabic text, and the letter\'s title and details. A letter can also be found by its number and by its number in the incoming and outgoing register.',
              'Suggestions appear as you type, so the letter often shows up before the word is finished.',
            ],
          },
          {
            heading: 'Search that understands written Arabic',
            body: [
              'The same Arabic word can be written in more than one way, so Wathiqa matches these forms when searching, and a letter is not missed because a word in it was spelt differently. For example:',
            ],
            bullets: [
              'Searching for «الإدارة» finds «الاداره»: hamza forms on alef and taa marbuta are treated alike.',
              'Searching for «مؤسسة» finds «مؤسسه».',
              'Searching for «مصطفى» finds «مصطفي».',
              'Diacritics and tatweel do not affect the search.',
              'Arabic-Indic digits (١٢٣) are treated like 123.',
            ],
          },
          {
            heading: 'From the result to the letter',
            body: [
              'The matching word is highlighted in the result\'s preview. From there the letter can be opened, printed, exported as a PDF or have its details edited, depending on the user\'s permissions. Attachments open from the same preview.',
            ],
          },
          {
            heading: 'Each user sees only what they may',
            body: [
              'Search results respect the user\'s permissions: only what they may see is shown. Confidential documents do not appear in the results, or in their counts, except to whoever registered them and those on their referrals.',
            ],
          },
        ],
        screenshotAlt: 'Placeholder illustration of search results in Wathiqa',
        screenshotCaption: 'Placeholder image of the search screen — to be replaced with a real screenshot using test data.',
        faqs: [
          {
            q: 'Does Wathiqa find a word spelt differently?',
            a: [
              'Yes, for the most common differences. The search treats the forms of hamza on alef alike, taa marbuta like haa and alef maqsura like yaa, and ignores diacritics and tatweel, so searching for «الإدارة» finds «الاداره».',
            ],
          },
          {
            q: 'Do confidential documents appear in search results?',
            a: [
              'A confidential document does not appear in search results, or in their counts, except to whoever registered it and those on its referrals.',
            ],
          },
        ],
      },
    },
  },
  // 4. Referrals and internal mail, Network edition (F9)
  {
    slug: 'referrals',
    icon: 'send',
    network: true,
    related: ['incoming-outgoing', 'permissions', 'search'],
    content: {
      ar: {
        title: 'الإحالات والبريد الداخلي للكتب الرسمية | وثيقة',
        description:
          'في نسخة الشبكة من «وثيقة» يُحال الكتاب إلى وحدة أو موظف مع الإجراء المطلوب والهامش وتاريخ الاستحقاق، ويُتابَع مساره حتى الإكمال في البريد الداخلي.',
        h1: 'الإحالات والبريد الداخلي في «وثيقة»',
        navLabel: 'الإحالات والبريد الداخلي',
        cardSummary: 'إحالة الكتاب إلى وحدة أو موظف، ومتابعة مساره ومواعيده في البريد الداخلي.',
        answer:
          'الإحالة في «وثيقة» هي إرسال كتاب مؤرشف إلى وحدة أو موظف داخل الجهة، مع الإجراء المطلوب (للإجراء أو للاطلاع أو للمراجعة أو للحفظ)، والهامش، وتاريخ الاستحقاق، والأولوية. تصل الإحالة إلى البريد الداخلي للمستلم، ويُحفظ مسار الكتاب كاملاً: من أحاله إلى من، ومتى قُرئ، ومتى أُكمل. والإحالات والبريد الداخلي والهيكل التنظيمي جزء من نسخة الشبكة.',
        keyFacts: [
          { label: 'النسخة', value: 'نسخة الشبكة، ومشمولة في كل ترخيص لها' },
          { label: 'الإحالة إلى', value: 'وحدة أو موظف، مع «نسخة إلى»' },
          { label: 'الإجراء المطلوب', value: 'للإجراء، للاطلاع، للمراجعة، للحفظ' },
          { label: 'الأولوية', value: 'عادية، عاجلة، سرية' },
          { label: 'المتابعة', value: 'الوارد والصادر والمتأخر، ومسار الوثيقة' },
        ],
        sections: [
          {
            heading: 'كيف تعمل الإحالة في «وثيقة»؟',
            body: [
              'من معاينة نتيجة البحث أو من عارض الوثيقة يضغط الموظف «إحالة»، ويختار الوحدة أو الموظف أو كليهما، ومن يستلم نسخة، والإجراء المطلوب، ويكتب الهامش، ويحدد تاريخ الاستحقاق والأولوية.',
              'ولا تظهر في القائمة إلا الجهات التي يحق للموظف الإحالة إليها، وتحت كل وحدة يظهر من سيستلم البريد فيها.',
            ],
          },
          {
            heading: 'البريد الداخلي: الوارد والصادر والمتأخر',
            body: [
              'لكل موظف بريد داخلي بثلاث تبويبات: الوارد، والصادر، والمتأخر، مع عدد غير المقروء. فتح الإحالة يعلّمها مقروءة ويعرض الهامش والمستلمين ومسار الوثيقة، ومنها يُفتح الكتاب أو يُعاد إحالته.',
              'وتصبح الإحالة متأخرة إذا لم تكتمل حتى نهاية يوم استحقاقها، فيصل تنبيه إلى المُحيل والمستلمين. وتظهر الإحالات الجديدة والمتأخرة في «التنبيهات».',
            ],
          },
          {
            heading: 'مسار الوثيقة من أول إحالة حتى الإكمال',
            body: [
              'كل إعادة إحالة تضيف فرعاً جديداً إلى مسار الوثيقة، فيُرى في مكان واحد من أحال الكتاب إلى من، ومتى قُرئ، ومتى أُكمل.',
              'ويُكمل الإحالة المحال إليه أو رئيس الوحدة المحال إليها، و«إكمال وإغلاق» يُكمل الإحالات الأعلى في المسار إذا اكتملت كل فروعها.',
            ],
          },
          {
            heading: 'الهيكل التنظيمي للجهة',
            body: [
              'تُبنى وحدات الجهة في «وثيقة» شجرةً: الجهة في الأعلى، ثم المديريات والأقسام والشعب. ولكل وحدة رئيس يستلم بريدها، وقواعد تحدد من يستلم ما يُحال إليها، وإلى أين يحيل موظفوها.',
              'ويمكن إدخال الهيكل كله دفعة واحدة من ملف Excel، ويتحقق البرنامج من الملف قبل تطبيقه ويُظهر كل خطأ مع رقم الصف والعمود.',
            ],
          },
        ],
        screenshotAlt: 'صورة توضيحية مؤقتة للبريد الداخلي والإحالات في «وثيقة»',
        screenshotCaption: 'صورة توضيحية مؤقتة للبريد الداخلي — ستُستبدل بلقطة شاشة حقيقية ببيانات تجريبية.',
        faqs: [
          {
            q: 'هل الإحالات والبريد الداخلي متاحة في نسخة الحاسوب الواحد؟',
            a: [
              'لا. الإحالات والبريد الداخلي والهيكل التنظيمي جزء من نسخة الشبكة من «وثيقة»، ومشمولة في كل ترخيص لنسخة الشبكة، لأنها تربط موظفي الجهة ووحداتها بعضهم ببعض.',
            ],
          },
          {
            q: 'كيف أعرف أن كتاباً محالاً تأخّر؟',
            a: [
              'تصبح الإحالة متأخرة إذا لم تكتمل حتى نهاية يوم استحقاقها، فتظهر في تبويب «المتأخر» في البريد الداخلي، ويصل تنبيه إلى المُحيل والمستلمين.',
            ],
          },
        ],
      },
      en: {
        title: 'Referrals and Internal Mail for Official Letters | Wathiqa',
        description:
          'In the Wathiqa Network edition a letter is referred to a unit or employee with the action required, a margin note and a due date, then followed in internal mail.',
        h1: 'Referrals and internal mail in Wathiqa',
        navLabel: 'Referrals and internal mail',
        cardSummary: 'Refer a letter to a unit or an employee, and follow its path and due dates in internal mail.',
        answer:
          'A referral in Wathiqa sends an archived letter to a unit or an employee in the organisation, with the action required (for action, for information, for review or for filing), a margin note, a due date and a priority. The referral reaches the recipient\'s internal mail, and the letter\'s whole path is kept: who referred it to whom, when it was read and when it was completed. Referrals, internal mail and the organisational structure are part of the Network edition.',
        keyFacts: [
          { label: 'Edition', value: 'Network edition, included in every Network licence' },
          { label: 'Refer to', value: 'A unit or an employee, with copies' },
          { label: 'Action required', value: 'For action, information, review or filing' },
          { label: 'Priority', value: 'Normal, urgent, confidential' },
          { label: 'Follow-up', value: 'Inbox, sent, overdue, and the document\'s path' },
        ],
        sections: [
          {
            heading: 'How does a referral work in Wathiqa?',
            body: [
              'From a search result\'s preview or the document viewer, the employee presses "Refer", chooses a unit, an employee or both, who receives a copy and the action required, writes the margin note, and sets the due date and the priority.',
              'Only the units and people the employee may refer to are listed, and under each unit Wathiqa shows who will receive its mail.',
            ],
          },
          {
            heading: 'Internal mail: inbox, sent and overdue',
            body: [
              'Each employee has internal mail with three tabs, inbox, sent and overdue, with the number of unread items. Opening a referral marks it as read and shows the margin note, the recipients and the document\'s path; from there the letter can be opened or referred again.',
              'A referral becomes overdue if it is not completed by the end of its due day, and the sender and the recipients get an alert. New and overdue referrals also appear under notifications.',
            ],
          },
          {
            heading: 'The document\'s path, from the first referral to completion',
            body: [
              'Each new referral adds a branch to the document\'s path, so one place shows who referred the letter to whom, when it was read and when it was completed.',
              'A referral is completed by the person it was sent to or by the head of the unit it was sent to, and "complete and close" also completes the referrals above it in the path once all their branches are complete.',
            ],
          },
          {
            heading: 'The organisation\'s structure',
            body: [
              'The organisation\'s units are built in Wathiqa as a tree: the organisation at the top, then directorates, sections and units. Each unit has a head who receives its mail, and rules for who receives what is referred to it and where its employees may refer.',
              'The whole structure can be entered at once from an Excel file: Wathiqa checks the file before applying it and reports every error with its row and column.',
            ],
          },
        ],
        screenshotAlt: 'Placeholder illustration of internal mail and referrals in Wathiqa',
        screenshotCaption: 'Placeholder image of internal mail — to be replaced with a real screenshot using test data.',
        faqs: [
          {
            q: 'Are referrals and internal mail available in the Standalone edition?',
            a: [
              'No. Referrals, internal mail and the organisational structure are part of the Wathiqa Network edition and are included in every Network licence, because they connect the organisation\'s employees and units.',
            ],
          },
          {
            q: 'How do I know a referred letter is overdue?',
            a: [
              'A referral becomes overdue if it is not completed by the end of its due day: it moves to the "overdue" tab of internal mail, and the sender and the recipients get an alert.',
            ],
          },
        ],
      },
    },
  },
  // 5. Permissions and confidential documents (F10, F13)
  {
    slug: 'permissions',
    icon: 'lock',
    related: ['search', 'referrals', 'backup-audit'],
    content: {
      ar: {
        title: 'صلاحيات الأرشيف والوثائق السرية | وثيقة',
        description:
          'في «وثيقة» لكل مستخدم دور يحدد ما يفعله ووحدة تحدد ما يراه، والوثيقة السرية لا يراها إلا من سجّلها ومن يظهر على إحالاتها.',
        h1: 'الصلاحيات والوثائق السرية في «وثيقة»',
        navLabel: 'الصلاحيات والوثائق السرية',
        cardSummary: 'أدوار تحدد ما يفعله كل مستخدم، ونطاق اطلاع لكل وحدة، ووثائق سرية لأصحابها فقط.',
        answer:
          'لكل مستخدم في «وثيقة» دور واحد يحدد ما يستطيع فعله، ووحدة تنظيمية تحدد الوثائق التي يراها. والأدوار خمسة: مدير النظام، ومدير الأرشيف، ومشغّل المسح، والموظف، والمطّلع. أما الوثيقة المعلَّمة «سرية» فلا يراها إلا من سجّلها ومن ظهر على إحالاتها، ولا تظهر لغيرهم في نتائج البحث ولا في أعدادها.',
        keyFacts: [
          { label: 'الأدوار', value: 'مدير النظام، مدير الأرشيف، مشغّل المسح، موظف، مطّلع' },
          { label: 'نطاق الاطلاع', value: 'الوحدة، أو الوحدة وفروعها، أو جميع الوحدات' },
          { label: 'الوثائق السرية', value: 'لمن سجّلها ومن على إحالاتها فقط' },
          { label: 'الموظف المغادر', value: 'يُعطَّل حسابه ويبقى اسمه في السجلات' },
        ],
        sections: [
          {
            heading: 'ماذا يستطيع كل دور أن يفعل؟',
            body: ['الدور يحدد ما يفعله المستخدم في الأرشيف:'],
            bullets: [
              'مدير النظام: كل ما في البرنامج، ومنه وحده إدارة المستخدمين والوحدات والإعدادات والترخيص واستعادة النسخ الاحتياطية.',
              'مدير الأرشيف: البحث والعرض والطباعة والتصدير، وتسجيل الكتب، وتعديل بيانات الوثائق المحفوظة، والإحالة، وإدارة التصنيفات، وعرض سجل التدقيق، وتشغيل النسخ الاحتياطي.',
              'مشغّل المسح: البحث والعرض، وتسجيل الكتب بالمسح الضوئي وإرفاق الملفات.',
              'الموظف: البحث والعرض والطباعة، والإحالة.',
              'المطّلع: البحث والعرض فقط.',
            ],
          },
          {
            heading: 'يرى كل موظف وثائق وحدته',
            body: [
              'الوحدة التنظيمية تحدد الوثائق التي يراها المستخدم. وفي نسخة الشبكة يُضبط لكل وحدة نطاق اطلاع: الوحدة نفسها، أو الوحدة وفروعها، أو جميع الوحدات.',
              'ولا يوسّع أي دور هذا النطاق: حتى مدير النظام لا يرى إلا وثائق الوحدات الداخلة في نطاق وحدته.',
            ],
          },
          {
            heading: 'الوثائق السرية',
            body: [
              'عند تسجيل الكتاب يمكن تعليمه «سري». فلا يراه إلا من سجّله، ومن ظهر على إحالاته: المُحيل، والمحال إليه، ومن أُرسلت إليه نسخة، ورئيس الوحدة المحال إليها. ولا يظهر لغيرهم في نتائج البحث ولا في أعدادها ولا في البريد الداخلي، ولو كان مدير النظام.',
            ],
          },
          {
            heading: 'المستخدمون ودخولهم',
            body: [
              'يضيف مدير النظام كل مستخدم باسم دخول واسم كامل ومسمى وظيفي ودور ووحدة، ويدخل كل مستخدم إلى «وثيقة» بكلمة مرور.',
              'وعند مغادرة موظف يُعطَّل حسابه بدل حذفه: تنتهي جلساته فوراً، ويبقى اسمه في سجل التدقيق وفي الوثائق التي عمل عليها.',
            ],
          },
        ],
        screenshotAlt: 'صورة توضيحية مؤقتة لإدارة المستخدمين والصلاحيات في «وثيقة»',
        screenshotCaption: 'صورة توضيحية مؤقتة لإدارة المستخدمين — ستُستبدل بلقطة شاشة حقيقية ببيانات تجريبية.',
        faqs: [
          {
            q: 'هل يرى مدير النظام كل الوثائق في «وثيقة»؟',
            a: [
              'لا. لا يوسّع أي دور نطاق العرض، فمدير النظام لا يرى إلا وثائق الوحدات الداخلة في نطاق وحدته. والوثيقة السرية لا يراها إلا من سجّلها ومن ظهر على إحالاتها، ولو كان مدير النظام غيرهم.',
            ],
          },
          {
            q: 'ماذا يحدث لوثائق موظف ترك العمل؟',
            a: [
              'يُعطَّل حساب الموظف بدل حذفه، فتنتهي جلساته فوراً، وتبقى الوثائق في الأرشيف، ويبقى اسمه في سجل التدقيق وفي الوثائق التي عمل عليها.',
            ],
          },
        ],
      },
      en: {
        title: 'Archive Permissions and Confidential Documents | Wathiqa',
        description:
          'In Wathiqa a role sets what each user can do and a unit sets what they see; a confidential document is seen only by its registrar and those on its referrals.',
        h1: 'Permissions and confidential documents in Wathiqa',
        navLabel: 'Permissions and confidential documents',
        cardSummary: 'Roles set what each user can do, units set what they see, and confidential documents stay with their people.',
        answer:
          'Each user in Wathiqa has one role, which sets what they can do, and one organisational unit, which sets which documents they see. There are five roles: system administrator, archive manager, scanning operator, employee and viewer. A document marked confidential is seen only by whoever registered it and those on its referrals, and does not appear to anyone else in search results or their counts.',
        keyFacts: [
          { label: 'Roles', value: 'System administrator, archive manager, scanning operator, employee, viewer' },
          { label: 'Visibility', value: 'The unit, the unit and its sub-units, or all units' },
          { label: 'Confidential documents', value: 'Only whoever registered them and those on their referrals' },
          { label: 'Leavers', value: 'Accounts are disabled; names stay in the records' },
        ],
        sections: [
          {
            heading: 'What can each role do?',
            body: ['The role sets what the user can do in the archive:'],
            bullets: [
              'System administrator: everything in the program, and alone manages users, units, settings, the licence and restoring backups.',
              'Archive manager: search, view, print and export; register letters; edit saved documents\' details; refer; manage classifications; view the audit log; run backups.',
              'Scanning operator: search and view; register letters by scanning and attaching files.',
              'Employee: search, view and print; refer.',
              'Viewer: search and view only.',
            ],
          },
          {
            heading: 'Each employee sees their unit\'s documents',
            body: [
              'The organisational unit sets which documents a user sees. In the Network edition each unit is given a visibility: the unit itself, the unit and its sub-units, or all units.',
              'No role widens that visibility: even the system administrator sees only the documents of the units within their own unit\'s visibility.',
            ],
          },
          {
            heading: 'Confidential documents',
            body: [
              'A letter can be marked confidential when it is registered. It is then seen only by whoever registered it and those on its referrals: the sender, the recipient, those copied and the head of the receiving unit. Nobody else sees it in search results, their counts or internal mail, not even the system administrator.',
            ],
          },
          {
            heading: 'Users and signing in',
            body: [
              'The system administrator adds each user with a login name, full name, job title, role and unit, and every user signs in to Wathiqa with a password.',
              'When an employee leaves, their account is disabled rather than deleted: their sessions end at once, and their name stays in the audit log and in the documents they worked on.',
            ],
          },
        ],
        screenshotAlt: 'Placeholder illustration of user and permission management in Wathiqa',
        screenshotCaption: 'Placeholder image of user management — to be replaced with a real screenshot using test data.',
        faqs: [
          {
            q: 'Does the system administrator see every document in Wathiqa?',
            a: [
              'No. No role widens what a user sees, so the system administrator sees only the documents of the units within their own unit\'s visibility. A confidential document is seen only by whoever registered it and those on its referrals, even if the system administrator is not one of them.',
            ],
          },
          {
            q: 'What happens to the documents of an employee who leaves?',
            a: [
              'The employee\'s account is disabled rather than deleted: their sessions end at once, the documents stay in the archive, and their name stays in the audit log and in the documents they worked on.',
            ],
          },
        ],
      },
    },
  },
  // 6. Audit log and backups (F11, F12)
  {
    slug: 'backup-audit',
    icon: 'history',
    related: ['permissions', 'incoming-outgoing', 'search'],
    content: {
      ar: {
        title: 'سجل التدقيق والنسخ الاحتياطي للأرشيف | وثيقة',
        description:
          '«وثيقة» يحفظ كل إجراء في سجل تدقيق لا يُعدَّل، ويأخذ نسخة احتياطية كل ليلة ويحتفظ بآخر 14 نسخة، مع استعادة يتحقق فيها من سلامة كل ملف.',
        h1: 'سجل التدقيق والنسخ الاحتياطي في «وثيقة»',
        navLabel: 'سجل التدقيق والنسخ الاحتياطي',
        cardSummary: 'سجل لا يُعدَّل لكل إجراء، ونسخة احتياطية تلقائية كل ليلة، واستعادة مع فحص كل ملف.',
        answer:
          'يحفظ «وثيقة» كل إجراء في سجل تدقيق لا يمكن تعديله، ومنه كل تعديل على بيانات وثيقة محفوظة، مع اسم من عدّلها والحقول التي تغيّرت. ويأخذ نسخة احتياطية تلقائية كل ليلة ويحتفظ بآخر 14 نسخة، ويمكن أخذ نسخة يدوية في أي وقت. وعند الاستعادة يتحقق البرنامج من سلامة كل ملف.',
        keyFacts: [
          { label: 'سجل التدقيق', value: 'كل إجراء، ولا يمكن تعديله' },
          { label: 'النسخ الاحتياطي', value: 'تلقائي كل ليلة، وتُحفظ آخر 14 نسخة' },
          { label: 'التنبيه', value: 'إذا مضت 24 ساعة دون نسخة ناجحة' },
          { label: 'الاستعادة', value: 'لمدير النظام، مع فحص سلامة كل ملف' },
        ],
        sections: [
          {
            heading: 'ماذا يحفظ سجل التدقيق؟',
            body: [
              'يحفظ سجل التدقيق في «وثيقة» كل إجراء على الأرشيف، ولا يمكن تعديل ما فيه. ويعرضه مدير النظام ومدير الأرشيف.',
              'فإذا سُئل عن كتاب، من سجّله أو عدّله، فالجواب في السجل.',
            ],
          },
          {
            heading: 'تعديل وثيقة محفوظة',
            body: [
              'يعدّل مدير النظام ومدير الأرشيف بيانات الوثيقة المحفوظة. وأثناء التعديل تُحجز الوثيقة باسم من يعدّلها، فلا يعدّلها غيره في الوقت نفسه، ويُفك الحجز عند الحفظ أو الإلغاء.',
              'ويُسجَّل كل تعديل في سجل التدقيق باسم من عدّل، مع أسماء الحقول التي تغيّرت.',
            ],
          },
          {
            heading: 'نسخة احتياطية كل ليلة',
            body: [
              'يأخذ «وثيقة» نسخة احتياطية تلقائية كل ليلة ويحتفظ بآخر 14 نسخة، ويمكن أخذ نسخة يدوية في أي وقت. وإذا مضت أكثر من 24 ساعة على آخر نسخة ناجحة، يظهر تحذير في الشاشة الرئيسية.',
              'ويُنصح بحفظ النسخ على قرص آخر أو مجلد مشترك على الشبكة، لا على قرص البيانات نفسه.',
            ],
          },
          {
            heading: 'الاستعادة',
            body: [
              'الاستعادة لمدير النظام وحده: يختار النسخة ويؤكد، فتحلّ بياناتها محل البيانات الحالية. ويتحقق البرنامج أثناءها من سلامة كل ملف، ويحفظ تقريراً بالاستعادة.',
            ],
          },
        ],
        screenshotAlt: 'صورة توضيحية مؤقتة لشاشة النسخ الاحتياطي في «وثيقة»',
        screenshotCaption: 'صورة توضيحية مؤقتة للنسخ الاحتياطي — ستُستبدل بلقطة شاشة حقيقية ببيانات تجريبية.',
        faqs: [
          {
            q: 'هل يمكن حذف سجل التدقيق أو تعديله في «وثيقة»؟',
            a: ['لا. سجل التدقيق في «وثيقة» يحفظ كل إجراء، ولا يمكن تعديل ما فيه.'],
          },
          {
            q: 'أين تُحفظ النسخ الاحتياطية؟',
            a: [
              'يحدد مدير النظام وجهة النسخ. ويُنصح أن تكون قرصاً آخر أو مجلداً مشتركاً على الشبكة، لا قرص البيانات نفسه، حتى لا يضيع الأصل والنسخة معاً.',
            ],
          },
        ],
      },
      en: {
        title: 'Archive Audit Log and Backups | Wathiqa',
        description:
          'Wathiqa keeps every action in an audit log that cannot be edited, backs up every night and keeps the last 14 backups, and checks every file when restoring.',
        h1: 'Audit log and backups in Wathiqa',
        navLabel: 'Audit log and backups',
        cardSummary: 'A log of every action that cannot be edited, an automatic nightly backup, and restores that check every file.',
        answer:
          'Wathiqa keeps every action in an audit log that cannot be edited, including every change to a saved document\'s details, with who made it and which fields changed. It takes an automatic backup every night and keeps the last 14, and a manual backup can be taken at any time. When restoring, Wathiqa checks every file.',
        keyFacts: [
          { label: 'Audit log', value: 'Every action; cannot be edited' },
          { label: 'Backups', value: 'Automatic every night; the last 14 kept' },
          { label: 'Warning', value: 'After 24 hours without a successful backup' },
          { label: 'Restore', value: 'By the system administrator, checking every file' },
        ],
        sections: [
          {
            heading: 'What does the audit log keep?',
            body: [
              'Wathiqa\'s audit log keeps every action on the archive, and its entries cannot be edited. The system administrator and the archive manager can view it.',
              'So when someone asks who registered or changed a letter, the answer is in the log.',
            ],
          },
          {
            heading: 'Editing a saved document',
            body: [
              'The system administrator and the archive manager can edit a saved document\'s details. While they edit, the document is locked in their name so nobody else edits it at the same time; the lock is released when they save or cancel.',
              'Every change is recorded in the audit log under the name of who made it, with the names of the fields that changed.',
            ],
          },
          {
            heading: 'A backup every night',
            body: [
              'Wathiqa takes an automatic backup every night and keeps the last 14, and a manual backup can be taken at any time. If more than 24 hours pass since the last successful backup, a warning appears on the home screen.',
              'Backups are best kept on another disk or a shared network folder, not on the data disk itself.',
            ],
          },
          {
            heading: 'Restoring',
            body: [
              'Only the system administrator restores a backup: they choose it and confirm, and its data replaces the current data. Wathiqa checks every file while restoring and keeps a restore report.',
            ],
          },
        ],
        screenshotAlt: 'Placeholder illustration of the backup screen in Wathiqa',
        screenshotCaption: 'Placeholder image of backups — to be replaced with a real screenshot using test data.',
        faqs: [
          {
            q: 'Can the audit log be deleted or edited in Wathiqa?',
            a: ['No. Wathiqa\'s audit log keeps every action, and its entries cannot be edited.'],
          },
          {
            q: 'Where are backups kept?',
            a: [
              'The system administrator sets where backups go. Another disk or a shared network folder is best, not the data disk itself, so the original and the backup are not lost together.',
            ],
          },
        ],
      },
    },
  },
];

const faq: L<FaqPage> = {
  ar: {
    title: 'أسئلة شائعة عن نظام الأرشفة الإلكترونية | وثيقة',
    description:
      'إجابات مباشرة عن «وثيقة»: نسخة الحاسوب الواحد ونسخة الشبكة، والنسخة التجريبية المجانية، والمتطلبات، والعمل دون إنترنت، والمسح، والبحث بالعربية.',
    h1: 'الأسئلة الشائعة عن «وثيقة»',
    answer:
      'تجمع هذه الصفحة أسئلة يطرحها من يبحث عن نظام أرشفة إلكترونية عربي، مع إجابات مباشرة عن «وثيقة». «وثيقة» نظام أرشفة إلكترونية من Genoa Systems للدوائر الحكومية والشركات في العراق: يمسح الكتب ويقرأ نصها العربي، ويسجّل الوارد والصادر، ويجد الكتاب بكلمة من داخله، ويعمل على حواسيب الجهة دون إنترنت بعد تفعيل الترخيص.',
    groups: [
      {
        heading: 'عن «وثيقة»',
        faqs: [
          {
            q: 'ما هو نظام «وثيقة»؟',
            a: [
              '«وثيقة» نظام أرشفة إلكترونية عربي من Genoa Systems، يحوّل الكتب الورقية إلى أرشيف يمكن البحث فيه: يمسح الكتاب ويقرأ نصه العربي ويحفظه ملف PDF قابلاً للبحث، ويسجّل الكتب الواردة والصادرة والداخلية مع مرفقاتها.',
            ],
          },
          {
            q: 'هل «وثيقة» للدوائر الحكومية أم للشركات؟',
            a: [
              'للاثنين. صُمّم «وثيقة» للدوائر الحكومية والشركات في العراق التي تتعامل مع كتب ومراسلات ورقية بالعربية، من شُعب الصادر والوارد في الدوائر إلى الأقسام الإدارية في الشركات.',
            ],
          },
          {
            q: 'هل يحتاج «وثيقة» إلى الإنترنت؟',
            a: [
              'مرة واحدة فقط لتفعيل الترخيص، ثم عند تجديده. بعد ذلك يعمل «وثيقة» دون إنترنت على حواسيب الجهة نفسها، فتبقى الوثائق داخلها.',
            ],
          },
          {
            q: 'هل يمكن البحث في «وثيقة» بكلمة من داخل الكتاب؟',
            a: [
              'نعم. يقرأ «وثيقة» النص العربي في كل صفحة ممسوحة، فيُعثر على الكتاب بكلمة من نصه، أو برقمه، أو برقم قيده. والبحث يطابق بين أشكال الكتابة العربية، كالهمزات والتاء المربوطة.',
            ],
          },
        ],
      },
      {
        heading: 'النسخ والنسخة التجريبية',
        faqs: [
          {
            q: 'ما الفرق بين نسخة الحاسوب الواحد ونسخة الشبكة في «وثيقة»؟',
            a: [
              'نسخة الحاسوب الواحد تعمل على حاسوب واحد. ونسخة الشبكة يخدم فيها خادم واحد كل أجهزة الجهة عبر شبكتها المحلية، وفيها أيضاً الهيكل التنظيمي والبريد الداخلي والإحالات.',
              'وإذا كان المتوقَّع أن يتجاوز الأرشيف نحو 600 ألف صفحة، فالموصى به نسخة الشبكة.',
            ],
          },
          {
            q: 'هل الإحالات والبريد الداخلي إضافة تُشترى منفصلة؟',
            a: [
              'لا. الإحالات والبريد الداخلي والهيكل التنظيمي مشمولة في كل ترخيص لنسخة الشبكة من «وثيقة».',
            ],
          },
          {
            q: 'كيف أجرّب «وثيقة» مجاناً؟',
            a: [
              'اطلب النسخة التجريبية على واتساب أو من نموذج الطلب في صفحة التواصل، فنرسل لك البرنامج ومفتاح التجربة. النسخة التجريبية مجانية لمدة 30 يوماً، وهي نسخة الحاسوب الواحد، لحاسوب واحد وحتى 500 صفحة.',
            ],
          },
          {
            q: 'كم سعر «وثيقة»؟',
            a: [
              'لا ينشر الموقع أسعار «وثيقة». للحصول على عرض سعر يناسب جهتك، تواصل معنا على واتساب أو اطلب عرضاً توضيحياً.',
            ],
          },
        ],
      },
      {
        heading: 'التشغيل والانتقال إلى «وثيقة»',
        faqs: [
          {
            q: 'ما متطلبات تشغيل «وثيقة»؟',
            a: [
              'Windows 10 (الإصدار 1809 أو أحدث) أو Windows 11، بنظام 64 بت. ولنسخة الشبكة خادم بنظام Windows Server 2019 أو 2022 أو 2025 مع واجهة سطح المكتب، أو حاسوب مكتبي بنظام Windows 10 أو 11.',
              'وللمسح الضوئي ماسح بوحدة تغذية تلقائية للورق (ADF) مع تعريف TWAIN أو WIA.',
            ],
          },
          {
            q: 'ما الماسح الضوئي المناسب لـ«وثيقة»؟',
            a: [
              'ماسح بوحدة تغذية تلقائية للورق (ADF) مع تعريف TWAIN أو WIA من الشركة المصنّعة، يُثبَّت قبل «وثيقة». ويمكن أيضاً تسجيل الكتب بإرفاق ملفات PDF أو صور دون ماسح.',
            ],
          },
          {
            q: 'كيف يدخل الموظفون إلى «وثيقة»؟',
            a: [
              'بكلمة مرور. يضيف مدير النظام كل مستخدم باسم دخول ودور ووحدة، والدور يحدد ما يستطيع فعله، والوحدة تحدد الوثائق التي يراها.',
            ],
          },
          {
            q: 'كيف ننقل أرشيفنا الورقي إلى «وثيقة»؟',
            a: [
              'يُسجَّل كل كتاب في «وثيقة» بمسحه من ماسح بوحدة تغذية تلقائية، أو بإرفاق ملفه إن كان ممسوحاً من قبل بصيغة PDF أو صورة، ثم تُكتب بياناته ورقم قيده. ويقرأ البرنامج النص العربي في كل صفحة، فيصبح الأرشيف القديم قابلاً للبحث مثل الجديد.',
            ],
          },
        ],
      },
    ],
  },
  en: {
    title: 'Questions About the Wathiqa Electronic Archive | Wathiqa',
    description:
      'Direct answers about Wathiqa: the Standalone and Network editions, the free trial, requirements, working offline, scanning, and searching in Arabic.',
    h1: 'Frequently asked questions about Wathiqa',
    answer:
      'This page gathers the questions people ask when they look for an Arabic electronic archive, with direct answers about Wathiqa. Wathiqa is an electronic archive by Genoa Systems for government departments and companies in Iraq: it scans letters and reads their Arabic text, registers incoming and outgoing letters, finds a letter by a word inside it, and runs on the organisation\'s computers offline once the licence is activated.',
    groups: [
      {
        heading: 'About Wathiqa',
        faqs: [
          {
            q: 'What is Wathiqa?',
            a: [
              'Wathiqa (وثيقة) is an Arabic electronic archive by Genoa Systems that turns paper letters into an archive you can search: it scans each letter, reads its Arabic text and keeps it as a searchable PDF, and registers incoming, outgoing and internal letters with their attachments.',
            ],
          },
          {
            q: 'Is Wathiqa for government departments or for companies?',
            a: [
              'Both. Wathiqa is for government departments and companies in Iraq that handle Arabic paper letters and correspondence, from the incoming and outgoing registries of departments to the administration departments of companies.',
            ],
          },
          {
            q: 'Does Wathiqa need the internet?',
            a: [
              'Only once, to activate the licence, and again to renew it. After that Wathiqa runs offline on the organisation\'s own computers, so the documents stay inside the organisation.',
            ],
          },
          {
            q: 'Can Wathiqa search for a word inside a letter?',
            a: [
              'Yes. Wathiqa reads the Arabic text of every scanned page, so a letter can be found by a word in its text, by its number or by its register number. The search matches the different ways Arabic is written, such as hamza forms and taa marbuta.',
            ],
          },
        ],
      },
      {
        heading: 'Editions and the trial',
        faqs: [
          {
            q: 'What is the difference between the Standalone and Network editions of Wathiqa?',
            a: [
              'The Standalone edition runs on one PC. In the Network edition one server serves every device in the organisation over its local network, and it also has the organisational structure, internal mail and referrals.',
              'If the archive is expected to grow beyond about 600,000 pages, the Network edition is recommended.',
            ],
          },
          {
            q: 'Are referrals and internal mail a separate add-on?',
            a: ['No. Referrals, internal mail and the organisational structure are included in every Wathiqa Network licence.'],
          },
          {
            q: 'How can I try Wathiqa for free?',
            a: [
              'Ask for the trial on WhatsApp or through the request form on the contact page, and we will send you the program and a trial key. The trial is free for 30 days; it is the Standalone edition, for one PC and up to 500 pages.',
            ],
          },
          {
            q: 'How much does Wathiqa cost?',
            a: [
              'Prices are not published on this website. For a quote that fits your organisation, contact us on WhatsApp or book a demo.',
            ],
          },
        ],
      },
      {
        heading: 'Running Wathiqa and moving to it',
        faqs: [
          {
            q: 'What does Wathiqa need to run?',
            a: [
              'Windows 10 (version 1809 or later) or Windows 11, 64-bit. For the Network edition, a server with Windows Server 2019, 2022 or 2025 with Desktop Experience, or a desktop PC with Windows 10 or 11.',
              'For scanning, a scanner with an automatic document feeder (ADF) and a TWAIN or WIA driver.',
            ],
          },
          {
            q: 'Which scanner works with Wathiqa?',
            a: [
              'A scanner with an automatic document feeder (ADF) and the manufacturer\'s TWAIN or WIA driver, installed before Wathiqa. Letters can also be registered by attaching PDF or image files, without a scanner.',
            ],
          },
          {
            q: 'How do employees sign in to Wathiqa?',
            a: [
              'With a password. The system administrator adds each user with a login name, a role and a unit: the role sets what they can do, and the unit sets which documents they see.',
            ],
          },
          {
            q: 'How do we move our paper archive to Wathiqa?',
            a: [
              'Each letter is registered in Wathiqa by scanning it on a scanner with an automatic document feeder, or by attaching its file if it was scanned before as a PDF or image, then typing its details and register number. Wathiqa reads the Arabic text of every page, so the old archive becomes as searchable as the new one.',
            ],
          },
        ],
      },
    ],
  },
};

export const wathiqa: Product = {
  id: 'wathiqa',
  brand: 'Wathiqa',
  family: 'archive',
  label: { ar: '«وثيقة» للأرشفة الإلكترونية', en: 'Wathiqa electronic archive' },
  nav: { ar: { name: 'وثيقة', sub: 'للأرشفة' }, en: { name: 'Wathiqa', sub: 'for archiving' } },
  heroShots: { front: 'wathiqa-search', back: 'wathiqa-incoming-outgoing' },
  crossSell: {
    to: 'companies',
    heading: { ar: 'تبحث أيضاً عن برنامج محاسبة؟', en: 'Also looking for accounting software?' },
    body: {
      ar: 'تقدّم Genoa Systems أيضاً برنامجين محاسبيين: Genoa، برنامج محاسبة ومخازن للشركات العراقية، وGenoa Gov، برنامج محاسبة حكومية لأقسام الحسابات في الدوائر الحكومية.',
      en: 'Genoa Systems also offers two accounting products: Genoa, accounting and inventory software for Iraqi companies, and Genoa Gov, government accounting software for the accounts sections of government departments.',
    },
  },
  accent: '#2a5bd7',
  schema: {
    idSlug: 'wathiqa',
    alternateName: {
      ar: ['وثيقة', 'نظام وثيقة للأرشفة الإلكترونية', 'برنامج وثيقة للأرشفة'],
      en: ['Wathiqa electronic archive', 'Wathiqa archiving software'],
    },
    subCategory: { ar: 'نظام أرشفة إلكترونية وإدارة وثائق', en: 'Electronic archiving and document management' },
    audience: { ar: 'الدوائر الحكومية والشركات في العراق', en: 'Government departments and companies in Iraq' },
    operatingSystem: 'Windows 10, Windows 11',
  },
  overview,
  features,
  faq,
};
