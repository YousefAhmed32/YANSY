import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { motion as Motion, AnimatePresence } from 'framer-motion';
import toast from 'react-hot-toast';
import {
  Palette, Globe, UserCheck, LayoutDashboard, CalendarDays, FileSpreadsheet,
  ShieldCheck, UserSquare2, GraduationCap, CheckCircle2, DollarSign,
  BookOpenCheck, BellRing, History, GitFork, Users, Sliders, LineChart,
  Cpu, ArrowRight, MessageCircle, Copy, Check,
  Eye, X, ChevronDown, Sparkles, Layers,
  Shield, CheckCheck,
} from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { ACADEMY_GUIDE_DATA } from '../data/academyGuideData';

// Map icon strings to Lucide components
const ICON_MAP = {
  Palette,
  Globe,
  UserCheck,
  LayoutDashboard,
  CalendarDays,
  FileSpreadsheet,
  ShieldCheck,
  UserSquare2,
  GraduationCap,
  CheckCircle2,
  DollarSign,
  BookOpenCheck,
  BellRing,
  History,
  GitFork,
  Users,
  Sliders,
  LineChart,
  Cpu,
};

const SafeIcon = ({ name, className = 'w-5 h-5 text-blue-600', fallback = CheckCircle2 }) => {
  const IconComponent = ICON_MAP[name] || fallback;
  return <IconComponent className={className} />;
};

export default function AcademyGuidePage() {
  const { setLanguage, isRTL } = useLanguage();
  const ar = isRTL;

  // Active package scroll / selection
  const [activePackageId, setActivePackageId] = useState('launch');
  const [lightboxPoster, setLightboxPoster] = useState(null); // { src, alt, title }
  const [copied, setCopied] = useState(false);

  // Scope Builder state
  const [selectedBasePackage, setSelectedBasePackage] = useState('connected');
  const [selectedAddons, setSelectedAddons] = useState(['payment_gateway', 'whatsapp_automation']);

  // FAQ accordion open states (first one open by default)
  const [openFaq, setOpenFaq] = useState(0);

  const meta = ACADEMY_GUIDE_DATA.metadata;
  const packages = ACADEMY_GUIDE_DATA.packages;
  const comparison = ACADEMY_GUIDE_DATA.comparisonMatrix;
  const addons = ACADEMY_GUIDE_DATA.customAddons;
  const steps = ACADEMY_GUIDE_DATA.workflowSteps;
  const faqs = ACADEMY_GUIDE_DATA.faqs;
  const closing = ACADEMY_GUIDE_DATA.closing;

  // Copy shareable link
  const handleCopyLink = () => {
    const url = window.location.href.split('#')[0];
    navigator.clipboard.writeText(url).then(() => {
      setCopied(true);
      toast.success(ar ? 'تم نسخ رابط دليل المنصات التعليمية بنجاح!' : 'Guide link copied to clipboard!');
      setTimeout(() => setCopied(false), 2500);
    }).catch(() => {
      toast.error(ar ? 'تعذر نسخ الرابط' : 'Failed to copy link');
    });
  };

  // Toggle Addon in Scope Builder
  const toggleAddon = (id) => {
    setSelectedAddons((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  // WhatsApp compose URL for Scope Builder
  const scopeWhatsappUrl = useMemo(() => {
    const basePkg = packages.find((p) => p.id === selectedBasePackage);
    const chosenAddonNames = addons
      .filter((a) => selectedAddons.includes(a.id))
      .map((a) => (ar ? a.title.ar : a.title.en));

    const text = ar
      ? `أهلاً YANSY، حددت نطاق أولي لأكاديميتنا من دليل المنصات:\n• الباقة الأساسية: ${basePkg?.name.ar || ''}\n• الإضافات المختارة: ${chosenAddonNames.length ? chosenAddonNames.join(', ') : 'بدون إضافات'}\n\nنود مناقشة الخطوة التالية وتفاصيل التنفيذ.`
      : `Hello YANSY, I configured an initial scope for our academy from the platforms guide:\n• Base Tier: ${basePkg?.name.en || ''}\n• Selected Add-ons: ${chosenAddonNames.length ? chosenAddonNames.join(', ') : 'None'}\n\nWe would like to discuss the next steps and proposal.`;

    return `https://wa.me/${meta.whatsappNumber}?text=${encodeURIComponent(text)}`;
  }, [selectedBasePackage, selectedAddons, packages, addons, meta.whatsappNumber, ar]);

  // Jump to package
  const scrollToPackage = (id) => {
    setActivePackageId(id);
    const elem = document.getElementById(`package-${id}`);
    if (elem) {
      elem.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div
      className="min-h-screen bg-[#F8FAFC] text-slate-900 font-sans selection:bg-blue-600 selection:text-white"
      dir={ar ? 'rtl' : 'ltr'}
      style={{ fontFamily: ar ? 'var(--font-arabic), system-ui, sans-serif' : 'var(--font-sans), system-ui, sans-serif' }}
    >
      {/* ─── Top Brand Navigation Bar ───────────────────────────────── */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200/80 transition-all duration-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between gap-4">
          {/* Logo & Platform Label */}
          <div className="flex items-center gap-3 sm:gap-4 min-w-0">
            <Link
              to="/"
              className="flex items-center gap-2.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded-md"
              aria-label="YANSY Tech Homepage"
            >
              <img
                src="/assets/image/logo/logo-2.png"
                alt="YANSY Tech"
                className="h-9 sm:h-11 w-auto object-contain"
                onError={(e) => {
                  e.currentTarget.src = '/academy-guide/asset-1.png';
                }}
              />
            </Link>
            <div className="h-5 w-px bg-slate-200 hidden sm:block" />
            <span className="hidden sm:inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-full bg-blue-50 text-blue-700 border border-blue-100">
              <GraduationCap className="w-3.5 h-3.5" />
              {ar ? 'دليل حلول المنصات التعليمية' : 'Academy Platforms Guide'}
            </span>
          </div>

          {/* Quick Package Navigation (Desktop) */}
          <nav className="hidden lg:flex items-center gap-1 bg-slate-100/80 p-1 rounded-xl border border-slate-200">
            {packages.map((pkg) => (
              <button
                key={pkg.id}
                onClick={() => scrollToPackage(pkg.id)}
                type="button"
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                  activePackageId === pkg.id
                    ? 'bg-white text-blue-700 shadow-xs font-semibold'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-white/60'
                }`}
              >
                <span className="opacity-50 me-1.5 text-[10px] font-mono">{pkg.number}</span>
                {ar ? pkg.name.ar : pkg.name.en}
              </button>
            ))}
          </nav>

          {/* Action CTAs & Language Switcher */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Copy Link Button */}
            <button
              onClick={handleCopyLink}
              type="button"
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-slate-700 hover:text-slate-900 bg-white hover:bg-slate-50 border border-slate-200 rounded-lg shadow-2xs transition-all active:scale-95"
              title={ar ? 'نسخ رابط الدليل' : 'Copy Guide Link'}
            >
              {copied ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4 text-slate-500" />}
              <span className="hidden md:inline">{copied ? (ar ? 'تم النسخ!' : 'Copied!') : (ar ? 'نسخ الرابط' : 'Copy Link')}</span>
            </button>

            {/* Language Switcher */}
            <button
              onClick={() => setLanguage(ar ? 'en' : 'ar')}
              type="button"
              className="px-2.5 py-1.5 text-xs font-semibold text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition-colors border border-transparent hover:border-slate-200"
              aria-label="Toggle language"
            >
              {ar ? 'English' : 'العربية'}
            </button>

            {/* WhatsApp Direct */}
            <a
              href={`https://wa.me/${meta.whatsappNumber}?text=${encodeURIComponent(closing.whatsappDefaultMsg)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 sm:px-4 py-2 text-xs font-semibold text-white bg-emerald-600 hover:bg-emerald-700 rounded-lg shadow-xs shadow-emerald-600/20 transition-all active:scale-95"
            >
              <MessageCircle className="w-4 h-4 fill-current" />
              <span className="hidden sm:inline">{ar ? 'تكلّم على واتساب' : 'WhatsApp'}</span>
              <span className="sm:hidden">{ar ? 'تواصل' : 'Chat'}</span>
            </a>
          </div>
        </div>
      </header>

      {/* ─── Hero Section ───────────────────────────────────────────── */}
      <section className="relative pt-10 sm:pt-16 pb-12 sm:pb-20 overflow-hidden bg-gradient-to-b from-white via-white to-[#F8FAFC]">
        {/* Subtle background grid pattern */}
        <div
          className="absolute inset-0 pointer-events-none opacity-[0.035]"
          style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, #000 1px, transparent 0)`,
            backgroundSize: '24px 24px',
          }}
        />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            {/* Eyebrow badge */}
            <Motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-200/80 text-blue-700 text-xs sm:text-sm font-semibold mb-6 shadow-2xs"
            >
              <Sparkles className="w-4 h-4 text-blue-600 animate-pulse" />
              <span>{ar ? meta.heroEyebrow.ar : meta.heroEyebrow.en}</span>
            </Motion.div>

            {/* Headline */}
            <Motion.h1
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-950 leading-[1.25] sm:leading-[1.2] mb-6"
            >
              {ar ? (
                <>
                  أكاديميتك، بهويتها. <br />
                  <span className="text-blue-600">وتشغيلها بطريقتك.</span>
                </>
              ) : (
                <>
                  Your Academy, with Its Identity. <br />
                  <span className="text-blue-600">Operating Your Way.</span>
                </>
              )}
            </Motion.h1>

            {/* Description */}
            <Motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-base sm:text-xl text-slate-600 leading-relaxed mb-8 max-w-2xl mx-auto"
            >
              {ar ? meta.heroDescription.ar : meta.heroDescription.en}
            </Motion.p>

            {/* Primary Action Buttons */}
            <Motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4"
            >
              <button
                onClick={() => scrollToPackage('launch')}
                type="button"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold text-sm sm:text-base shadow-sm shadow-blue-600/30 transition-all hover:shadow-md hover:-translate-y-0.5 active:translate-y-0"
              >
                <span>{ar ? 'استكشف الباقات الأربعة' : 'Explore the 4 Packages'}</span>
                {ar ? <ArrowRight className="w-4 h-4 rotate-180" /> : <ArrowRight className="w-4 h-4" />}
              </button>

              <a
                href={`https://wa.me/${meta.whatsappNumber}?text=${encodeURIComponent(closing.whatsappDefaultMsg)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-white hover:bg-slate-50 text-slate-800 font-semibold text-sm sm:text-base border border-slate-300 shadow-xs transition-all hover:border-slate-400"
              >
                <MessageCircle className="w-4 h-4 text-emerald-600 fill-current" />
                <span>{ar ? 'استشارة مجانية على واتساب' : 'Free WhatsApp Consultation'}</span>
              </a>
            </Motion.div>

            {/* Trust Badges Strip */}
            <Motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="mt-10 sm:mt-12 pt-8 border-t border-slate-200/80 grid grid-cols-2 sm:grid-cols-4 gap-4 text-center"
            >
              <div className="p-3 rounded-lg bg-slate-50/80 border border-slate-100">
                <p className="text-xl sm:text-2xl font-bold text-slate-900 font-mono">100%</p>
                <p className="text-xs text-slate-500 mt-0.5">{ar ? 'تصميم مخصص بهويتك' : 'Custom Brand Identity'}</p>
              </div>
              <div className="p-3 rounded-lg bg-slate-50/80 border border-slate-100">
                <p className="text-xl sm:text-2xl font-bold text-slate-900 font-mono">0 EGP</p>
                <p className="text-xs text-slate-500 mt-0.5">{ar ? 'بدون اشتراكات شهرية متراكمة' : 'No Recurring Vendor Tax'}</p>
              </div>
              <div className="p-3 rounded-lg bg-slate-50/80 border border-slate-100">
                <p className="text-xl sm:text-2xl font-bold text-slate-900 font-mono">{ar ? 'كامل' : 'Full'}</p>
                <p className="text-xs text-slate-500 mt-0.5">{ar ? 'ملكية الكود والبيانات لك' : 'Full Code Ownership'}</p>
              </div>
              <div className="p-3 rounded-lg bg-slate-50/80 border border-slate-100">
                <p className="text-xl sm:text-2xl font-bold text-slate-900 font-mono">30 {ar ? 'يوم' : 'Days'}</p>
                <p className="text-xs text-slate-500 mt-0.5">{ar ? 'دعم فني وضمان مجاني' : 'Free Warranty & Support'}</p>
              </div>
            </Motion.div>
          </div>
        </div>
      </section>

      {/* ─── Sticky Package Navigation Strip (Mobile / Tablet / Desktop) ─── */}
      <section className="sticky top-16 sm:top-20 z-30 bg-white/95 backdrop-blur-md border-y border-slate-200/90 shadow-2xs py-3">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4 overflow-x-auto no-scrollbar">
          <div className="flex items-center gap-2 min-w-max">
            <span className="text-xs font-semibold text-slate-500 me-2 flex items-center gap-1">
              <Layers className="w-3.5 h-3.5 text-blue-600" />
              {ar ? 'تصفح الباقات:' : 'Select Tier:'}
            </span>
            {packages.map((pkg) => (
              <button
                key={pkg.id}
                onClick={() => scrollToPackage(pkg.id)}
                type="button"
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                  activePackageId === pkg.id
                    ? 'bg-blue-600 text-white shadow-xs'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                <span className="font-mono text-[10px] opacity-75">{pkg.number}</span>
                <span>{ar ? pkg.name.ar : pkg.name.en}</span>
              </button>
            ))}
          </div>

          <div className="hidden sm:flex items-center gap-3 min-w-max text-xs text-slate-500">
            <span className="flex items-center gap-1">
              <CheckCheck className="w-3.5 h-3.5 text-emerald-600" />
              {ar ? 'كل باقة تبني على التي تسبقها' : 'Each tier inherits the previous'}
            </span>
          </div>
        </div>
      </section>

      {/* ─── The 4 Packages Detail Showcase ─────────────────────────── */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-20 space-y-20 sm:space-y-32">
        {packages.map((pkg) => {
          return (
            <article
              key={pkg.id}
              id={`package-${pkg.id}`}
              className="scroll-mt-36 pt-6"
            >
              {/* Package Top Header */}
              <div className="border-b border-slate-200 pb-6 mb-8 flex flex-col md:flex-row md:items-end md:justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2.5 mb-2">
                    <span className="font-mono text-sm font-bold px-2.5 py-0.5 rounded-md bg-blue-50 text-blue-700 border border-blue-200/60">
                      {ar ? `الباقة ${pkg.number}` : `Tier ${pkg.number}`}
                    </span>
                    <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-700">
                      {ar ? pkg.badge.ar : pkg.badge.en}
                    </span>
                    <span className="text-xs text-slate-500 hidden sm:inline">
                      • {ar ? pkg.target.ar : pkg.target.en}
                    </span>
                  </div>
                  <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-950 tracking-tight">
                    {ar ? pkg.name.ar : pkg.name.en} — <span className="text-slate-600 font-normal">{ar ? pkg.title.ar : pkg.title.en}</span>
                  </h2>
                  <p className="text-sm sm:text-base text-slate-600 mt-2 max-w-3xl leading-relaxed">
                    {ar ? pkg.subtitle.ar : pkg.subtitle.en}
                  </p>
                </div>

                {/* Direct Package Inquiry CTA */}
                <div className="shrink-0">
                  <a
                    href={`https://wa.me/${meta.whatsappNumber}?text=${encodeURIComponent(pkg.whatsappMsg)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs sm:text-sm font-semibold shadow-xs transition-all active:scale-95"
                  >
                    <MessageCircle className="w-4 h-4 text-emerald-400 fill-current" />
                    <span>{ar ? `استفسر عن باقة ${pkg.name.ar}` : `Inquire about ${pkg.name.en}`}</span>
                  </a>
                </div>
              </div>

              {/* Package Content Layout: Poster on side + Features on side */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
                {/* Visual Poster Column (5 cols) */}
                <div className="lg:col-span-5 order-2 lg:order-1">
                  <div className="sticky top-36 group">
                    <div
                      onClick={() =>
                        setLightboxPoster({
                          src: pkg.posterImage,
                          alt: ar ? pkg.posterAlt.ar : pkg.posterAlt.en,
                          title: ar ? `${pkg.name.ar} - المميزات والواجهات` : `${pkg.name.en} - Features & UI`,
                        })
                      }
                      className="cursor-pointer relative overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm hover:shadow-xl transition-all duration-300 group-hover:-translate-y-1"
                    >
                      {/* Badge overlay */}
                      <div className="absolute top-3 inset-inline-end-3 z-10 flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-950/80 text-white text-[11px] font-medium backdrop-blur-xs shadow-xs">
                        <Eye className="w-3.5 h-3.5 text-blue-400" />
                        <span>{ar ? 'اضغط لتكبير الواجهة' : 'Click to inspect'}</span>
                      </div>

                      {/* Poster image */}
                      <img
                        src={pkg.posterImage}
                        alt={ar ? pkg.posterAlt.ar : pkg.posterAlt.en}
                        className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                        loading="lazy"
                      />
                    </div>

                    <p className="text-center text-xs text-slate-500 mt-2.5 flex items-center justify-center gap-1.5">
                      <span>{ar ? 'تصور توضيحي للواجهات وشاشات التشغيل' : 'Conceptual UI preview based on test data'}</span>
                    </p>
                  </div>
                </div>

                {/* Features & Details Column (7 cols) */}
                <div className="lg:col-span-7 order-1 lg:order-2 space-y-6">
                  {/* Fit Box */}
                  <div className="p-4 sm:p-5 rounded-xl bg-blue-50/60 border border-blue-100/90 text-sm sm:text-base text-blue-950 leading-relaxed flex items-start gap-3">
                    <div className="p-1 rounded-md bg-blue-600 text-white shrink-0 mt-0.5">
                      <Check className="w-3.5 h-3.5" />
                    </div>
                    <div>
                      <span className="font-bold me-1">{ar ? 'لمن تناسب هذه الباقة؟' : 'Who is this for?'}</span>
                      <span>{ar ? pkg.fit.ar : pkg.fit.en}</span>
                    </div>
                  </div>

                  {/* Inheritance banner if tier > 1 */}
                  {pkg.inherit && (
                    <div className="p-3.5 rounded-xl bg-slate-100/90 border border-slate-200 text-xs sm:text-sm text-slate-700 font-semibold flex items-center gap-2">
                      <Sparkles className="w-4 h-4 text-amber-500 shrink-0" />
                      <span>{ar ? pkg.inherit.ar : pkg.inherit.en}</span>
                    </div>
                  )}

                  {/* Feature Cards Grid */}
                  <div className="space-y-4 pt-2">
                    <h3 className="text-sm font-bold uppercase tracking-wider text-slate-500">
                      {ar ? 'ماذا يشمل هذا النطاق؟' : 'What is included in this tier?'}
                    </h3>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                      {pkg.features.map((feat, fIdx) => (
                        <div
                          key={feat.id || fIdx}
                          className="p-4 rounded-xl bg-white border border-slate-200 shadow-2xs hover:border-blue-200 hover:shadow-xs transition-all flex flex-col justify-between"
                        >
                          <div>
                            <div className="flex items-center gap-2.5 mb-2.5">
                              <div className="w-8 h-8 rounded-lg bg-blue-50 text-blue-700 flex items-center justify-center shrink-0 border border-blue-100/80">
                                <SafeIcon name={feat.icon} className="w-4 h-4 text-blue-700" />
                              </div>
                              <h4 className="text-sm sm:text-base font-bold text-slate-900 leading-snug">
                                {ar ? feat.title.ar : feat.title.en}
                              </h4>
                            </div>
                            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                              {ar ? feat.desc.ar : feat.desc.en}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Footnote & Scope Clarification */}
                  <div className="pt-4 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 text-xs text-slate-500">
                    <p className="flex items-center gap-1.5">
                      <Shield className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                      <span>{ar ? pkg.note.ar : pkg.note.en}</span>
                    </p>
                    <a
                      href={`https://wa.me/${meta.whatsappNumber}?text=${encodeURIComponent(pkg.whatsappMsg)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-600 hover:text-blue-800 font-semibold inline-flex items-center gap-1 shrink-0"
                    >
                      <span>{ar ? 'طلب مناقشة الباقة' : 'Request Tier Consultation'}</span>
                      {ar ? <ArrowRight className="w-3 h-3 rotate-180" /> : <ArrowRight className="w-3 h-3" />}
                    </a>
                  </div>
                </div>
              </div>
            </article>
          );
        })}

        {/* ─── Comparison Matrix Table ──────────────────────────────── */}
        <section className="pt-12 border-t border-slate-200" id="comparison">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="text-xs font-bold uppercase tracking-wider text-blue-600 bg-blue-50 px-3 py-1 rounded-full border border-blue-100">
              {ar ? 'مقارنة شاملة' : 'Feature Matrix'}
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-950 mt-3 tracking-tight">
              {ar ? 'مقارنة الباقات جنبًا إلى جنب' : 'Side-by-Side Tier Comparison'}
            </h2>
            <p className="text-sm sm:text-base text-slate-600 mt-2">
              {ar
                ? 'جدول تفصيلي يوضح كل ميزة وما تشمله كل باقة لتحديد احتياج مؤسستك بدقة.'
                : 'A comprehensive matrix showing exactly which modules are included in each tier.'}
            </p>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-xs">
            <table className="w-full text-start text-xs sm:text-sm">
              <thead>
                <tr className="bg-slate-50/90 border-b border-slate-200 text-slate-900">
                  <th className="py-4 px-4 sm:px-6 text-start font-bold w-2/5">
                    {ar ? 'الوظيفة / الميزة' : 'Feature / Module'}
                  </th>
                  {packages.map((pkg) => (
                    <th key={pkg.id} className="py-4 px-3 sm:px-4 text-center font-bold w-[15%]">
                      <span className="block text-[11px] font-mono text-slate-500 font-normal">{pkg.number}</span>
                      <span className="text-slate-950">{ar ? pkg.name.ar : pkg.name.en}</span>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {comparison.map((group, gIdx) => (
                  <tr key={gIdx} className="contents">
                    {/* Category Header Row */}
                    <tr className="bg-slate-50/50">
                      <td
                        colSpan={5}
                        className="py-2.5 px-4 sm:px-6 font-bold text-xs text-blue-700 bg-blue-50/30 border-y border-slate-200/60 uppercase tracking-wide"
                      >
                        {ar ? group.category.ar : group.category.en}
                      </td>
                    </tr>
                    {/* Items */}
                    {group.items.map((item, iIdx) => (
                      <tr key={iIdx} className="hover:bg-slate-50/80 transition-colors">
                        <td className="py-3 px-4 sm:px-6 font-medium text-slate-800">
                          {ar ? item.name.ar : item.name.en}
                        </td>
                        <td className="py-3 px-3 sm:px-4 text-center">
                          {item.launch ? (
                            <CheckCircle2 className="w-4 h-4 text-emerald-600 mx-auto" />
                          ) : (
                            <span className="text-slate-300 font-mono">—</span>
                          )}
                        </td>
                        <td className="py-3 px-3 sm:px-4 text-center">
                          {item.connected ? (
                            <CheckCircle2 className="w-4 h-4 text-emerald-600 mx-auto" />
                          ) : (
                            <span className="text-slate-300 font-mono">—</span>
                          )}
                        </td>
                        <td className="py-3 px-3 sm:px-4 text-center">
                          {item.growth ? (
                            <CheckCircle2 className="w-4 h-4 text-emerald-600 mx-auto" />
                          ) : (
                            <span className="text-slate-300 font-mono">—</span>
                          )}
                        </td>
                        <td className="py-3 px-3 sm:px-4 text-center bg-blue-50/20">
                          {item.scale ? (
                            <CheckCircle2 className="w-4 h-4 text-blue-600 mx-auto" />
                          ) : (
                            <span className="text-slate-300 font-mono">—</span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* ─── Interactive Scope & Add-on Calculator ─────────────────── */}
        <section className="pt-12 border-t border-slate-200" id="scope-builder">
          <div className="bg-gradient-to-br from-slate-900 to-slate-950 rounded-3xl p-6 sm:p-10 lg:p-12 text-white shadow-xl relative overflow-hidden">
            {/* Background glowing flare */}
            <div className="absolute top-0 inset-inline-end-0 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />

            <div className="relative z-10 max-w-4xl mx-auto">
              <div className="text-center max-w-2xl mx-auto mb-10">
                <span className="text-xs font-semibold uppercase tracking-wider text-blue-400 bg-blue-950/80 px-3 py-1 rounded-full border border-blue-800/60">
                  {ar ? 'أداة تفصيل العرض' : 'Custom Scope Estimator'}
                </span>
                <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight mt-3 text-white">
                  {ar ? 'اختار الباقة، وأضف ما تحتاجه لمؤسستك' : 'Choose Base Tier & Custom Add-ons'}
                </h2>
                <p className="text-slate-400 text-sm sm:text-base mt-2">
                  {ar
                    ? 'حدد الباقة الأنسب ونوعية الإضافات، واضغط لإرسال النطاق المقترح مباشرة عبر واتساب للمراجعة.'
                    : 'Select your preferred base tier and add-ons, then click to send the exact proposal scope directly via WhatsApp.'}
                </p>
              </div>

              {/* Step 1: Base Tier Selection */}
              <div className="mb-8">
                <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-3">
                  {ar ? '1. اختر الباقة الأساسية:' : '1. Select Base Tier:'}
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {packages.map((pkg) => (
                    <button
                      key={pkg.id}
                      type="button"
                      onClick={() => setSelectedBasePackage(pkg.id)}
                      className={`p-3.5 rounded-xl border text-start transition-all ${
                        selectedBasePackage === pkg.id
                          ? 'bg-blue-600 border-blue-400 text-white shadow-md'
                          : 'bg-slate-800/80 hover:bg-slate-800 border-slate-700/80 text-slate-300'
                      }`}
                    >
                      <span className="block font-mono text-[11px] opacity-75">{pkg.number}</span>
                      <span className="font-bold text-sm block mt-0.5">{ar ? pkg.name.ar : pkg.name.en}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Step 2: Custom Add-ons */}
              <div className="mb-8">
                <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-3">
                  {ar ? '2. حدد الإضافات والتكاملات المطلوبة:' : '2. Select Add-ons & Integrations:'}
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  {addons.map((add) => {
                    const isChecked = selectedAddons.includes(add.id);
                    return (
                      <div
                        key={add.id}
                        onClick={() => toggleAddon(add.id)}
                        className={`p-3.5 rounded-xl border cursor-pointer transition-all flex items-start gap-3 select-none ${
                          isChecked
                            ? 'bg-slate-800 border-blue-500 shadow-xs'
                            : 'bg-slate-900/60 hover:bg-slate-800/50 border-slate-800 text-slate-400'
                        }`}
                      >
                        <div
                          className={`w-5 h-5 rounded-md flex items-center justify-center shrink-0 mt-0.5 border ${
                            isChecked
                              ? 'bg-blue-600 border-blue-500 text-white'
                              : 'border-slate-600 bg-slate-800'
                          }`}
                        >
                          {isChecked && <Check className="w-3.5 h-3.5" />}
                        </div>
                        <div>
                          <div className="flex items-center gap-1.5">
                            <h4 className="text-xs sm:text-sm font-bold text-white leading-snug">
                              {ar ? add.title.ar : add.title.en}
                            </h4>
                            <span className="text-[10px] px-1.5 py-0.2 rounded bg-slate-800 text-slate-400 border border-slate-700 font-mono">
                              {ar ? add.tag.ar : add.tag.en}
                            </span>
                          </div>
                          <p className="text-[11px] sm:text-xs text-slate-400 mt-1 leading-relaxed">
                            {ar ? add.desc.ar : add.desc.en}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Live Summary Bar & Trigger WhatsApp */}
              <div className="p-4 sm:p-6 rounded-2xl bg-slate-800/90 border border-slate-700/80 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                <div>
                  <p className="text-xs text-slate-400 font-medium">
                    {ar ? 'ملخص النطاق المحدد:' : 'Calculated Scope Overview:'}
                  </p>
                  <p className="text-base sm:text-lg font-bold text-white mt-0.5">
                    {ar
                      ? `باقة ${packages.find((p) => p.id === selectedBasePackage)?.name.ar} + (${selectedAddons.length}) إضافات مخصصة`
                      : `${packages.find((p) => p.id === selectedBasePackage)?.name.en} Tier + (${selectedAddons.length}) Custom Add-ons`}
                  </p>
                </div>

                <a
                  href={scopeWhatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white text-sm font-bold shadow-md shadow-emerald-500/20 transition-all active:scale-95 shrink-0"
                >
                  <MessageCircle className="w-4 h-4 fill-current" />
                  <span>{ar ? 'إرسال هذا النطاق عبر واتساب' : 'Send Scope to WhatsApp'}</span>
                  {ar ? <ArrowRight className="w-4 h-4 rotate-180" /> : <ArrowRight className="w-4 h-4" />}
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* ─── 3-Step Methodology Section ───────────────────────────── */}
        <section className="pt-12 border-t border-slate-200">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-wider text-blue-600 bg-blue-50 px-3 py-1 rounded-full border border-blue-100">
              {ar ? 'خطوات التعاون' : 'Engagement Roadmap'}
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-950 mt-3 tracking-tight">
              {ar ? 'اختار اللي تحتاجه، ونرتّب الباقي معًا' : 'Choose Your Scope, We Handle the Rest'}
            </h2>
            <p className="text-sm sm:text-base text-slate-600 mt-2">
              {ar
                ? 'آلية عمل واضحة وشفافة بدون مفاجآت تبدأ من فهم شغلك وتنتهي بمنصة جاهزة للتشغيل.'
                : 'A transparent, collaborative process taking you from discovery to a fully operating platform.'}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {steps.map((st) => (
              <div
                key={st.number}
                className="p-6 rounded-2xl bg-white border border-slate-200 shadow-2xs hover:shadow-xs transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-700 font-mono font-bold flex items-center justify-center text-sm border border-blue-100 mb-4">
                    {st.number}
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 mb-2">
                    {ar ? st.title.ar : st.title.en}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {ar ? st.desc.ar : st.desc.en}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ─── FAQ Accordion Section ────────────────────────────────── */}
        <section className="pt-12 border-t border-slate-200" id="faqs">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500 bg-slate-100 px-3 py-1 rounded-full border border-slate-200">
              {ar ? 'الأسئلة الشائعة' : 'Frequently Asked Questions'}
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-950 mt-3 tracking-tight">
              {ar ? 'تفاصيل تساعدك تختار بوضوح' : 'Everything You Need to Know'}
            </h2>
          </div>

          <div className="max-w-3xl mx-auto space-y-3">
            {faqs.map((faq, fIdx) => {
              const isOpen = openFaq === fIdx;
              return (
                <div
                  key={fIdx}
                  className="rounded-xl border border-slate-200 bg-white overflow-hidden shadow-2xs transition-all"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? -1 : fIdx)}
                    className="w-full p-4 sm:p-5 text-start font-bold text-sm sm:text-base text-slate-900 flex items-center justify-between gap-4 hover:bg-slate-50 transition-colors"
                  >
                    <span>{ar ? faq.question.ar : faq.question.en}</span>
                    <ChevronDown
                      className={`w-4 h-4 text-slate-500 shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-blue-600' : ''
                      }`}
                    />
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <Motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.2 }}
                      >
                        <div className="px-4 pb-5 sm:px-5 sm:pb-6 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-100 pt-3">
                          {ar ? faq.answer.ar : faq.answer.en}
                        </div>
                      </Motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </section>

        {/* ─── Closing Banner CTA ───────────────────────────────────── */}
        <section className="pt-8">
          <div className="rounded-3xl bg-blue-600 p-8 sm:p-12 text-white text-center shadow-lg shadow-blue-600/25 relative overflow-hidden">
            <div className="relative z-10 max-w-2xl mx-auto">
              <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight">
                {ar ? closing.title.ar : closing.title.en}
              </h2>
              <p className="text-blue-100 text-sm sm:text-base mt-3 leading-relaxed">
                {ar ? closing.subtitle.ar : closing.subtitle.en}
              </p>

              <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4">
                <a
                  href={`https://wa.me/${meta.whatsappNumber}?text=${encodeURIComponent(closing.whatsappDefaultMsg)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-white hover:bg-slate-50 text-blue-700 font-bold text-sm sm:text-base shadow-sm transition-all hover:scale-[1.02] active:scale-100"
                >
                  <MessageCircle className="w-5 h-5 text-emerald-600 fill-current" />
                  <span>{closing.whatsappText}</span>
                </a>

                <button
                  onClick={handleCopyLink}
                  type="button"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-4 rounded-xl bg-blue-700 hover:bg-blue-800 text-white font-semibold text-sm sm:text-base border border-blue-500 transition-all"
                >
                  <Copy className="w-4 h-4" />
                  <span>{copied ? (ar ? 'تم النسخ!' : 'Copied!') : (ar ? 'مشاركة رابط الدليل' : 'Share Guide')}</span>
                </button>
              </div>

              <p className="mt-6 text-xs text-blue-200">
                {ar ? 'أو تواصل عبر الهاتف المباشر:' : 'Or direct phone:'}{' '}
                <a href={`tel:${meta.phone}`} className="underline font-mono">
                  {meta.phone}
                </a>
              </p>
            </div>
          </div>
        </section>
      </main>

      {/* ─── Footer ─────────────────────────────────────────────────── */}
      <footer className="border-t border-slate-200 bg-white py-8 sm:py-12 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <img
              src="/assets/image/logo/logo-2.png"
              alt="YANSY Tech"
              className="h-8 w-auto object-contain"
              onError={(e) => {
                e.currentTarget.src = '/academy-guide/asset-1.png';
              }}
            />
            <span className="text-xs text-slate-500">
              {ar ? 'حلول تقنية تُفصَّل حول احتياجك.' : 'Digital solutions tailored around your needs.'}
            </span>
          </div>

          <div className="flex items-center gap-4 text-xs text-slate-500">
            <Link to="/" className="hover:text-blue-600 transition-colors">
              {ar ? 'الرئيسية' : 'Home'}
            </Link>
            <Link to="/contact" className="hover:text-blue-600 transition-colors">
              {ar ? 'اتصل بنا' : 'Contact'}
            </Link>
            <a
              href="https://wa.me/201090385390"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-emerald-600 transition-colors font-mono"
            >
              +20 109 038 5390
            </a>
          </div>
        </div>
      </footer>

      {/* ─── Lightbox Modal for Visual Posters ───────────────────────── */}
      <AnimatePresence>
        {lightboxPoster && (
          <Motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-md flex items-center justify-center p-4 sm:p-6"
            onClick={() => setLightboxPoster(null)}
          >
            <div
              className="relative max-w-4xl max-h-[90vh] bg-white rounded-2xl overflow-hidden shadow-2xl flex flex-col"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Lightbox Header */}
              <div className="px-4 py-3 bg-slate-900 text-white flex items-center justify-between border-b border-slate-800">
                <span className="text-xs sm:text-sm font-semibold truncate pe-4">
                  {lightboxPoster.title}
                </span>
                <button
                  type="button"
                  onClick={() => setLightboxPoster(null)}
                  className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
                  aria-label="Close modal"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Lightbox Image Container */}
              <div className="overflow-auto max-h-[calc(90vh-50px)] p-2 sm:p-4 bg-slate-100 flex items-center justify-center">
                <img
                  src={lightboxPoster.src}
                  alt={lightboxPoster.alt}
                  className="max-h-[80vh] w-auto object-contain rounded-lg shadow-sm"
                />
              </div>
            </div>
          </Motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
