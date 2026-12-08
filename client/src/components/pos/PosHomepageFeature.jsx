import { ArrowRight, ScanLine } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../../contexts/LanguageContext';
import { PosProductVisual } from './PosProductVisual';
import './posHomepageFeature.css';

export default function PosHomepageFeature() {
  const { isRTL, dir } = useLanguage();

  return (
    <section className="pos-home" dir={dir} aria-labelledby="pos-home-title">
      <div className="pos-home-feature">
        <div className="pos-home-copy">
          <p className="pos-home-kicker"><ScanLine size={18} aria-hidden /><bdi>YANSY POS</bdi></p>
          <h2 id="pos-home-title">{isRTL ? 'كاشير ومتجر أونلاين لمحلك' : 'A till and an online store for your shop'}</h2>
          <p>{isRTL
            ? 'البيع في الفرع والأونلاين على مخزون واحد. اسأل عن مبيعات محلك بالمساعد الذكي، وخلي زباينك يجهّزوا سلتهم من متجرك.'
            : 'In-store and online sales share one inventory. Ask AI about your sales and help customers build a basket right in your store.'}</p>
          <Link to="/pos" className="pos-home-link">
            {isRTL ? 'اكتشف نظام نقاط البيع' : 'Explore YANSY POS'}<ArrowRight size={17} aria-hidden />
          </Link>
        </div>
        <PosProductVisual mobile="home-store"
          alt={isRTL ? 'فاتورة بيع في كاشير يانسي ريتيل' : 'A sale in the YANSY Retail till'}
          phoneAlt={isRTL ? 'واجهة متجر يانسي ريتيل التجريبي على الموبايل' : 'The YANSY Retail demo storefront on mobile'} />
      </div>
    </section>
  );
}
