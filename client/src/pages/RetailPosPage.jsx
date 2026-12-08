import { useEffect, useId, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import {
  ArrowDownRight, ArrowRight, AudioLines, BadgePercent, BellRing, Check, ChevronDown, Database, FileSpreadsheet,
  ImagePlus, KeyRound, MapPinned, Maximize2, MessageCircle, Monitor, PackageCheck, Phone, Receipt,
  ShieldCheck, ShoppingBag, Smartphone, Sparkles, Store, Truck, UserRound, WifiOff, X,
} from 'lucide-react';
import Footer from '../components/Footer';
import Header from '../components/Header';
import { PosProductVisual, PosScreenshot } from '../components/pos/PosProductVisual';
import { isPosPhone, posScreenshotUrl } from '../components/pos/posScreenshots';
import { useLanguage } from '../contexts/LanguageContext';
import { ACADEMY_GUIDE_DATA } from '../data/academyGuideData';
import { useSEO } from '../hooks/useSEO';
import { academyWhatsApp, trackAcademyContact } from '../utils/academyContact';
import './retailPos.css';

const pageUrl = 'https://yansytech.com/pos';
const { phone, whatsappNumber } = ACADEMY_GUIDE_DATA.metadata;

const t = (ar, en) => ({ ar, en });

const benefits = [
  { icon: WifiOff, label: t('البيع بيكمل لو النت قطع', 'Keep selling when Wi-Fi drops'), detail: t('الفواتير بتتزامن لما الاتصال يرجع.', 'Receipts sync when you’re back online.') },
  { icon: PackageCheck, label: t('مخزون واحد للفرع والمتجر', 'One stock count across both channels'), detail: t('بيع الفرع والأونلاين بيتسجّل في نفس النظام.', 'In-store and online sales update the same inventory.') },
  { icon: UserRound, label: t('متجرك باسمك، وبياناتك معاك', 'Your brand and your customer data'), detail: t('طلبات مباشرة باشتراك ثابت ومن غير عمولة.', 'Take direct orders on a flat plan, with no commission.') },
];

const tour = [
  {
    id: 'cashier', tab: t('الكاشير', 'Till'), icon: Receipt, image: 'cashier', phone: null,
    title: t('كاشير سريع، حتى لو النت قطع', 'A fast till, even when the internet drops'),
    pitch: t('البيع بيكمل عادي من غير نت، وكل فاتورة بتترفع لوحدها أول ما النت يرجع، من غير تكرار.',
      'Sales keep going offline. Every receipt syncs on its own when the connection returns, with no duplicates.'),
    points: [
      t('باركود، وبحث بالاسم، وباركود الميزان بالوزن أو بالسعر', 'Barcode, name search and weighed scale labels'),
      t('دفع مقسّم: كاش وفيزا وإنستاباي وآجل', 'Split payment: cash, card, InstaPay and credit'),
      t('تعليق فاتورة، ومرتجع، وفحص سعر، واختصارات F2–F12', 'Hold, return, price check and F2–F12 shortcuts'),
    ],
  },
  {
    id: 'store', tab: t('المتجر الأونلاين', 'Online store'), icon: ShoppingBag, image: 'orders', phone: 'store',
    title: t('متجر أونلاين باسم محلك', 'An online store in your name'),
    pitch: t('زبونك بيطلب من موبايله من متجر عليه اسمك ولوجوك وألوانك، والطلب بيوصل لوحة المحل على طول.',
      'Customers order from a store with your name, logo and colours, and the order lands straight on your dashboard.'),
    points: [
      t('اختار شكل واجهة المتجر ورتّب الأقسام والعروض', 'Choose a storefront layout and arrange categories and offers'),
      t('توصيل بالمناطق، أو استلام من الفرع أو من العربية', 'Zone delivery, in-store or curbside pickup'),
      t('الطلب الأونلاين بيخصم من نفس المخزون، مع دعم العبوات والأصناف بالوزن', 'Online orders draw from the same stock, including pack sizes and weighed items'),
    ],
  },
  {
    id: 'delivery', tab: t('التوصيل', 'Delivery'), icon: Truck, image: 'delivery-map', phone: 'driver',
    title: t('توصيل بالدليفري بتاعك، ومتابعة على الخريطة', 'Your own riders, tracked on a map'),
    pitch: t('الدليفري بياخد الطلب من موبايله ويشوف المسار، وصاحب المحل والزبون بيتابعوه لحد ما يوصل.',
      'Riders pick up orders on their phone with the route ready, and both you and the customer follow along.'),
    points: [
      t('خريطة لكل الطلبات اللي في الطريق', 'A live map of every order on the road'),
      t('محادثة بين الزبون والمندوب من صفحة التتبع أثناء التوصيل', 'Customer and rider can chat from the tracking page during delivery'),
      t('شارك رابط المتابعة على واتساب، والمندوب يسجّل التسليم والتحصيل', 'Share tracking on WhatsApp, and let the rider record delivery and collection'),
    ],
  },
  {
    id: 'reports', tab: t('تقارير المبيعات', 'Sales reports'), icon: PackageCheck, image: 'sales', extra: 'rush',
    title: t('اعرف مبيعاتك وربحك وأوقات الزحمة', 'See sales, profit and peak hours'),
    pitch: t('المبيعات والربح ومتوسط الفاتورة، والكاشير مقابل الأونلاين، وفروق الخزينة، في شاشة واحدة.',
      'Sales, gross profit, basket size, till versus online and cash-drawer variance on one screen.'),
    points: [
      t('راجع صافي الربح بعد المصروفات', 'Review net profit after expenses'),
      t('قارن أداء الكاشير والأونلاين وراجع فروق الخزينة', 'Compare till and online performance and review cash drawer variances'),
      t('توقّع ساعات الزحمة من بيانات البيع السابقة', 'Forecast peak hours from your sales history'),
    ],
  },
  {
    id: 'stock', tab: t('تنبيهات المخزون', 'Stock alerts'), icon: BellRing, image: 'inventory-limits',
    title: t('الحق النواقص قبل ما الصنف يخلص', 'Spot shortages before you sell out'),
    pitch: t('حدّد أقل رصيد لكل صنف في الفرع. لما الرصيد يوصل للحد، الصنف يظهر في تنبيهات المخزون.',
      'Set a minimum stock level for each product at a branch. When stock reaches that level, the product appears in your alerts.'),
    points: [
      t('ظبّط حد التنبيه حسب سرعة بيع الصنف', 'Set reorder thresholds to match how quickly products sell'),
      t('جهّز طلب توريد من شاشة النواقص', 'Prepare a replenishment order from the shortages screen'),
      t('سجّل الاستلام على رصيد الفرع وراجع سجل الطلبيات', 'Record deliveries against branch stock and review order history'),
    ],
  },
  {
    id: 'catalogue', tab: t('صور الأصناف', 'Product photos'), icon: ImagePlus, image: 'photo-studio',
    title: t('خلّي صور أصنافك جاهزة للمتجر', 'Get product photos ready for your storefront'),
    pitch: t('امسح الباركود بكاميرا الموبايل عشان تفتح الصنف وتضيف صورته، أو ارفع صور الأصناف دفعة واحدة.',
      'Scan a barcode with your phone to open its product and add a photo, or upload product photos in bulk.'),
    points: [
      t('هات الصور المتاحة من كتالوج يانسي بالباركود', 'Match available photos from the YANSY catalogue by barcode'),
      t('شوف الأصناف الأكثر بيعًا اللي محتاجة صور', 'Prioritise bestsellers that still need photos'),
      t('بعد تفعيل الاستوديو الذكي، تقدر تحسّن الخلفية والإضاءة', 'Improve backgrounds and lighting when the AI photo studio is enabled'),
    ],
  },
];

const assistants = [
  {
    id: 'owner', icon: MessageCircle, label: t('لصاحب المحل', 'For store owners'),
    title: t('اسأل محلك', 'Ask your store'), screenshot: 'owner-sales-chat', mobileScreenshot: 'owner-mobile',
    example: t('مبيعات آخر 30 يوم كام؟ وقارن الكاشير بالأونلاين.', 'What were my sales over the past 30 days, in-store and online?'),
    description: t('اسأل عن المبيعات والأرباح أو الأصناف اللي قربت تخلص. المساعد بيرد من بيانات محلك، ويبيّن مصدر الأرقام في الرد.',
      'Ask about sales, profit or products running low. The assistant answers from your store data and shows the source of the figures.'),
  },
  {
    id: 'shopper', icon: ShoppingBag, label: t('لزبون المتجر', 'For your customers'),
    title: t('مساعد التسوق', 'Shopping assistant'), screenshot: 'shopper-chat',
    example: t('عايز حاجات فطار لـ4 أفراد بـ200 جنيه.', 'I need breakfast for four on a 200 EGP budget.'),
    description: t('الزبون يكتب احتياجاته أو ميزانيته، أو يصوّر ورقة الطلبات. المساعد يقترح أصناف من متجرك، والزبون يقدر يضيفها للسلة.',
      'Shoppers can type a list or budget, or photograph their shopping list. The assistant suggests products from your store that they can add to their basket.'),
  },
];

const journey = [
  { image: 'cart', icon: ShoppingBag, label: t('الزبون بيطلب', 'Customer places an order'), detail: t('بيختار أصنافه وطريقة الاستلام من متجرك.', 'They choose their products and how to receive them.') },
  { image: 'orders', icon: Store, label: t('المحل بيجهّز', 'Store prepares it'), detail: t('الطلب بيوصل للوحة المحل عشان الفريق يقبله ويجهّزه.', 'The order reaches your dashboard for the team to accept and pack.') },
  { image: 'driver', icon: Truck, label: t('المندوب بيوصّل', 'Rider heads out'), detail: t('المندوب بيشوف عنوان التوصيل والمسار على موبايله.', 'Your rider sees the delivery address and route on their phone.') },
  { image: 'tracking', icon: MapPinned, label: t('الزبون بيتابع', 'Customer tracks it'), detail: t('بيتابع مكان الطلب من رابط التتبع اللي وصله على واتساب.', 'They follow the order using the tracking link sent on WhatsApp.') },
];

const comparison = [
  { row: t('التكلفة', 'Cost'), apps: t('عمولة على الطلب حسب عقد التطبيق', 'Order commission depends on your contract'), pos: t('اشتراك شهري ثابت، من غير عمولة', 'A flat monthly plan, no commission') },
  { row: t('بيانات الزبون', 'Customer data'), apps: t('حسب سياسة التطبيق', 'Depends on the platform’s policy'), pos: t('ملك المحل: الاسم والرقم والطلبات', 'Yours: name, number and order history') },
  { row: t('واجهة البيع', 'Storefront branding'), apps: t('داخل واجهة التطبيق', 'Inside the delivery app'), pos: t('باسم محلك ولوجوك', 'Your name and logo') },
  { row: t('الربط بالكاشير والمخزون', 'Till and stock link'), apps: t('حسب التكامل المتاح', 'Depends on available integrations'), pos: t('سيستم واحد', 'One system') },
  { row: t('العروض والأسعار', 'Offers and prices'), apps: t('حسب شروط التطبيق', 'Subject to the platform’s terms'), pos: t('انت اللي بتحددها', 'Set by you') },
];

const trust = [
  { icon: Database, title: t('بياناتك ليك', 'Your data stays yours'), text: t('تقدر تطلّع أصنافك وتقاريرك Excel في أي وقت.', 'Export your products and reports to Excel at any time.') },
  { icon: KeyRound, title: t('كل واحد على قد صلاحيته', 'Everyone sees only their part'), text: t('7 أدوار من صاحب المحل للكاشير، والإيقاف بيتطبق فورًا.', 'Seven roles from owner to cashier; revoking access applies at once.') },
  { icon: ShieldCheck, title: t('السعر من كتالوج محلك', 'Prices come from your catalogue'), text: t('النظام بيحسب سعر كل طلب أونلاين من أسعار الأصناف اللي ظبّطتها في الكتالوج.', 'The system prices every online order using the product prices you set in your catalogue.') },
];

const partnerPerks = [
  t('بعدها سعر شركاء مخفّض ومتثبّت ليكم', 'Then a reduced partner price, locked in'),
  t('أي ميزة جديدة توصلكم قبل أي حد', 'Every new feature reaches you first'),
  t('تركيب ونقل أصناف ومتابعة من الفريق بنفسه', 'Set-up, product import and hands-on support from the team'),
  t('من غير أي التزام: توقفوا في أي وقت', 'No lock-in: stop whenever you like'),
];

const faqs = [
  {
    q: t('مين يقدر يستخدم المساعد الذكي؟', 'Who can use the AI assistants?'),
    a: t('«اسأل محلك» موجود في لوحة المحل وبيقرأ البيانات حسب صلاحيات الحساب. مساعد التسوق موجود للزبون في متجرك، وبيتعامل مع الأصناف والعروض المتاحة فيه.',
      'Ask your store is available in the dashboard and reads data according to account permissions. The shopping assistant is available to customers in your storefront and uses the products and offers available there.'),
  },
  {
    q: t('لو النت قطع في المحل يحصل إيه؟', 'What happens if the internet goes down?'),
    a: t('برنامج الكاشير بيكمل بيع عادي بقاعدة بيانات على الجهاز، وأول ما النت يرجع كل العمليات بتترفع لوحدها ومن غير تكرار.',
      'The till keeps selling from a local database. When the connection returns, every sale syncs automatically and is never counted twice.'),
  },
  {
    q: t('عندي آلاف الأصناف، هدخلها إزاي؟', 'I have thousands of products. How do I add them?'),
    a: t('ابعت لنا ملف Excel بأي شكل. السيستم بيتعرف على الأعمدة وبيوريك معاينة قبل الحفظ، ولو الصنف موجود بيتحدّث بدل ما يتكرر.',
      'Send any Excel sheet. The system matches the columns and shows a preview first; existing products are updated, not duplicated.'),
  },
  {
    q: t('مين يقدر يشوف بيانات المحل؟', 'Who can see my store’s data?'),
    a: t('انت وفريقك بس، كل واحد حسب صلاحيته. وتقدر تطلّع بياناتك في أي وقت، ولو وقفت الاشتراك بياناتك معاك.',
      'Only you and your team, each within their role. You can export everything at any time, and your data leaves with you if you stop.'),
  },
  {
    q: t('السعر كام؟', 'How much does it cost?'),
    a: t('اشتراك شهري حسب عدد الفروع والكاشيرات، من غير عمولة على الطلبات. سعر الشركاء الأوائل بنتفق عليه في مكالمة قصيرة.',
      'A monthly plan based on branches and tills, with no commission on orders. Founding-partner pricing is agreed on a short call.'),
  },
  {
    q: t('هل لازم أسيب تطبيقات التوصيل؟', 'Do I have to leave the delivery apps?'),
    a: t('لأ. التطبيقات مفيدة إنها تجيبلك زبون جديد. متجرك لزبونك الدايم، اللي مش محتاج تدفع عليه عمولة كل مرة.',
      'No. The apps are useful for finding new customers. Your own store is for regulars you shouldn’t pay a commission on every time.'),
  },
];

const amountFormatter = new Intl.NumberFormat('en-EG', { maximumFractionDigits: 2 });
const demoLabel = t('اطلب عرض توضيحي', 'Request a demo');
const sections = [
  { id: 'ai', label: t('المساعد الذكي', 'AI assistants') },
  { id: 'product', label: t('شاشات النظام', 'Product tour') },
  { id: 'orders', label: t('رحلة الطلب', 'Order journey') },
  { id: 'commission', label: t('حاسبة العمولة', 'Commission calculator') },
  { id: 'partners', label: t('عرض الشركاء', 'Partner offer') },
  { id: 'faqs', label: t('الأسئلة الشائعة', 'FAQs') },
];

function SectionIntro({ id, icon, label, title, description }) {
  const Icon = icon;
  return (
    <div className="pp-intro">
      <div>
        <p className="pp-kicker"><Icon size={17} aria-hidden />{label}</p>
        <h2 id={id}>{title}</h2>
      </div>
      {description && <p>{description}</p>}
    </div>
  );
}

function WhatsAppLink({ href, source, children, quiet = false }) {
  return (
    <a className={'pp-button' + (quiet ? ' pp-button--quiet' : '')} href={href} target="_blank"
      rel="noopener noreferrer" onClick={() => trackAcademyContact(source)}>
      <MessageCircle size={19} aria-hidden />{children}
    </a>
  );
}

function ScreenshotButton({ name, mobileName, label, title, sizes, onPreview, className = '' }) {
  return (
    <button type="button" className={'pp-preview ' + className} onClick={() => onPreview({ name, mobileName, label: title })}
      aria-label={label} aria-haspopup="dialog">
      <PosScreenshot name={name} mobileName={mobileName} sizes={sizes} />
      <span className="pp-zoom" aria-hidden><Maximize2 size={15} /></span>
    </button>
  );
}

function ScreenshotDialog({ preview, onClose, ar }) {
  const dialogRef = useRef(null);
  const titleId = useId();

  useEffect(() => {
    if (preview && !dialogRef.current.open) dialogRef.current.showModal();
  }, [preview]);

  return (
    <dialog ref={dialogRef} className="pp-dialog" aria-labelledby={titleId} onClose={onClose}
      onClick={event => {
        if (event.target === event.currentTarget) dialogRef.current.close();
      }}>
      {preview && (
        <div>
          <div className="pp-dialog-bar">
            <h2 id={titleId}>{preview.label}</h2>
            <button type="button" autoFocus onClick={() => dialogRef.current.close()}
              aria-label={ar ? 'إغلاق الصورة' : 'Close screenshot'}><X size={22} aria-hidden /></button>
          </div>
          <div className={'pp-dialog-image' + (isPosPhone(preview.name) ? ' is-phone' : '') + (preview.mobileName ? ' has-mobile' : '')}>
            <PosScreenshot name={preview.name} mobileName={preview.mobileName} sizes={isPosPhone(preview.name) ? '360px' : '(max-width: 1080px) 94vw, 1000px'}
              alt={preview.label} priority />
          </div>
        </div>
      )}
    </dialog>
  );
}

function AssistantShowcase({ lang, onPreview }) {
  const ar = lang === 'ar';
  const voiceTitle = ar ? 'المحادثة الصوتية لصاحب المحل' : 'Store owner voice conversation';
  const shopperVoiceTitle = ar ? 'المحادثة الصوتية للزبون' : 'Customer voice conversation';
  return (
    <section id="ai" className="pp-shell pp-section pp-ai" aria-labelledby="pp-ai-heading">
      <SectionIntro id="pp-ai-heading" icon={Sparkles} label={ar ? 'المساعد الذكي' : 'AI assistants'}
        title={ar ? 'إجابات لصاحب المحل، وسلة أسهل للزبون' : 'Answers for owners. An easier shop for customers.'}
        description={ar ? 'شوف المساعد وهو بيرد من أرقام المحل، وإزاي بيقترح سلة بميزانية الزبون.'
          : 'See it answer from store data and suggest a basket within a customer’s budget.'} />
      <div className="pp-ai-grid">
        {assistants.map(item => {
          const Icon = item.icon;
          const title = item.title[lang];
          return (
            <article key={item.id} className={'pp-ai-card pp-ai-card--' + item.id}>
              <div className="pp-ai-copy">
                <p className="pp-kicker"><Icon size={17} aria-hidden />{item.label[lang]}</p>
                <h3>{title}</h3>
                <p>{item.description[lang]}</p>
                <blockquote>{item.example[lang]}</blockquote>
              </div>
              <div className="pp-ai-media">
                <ScreenshotButton name={item.screenshot} mobileName={item.mobileScreenshot} title={title}
                  label={(ar ? 'كبّر لقطة ' : 'Enlarge screenshot: ') + title}
                  sizes={item.id === 'owner' ? '(max-width: 700px) 94vw, (max-width: 1150px) 53vw, 700px' : '232px'}
                  onPreview={onPreview} />
              </div>
            </article>
          );
        })}
      </div>
      <div className="pp-voice">
        <ScreenshotButton name="owner-voice" title={voiceTitle} label={voiceTitle}
          sizes="(max-width: 600px) 85vw, 385px" onPreview={onPreview} />
        <div className="pp-voice-copy">
          <p className="pp-kicker"><AudioLines size={17} aria-hidden />{ar ? 'محادثة صوتية' : 'Voice chat'}</p>
          <h3>{ar ? 'اسأل بصوتك واسمع الرد' : 'Ask out loud and hear the answer'}</h3>
          <p>{ar ? 'صاحب المحل يقدر يسأل عن أرقامه، والزبون يقدر يطلب مساعدة في التسوق، من واجهة المحادثة الصوتية.'
            : 'Owners can ask about store performance, and customers can get help shopping, both through voice conversations.'}</p>
          <button type="button" className="pp-text-link pp-voice-link" aria-haspopup="dialog"
            onClick={() => onPreview({ name: 'shopper-voice', label: shopperVoiceTitle })}>
            {ar ? 'شوف واجهة الصوت عند الزبون' : 'See the customer voice screen'}<Maximize2 size={15} aria-hidden />
          </button>
        </div>
      </div>
    </section>
  );
}

function ProductTour({ lang, onPreview }) {
  const ar = lang === 'ar';
  const [active, setActive] = useState(0);
  const tabRefs = useRef([]);
  const baseId = useId();

  function onKeyDown(event) {
    const forward = ar ? 'ArrowLeft' : 'ArrowRight';
    const backward = ar ? 'ArrowRight' : 'ArrowLeft';
    const offsets = { [forward]: 1, [backward]: -1 };
    let next;
    if (event.key === 'Home') next = 0;
    else if (event.key === 'End') next = tour.length - 1;
    else if (event.key in offsets) next = (active + offsets[event.key] + tour.length) % tour.length;
    else return;
    event.preventDefault();
    setActive(next);
    tabRefs.current[next]?.focus();
  }

  return (
    <section id="product" className="pp-shell pp-section" aria-labelledby="pp-tour-heading">
      <SectionIntro id="pp-tour-heading" icon={Monitor} label={ar ? 'جولة في النظام' : 'Product tour'}
        title={ar ? 'من أول الفاتورة لحد إدارة الفرع' : 'From checkout to running the store'}
        description={ar ? 'اختار جزء من النظام وكبّر أي صورة عشان تشوف التفاصيل.' : 'Pick an area and open any screenshot for a closer look.'} />

      <div className="pp-tabs" role="tablist" aria-label={ar ? 'أجزاء النظام' : 'Product areas'} onKeyDown={onKeyDown}>
        {tour.map(({ id, tab, icon }, index) => {
          const Icon = icon;
          return (
            <button key={id} ref={element => { tabRefs.current[index] = element; }} id={baseId + id}
              type="button" role="tab" aria-selected={index === active} aria-controls={baseId + id + '-panel'}
              tabIndex={index === active ? 0 : -1} onClick={() => setActive(index)}>
              <Icon size={19} aria-hidden />{tab[lang]}
            </button>
          );
        })}
      </div>

      {tour.map((item, index) => (
        <div key={item.id} className="pp-tour" role="tabpanel" id={baseId + item.id + '-panel'}
          aria-labelledby={baseId + item.id} hidden={index !== active}>
          {index === active && (
            <>
              <div className="pp-tour-copy">
                <h3>{item.title[lang]}</h3>
                <p>{item.pitch[lang]}</p>
                <ul>{item.points.map(point => <li key={point.en}><Check size={18} aria-hidden />{point[lang]}</li>)}</ul>
                {item.extra && <button type="button" className="pp-text-link" aria-haspopup="dialog"
                  onClick={() => onPreview({ name: item.extra, label: ar ? 'شاشة توقّع الزحمة' : 'Rush-hour forecast screen' })}>
                  {ar ? 'شوف شاشة توقّع الزحمة' : 'Open the rush-hour forecast'}<Maximize2 size={15} aria-hidden />
                </button>}
              </div>
              <div className={'pp-tour-media' + (item.phone ? ' pp-tour-media--pair' : '')}>
                <ScreenshotButton name={item.image} label={(ar ? 'كبّر شاشة ' : 'Enlarge ') + item.tab[lang]}
                  title={(ar ? 'شاشة ' : '') + item.tab[lang] + (ar ? '' : ' screen')}
                  sizes="(max-width: 760px) 90vw, (max-width: 1120px) 50vw, 640px" onPreview={onPreview} />
                {item.phone && <ScreenshotButton name={item.phone}
                  label={ar ? 'كبّر شاشة الموبايل' : 'Enlarge the mobile screen'}
                  title={(ar ? 'شاشة الموبايل · ' : 'Mobile screen · ') + item.tab[lang]}
                  sizes="(max-width: 760px) 24vw, 165px" onPreview={onPreview} />}
              </div>
            </>
          )}
        </div>
      ))}
    </section>
  );
}

function OrderJourney({ lang, onPreview }) {
  const ar = lang === 'ar';
  return (
    <section id="orders" className="pp-tint" aria-labelledby="pp-journey-heading">
      <div className="pp-shell pp-section">
        <SectionIntro id="pp-journey-heading" icon={Truck} label={ar ? 'رحلة الطلب' : 'Order journey'}
          title={ar ? 'من أول الطلب لحد باب الزبون' : 'From the first tap to the doorstep'}
          description={ar ? 'كل طرف عنده شاشة للخطوة اللي عليه، والطلب بيتحدّث بينهم.' : 'Each person has a screen for their part of the same order.'} />
        <ol className="pp-journey">
          {journey.map(({ image, icon, label, detail }, index) => {
            const Icon = icon;
            return (
              <li key={image}>
                <ScreenshotButton className="pp-journey-preview" name={image} label={(ar ? 'كبّر شاشة خطوة ' : 'Enlarge screen for step ') + (index + 1) + ' · ' + label[lang]}
                  title={(index + 1) + ' · ' + label[lang]} sizes="(max-width: 700px) 43vw, (max-width: 1200px) 22vw, 280px" onPreview={onPreview} />
                <div className="pp-journey-marker"><span>{index + 1}</span><Icon size={18} aria-hidden /></div>
                <h3>{label[lang]}</h3>
                <p>{detail[lang]}</p>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}

function readAmount(value) {
  const digits = '٠١٢٣٤٥٦٧٨٩۰۱۲۳۴۵۶۷۸۹';
  const normalized = value.trim().replace(/[٠-٩۰-۹]/g, digit => String(digits.indexOf(digit) % 10))
    .replace(/٫/g, '.').replace(/٬/g, ',');
  if (!/^(?:(?:\d+|\d{1,3}(?:,\d{3})+)(?:\.\d*)?|\.\d+)$/.test(normalized)) return NaN;
  return Number(normalized.replace(/,/g, ''));
}

function CommissionSection({ lang, contactUrl }) {
  const ar = lang === 'ar';
  const [sales, setSales] = useState('100,000');
  const [rate, setRate] = useState('20');
  const salesId = useId();
  const rateId = useId();
  const amount = readAmount(sales);
  const percentage = readAmount(rate);
  const invalidSales = !Number.isFinite(amount) || amount > Number.MAX_SAFE_INTEGER / 12;
  const invalidRate = !Number.isFinite(percentage) || percentage > 100;
  const monthly = amount * (percentage / 100);
  const currency = ar ? 'ج.م' : 'EGP';
  const results = [
    [ar ? 'العمولة الشهرية' : 'Monthly commission', monthly],
    [ar ? 'العمولة السنوية' : 'Annual commission', monthly * 12],
  ];

  return (
    <section id="commission" className="pp-shell pp-section" aria-labelledby="pp-commission-heading">
      <SectionIntro id="pp-commission-heading" icon={BadgePercent} label={ar ? 'حاسبة العمولة' : 'Commission calculator'}
        title={ar ? 'العمولة بتكلّف محلك كام؟' : 'What does commission cost your store?'}
        description={ar ? 'شوف تكلفة الطلبات عبر التطبيقات بأرقام محلك، وقارنها بفكرة البيع المباشر.' : 'Use your own numbers to understand what you currently pay for app orders.'} />

      <div className="pp-commission">
        <div className="pp-calc">
          <h3>{ar ? 'احسبها على مبيعاتك' : 'Enter your sales numbers'}</h3>
          <div className="pp-fields">
            <div>
              <label htmlFor={salesId}>{ar ? 'مبيعات التطبيقات شهريًا' : 'Monthly app sales'}<span className="sr-only">{ar ? ' بالجنيه المصري' : ' in Egyptian pounds'}</span></label>
              <div className="pp-input"><input id={salesId} type="text" inputMode="decimal" dir="ltr" value={sales}
                autoComplete="off" aria-invalid={invalidSales} aria-describedby={invalidSales ? salesId + '-hint' : undefined}
                onChange={event => setSales(event.target.value)} /><span>{currency}</span></div>
              {invalidSales && <p id={salesId + '-hint'} className="pp-field-hint">{ar ? 'اكتب مبلغ مبيعات صالح.' : 'Enter a valid sales amount.'}</p>}
            </div>
            <div>
              <label htmlFor={rateId}>{ar ? 'عمولة التطبيق' : 'App commission rate'}<span className="sr-only">{ar ? ' بالنسبة المئوية' : ' as a percentage'}</span></label>
              <div className="pp-input"><input id={rateId} type="text" inputMode="decimal" dir="ltr" value={rate}
                autoComplete="off" aria-invalid={invalidRate} aria-describedby={invalidRate ? rateId + '-hint' : undefined}
                onChange={event => setRate(event.target.value)} /><span>%</span></div>
              {invalidRate && <p id={rateId + '-hint'} className="pp-field-hint">{ar ? 'اكتب نسبة بين 0 و100.' : 'Enter a rate from 0 to 100.'}</p>}
            </div>
          </div>
          <output className="pp-results" htmlFor={salesId + ' ' + rateId} aria-live="polite">
            {results.map(([label, value]) => (
              <span key={label}>
                <span>{label}</span>
                <strong>{invalidSales || invalidRate ? '—' : <><bdi>{amountFormatter.format(value)}</bdi> <small>{currency}</small></>}</strong>
              </span>
            ))}
          </output>
          <p className="pp-calc-note">{ar
            ? 'النتيجة تقدير لعمولة تطبيقات التوصيل بناءً على الأرقام اللي دخلتها. اشتراك YANSY POS بيتحدد حسب عدد الفروع والكاشيرات.'
            : 'This estimates delivery-app commissions from your inputs. YANSY POS subscription pricing is based on your branches and tills.'}</p>
        </div>

        <div className="pp-compare">
          <table>
            <caption>{ar ? 'الفرق بين قنوات البيع' : 'How the sales channels compare'}</caption>
            <colgroup><col /><col /><col /></colgroup>
            <thead>
              <tr>
                <th scope="col">{ar ? 'البند' : 'Category'}</th>
                <th scope="col">{ar ? 'تطبيقات التوصيل' : 'Delivery apps'}</th>
                <th scope="col"><bdi>YANSY POS</bdi></th>
              </tr>
            </thead>
            <tbody>
              {comparison.map(line => (
                <tr key={line.row.en}>
                  <th scope="row">{line.row[lang]}</th>
                  <td data-label={ar ? 'تطبيقات التوصيل' : 'Delivery apps'}>{line.apps[lang]}</td>
                  <td data-label="YANSY POS">{line.pos[lang]}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <WhatsAppLink href={contactUrl} source="pos_calculator" quiet>
            {ar ? 'اسأل عن اشتراك محلك' : 'Ask about pricing for your store'}
          </WhatsAppLink>
        </div>
      </div>
    </section>
  );
}

export default function RetailPosPage() {
  const { language, dir, isRTL: ar } = useLanguage();
  const { hash } = useLocation();
  const [preview, setPreview] = useState(null);
  const contactUrl = academyWhatsApp(ar
    ? 'أهلًا يانسي، عندي محل وعايز أشوف عرض توضيحي لـ YANSY POS وأعرف الاشتراك المناسب لمحلي.'
    : 'Hi YANSY, I run a store and would like a YANSY POS demo and pricing for my store.');
  const partnerUrl = academyWhatsApp(ar
    ? 'أهلًا يانسي، عندي محل وعايز أعرف تفاصيل عرض الشركاء الأوائل لـ YANSY POS.'
    : 'Hi YANSY, I run a store and would like to learn about the YANSY POS founding-partner offer.');

  useSEO({
    title: ar ? 'YANSY POS | كاشير ومتجر أونلاين ومساعد ذكي' : 'YANSY POS | Point of sale, online store and AI assistants',
    description: ar
      ? 'كاشير بيشتغل من غير نت ومتجر أونلاين باسم محلك من غير عمولة. اسأل عن مبيعاتك بالمساعد الذكي وسهّل التسوق على زباينك.'
      : 'An offline-ready till and a commission-free storefront. Ask about your sales with AI and help customers shop with a built-in assistant.',
    canonical: pageUrl,
    ogLocale: ar ? 'ar_EG' : 'en_US',
    ogImage: new URL(posScreenshotUrl('cashier'), pageUrl).href,
  });

  // The route is lazy, so an initial deep link can arrive before its target mounts.
  useEffect(() => {
    if (!hash) return undefined;
    const frame = requestAnimationFrame(() => document.getElementById(hash.slice(1))?.scrollIntoView({ block: 'start', behavior: 'instant' }));
    return () => cancelAnimationFrame(frame);
  }, [hash]);

  return (
    <div className="pp-page" dir={dir} lang={language}>
      <a className="pp-skip" href="#pos-content">{ar ? 'تخطّى إلى المحتوى' : 'Skip to content'}</a>
      <Header startProjectLabel={demoLabel[language]} startProjectEvent="pos_demo"
        onStartProject={() => window.open(contactUrl, '_blank', 'noopener')} />
      <main id="pos-content" tabIndex={-1}>
        <div className="pp-hero-band">
          <section className="pp-shell pp-hero" aria-labelledby="pp-title">
            <div className="pp-hero-copy">
              <p className="pp-kicker"><Store size={19} aria-hidden /><bdi>YANSY POS</bdi><span>{ar ? 'للمحلات والسوبر ماركت' : 'For shops and supermarkets'}</span></p>
              <h1 id="pp-title">{ar ? 'بيع في الفرع' : 'Sell in-store.'}<span>{ar ? 'وكَمّل أونلاين.' : 'Keep selling online.'}</span></h1>
              <p className="pp-lede">{ar
                ? 'كاشير يشتغل من غير نت، ومتجر باسم محلك من غير عمولة على الطلبات. والمساعد الذكي يجاوبك عن مبيعاتك ويساعد الزبون يجهّز سلته.'
                : 'An offline-ready till, a commission-free storefront in your name, and AI that answers questions about your sales and helps customers build a basket.'}</p>
              <div className="pp-actions">
                <WhatsAppLink href={contactUrl} source="pos_hero">{demoLabel[language]}</WhatsAppLink>
                <a href="#ai" className="pp-button pp-button--quiet">{ar ? 'شوف المساعد الذكي' : 'See AI in action'}<ArrowDownRight size={17} aria-hidden /></a>
              </div>
            </div>
            <figure className="pp-hero-visual">
              <PosProductVisual priority
                alt={ar ? 'شاشة الكاشير في النظام التجريبي وفيها فاتورة مفتوحة' : 'An open sale in the demo till'}
                phoneAlt={ar ? 'الصفحة الرئيسية للمتجر التجريبي على الموبايل' : 'The demo storefront homepage on mobile'} />
              <figcaption>
                <span><Monitor size={15} aria-hidden />{ar ? 'كاشير المحل' : 'In-store till'}</span>
                <span><Smartphone size={15} aria-hidden />{ar ? 'واجهة المتجر' : 'Online storefront'}</span>
                <span className="pp-capture-note">{ar ? 'يانسي ريتيل · متجر تجريبي' : 'YANSY Retail · Arabic demo store'}</span>
              </figcaption>
            </figure>
          </section>
          <ul className="pp-shell pp-benefits">
            {benefits.map(({ icon, label, detail }) => {
              const Icon = icon;
              return (
                <li key={label.en}>
                  <span className="pp-icon"><Icon size={21} aria-hidden /></span>
                  <div><strong>{label[language]}</strong><p>{detail[language]}</p></div>
                </li>
              );
            })}
          </ul>
        </div>

        <nav className="pp-section-nav" aria-label={ar ? 'أقسام صفحة نقاط البيع' : 'On this page'}>
          <div className="pp-shell">
            {sections.map(({ id, label }) => <a key={id} href={'#' + id}>{label[language]}</a>)}
          </div>
        </nav>

        <AssistantShowcase lang={language} onPreview={setPreview} />
        <ProductTour lang={language} onPreview={setPreview} />
        <OrderJourney lang={language} onPreview={setPreview} />
        <CommissionSection lang={language} contactUrl={contactUrl} />

        <section className="pp-tint" aria-labelledby="pp-trust-heading">
          <div className="pp-shell pp-section pp-trust">
            <SectionIntro id="pp-trust-heading" icon={ShieldCheck} label={ar ? 'البيانات والصلاحيات' : 'Data and access'}
              title={ar ? 'بيانات محلك تحت إيدك' : 'Stay in control of your store data'}
              description={ar ? 'من فريق يانسي تك، بنطوّر أنظمة ومنصات رقمية من 2020.' : 'Built by YANSY Tech, developing digital systems since 2020.'} />
            <ul>
              {[...trust, {
                icon: FileSpreadsheet,
                title: t('استورد أصنافك من Excel', 'Bring your products from Excel'),
                text: t('راجع الأصناف قبل الحفظ. الأصناف الموجودة بتتحدّث من غير تكرار.', 'Preview products before saving. Existing items update without duplicates.'),
              }].map(({ icon, title, text }) => {
                const Icon = icon;
                return (
                  <li key={title.en}>
                    <span className="pp-icon"><Icon size={21} aria-hidden /></span>
                    <div><h3>{title[language]}</h3><p>{text[language]}</p></div>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>

        <section id="partners" className="pp-shell pp-section pp-partners" aria-labelledby="pp-partners-heading">
          <div className="pp-offer">
            <div>
              <p className="pp-kicker"><Store size={17} aria-hidden />{ar ? 'عرض الشركاء الأوائل' : 'Founding-partner offer'}</p>
              <h2 id="pp-partners-heading">{ar ? 'أول 4 شهور مجانًا' : 'Your first 4 months are free'}</h2>
              <p>{ar
                ? 'العرض لأول 3 محلات على النظام بالكامل. هنركّب النظام معاك ونسمع ملاحظاتك عشان نطوّره.'
                : 'The first three stores get the full system. We’ll help you set it up and use your feedback to improve the product.'}</p>
              <div className="pp-actions">
                <WhatsAppLink href={partnerUrl} source="pos_partners">{ar ? 'اسأل عن عرض الشركاء' : 'Ask about the partner offer'}</WhatsAppLink>
                <a className="pp-phone-link" href={'tel:+' + whatsappNumber}><Phone size={16} aria-hidden /><bdi>{phone}</bdi></a>
              </div>
            </div>
            <ul>{partnerPerks.map(perk => <li key={perk.en}><Check size={18} aria-hidden />{perk[language]}</li>)}</ul>
          </div>
        </section>

        <section id="faqs" className="pp-shell pp-section pp-faq" aria-labelledby="pp-faq-heading">
          <div>
            <h2 id="pp-faq-heading">{ar ? 'أسئلة أصحاب المحلات' : 'Questions store owners ask'}</h2>
            <a className="pp-text-link" href={contactUrl} target="_blank" rel="noopener noreferrer"
              onClick={() => trackAcademyContact('pos_faq')}>
              {ar ? 'عندك سؤال تاني؟ كلّمنا' : 'Have another question? Get in touch'}<ArrowRight size={16} aria-hidden />
            </a>
          </div>
          <div>{faqs.map(faq => <details key={faq.q.en}>
            <summary>{faq.q[language]}<ChevronDown size={19} aria-hidden /></summary>
            <p>{faq.a[language]}</p>
          </details>)}</div>
        </section>
      </main>
      <Footer />
      <ScreenshotDialog preview={preview} onClose={() => setPreview(null)} ar={ar} />
    </div>
  );
}
