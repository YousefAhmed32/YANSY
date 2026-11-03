import { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import {
  Copy, Check, ExternalLink, MessageCircle, Eye,
  Layers, Smartphone, Monitor, Tablet,
  FileSignature,
} from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { PageHeader } from '../admin-ui';
import { ACADEMY_GUIDE_DATA } from '../data/academyGuideData';

export default function AdminPlatformOffers() {
  const { isRTL } = useLanguage();
  const ar = isRTL;
  const navigate = useNavigate();

  const [copiedLink, setCopiedLink] = useState(false);
  const [copiedPkgId, setCopiedPkgId] = useState(null);
  const [deviceView, setDeviceView] = useState('desktop'); // 'desktop' | 'tablet' | 'mobile'

  const packages = ACADEMY_GUIDE_DATA.packages;

  // Determine full live guide URL
  const publicGuideUrl = useMemo(() => {
    if (typeof window !== 'undefined') {
      return `${window.location.origin}/academy-guide`;
    }
    return 'https://yansytech.com/academy-guide';
  }, []);

  // Copy Main URL
  const handleCopyMainUrl = () => {
    navigator.clipboard.writeText(publicGuideUrl).then(() => {
      setCopiedLink(true);
      toast.success(ar ? 'تم نسخ رابط عروض المنصات التعليمية بنجاح!' : 'Platform offers guide link copied!');
      setTimeout(() => setCopiedLink(false), 2500);
    }).catch(() => {
      toast.error(ar ? 'تعذر نسخ الرابط' : 'Failed to copy link');
    });
  };

  // Copy Direct Package URL
  const handleCopyPkgUrl = (pkgId) => {
    const pkgUrl = `${publicGuideUrl}#package-${pkgId}`;
    navigator.clipboard.writeText(pkgUrl).then(() => {
      setCopiedPkgId(pkgId);
      toast.success(ar ? `تم نسخ رابط الباقة المباشر!` : `Direct package link copied!`);
      setTimeout(() => setCopiedPkgId(null), 2500);
    }).catch(() => {
      toast.error(ar ? 'تعذر نسخ الرابط' : 'Failed to copy link');
    });
  };

  // WhatsApp Pitch Message Templates
  const pitchTemplates = [
    {
      id: 'general',
      title: ar ? 'رسالة ترحيبية عامة' : 'General Welcome Pitch',
      desc: ar ? 'مناسبة لإرسالها لأي عميل أو صاحب أكاديمية يستفسر عن الحلول التقنية' : 'Best for initial outreach and warm leads',
      text: ar
        ? `أهلاً بك! جهزنا لك دليلاً تفصيلياً لحلول ومنصات الأكاديميات التعليمية من YANSY Tech، يوضح باقات التشغيل والمميزات ونماذج الواجهات التوضيحية لتختار ما يناسب طموح مؤسستك:\n${publicGuideUrl}\n\nيسعدنا الاطلاع عليه وترتيب الخطوة المناسبة معك.`
        : `Hello! We prepared a comprehensive guide for custom educational platforms by YANSY Tech, outlining features, operational workflows, and UI showcases:\n${publicGuideUrl}\n\nFeel free to explore it and let us know what fits your institution best.`,
    },
    {
      id: 'branches',
      title: ar ? 'عرض باقة الفروع والتوسع' : 'Multi-Branch Scale Pitch',
      desc: ar ? 'مخصصة للمؤسسات الكبرى متعددة الفروع والفصول' : 'Targeted at multi-campus academies',
      text: ar
        ? `مرحباً بك! بخصوص إدارة وتوحيد فروع الأكاديمية وربط المشرفين والمعلمين في لوحة مركزية، يمكنك مراجعة باقة التوسع والتشغيل المتقدم في هذا الدليل التفاعلي:\n${publicGuideUrl}#package-scale\n\nنرحب بتحديد موعد لاستعراض المنظومة ومسارات التشغيل المقترحة.`
        : `Hello! Regarding unifying multi-campus operations and centralized oversight, you can review our Scale & Advanced Operations tier directly in this guide:\n${publicGuideUrl}#package-scale\n\nLooking forward to scheduling an alignment session.`,
    },
    {
      id: 'followup',
      title: ar ? 'رسالة متابعة سريعة' : 'Quick Follow-up Pitch',
      desc: ar ? 'للمتابعة بعد مكالمة أو جلسة تعارف سريعة' : 'Follow-up after discovery calls',
      text: ar
        ? `أهلاً بك! استكمالاً لحديثنا، هذا رابط دليل منصات الأكاديميات التفاعلي من YANSY Tech لمراجعة الباقات ومصفوفة المقارنة وحاسبة الإضافات:\n${publicGuideUrl}\n\nجاهزون لأي استفسار وتثبيت النطاق المطلوب.`
        : `Hello! Following up on our discussion, here is the interactive Academy Platforms Guide by YANSY Tech to review tiers, comparison matrix, and add-on estimator:\n${publicGuideUrl}\n\nReady to address any questions and refine the proposal.`,
    },
  ];

  return (
    <div
      className="p-4 sm:p-6 lg:p-8 space-y-8 bg-[#F8FAFC] min-h-screen text-slate-900"
      dir={ar ? 'rtl' : 'ltr'}
      style={{ fontFamily: ar ? 'var(--font-arabic), system-ui, sans-serif' : 'var(--font-sans), system-ui, sans-serif' }}
    >
      {/* ─── Page Header ────────────────────────────────────────────── */}
      <PageHeader
        title={ar ? 'عروض المنصات' : 'Platform Offers'}
        subtitle={
          ar
            ? 'إدارة ومشاركة دليل حلول المنصات التعليمية المخصصة لأصحاب ومسؤولي الأكاديميات'
            : 'Manage and share the custom educational platform solutions guide with academy owners'
        }
        actions={
          <div className="flex items-center gap-2">
            <button
              onClick={handleCopyMainUrl}
              type="button"
              className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-semibold rounded-lg bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 shadow-2xs transition-all active:scale-95"
            >
              {copiedLink ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4 text-slate-500" />}
              <span>{copiedLink ? (ar ? 'تم النسخ!' : 'Copied!') : (ar ? 'نسخ رابط العروض' : 'Copy Guide Link')}</span>
            </button>

            <a
              href={publicGuideUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-lg bg-blue-600 hover:bg-blue-700 text-white shadow-xs transition-all active:scale-95"
            >
              <ExternalLink className="w-4 h-4" />
              <span>{ar ? 'فتح الدليل في نافذة جديدة' : 'Open Live Guide'}</span>
            </a>
          </div>
        }
      />

      {/* ─── Shareable Link Hub Card ─────────────────────────────────── */}
      <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-2xs">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-6 border-b border-slate-100">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-md border border-emerald-100">
                {ar ? 'الرابط العام مباشر ونشط' : 'Public Link Active'}
              </span>
              <span className="text-xs text-slate-500">
                {ar ? 'متاح للعملاء والزوار بدون تسجيل دخول' : 'Publicly accessible without login'}
              </span>
            </div>
            <h2 className="text-lg font-bold text-slate-900">
              {ar ? 'رابط صفحة عروض المنصات للعملاء' : 'Client-Facing Platform Offers Link'}
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 mt-1 max-w-2xl">
              {ar
                ? 'انسخ هذا الرابط وأرسله مباشرة لأصحاب الأكاديميات في محادثات واتساب أو العروض التقديمية. مصمم بأعلى معايير الـ UI/UX ومتجاوب مع جميع الشاشات.'
                : 'Copy this URL and share it directly with academy founders via WhatsApp or proposals. Fully responsive with premium UI/UX.'}
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => navigate('/app/admin/proposals/new')}
              type="button"
              className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold rounded-xl bg-slate-900 hover:bg-slate-800 text-white shadow-xs transition-all active:scale-95"
            >
              <FileSignature className="w-4 h-4 text-blue-400" />
              <span>{ar ? 'إنشاء عرض سعر رسمي' : 'Create Proposal'}</span>
            </button>
          </div>
        </div>

        {/* URL Bar Box */}
        <div className="mt-6 flex flex-col sm:flex-row items-stretch sm:items-center gap-3 p-2 bg-slate-50 rounded-xl border border-slate-200">
          <div className="flex-1 px-3 py-2 text-xs sm:text-sm font-mono text-slate-700 truncate select-all">
            {publicGuideUrl}
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={handleCopyMainUrl}
              type="button"
              className="inline-flex items-center justify-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-lg shadow-2xs transition-all active:scale-95"
            >
              {copiedLink ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
              <span>{copiedLink ? (ar ? 'تم النسخ!' : 'Copied!') : (ar ? 'نسخ الرابط' : 'Copy Link')}</span>
            </button>

            <a
              href={publicGuideUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-semibold text-slate-700 hover:text-slate-900 bg-white hover:bg-slate-100 rounded-lg border border-slate-200 transition-colors"
              title={ar ? 'معاينة في صفحة مستقلة' : 'Preview in new tab'}
            >
              <ExternalLink className="w-4 h-4 text-slate-500" />
              <span className="hidden sm:inline">{ar ? 'معاينة' : 'Preview'}</span>
            </a>
          </div>
        </div>
      </div>

      {/* ─── Ready-made WhatsApp Pitches Strip ───────────────────────── */}
      <div className="space-y-4">
        <div>
          <h3 className="text-sm font-bold uppercase tracking-wider text-slate-700 flex items-center gap-2">
            <MessageCircle className="w-4 h-4 text-emerald-600" />
            <span>{ar ? 'قوالب رسائل واتساب سريعة للمشاركة' : 'Quick WhatsApp Outreach Pitches'}</span>
          </h3>
          <p className="text-xs text-slate-500 mt-0.5">
            {ar
              ? 'اضغط على زر النسخ لاستخدام أي صيغة رسالة جاهزة تتضمن الرابط مباشرة للعميل.'
              : 'Click copy to grab a pre-formatted message including the guide link.'}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {pitchTemplates.map((p) => (
            <div
              key={p.id}
              className="p-5 rounded-2xl bg-white border border-slate-200 shadow-2xs hover:shadow-xs transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-2">
                  <h4 className="text-sm font-bold text-slate-900">{p.title}</h4>
                  <span className="text-[10px] px-2 py-0.5 rounded bg-slate-100 text-slate-600 font-mono">
                    WhatsApp
                  </span>
                </div>
                <p className="text-xs text-slate-500 mb-3">{p.desc}</p>
                <div className="p-3 rounded-lg bg-slate-50 border border-slate-100 text-xs text-slate-700 leading-relaxed max-h-32 overflow-y-auto whitespace-pre-line font-sans">
                  {p.text}
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
                <button
                  onClick={() => {
                    navigator.clipboard.writeText(p.text);
                    toast.success(ar ? 'تم نسخ نص الرسالة!' : 'Pitch copied!');
                  }}
                  type="button"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-700 hover:text-slate-900"
                >
                  <Copy className="w-3.5 h-3.5" />
                  <span>{ar ? 'نسخ النص' : 'Copy Text'}</span>
                </button>

                <a
                  href={`https://wa.me/?text=${encodeURIComponent(p.text)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-600 hover:text-emerald-700"
                >
                  <MessageCircle className="w-3.5 h-3.5 fill-current" />
                  <span>{ar ? 'إرسال مباشر' : 'Send via WhatsApp'}</span>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ─── 4 Packages Overview Grid ─────────────────────────────────── */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-slate-700 flex items-center gap-2">
              <Layers className="w-4 h-4 text-blue-600" />
              <span>{ar ? 'نظرة سريعة على الباقات الأربعة' : 'The 4 Packages Breakdown'}</span>
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              {ar
                ? 'يمكنك نسخ رابط مباشر لأي باقة بعينها لتوجيه العميل مباشرة إلى قسمها في الدليل.'
                : 'Direct anchor links to jump straight to any package section in the guide.'}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {packages.map((pkg) => (
            <div
              key={pkg.id}
              className="p-5 rounded-2xl bg-white border border-slate-200 shadow-2xs hover:border-slate-300 transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="font-mono text-xs font-bold px-2 py-0.5 rounded bg-blue-50 text-blue-700 border border-blue-100">
                    {pkg.number}
                  </span>
                  <span className="text-[11px] font-semibold text-slate-500">
                    {ar ? pkg.badge.ar : pkg.badge.en}
                  </span>
                </div>

                <h4 className="text-base font-bold text-slate-900 leading-snug">
                  {ar ? pkg.name.ar : pkg.name.en}
                </h4>
                <p className="text-xs text-slate-500 mt-1 line-clamp-2">
                  {ar ? pkg.subtitle.ar : pkg.subtitle.en}
                </p>

                <div className="mt-4 pt-3 border-t border-slate-100 space-y-1.5 text-xs text-slate-600">
                  <div className="flex items-center justify-between">
                    <span className="text-slate-500">{ar ? 'عدد المميزات الأساسية:' : 'Core Features:'}</span>
                    <span className="font-bold text-slate-900 font-mono">{pkg.features.length}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-slate-500">{ar ? 'الفئة المستهدفة:' : 'Target Size:'}</span>
                    <span className="font-medium text-slate-700">{ar ? pkg.target.ar : pkg.target.en}</span>
                  </div>
                </div>
              </div>

              <div className="mt-5 pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
                <button
                  onClick={() => handleCopyPkgUrl(pkg.id)}
                  type="button"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-600 hover:text-blue-700"
                >
                  {copiedPkgId === pkg.id ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedPkgId === pkg.id ? (ar ? 'تم النسخ!' : 'Copied!') : (ar ? 'نسخ رابط الباقة' : 'Copy Link')}</span>
                </button>

                <a
                  href={`${publicGuideUrl}#package-${pkg.id}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-1.5 text-slate-400 hover:text-slate-700 rounded-md hover:bg-slate-100 transition-colors"
                  title={ar ? 'معاينة الباقة' : 'View Package'}
                >
                  <Eye className="w-4 h-4" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ─── Live Viewport Simulator ──────────────────────────────────── */}
      <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-2xs space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-slate-700 flex items-center gap-2">
              <Eye className="w-4 h-4 text-blue-600" />
              <span>{ar ? 'معاينة تفاعلية حية للدليل' : 'Live Interactive Guide Simulator'}</span>
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              {ar
                ? 'يمكنك معاينة الصفحة مباشرة وتجربة مظهرها عبر أجهزة الكمبيوتر والتابلت والموبايل.'
                : 'Test and preview the public guide across desktop, tablet, and mobile viewport simulations.'}
            </p>
          </div>

          {/* Device Viewport Switcher */}
          <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl border border-slate-200">
            <button
              onClick={() => setDeviceView('desktop')}
              type="button"
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                deviceView === 'desktop'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Monitor className="w-3.5 h-3.5" />
              <span>{ar ? 'كمبيوتر' : 'Desktop'}</span>
            </button>
            <button
              onClick={() => setDeviceView('tablet')}
              type="button"
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                deviceView === 'tablet'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Tablet className="w-3.5 h-3.5" />
              <span>{ar ? 'تابلت' : 'Tablet'}</span>
            </button>
            <button
              onClick={() => setDeviceView('mobile')}
              type="button"
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                deviceView === 'mobile'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Smartphone className="w-3.5 h-3.5" />
              <span>{ar ? 'موبايل' : 'Mobile'}</span>
            </button>
          </div>
        </div>

        {/* Viewport Frame */}
        <div className="p-4 bg-slate-100 rounded-xl border border-slate-200 flex justify-center overflow-x-auto min-h-[600px]">
          <div
            className="transition-all duration-300 bg-white shadow-md rounded-xl overflow-hidden border border-slate-300 flex flex-col"
            style={{
              width: deviceView === 'desktop' ? '100%' : deviceView === 'tablet' ? '768px' : '390px',
              height: '750px',
            }}
          >
            {/* Browser top-bar mockup */}
            <div className="px-4 py-2 bg-slate-200/80 border-b border-slate-300 flex items-center justify-between text-xs text-slate-600 select-none">
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-red-400" />
                <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
              </div>
              <span className="font-mono text-[11px] truncate max-w-[200px] sm:max-w-[400px]">
                {publicGuideUrl}
              </span>
              <a
                href={publicGuideUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-slate-900"
              >
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>

            {/* Iframe */}
            <iframe
              src="/academy-guide"
              title="Academy Guide Live Simulator"
              className="w-full flex-1 border-0"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
