import { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { useTranslation } from 'react-i18next';
import { useLanguage } from '../contexts/LanguageContext';
import { ArrowUpRight, Menu, X, MessageCircle } from 'lucide-react';
import LanguageSelector from './LanguageSelector';
import MobileLangToggle from './MobileLangToggle';
import { trackCTAClick } from '../utils/analytics';

const Header = ({ onStartProject, onMenuOpenChange, startProjectLabel, startProjectEvent = 'start_project_cta' }) => {
  const { isAuthenticated, user } = useSelector(s => s.auth);
  const { t }    = useTranslation();
  const { isRTL } = useLanguage();
  const location = useLocation();

  const projectLabel = startProjectLabel ?? t('landing.hero.cta', 'Start a Project');

  const [scrolled,       setScrolled]       = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mounted,        setMounted]        = useState(false);
  const menuRef     = useRef(null);
  const firstFocRef = useRef(null);

  useEffect(() => { onMenuOpenChange?.(mobileMenuOpen); }, [mobileMenuOpen, onMenuOpenChange]);

  const whatsappUrl = `https://wa.me/201090385390?text=${encodeURIComponent(
    t('landing.whatsapp.message', 'Hello, I need help with YANSY')
  )}`;

  useEffect(() => {
    const id = setTimeout(() => setMounted(true), 60);
    return () => clearTimeout(id);
  }, []);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handler, { passive: true });
    return () => window.removeEventListener('scroll', handler);
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return undefined;
    const y = window.scrollY;
    const bodyStyle = document.body.style;
    const previous = { overflow: bodyStyle.overflow, position: bodyStyle.position, top: bodyStyle.top, width: bodyStyle.width };
    Object.assign(bodyStyle, { overflow: 'hidden', position: 'fixed', top: `-${y}px`, width: '100%' });
    const focusTimer = setTimeout(() => firstFocRef.current?.focus({ preventScroll: true }), 80);
    return () => {
      clearTimeout(focusTimer);
      Object.assign(bodyStyle, previous);
      window.scrollTo({ top: y, behavior: 'instant' });
    };
  }, [mobileMenuOpen]);

  useEffect(() => {
    const fn = e => { if (e.key === 'Escape') setMobileMenuOpen(false); };
    window.addEventListener('keydown', fn);
    return () => window.removeEventListener('keydown', fn);
  }, []);

  useEffect(() => {
    const frame = requestAnimationFrame(() => setMobileMenuOpen(false));
    return () => cancelAnimationFrame(frame);
  }, [location.pathname]);

  const NAV = [
    { labelKey: 'landing.nav.portfolio',  def: isRTL ? 'أعمالنا' : 'Portfolio',   href: '/portfolio' },
    { labelKey: 'landing.nav.industries', def: isRTL ? 'القطاعات' : 'Industries', href: '/industries' },
    { labelKey: 'landing.nav.pos',        def: isRTL ? 'نقاط البيع' : 'POS',     href: '/pos' },
    { labelKey: 'landing.nav.blog',       def: isRTL ? 'المدونة' : 'Blog',        href: '/blog' },
    { labelKey: 'landing.nav.contact',    def: isRTL ? 'تواصل'   : 'Contact',     href: '/contact' },
  ];

  return (
    <>
      <style>{`
        .ynav-link {
          position: relative;
          font-size: 13px;
          font-weight: 500;
          color: rgb(var(--text-secondary));
          text-decoration: none;
          background: none;
          border: none;
          cursor: pointer;
          padding: 5px 0;
          transition: color 0.18s ease;
          white-space: nowrap;
          letter-spacing: -0.005em;
        }
        .ynav-link::after {
          content: '';
          position: absolute;
          bottom: 0;
          inset-inline-start: 0;
          inset-inline-end: 0;
          height: 1.5px;
          background: rgb(var(--text-primary));
          transform: scaleX(0);
          transform-origin: ${isRTL ? 'right' : 'left'};
          transition: transform 0.22s cubic-bezier(0.4, 0, 0.2, 1);
          border-radius: 1px;
        }
        .ynav-link:hover { color: rgb(var(--text-primary)); }
        .ynav-link:hover::after, .ynav-link[aria-current="page"]::after { transform: scaleX(1); }

        .desk-nav, .desk-right { display: none; }
        .mob-cluster { display: flex; }
        @media (max-width: 767px) {
          .public-header { --public-header-height: 64px; --public-logo-height: 56px; }
          .public-header .mob-cluster { gap: 4px !important; }
        }
        @media (min-width: 1024px) {
          .desk-nav   { display: flex; }
          .desk-right { display: flex; }
          .mob-cluster { display: none; }
        }
        @media (prefers-reduced-motion: reduce) {
          .ynav-link::after { transition: none; }
        }
      `}</style>

      <header
        className="public-header"
        role="banner"
        style={{
          position:     'fixed',
          top:          0,
          left:         0,
          right:        0,
          zIndex:       1000,
          height:       'var(--public-header-height, 68px)',
          background:   'rgb(var(--bg))',
          borderBottom: scrolled ? '1px solid rgb(var(--border))' : '1px solid transparent',
          boxShadow:    scrolled ? '0 1px 16px rgba(0,0,0,0.05)' : 'none',
          transition:   'border-color 0.25s ease, box-shadow 0.25s ease, opacity 0.45s ease',
          opacity:      mounted ? 1 : 0,
        }}
      >
        <div style={{
          maxWidth:       '1280px',
          margin:         '0 auto',
          paddingInline:  'clamp(20px, 4vw, 48px)',
          height:         '100%',
          display:        'flex',
          alignItems:     'center',
          justifyContent: 'space-between',
          gap:            '16px',
        }}>

          {/* Logo */}
          <Link
            to="/"
            aria-label={t('landing.nav.homeLink', 'YANSY — Home')}
            style={{ display: 'flex', alignItems: 'center', textDecoration: 'none', flexShrink: 0, zIndex: 10 }}
          >
            <img
              src="/assets/image/logo/logo-2.png"
              alt="YANSY"
              width={90}
              height={60}
              className="site-logo"
              style={{ height: 'var(--public-logo-height, 60px)', width: 'auto', objectFit: 'contain' }}
            />
          </Link>

          {/* Desktop nav */}
          <nav
            className="desk-nav"
            role="navigation"
            aria-label={t('landing.nav.mainNavLabel', 'Main navigation')}
            style={{ alignItems: 'center', gap: 'clamp(16px, 2.5vw, 36px)' }}
          >
            {NAV.map(item => (
              <Link key={item.href} to={item.href} className="ynav-link"
                aria-current={location.pathname === item.href ? 'page' : undefined}>
                {t(item.labelKey, item.def)}
              </Link>
            ))}
          </nav>

          {/* Desktop right */}
          <div className="desk-right" style={{ alignItems: 'center', gap: '8px', flexShrink: 0 }}>
            <LanguageSelector />
            <div style={{ width: '1px', height: '16px', background: 'rgb(var(--border))', margin: '0 4px' }} aria-hidden />

            {isAuthenticated ? (
              <Link
                to="/app/dashboard"
                className="btn-primary"
                style={{ fontSize: '12.5px', padding: '8px 18px', textDecoration: 'none' }}
              >
                {t('common.goToApp', 'Go to App')}
                <ArrowUpRight style={{ width: 13, height: 13 }} aria-hidden />
              </Link>
            ) : (
              <>
                <Link
                  to="/login"
                  style={{
                    fontSize: '13px', fontWeight: 500, color: 'rgb(var(--text-secondary))',
                    textDecoration: 'none', padding: '4px 12px',
                    transition: 'color 0.18s',
                  }}
                  onMouseEnter={e => e.currentTarget.style.color = 'rgb(var(--text-primary))'}
                  onMouseLeave={e => e.currentTarget.style.color = 'rgb(var(--text-secondary))'}
                >
                  {t('common.login', 'Sign in')}
                </Link>
                <button
                  onClick={() => {
                    trackCTAClick(startProjectEvent, 'header');
                    onStartProject?.();
                  }}
                  className="btn-primary"
                  style={{ fontSize: '12.5px', padding: '9px 20px' }}
                >
                  {projectLabel}
                </button>
              </>
            )}
          </div>

          {/* Mobile cluster — logo (above) on one side, a compact language
              control + hamburger on the other. The old layout also crammed
              a full "Start a Project"/"App" pill in here, which combined
              with the language control and menu button routinely
              overlapped/truncated at 320–375px; that CTA now lives as the
              first, most prominent action inside the drawer instead. */}
          <div className="mob-cluster" style={{ alignItems: 'center', gap: '8px' }}>
            <MobileLangToggle style={{ minHeight: 44, height: 44, background: 'transparent', borderColor: 'transparent' }} />
            <button
              onClick={() => setMobileMenuOpen(p => !p)}
              aria-label={mobileMenuOpen ? t('landing.nav.closeMenu', 'Close menu') : t('landing.nav.openMenu', 'Open menu')}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-menu"
              style={{
                width: 44, height: 44, minHeight: 44, display: 'flex', alignItems: 'center', justifyContent: 'center',
                background: 'none', border: '1px solid transparent', borderRadius: '10px',
                cursor: 'pointer', color: 'rgb(var(--text-secondary))', flexShrink: 0,
                transition: 'background 0.18s, border-color 0.18s',
              }}
              onMouseEnter={e => { e.currentTarget.style.background = 'rgb(var(--bg-surface))'; e.currentTarget.style.borderColor = 'rgb(var(--border-strong))'; }}
              onMouseLeave={e => { e.currentTarget.style.background = 'none'; e.currentTarget.style.borderColor = 'rgb(var(--border))'; }}
            >
              {mobileMenuOpen
                ? <X style={{ width: 15, height: 15 }} aria-hidden />
                : <Menu style={{ width: 20, height: 20 }} aria-hidden />
              }
            </button>
          </div>

        </div>
      </header>

      {/* Mobile menu */}
      {mobileMenuOpen && (
        <div
          id="mobile-menu"
          ref={menuRef}
          role="dialog"
          aria-modal="true"
          aria-label={t('landing.nav.menuDialogLabel', 'Navigation menu')}
          style={{
            position: 'fixed', inset: 0, zIndex: 999,
            background: 'rgb(var(--bg))',
            paddingTop: '68px',
            display: 'flex', flexDirection: 'column',
            overflowY: 'auto',
          }}
        >
          <div style={{ padding: '28px 24px 48px', display: 'flex', flexDirection: 'column', flex: 1 }}>

            {/* Prominent primary CTA — first thing a guest sees. The header's
                mobile cluster no longer has room for a full "Start a
                Project" pill alongside the language control + hamburger
                without overlapping/truncating at 320–375px, so it moves
                here as the drawer's first, most prominent action instead. */}
            {!isAuthenticated && (
              <button
                ref={firstFocRef}
                onClick={() => {
                  trackCTAClick(startProjectEvent, 'mobile_drawer');
                  setMobileMenuOpen(false);
                  onStartProject?.();
                }}
                style={{
                  display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10,
                  width: '100%', padding: '18px 20px', marginBottom: '28px',
                  borderRadius: '14px', border: 'none', cursor: 'pointer', fontFamily: 'inherit',
                  background: 'rgb(var(--surface-strong))', color: 'rgb(var(--on-strong))',
                }}
              >
                <span style={{ fontSize: '1.05rem', fontWeight: 700, letterSpacing: '-0.01em' }}>
                  {projectLabel}
                </span>
                <ArrowUpRight style={{ width: 20, height: 20, flexShrink: 0 }} aria-hidden />
              </button>
            )}

            {/* Nav items */}
            <nav aria-label={t('landing.nav.mobileNavLabel', 'Mobile navigation')} style={{ marginBottom: '36px' }}>
              {NAV.map((item, i) => {
                const styles = {
                  display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                  padding: '18px 0', borderBottom: '1px solid rgb(var(--border-light))',
                  color: 'rgb(var(--text-primary))', textDecoration: 'none', background: 'none',
                  border: 'none', width: '100%', cursor: 'pointer',
                  fontSize: 'clamp(1.25rem, 5vw, 1.625rem)', fontWeight: 700,
                  letterSpacing: '-0.025em', textAlign: isRTL ? 'right' : 'left',
                };
                return (
                  <Link
                    key={item.href}
                    ref={i === 0 && isAuthenticated ? firstFocRef : null}
                    to={item.href}
                    aria-current={location.pathname === item.href ? 'page' : undefined}
                    onClick={() => setMobileMenuOpen(false)}
                    style={{ ...styles }}
                  >
                    <span>{t(item.labelKey, item.def)}</span>
                    <ArrowUpRight style={{ width: 18, height: 18, color: 'rgb(var(--text-tertiary))', flexShrink: 0 }} aria-hidden />
                  </Link>
                );
              })}
            </nav>

            {/* Utilities */}
            <div style={{ display: 'flex', gap: '10px', marginBottom: '28px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '12px', flex: 1, border: '1px solid rgb(var(--border))', borderRadius: '10px' }}>
                <span style={{ fontSize: 10.5, fontWeight: 700, color: 'rgb(var(--text-secondary))', letterSpacing: '0.07em', textTransform: 'uppercase' }}>
                  {isRTL ? 'اللغة' : 'Lang'}
                </span>
                <LanguageSelector />
              </div>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileMenuOpen(false)}
                aria-label={t('landing.nav.whatsappLabel', 'WhatsApp')}
                style={{
                  display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px',
                  padding: '12px 16px', textDecoration: 'none', flexShrink: 0,
                  /* #16a34a on this ~rgba(34,197,94,0.05)-over-white tint computes to
                     ~4.6:1 — passes AA at this 11px/700 size, unlike a solid #25D366 fill
                     with white text (~1.98:1, fails). Kept as the one WhatsApp-brand
                     accent that's actually safe at small text sizes. */
                  border: '1px solid rgba(34,197,94,0.25)', borderRadius: '10px',
                  background: 'rgba(34,197,94,0.05)', color: '#16a34a',
                }}
              >
                <MessageCircle style={{ width: 15, height: 15 }} aria-hidden />
                <span style={{ fontSize: 11, fontWeight: 700 }}>{t('landing.nav.whatsappLabel', 'WhatsApp')}</span>
              </a>
            </div>

            {/* Auth CTAs */}
            <div style={{ marginTop: 'auto', display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {isAuthenticated ? (
                <>
                  {user?.role === 'ADMIN' && (
                    <Link
                      to="/app/admin"
                      onClick={() => setMobileMenuOpen(false)}
                      style={{
                        display: 'block', textAlign: 'center', padding: '14px',
                        fontSize: '13px', fontWeight: 500, color: 'rgb(var(--text-secondary))',
                        border: '1px solid rgb(var(--border))', borderRadius: '10px', textDecoration: 'none',
                      }}
                    >
                      {t('common.admin', 'Admin Panel')}
                    </Link>
                  )}
                  <Link
                    to="/app/dashboard"
                    onClick={() => setMobileMenuOpen(false)}
                    style={{
                      display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px',
                      padding: '16px', fontSize: '14px', fontWeight: 700,
                      color: 'rgb(var(--on-strong))', background: 'rgb(var(--surface-strong))', borderRadius: '10px',
                      textDecoration: 'none',
                    }}
                  >
                    {t('common.goToApp', 'Go to App')}
                    <ArrowUpRight style={{ width: 15, height: 15 }} aria-hidden />
                  </Link>
                </>
              ) : (
                <>
                  <Link
                    to="/login"
                    onClick={() => setMobileMenuOpen(false)}
                    style={{
                      display: 'block', textAlign: 'center', padding: '14px',
                      fontSize: '14px', fontWeight: 500, color: 'rgb(var(--text-secondary))',
                      border: '1px solid rgb(var(--border))', borderRadius: '10px', textDecoration: 'none',
                      transition: 'border-color 0.18s',
                    }}
                    onMouseEnter={e => e.currentTarget.style.borderColor = 'rgb(var(--text-primary))'}
                    onMouseLeave={e => e.currentTarget.style.borderColor = 'rgb(var(--border))'}
                  >
                    {t('common.login', 'Sign In')}
                  </Link>
                  {/* "Start a Project" already sits as the prominent first
                      action at the top of this drawer — no need to repeat it
                      here too. */}
                </>
              )}
            </div>

            {/* Footer note */}
            <div style={{
              marginTop: '36px', paddingTop: '20px', borderTop: '1px solid rgb(var(--border-light))',
              display: 'flex', alignItems: 'center', justifyContent: 'space-between',
            }}>
              <p style={{ fontSize: '11.5px', color: 'rgb(var(--text-secondary))', margin: 0 }}>© {new Date().getFullYear()} YANSY Tech</p>
              <div style={{ display: 'flex', gap: '4px' }} aria-hidden>
                {[1, 0.5, 0.25].map((o, i) => (
                  <div key={i} style={{ width: 4, height: 4, borderRadius: '50%', background: 'rgb(var(--accent))', opacity: o }} />
                ))}
              </div>
            </div>

          </div>
        </div>
      )}
    </>
  );
};

export default Header;
