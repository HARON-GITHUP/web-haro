window.DEFAULT_SITE_DATA = {
  brandName: "HARØØ",
  tagline: "نحوّل أفكارك إلى مواقع وواجهات رقمية سريعة، واضحة، وجاهزة للعرض والنشر.",
  about: {
    title: "HARØØ — وكالة تصميم وتطوير مواقع ومشاريع رقمية",
    text: "HARØØ هي واجهة رقمية لعرض وتنفيذ مواقع الشركات، صفحات الهبوط، المتاجر، ولوحات التحكم. الموقع مجهز كبداية احترافية قابلة للتعديل بالكامل من لوحة التحكم، مع أماكن مخصصة للأعمال الحقيقية وآراء العملاء عند توفرها.",
    mission: "تقديم مواقع عملية وسريعة تساعد أصحاب المشاريع على عرض خدماتهم بوضوح، بناء الثقة، واستقبال طلبات العملاء بسهولة.",
    vision: "أن يصبح HARØØ اسمًا موثوقًا في تنفيذ واجهات رقمية نظيفة، قابلة للتطوير، ومناسبة للشركات والمشاريع الناشئة."
  },
  services: [
    { id: 'srv1', title: 'تصميم مواقع الشركات', description: 'موقع تعريفي احترافي يعرض الخدمات والأعمال وطرق التواصل بشكل واضح ومتجاوب.', icon: '🏢' },
    { id: 'srv2', title: 'Landing Pages', description: 'صفحات هبوط مخصصة لحملة أو خدمة واحدة مع رسالة قوية وزر تواصل مباشر.', icon: '🎯' },
    { id: 'srv3', title: 'واجهات متاجر إلكترونية', description: 'تصميم واجهات متاجر منظمة لعرض المنتجات والأقسام وتجهيز تجربة شراء قابلة للتطوير.', icon: '🛒' },
    { id: 'srv4', title: 'Dashboards', description: 'لوحات تحكم لإدارة المحتوى والمشاريع والرسائل بشكل بسيط ومنظم.', icon: '📊' },
    { id: 'srv5', title: 'تحسين تجربة المستخدم', description: 'تحسين سرعة التصفح، وضوح الأقسام، وتسهيل وصول العميل إلى قرار التواصل.', icon: '⚡' },
    { id: 'srv6', title: 'تطوير مخصص', description: 'تنفيذ أفكار خاصة حسب المطلوب، مع قابلية الربط لاحقًا بـ Firebase أو Backend.', icon: '🧩' }
  ],
  projects: [
    {
      id: 'pr1',
      name: 'HARØØ Agency Website',
      type: 'Website Company',
      description: 'موقع شركة خدمات رقمية يعرض الخدمات، طريقة العمل، الباقات، والأعمال بشكل احترافي.',
      problem: 'الحاجة إلى موقع سريع وواضح يصلح للعرض على العملاء ويمهد للنشر على GitHub Pages.',
      tech: 'HTML, CSS, JavaScript, SEO, LocalStorage',
      live: '',
      github: '',
      duration: '5 - 7 أيام',
      image: 'assets/images/project-1.svg',
      featured: true
    },
    {
      id: 'pr2',
      name: 'واجهة متجر إلكتروني احتياطية',
      type: 'E-commerce UI',
      description: 'نموذج واجهة متجر لعرض منتجات وأقسام وسلة مبدئية، موجود كمكان احتياطي لحين إضافة مشروع حقيقي.',
      problem: 'توفير مثال بصري يوضح قدرة HARØØ على بناء واجهات متاجر قابلة للتطوير.',
      tech: 'HTML, CSS, JavaScript',
      live: '',
      github: '',
      duration: '7 - 10 أيام',
      image: 'assets/images/project-2.svg',
      featured: true
    },
    {
      id: 'pr3',
      name: 'لوحة تحكم محتوى',
      type: 'Dashboard',
      description: 'لوحة لإدارة بيانات الموقع مثل المشاريع، الخدمات، الفريق، الآراء، المقالات، وبيانات التواصل.',
      problem: 'تسهيل تعديل محتوى الموقع بدون الرجوع للكود في كل مرة.',
      tech: 'JavaScript, LocalStorage, Firebase Ready',
      live: '',
      github: '',
      duration: '3 - 5 أيام',
      image: 'assets/images/project-3.svg',
      featured: true
    }
  ],
  team: [
    { id: 'tm1', name: 'Mohamad Fathe', role: 'Project Owner', skills: 'إدارة الفكرة، متابعة التطوير، وتجهيز المحتوى النهائي.', image: 'assets/images/team-1.svg' },
    { id: 'tm2', name: 'Frontend Developer', role: 'احتياطي', skills: 'HTML, CSS, JavaScript, Responsive UI', image: 'assets/images/team-2.svg' },
    { id: 'tm3', name: 'UI/UX Designer', role: 'احتياطي', skills: 'تصميم واجهات، تنظيم تجربة المستخدم، وتجهيز الهوية البصرية.', image: 'assets/images/team-1.svg' }
  ],
  testimonials: [
    { id: 'ts1', name: 'عميل احتياطي', company: 'مشروع تجريبي', text: 'مكان مخصص لرأي عميل حقيقي بعد تنفيذ أول مشروع. يمكن تعديله أو حذفه من لوحة التحكم.' }
  ],
  posts: [
    {
      id: 'bl1',
      title: 'كيف يساعد موقع شركتك في جذب العملاء؟',
      excerpt: 'الموقع الناجح يشرح الخدمة بسرعة، يعرض الثقة، ويجعل التواصل سهلًا.',
      content: 'ابدأ بعنوان واضح، ثم اعرض الخدمات بلغة بسيطة، وبعدها أظهر نماذج الأعمال وطريقة العمل. وجود صفحة أعمال قوية وزر واتساب واضح يجعل قرار العميل أسهل.',
      date: '2026-05-22',
      category: 'تسويق رقمي'
    },
    {
      id: 'bl2',
      title: 'لماذا صفحة الأعمال مهمة؟',
      excerpt: 'صفحة الأعمال هي الدليل العملي على جودة التنفيذ، لذلك يجب أن تعرض المشكلة والحل وليس الصورة فقط.',
      content: 'لكل مشروع، اذكر نوعه والمشكلة التي حلها والتقنيات المستخدمة والنتيجة النهائية. لا تعرض روابط GitHub إذا كنت لا تريد إظهار الأكواد.',
      date: '2026-05-22',
      category: 'Portfolio'
    }
  ],
  pricing: [
    { id: 'pkg1', title: 'Landing Page', price: 'حسب المتطلبات', details: 'صفحة واحدة مركزة لخدمة أو حملة تسويقية، متجاوبة وسريعة.', features: ['تصميم عربي احترافي', 'زر واتساب واضح', 'تهيئة SEO أساسية'] },
    { id: 'pkg2', title: 'Website Company', price: 'حسب المتطلبات', details: 'موقع شركة متكامل لعرض الخدمات والأعمال والتواصل.', features: ['صفحات أساسية', 'قسم أعمال', 'فورم تواصل', 'لوحة تحكم مبدئية'] },
    { id: 'pkg3', title: 'Dashboard / Custom System', price: 'حسب المتطلبات', details: 'لوحة إدارة أو نظام مخصص حسب فكرة المشروع.', features: ['واجهات إدارة', 'قابل للربط بـ Firebase', 'تطوير تدريجي'] }
  ],
  process: [
    { id: 'ps1', title: 'تحليل الفكرة', text: 'نفهم الخدمة والجمهور والهدف من الموقع قبل البدء.' },
    { id: 'ps2', title: 'تجهيز الواجهة', text: 'نبني شكلًا منظمًا ومتجاوبًا يوضح القيمة بسرعة.' },
    { id: 'ps3', title: 'التطوير', text: 'نحول الفكرة إلى صفحات عملية وسهلة التصفح.' },
    { id: 'ps4', title: 'المراجعة', text: 'نراجع المحتوى والروابط والتجاوب قبل التسليم.' },
    { id: 'ps5', title: 'النشر', text: 'الموقع مجهز للنشر على GitHub Pages بعد ضبط الروابط النهائية.' },
    { id: 'ps6', title: 'التطوير القادم', text: 'الخطوة التالية هي ربط Firebase لتخزين البيانات والرسائل أونلاين.' }
  ],
  contact: {
    whatsapp: '201013333389',
    phoneDisplay: '01013333389',
    email: 'hyperbyte396@gmail.com',
    facebook: '',
    instagram: '',
    linkedin: '',
    github: ''
  },
  firebase: {
    enabled: false,
    status: 'جاهز للربط عند إضافة Firebase config في الخطوة القادمة.',
    projectId: '',
    collectionName: 'harooSiteData'
  },
  contactMessages: []
};
