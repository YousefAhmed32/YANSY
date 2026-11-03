/**
 * Academy Platforms & LMS Guide Data - YANSY Tech
 * Bilingual (Arabic & English) source of truth for educational platform packages,
 * comparison matrix, custom add-ons, FAQs, and WhatsApp quick templates.
 */

export const ACADEMY_GUIDE_DATA = {
  metadata: {
    title: {
      ar: 'دليل حلول المنصات التعليمية | YANSY Tech',
      en: 'Educational Platforms & LMS Solutions Guide | YANSY Tech',
    },
    heroEyebrow: {
      ar: 'حلول المنصات التعليمية المخصصة • YANSY TECH',
      en: 'Custom Educational Platforms & LMS • YANSY TECH',
    },
    heroTitle: {
      ar: 'أكاديميتك، بهويتها. وتشغيلها بطريقتك.',
      en: 'Your Academy, with Its Identity. Operating Your Way.',
    },
    heroDescription: {
      ar: 'موقع يعرّف بمؤسستك، ومنصة متكاملة تنظّم شغل الإدارة والمعلمين والمتدربين دون قوالب مكررة أو اشتراكات شهرية متراكمة. استكشف الباقات، واختار البداية الأنسب لاحتياجك، ونرتّب معك التفاصيل.',
      en: 'A showcase website presenting your institution, and an integrated platform organizing management, teachers, and students without duplicate templates or recurring monthly vendor locks. Explore our packages and choose the ideal fit.',
    },
    caption: {
      ar: 'أربع باقات متدرجة. كل باقة تبني على مميزات التي تسبقها، مع مرونة اختيار النطاق والإضافات.',
      en: 'Four progressive tiers. Each package builds upon the previous tier, with flexible custom add-ons.',
    },
    phone: '+20 109 038 5390',
    whatsappNumber: '201090385390',
  },

  packages: [
    {
      id: 'launch',
      number: '01',
      name: { ar: 'الانطلاقة', en: 'Launch' },
      title: { ar: 'واجهة احترافية. وإدارة أكثر تنظيمًا.', en: 'Professional Presence & Organized Core Admin.' },
      subtitle: {
        ar: 'الموقع والهوية وتنظيم الإدارة في بداية واحدة.',
        en: 'Your brand identity, public presence, and core administration in one solid foundation.',
      },
      fit: {
        ar: 'تناسب المؤسسات والمراكز التعليمية التي تبدأ حضورها الرقمي وتحتاج موقعًا تعريفيًا وتنظيم الأساسيات من لوحة الإدارة.',
        en: 'Ideal for growing academies and educational centers establishing their digital presence with a modern landing page and centralized admin management.',
      },
      inherit: null,
      posterImage: '/academy-guide/package-1-launch.png',
      posterAlt: { ar: 'باقة الانطلاقة: المميزات والواجهات التوضيحية', en: 'Launch Package: Features and UI Preview' },
      badge: { ar: 'الأساس المتين', en: 'Solid Foundation' },
      target: { ar: '1 - 200 طالب', en: '1 - 200 Students' },
      features: [
        {
          id: 'f-1-1',
          icon: 'Palette',
          title: { ar: 'تصميم يعكس هوية مؤسستك', en: 'Tailored Brand Identity' },
          desc: {
            ar: 'تطبيق ألوان المؤسسة وخطوطها وشعارها على واجهات متجاوبة بالكامل مع الموبايل والتابلت والكمبيوتر دون قوالب جاهزة مكررة.',
            en: 'Full application of your brand colors, custom typography, and logo across responsive desktop, tablet, and mobile layouts.',
          },
        },
        {
          id: 'f-1-2',
          icon: 'Globe',
          title: { ar: 'موقع تعريفي وصفحة رئيسية', en: 'Showcase Website & Landing Page' },
          desc: {
            ar: 'Landing Page وأقسام متقنة للتعريف بالمؤسسة والبرامج وطريقة الدراسة وعرض خيارات البرامج والاشتراكات حسب النطاق المتفق عليه.',
            en: 'Landing page highlighting academy programs, teaching methodologies, instructor bios, and enrollment requirements.',
          },
        },
        {
          id: 'f-1-3',
          icon: 'UserCheck',
          title: { ar: 'طلبات التسجيل والتواصل', en: 'Lead Capture & Enrollment' },
          desc: {
            ar: 'نموذج إلكتروني ذكي لاستقبال طلبات التسجيل والاستفسارات، مع أزرار اتصال سريع وواتساب وخريطة المقر عند الحاجة.',
            en: 'Streamlined admission forms, inquiry capture, fast WhatsApp click-to-chat triggers, and location maps.',
          },
        },
        {
          id: 'f-1-4',
          icon: 'LayoutDashboard',
          title: { ar: 'لوحة للإدارة والمشرفين', en: 'Centralized Admin Dashboard' },
          desc: {
            ar: 'تسجيل بيانات الطلاب والمعلمين والمجموعات الدراسية وتنظيم الصلاحيات والوصول إلى بيانات الأكاديمية من مكان واحد.',
            en: 'Manage student records, teachers, group assignments, and access control from a single secure admin interface.',
          },
        },
        {
          id: 'f-1-5',
          icon: 'CalendarDays',
          title: { ar: 'الحصص والمواعيد', en: 'Schedules & Timetable Sync' },
          desc: {
            ar: 'تنظيم جدول الحصص والمجموعات وربط روابط البث أو القاعات مع تنبيه فوري لتفادي تضارب المواعيد.',
            en: 'Organize timetable slots, classroom or live stream links, and detect schedule collisions automatically.',
          },
        },
        {
          id: 'f-1-6',
          icon: 'FileSpreadsheet',
          title: { ar: 'المتابعة والتقارير الأساسية', en: 'Attendance & Exportable Reports' },
          desc: {
            ar: 'تسجيل الحضور والغياب والمدفوعات يدويًا مع إمكانية استخراج كشوفات وتقارير منظمة بصيغة Excel.',
            en: 'Log student attendance, manual fee records, and export comprehensive Excel sheets for internal bookkeeping.',
          },
        },
      ],
      note: {
        ar: 'الصفحات والوظائف حسب النطاق المتفق عليه · رسوم التشغيل والخدمات الخارجية منفصلة',
        en: 'Pages and modules tailored to agreed project scope · Third-party operational fees billed separately',
      },
      whatsappMsg: 'أهلاً YANSY، اطلعت على باقة الانطلاقة لمنصات الأكاديميات وأود مناقشة تفاصيل تنفيذها لمؤسستنا.',
    },

    {
      id: 'connected',
      number: '02',
      name: { ar: 'التشغيل المترابط', en: 'Connected Operations' },
      title: { ar: 'الإدارة والمعلم والطالب. في تجربة واحدة.', en: 'Management, Teachers & Students in One Unified Experience.' },
      subtitle: {
        ar: 'بوابات مخصصة تنهي فوضى الرسائل وتنسق العمل يوميًا.',
        en: 'Dedicated portals eliminating messaging chaos and synchronizing daily workflows.',
      },
      fit: {
        ar: 'تناسب المؤسسات التي تحتاج دخولًا مستقلًا للمعلمين والطلاب أو أولياء الأمور وتقليل التواصل اليدوي عبر المحادثات.',
        en: 'Ideal for academies requiring separate portals for teachers, students, and parents to replace tedious manual messaging.',
      },
      inherit: {
        ar: 'تشمل كل مميزات باقة الانطلاقة، بالإضافة إلى:',
        en: 'Includes everything in Launch, plus:',
      },
      posterImage: '/academy-guide/package-2-connected.png',
      posterAlt: { ar: 'باقة التشغيل المترابط: المميزات والواجهات التوضيحية', en: 'Connected Operations Package: Features and UI Preview' },
      badge: { ar: 'الأكثر طلبًا', en: 'Most Popular' },
      target: { ar: '100 - 600 طالب', en: '100 - 600 Students' },
      features: [
        {
          id: 'f-2-1',
          icon: 'ShieldCheck',
          title: { ar: 'بوابات بنفس هوية المؤسسة', en: 'Branded Dedicated Portals' },
          desc: {
            ar: 'واجهات متجاوبة وتجربة استخدام راقية ومخصصة لكل دور (إدارة، معلم، طالب) بنفس ألوان وشعار الأكاديمية.',
            en: 'Tailored responsive portals for each role (admin, instructor, student/parent) matching academy branding.',
          },
        },
        {
          id: 'f-2-2',
          icon: 'UserSquare2',
          title: { ar: 'بوابة المعلم المستقلة', en: 'Dedicated Instructor Portal' },
          desc: {
            ar: 'متابعة جدول الحصص اليومي، تسجيل حضور وغياب الطلاب بنقرة واحدة، وإرسال طلبات تعديل أو استبدال المواعيد للإدارة.',
            en: 'Instructors view schedules, mark student attendance instantly, and submit reschedule requests to supervisors.',
          },
        },
        {
          id: 'f-2-3',
          icon: 'GraduationCap',
          title: { ar: 'بوابة الطالب أو ولي الأمر', en: 'Student & Parent Portal' },
          desc: {
            ar: 'متابعة مواعيد الحصص وروابط الدخول، سجل الحضور والغياب، وكشف الحساب والمدفوعات من حسابه الخاص مباشرة.',
            en: 'Enables students/parents to access timetable slots, join lecture links, track attendance, and inspect payment statements.',
          },
        },
        {
          id: 'f-2-4',
          icon: 'CheckCircle2',
          title: { ar: 'الصلاحيات ودورات الاعتماد', en: 'Role Permissions & Approval Workflows' },
          desc: {
            ar: 'صلاحيات محكمة للمشرفين لمراجعة طلبات التعديل واعتمادها مع نظام إشعارات داخلي يبلغ جميع الأطراف.',
            en: 'Supervisor approvals for reschedule requests, student group transfers, and internal platform notifications.',
          },
        },
      ],
      note: {
        ar: 'الصفحات والوظائف حسب النطاق المتفق عليه · رسوم التشغيل والخدمات الخارجية منفصلة',
        en: 'Pages and modules tailored to agreed project scope · Third-party operational fees billed separately',
      },
      whatsappMsg: 'أهلاً YANSY، مهتم بباقة التشغيل المترابط لمنصة الأكاديمية ونود استعراض بوابات المعلم والطالب وخطوات التنفيذ.',
    },

    {
      id: 'growth',
      number: '03',
      name: { ar: 'النمو والأتمتة', en: 'Growth & Automation' },
      title: { ar: 'متابعة تعليمية ومالية. بخطوات أقل.', en: 'Academic & Financial Tracking with Minimal Manual Overhead.' },
      subtitle: {
        ar: 'أتمتة الحسابات والرواتب، التنبيهات، والاختبارات لرفع الكفاءة.',
        en: 'Automated teacher payroll, smart alerts, exams, and audit trails to maximize efficiency.',
      },
      fit: {
        ar: 'تناسب المؤسسات التعليمية سريعة النمو التي تحتاج التقييم الإلكتروني وحساب مستحقات المعلمين بدقة ومتابعة كل تغيير في المنظومة.',
        en: 'Ideal for expanding academies needing online assessments, automated payroll calculations, and strict data auditing.',
      },
      inherit: {
        ar: 'تشمل كل مميزات باقة التشغيل المترابط، بالإضافة إلى:',
        en: 'Includes everything in Connected Operations, plus:',
      },
      posterImage: '/academy-guide/package-3-growth.png',
      posterAlt: { ar: 'باقة النمو والأتمتة: المميزات والواجهات التوضيحية', en: 'Growth & Automation Package: Features and UI Preview' },
      badge: { ar: 'أعلى كفاءة تشغيلية', en: 'High Operational Efficiency' },
      target: { ar: '300 - 1500 طالب', en: '300 - 1,500 Students' },
      features: [
        {
          id: 'f-3-1',
          icon: 'DollarSign',
          title: { ar: 'رواتب ونسب المعلمين المؤتمتة', en: 'Automated Instructor Payroll' },
          desc: {
            ar: 'حساب مستحقات المعلمين تلقائيًا بحسب عدد الحصص المنفذة والنسب المعتمدة مع كشوفات تفصيلية جاهزة للصرف.',
            en: 'Automatic computation of instructor compensation based on completed sessions, hourly rates, or commission models.',
          },
        },
        {
          id: 'f-3-2',
          icon: 'BookOpenCheck',
          title: { ar: 'الاختبارات والواجبات الإلكترونية', en: 'Online Quizzes & Assessments' },
          desc: {
            ar: 'منظومة اختبارات إلكترونية مع بنك أسئلة وتصحيح تلقائي وتسليم الواجبات وواجهات تعليمية بهوية مؤسستك.',
            en: 'Question bank management, online quizzes with auto-grading, assignment submissions, and student gradebooks.',
          },
        },
        {
          id: 'f-3-3',
          icon: 'BellRing',
          title: { ar: 'تنبيهات الحصص والتشغيل', en: 'Session Alerts & Reminders' },
          desc: {
            ar: 'تنبيهات ذكية داخل المنصة قبل مواعيد الحصص وجداول الاختبارات لتقليل التخلف عن المواعيد ومساعدة الجميع على الالتزام.',
            en: 'In-app scheduled alerts and reminders for upcoming classes, quiz deadlines, and teacher assignments.',
          },
        },
        {
          id: 'f-3-4',
          icon: 'History',
          title: { ar: 'سجل التعديلات والتدقيق', en: 'Audit Log & Change Tracking' },
          desc: {
            ar: 'سجل تفصيلي دقيق يوضح من عدّل أي بيان، وما هي القيمة السابقة والجديدة، ومتى تم التعديل بالدقيقة لحماية المنظومة.',
            en: 'Complete tamper-evident audit logs capturing who updated any record, exact field changes, and exact timestamps.',
          },
        },
      ],
      note: {
        ar: 'الصفحات والوظائف حسب النطاق المتفق عليه · رسوم التشغيل والخدمات الخارجية منفصلة',
        en: 'Pages and modules tailored to agreed project scope · Third-party operational fees billed separately',
      },
      whatsappMsg: 'أهلاً YANSY، نود استكشاف باقة النمو والأتمتة لتفعيل نظام الاختبارات وحساب الرواتب التلقائي لأكاديميتنا.',
    },

    {
      id: 'scale',
      number: '04',
      name: { ar: 'التوسع والتشغيل المتقدم', en: 'Scale & Advanced Operations' },
      title: { ar: 'فروع متعددة. وإدارة مركزية موحدة.', en: 'Multi-Branch Operations & Centralized Governance.' },
      subtitle: {
        ar: 'تجربة موحدة وإدارة مركزية للفروع والمسارات والتكاملات.',
        en: 'Unified multi-campus control, tailored operating pipelines, and deep integrations.',
      },
      fit: {
        ar: 'تناسب المؤسسات الكبرى متعددة الفروع أو التي تحتاج مسارات عمل معقدة، صلاحيات تفصيلية للإدارة والمشرفين، وتكاملات واسعة.',
        en: 'Built for enterprise education providers, franchised academies, and multi-campus institutions requiring custom workflows.',
      },
      inherit: {
        ar: 'تشمل كل مميزات باقة النمو والأتمتة، بالإضافة إلى:',
        en: 'Includes everything in Growth & Automation, plus:',
      },
      posterImage: '/academy-guide/package-4-scale.png',
      posterAlt: { ar: 'باقة التوسع والتشغيل المتقدم: المميزات والواجهات التوضيحية', en: 'Scale & Advanced Operations: Features and UI Preview' },
      badge: { ar: 'حلول المؤسسات الكبرى', en: 'Enterprise Grade' },
      target: { ar: 'فروع متعددة أو +1000 طالب', en: 'Multi-Campus / 1000+ Students' },
      features: [
        {
          id: 'f-4-1',
          icon: 'GitFork',
          title: { ar: 'إدارة الفروع المركزية', en: 'Multi-Branch Governance' },
          desc: {
            ar: 'متابعة الطلاب والمعلمين والمجموعات والجداول الخاصة بكل فرع من لوحة تحكم مركزية واحدة مع إمكانية التبديل الفوري بين الفروع.',
            en: 'Supervise students, teachers, classes, and schedules across every campus from one unified master dashboard.',
          },
        },
        {
          id: 'f-4-2',
          icon: 'Users',
          title: { ar: 'صلاحيات متعددة ومستويات وصول', en: 'Granular Access Control' },
          desc: {
            ar: 'توزيع دقيق للمسؤوليات بين الإدارة العامة، مديري الفروع، المشرفين التربويين، والمحاسبين دون تداخل في الصلاحيات.',
            en: 'Role-based authorization distinguishing headquarters executives, branch directors, academic supervisors, and accountants.',
          },
        },
        {
          id: 'f-4-3',
          icon: 'Sliders',
          title: { ar: 'مسارات تشغيل مخصصة', en: 'Custom Operating Pipelines' },
          desc: {
            ar: 'هندسة خطوات التسجيل والمراجعة والاعتماد والمتابعة والترحيل بدقة لتطابق طريقة عمل أكاديميتك وقواعدها التشغيلية.',
            en: 'Tailor each admission, verification, approval, and migration step to match your exact institutional procedures.',
          },
        },
        {
          id: 'f-4-4',
          icon: 'LineChart',
          title: { ar: 'تقارير مجمعة ومقارنة الفروع', en: 'Consolidated Branch Analytics' },
          desc: {
            ar: 'متابعة مؤشرات الأداء والتشغيل، نسب الحضور، الإيرادات، ومقارنة أداء الفروع المختلفة ببيانات حية ورسوم بيانية واضحة.',
            en: 'Track KPIs, attendance benchmarks, and revenue metrics across campuses on live comparative dashboards.',
          },
        },
        {
          id: 'f-4-5',
          icon: 'Cpu',
          title: { ar: 'تكاملات وأتمتة مخصصة', en: 'Custom Integrations & Webhooks' },
          desc: {
            ar: 'ربط المنظومة مع بوابات دفع محددة، خدمات الرسائل، أو أنظمة خارجية بحسب احتياج مؤسستك ونطاق المشروع المتفق عليه.',
            en: 'Deeply connect with payment gateways, SMS/WhatsApp engines, and external SaaS platforms according to scope.',
          },
        },
      ],
      note: {
        ar: 'الصفحات والوظائف حسب النطاق المتفق عليه · رسوم التشغيل والخدمات الخارجية منفصلة',
        en: 'Pages and modules tailored to agreed project scope · Third-party operational fees billed separately',
      },
      whatsappMsg: 'أهلاً YANSY، نود دراسة باقة التوسع والتشغيل المتقدم لفروع أكاديميتنا والاطلاع على تفاصيل التنفيذ والجدول الزمني.',
    },
  ],

  // Full Feature Comparison Matrix
  comparisonMatrix: [
    {
      category: { ar: 'الموقع والهوية الرقمية', en: 'Branding & Public Web' },
      items: [
        {
          name: { ar: 'تصميم هوية بصرية مخصصة (ألوان + خطوط)', en: 'Tailored Brand Identity & Typography' },
          launch: true,
          connected: true,
          growth: true,
          scale: true,
        },
        {
          name: { ar: 'موقع تعريفي احترافي (Landing Page + أقسام البرامج)', en: 'Public Showcase Landing Page' },
          launch: true,
          connected: true,
          growth: true,
          scale: true,
        },
        {
          name: { ar: 'نماذج طلب التسجيل والتواصل السريع', en: 'Lead Capture & Admission Forms' },
          launch: true,
          connected: true,
          growth: true,
          scale: true,
        },
        {
          name: { ar: 'التوافق الكامل مع جميع الأجهزة (موبايل، تابلت، كمبيوتر)', en: '100% Fully Responsive Layout' },
          launch: true,
          connected: true,
          growth: true,
          scale: true,
        },
      ],
    },
    {
      category: { ar: 'إدارة العمليات والجدولة', en: 'Operations & Timetable' },
      items: [
        {
          name: { ar: 'لوحة تحكم مركزية للإدارة والمشرفين', en: 'Centralized Administrative Dashboard' },
          launch: true,
          connected: true,
          growth: true,
          scale: true,
        },
        {
          name: { ar: 'إدارة ملفات الطلاب والمعلمين والمجموعات', en: 'Student, Teacher & Class Management' },
          launch: true,
          connected: true,
          growth: true,
          scale: true,
        },
        {
          name: { ar: 'جدولة الحصص وتنبيهات تضارب المواعيد', en: 'Class Scheduling & Collision Detection' },
          launch: true,
          connected: true,
          growth: true,
          scale: true,
        },
        {
          name: { ar: 'سجل الحضور والغياب اليدوي والتقارير الأساسية', en: 'Manual Attendance & Excel Export' },
          launch: true,
          connected: true,
          growth: true,
          scale: true,
        },
      ],
    },
    {
      category: { ar: 'البوابات المستقلة والصلاحيات', en: 'Role Portals & Workflows' },
      items: [
        {
          name: { ar: 'بوابة معلم مستقلة لرصد الحضور وتعديل المواعيد', en: 'Dedicated Instructor Portal' },
          launch: false,
          connected: true,
          growth: true,
          scale: true,
        },
        {
          name: { ar: 'بوابة طالب / ولي أمر لمتابعة الجدول والدروس والحساب', en: 'Student / Parent Self-Service Portal' },
          launch: false,
          connected: true,
          growth: true,
          scale: true,
        },
        {
          name: { ar: 'نظام الاعتمادات والموافقات لطلبات التعديل', en: 'Approval Workflows for Reschedules' },
          launch: false,
          connected: true,
          growth: true,
          scale: true,
        },
        {
          name: { ar: 'نظام إشعارات داخلية للمستخدمين', en: 'Internal In-App Notifications' },
          launch: false,
          connected: true,
          growth: true,
          scale: true,
        },
      ],
    },
    {
      category: { ar: 'الأتمتة والتقييم والحسابات', en: 'Automation, Quizzes & Payroll' },
      items: [
        {
          name: { ar: 'حساب رواتب ونسب المعلمين آليًا حسب الحصص', en: 'Automated Instructor Payroll Engine' },
          launch: false,
          connected: false,
          growth: true,
          scale: true,
        },
        {
          name: { ar: 'منظومة اختبارات إلكترونية وبنك أسئلة وتصحيح تلقائي', en: 'Question Banks & Auto-Graded Exams' },
          launch: false,
          connected: false,
          growth: true,
          scale: true,
        },
        {
          name: { ar: 'تنبيهات استباقية للحصص ومواعيد التسليم', en: 'Automated Session Reminders' },
          launch: false,
          connected: false,
          growth: true,
          scale: true,
        },
        {
          name: { ar: 'سجل تدقيق التعديلات التفصيلي (Audit Trail)', en: 'Full Audit Trail & History Logs' },
          launch: false,
          connected: false,
          growth: true,
          scale: true,
        },
      ],
    },
    {
      category: { ar: 'الفروع والتوسع المؤسسي', en: 'Multi-Branch & Scale' },
      items: [
        {
          name: { ar: 'إدارة مركزية متعددة الفروع والفصول', en: 'Multi-Branch Central Management' },
          launch: false,
          connected: false,
          growth: false,
          scale: true,
        },
        {
          name: { ar: 'صلاحيات مخصصة لكل فرع ومدير ومشرف', en: 'Branch-Specific Granular Roles' },
          launch: false,
          connected: false,
          growth: false,
          scale: true,
        },
        {
          name: { ar: 'مسارات تشغيل وتسجيل مخصصة حسب الفرع', en: 'Custom Branch Operating Pipelines' },
          launch: false,
          connected: false,
          growth: false,
          scale: true,
        },
        {
          name: { ar: 'تقارير مجمعة ومقارنة أداء الفروع بيانيًا', en: 'Cross-Branch Comparative Analytics' },
          launch: false,
          connected: false,
          growth: false,
          scale: true,
        },
        {
          name: { ar: 'ربط بوابات دفع خارجية وتكاملات API مخصصة', en: 'Custom API Integrations & Webhooks' },
          launch: false,
          connected: false,
          growth: false,
          scale: true,
        },
      ],
    },
  ],

  // Popular Custom Add-ons & Scope Builder
  customAddons: [
    {
      id: 'payment_gateway',
      title: { ar: 'بوابة دفع إلكتروني مدمجة', en: 'Integrated Online Payment Gateway' },
      desc: {
        ar: 'ربط بوابات الدفع (مثل فيزا، ماستركارد، مدى، فوري، أو Stripe) مع تفعيل الاشتراكات تلقائيًا عند نجاح الدفع.',
        en: 'Connect payment processors (Cards, Mada, Fawry, Stripe) with automated course unlocking upon payment confirmation.',
      },
      tag: { ar: 'مالي', en: 'Financial' },
    },
    {
      id: 'whatsapp_automation',
      title: { ar: 'ربط تنبيهات واتساب الآلية', en: 'Automated WhatsApp Notifications' },
      desc: {
        ar: 'إرسال رسائل تذكير فورية للطلاب وأولياء الأمور قبل الحصة وتأكيدات التسجيل عبر WhatsApp Business API.',
        en: 'Instant automated WhatsApp reminders for upcoming classes, registration receipts, and payment updates.',
      },
      tag: { ar: 'تواصل', en: 'Messaging' },
    },
    {
      id: 'student_certificates',
      title: { ar: 'منظومة إصدار الشهادات بـ QR Code', en: 'Digital QR-Coded Certificates' },
      desc: {
        ar: 'توليد شهادات تخرج معتمدة بهوية الأكاديمية بنقرة واحدة، مع صفحة عامة للتحقق الفوري من صحة الشهادة.',
        en: 'One-click generation of branded certificates with a public online verification page via QR code.',
      },
      tag: { ar: 'تعليمي', en: 'Academic' },
    },
    {
      id: 'mobile_app',
      title: { ar: 'تطبيق هاتف خفيف (PWA / Native)', en: 'Mobile App / Installable PWA' },
      desc: {
        ar: 'تجربة تطبيق موبايل سريع يثبّته الطالب والمعلم على أجهزة iOS وأندرويد مع إشعارات Push.',
        en: 'Installable app experience for students and teachers on iOS/Android with instant push notifications.',
      },
      tag: { ar: 'موبايل', en: 'Mobile' },
    },
    {
      id: 'data_migration',
      title: { ar: 'نقل وترتيب بيانات المنظومة الحالية', en: 'Legacy Data Migration & Cleansing' },
      desc: {
        ar: 'سحب وتدقيق وتنظيم بيانات الطلاب والمعلمين السابقة من ملفات Excel أو قواعد بيانات سابقة واستيرادها للمنصة.',
        en: 'Clean, normalize, and migrate historical student & teacher records from Excel sheets or legacy databases.',
      },
      tag: { ar: 'تشغيل', en: 'Operations' },
    },
    {
      id: 'brand_video_motion',
      title: { ar: 'موشن جرافيك وهوية إعلامية للمنصة', en: 'Platform Motion Graphics & Launch Video' },
      desc: {
        ar: 'فيديو ترويجي وموشن تعريفي يشرح للأهالي والطلاب كيفية استخدام المنصة ويعزز مصداقية الأكاديمية.',
        en: 'High-impact walkthrough and promo video explaining the platform to students and parents.',
      },
      tag: { ar: 'إعلامي', en: 'Media' },
    },
  ],

  // 3-Step Engagement Process
  workflowSteps: [
    {
      number: '01',
      title: { ar: 'نراجع احتياجك', en: 'Discover Your Needs' },
      desc: {
        ar: 'جلسة استشارية لفهم طريقة شغلك، عدد الطلاب، وفريق العمل، والمميزات التي تحتاجها مؤسستك فعلًا دون تكاليف زائدة.',
        en: 'Consultative discovery to map your exact workflows, student volume, team structure, and must-have modules.',
      },
    },
    {
      number: '02',
      title: { ar: 'نحدد الإضافات والنطاق', en: 'Define Scope & Add-ons' },
      desc: {
        ar: 'نختار الباقة الأساسية الأنسب ونراجع أي وظائف أو تكاملات مخصصة (دفع، واتساب، فروع) لتثبيت المواصفات بدقة.',
        en: 'Select the optimal base tier and pinpoint any custom integrations (payments, WhatsApp, branches) to freeze scope.',
      },
    },
    {
      number: '03',
      title: { ar: 'نوضح العرض وخطة التسليم', en: 'Present Proposal & Roadmap' },
      desc: {
        ar: 'نقدم عرضًا فنيًا وماليًا واضحًا يحدد النطاق والمخرجات والتكلفة والمدة الزمنية ومراحل التدريب وضمان الجودة قبل البدء.',
        en: 'A transparent technical & commercial proposal outlining deliverables, timeline, training milestones, and warranty.',
      },
    },
  ],

  // FAQ Accordion
  faqs: [
    {
      question: {
        ar: 'هل الموقع التعريفي مشمول في كل الباقات؟',
        en: 'Is the public showcase website included in all packages?',
      },
      answer: {
        ar: 'نعم، تصميم الموقع التعريفي وصفحة البداية وتطبيق هوية المؤسسة مشمول ضمن باقة الانطلاقة، وجميع الباقات الأعلى تشملها تلقائيًا. عدد الصفحات ومحتواها والوظائف المحددة يُثبّت في نطاق المشروع المتفق عليه.',
        en: 'Yes, the showcase website, landing page, and custom brand identity are included in Launch and inherited by all higher tiers. Specific page count and content scope are defined in the project agreement.',
      },
    },
    {
      question: {
        ar: 'هل عرض الاشتراكات يشمل تفعيل الدفع الإلكتروني تلقائيًا؟',
        en: 'Does subscription display include automatic online payment processing?',
      },
      answer: {
        ar: 'عرض البرامج والاشتراكات ونموذج طلب التسجيل مشمول ضمن الواجهة التعريفية. أما ربط بوابة دفع بنكية (Payment Gateway) وتفعيل الحصص أو الاشتراكات آليًا فور السداد فهي إضافة مخصصة نراجع تفاصيلها ونحدد تكلفتها حسب مزود الخدمة المطلوب.',
        en: 'Displaying courses, pricing tiers, and admission inquiry forms is included out of the box. Direct payment gateway integration (Credit cards, Mada, Fawry, etc.) with automated instant unlocking is available as a scoped add-on.',
      },
    },
    {
      question: {
        ar: 'لدينا نظام أو ملفات قديمة، هل يمكن نقل وتجهيز البيانات؟',
        en: 'We currently use Excel or an older system. Can our existing data be migrated?',
      },
      answer: {
        ar: 'نعم، نراجع شكل البيانات الحالية (سواء كانت في ملفات Excel أو قاعدة بيانات قديمة) أولًا لتحديد ما يمكن استيراده آليًا وما يحتاج ترتيبًا يدويًا، ونحدد نطاق النقل والتجربة بالكامل قبل التنفيذ لضمان سلامة بيانات الطلاب دون فقدان أي سجل.',
        en: 'Yes, we assess your legacy data (Excel spreadsheets or legacy DBs) first to map fields, clean records, and define a safe migration plan without data loss or downtime.',
      },
    },
    {
      question: {
        ar: 'هل يمكن إضافة شهادات إلكترونية أو ربط واتساب آلي؟',
        en: 'Can we add digital certificates or automated WhatsApp notifications?',
      },
      answer: {
        ar: 'بكل تأكيد! نراجع متطلبات الشهادات (قالب التصميم ورمز الـ QR للتحقق) أو الربط الآلي عبر WhatsApp Business API، ونوضح المتطلبات التشغيلية والتكلفة ونضيفها مباشرة إلى نطاق تنفيذ الأكاديمية.',
        en: 'Absolutely. We review your certificate design, verification workflows, and WhatsApp Business API requirements, providing exact implementation scopes.',
      },
    },
    {
      question: {
        ar: 'كيف تتحدد التكلفة ومدة التنفيذ والدعم الفني؟',
        en: 'How are total pricing, delivery timeline, and post-launch support determined?',
      },
      answer: {
        ar: 'تكلفة التنفيذ ثابتة وواضحة وفق نطاق المشروع المعتمد دون أي تكاليف خفية. تكاليف الاستضافة والدومين والخدمات الخارجية توضح مسبقًا. كما يشمل كل تعاقد مدة تنفيذ محددة، تدريبًا كاملًا لإدارتكم، ودعمًا فنيًا مجانيًا بعد الإطلاق مع ضمان معالجة الأخطاء.',
        en: 'Implementation fees are fixed based on approved scope with zero hidden costs. Cloud hosting and third-party fees are transparently scheduled. Every agreement includes guaranteed timeline, team training, and complimentary post-launch support.',
      },
    },
    {
      question: {
        ar: 'هل الصور والواجهات المعروضة حقيقية أم تجريبية؟',
        en: 'Are the displayed interface visuals real previews?',
      },
      answer: {
        ar: 'الصور المعروضة في الدليل هي نماذج وتصورات توضيحية ببيانات تجريبية لشرح هندسة الشاشات والمميزات. عند التعاقد، تُبنى المنصة بالكامل بهوية وألوان وأقسام أكاديميتك الخاصة مع تسليم كود نظيف وتجربة استخدام فائقة الجودة.',
        en: 'The posters in this guide illustrate real layout architectures with mock data to demonstrate functionality. Your academy receives a fully customized platform matching your branding and workflows.',
      },
    },
  ],

  // Closing Call to Action
  closing: {
    title: { ar: 'خلّينا نفهم طريقة شغلك ونرتّب لك المنصة.', en: "Let's Understand Your Workflow and Build Your Platform." },
    subtitle: {
      ar: 'أرسل لنا نبذة عن أكاديميتك وعدد الطلاب والمميزات التي تحتاجها، وسنرتّب معك جلسة استشارية وعرضًا مخصصًا يلبي طموحك.',
      en: 'Send us an overview of your academy, student numbers, and desired features, and we will prepare a consultative proposal tailored to your goals.',
    },
    whatsappText: 'تكلّم مباشرة مع YANSY على واتساب',
    whatsappDefaultMsg: 'أهلاً YANSY، اطلعت على دليل عروض المنصات التعليمية ونحب نناقش احتياج أكاديميتنا والخطوة القادمة.',
  },
};
