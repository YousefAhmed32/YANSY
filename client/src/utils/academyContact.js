import { ACADEMY_GUIDE_DATA } from '../data/academyGuideData';
import { trackWhatsAppClick } from './ga4';
import { trackContact } from './metaPixel';

export function academyWhatsApp(message) {
  return 'https://wa.me/' + ACADEMY_GUIDE_DATA.metadata.whatsappNumber + '?text=' + encodeURIComponent(message);
}

export function trackAcademyContact(source) {
  trackWhatsAppClick(source);
  trackContact({ content_name: source });
}
