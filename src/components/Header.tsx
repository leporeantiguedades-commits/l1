import {useState} from 'react';
import {
  IMAGES,
  WHATSAPP_DISPLAY,
  buildWhatsAppUrl,
} from '../data/leporeData';

interface HeaderProps {
  activeSection: string;
  onNavigate: (sectionId: string) => void;
}

const NAV_ITEMS = [
  {id: 'inicio', label: 'Inicio'},
  {id: 'que-compramos', label: '¿Qué Compramos?'},
  {id: 'categorias', label: 'Categorías'},
  {id: 'cotizador', label: 'Tasación sin Cargo'},
  {id: 'donde-estamos', label: 'Dónde Estamos'},
  {id: 'contacto', label: 'Contacto'},
];

export function Header({activeSection, onNavigate}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [logoError, setLogoError] = useState(false);

  const handleNavClick = (id: string) => {
    setMobileMenuOpen(false);
    onNavigate(id);
  };

  return (
    <header className="fixed top-0 left-0 right-0 w-full z-50 shadow-[0_1px_8px_rgba(0,0,0,0.06)]">
      {/* Top Utility Bar (Desktop & Tablet) */}
      <div className="hidden sm:block bg-navy-deep text-surface-ivory py-2 px-5 md:px-16 text-[13px]">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3 overflow-hidden whitespace-nowrap">
            <button
              type="button"
              onClick={() => handleNavClick('donde-estamos')}
              className="flex items-center gap-1 text-antique-gold-light hover:underline cursor-pointer"
            >
              <span className="material-symbols-outlined text-[16px]">
                location_on
              </span>
              <span>Defensa 1082, San Telmo, Buenos Aires</span>
            </button>
            <span className="text-outline" aria-hidden="true">
              |
            </span>
            <span className="flex items-center gap-1">
              <span className="material-symbols-outlined text-[16px]">
                local_shipping
              </span>
              <span>Fletes y Peones Sin Cargo en CABA y GBA</span>
            </span>
            <span className="text-outline hidden lg:inline" aria-hidden="true">
              |
            </span>
            <span className="items-center gap-1 hidden lg:flex">
              <span className="material-symbols-outlined text-[16px]">
                payments
              </span>
              <span>Pago 100% Efectivo en el Acto</span>
            </span>
          </div>

          <a
            className="flex items-center gap-1.5 text-whatsapp-accent font-semibold text-sm hover:underline ml-auto whitespace-nowrap shrink-0"
            href={buildWhatsAppUrl(
              'Hola, quisiera realizar una consulta por tasación.'
            )}
            target="_blank"
            rel="noopener noreferrer"
          >
            <span className="material-symbols-outlined text-[16px]">chat</span>
            <span>{WHATSAPP_DISPLAY}</span>
          </a>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div className="bg-surface-ivory/95 backdrop-blur-md h-[72px] sm:h-20 lg:h-24 border-b border-border-brass-subtle/40">
        <div className="h-full max-w-7xl mx-auto px-5 md:px-16 flex items-center justify-between gap-6">
          {/* Brand Logo */}
          <a
            href="#inicio"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('inicio');
            }}
            className="flex items-center gap-3 shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary rounded-md"
          >
            {!logoError ? (
              <img
                src={IMAGES.logo}
                alt="Lepore Antigüedades y Obras de Arte"
                referrerPolicy="no-referrer"
                onError={() => setLogoError(true)}
                className="h-10 sm:h-12 w-auto object-contain"
              />
            ) : (
              <span className="font-serif text-xl sm:text-2xl font-bold tracking-tight text-navy-deep whitespace-nowrap">
                Lepore Antigüedades
              </span>
            )}
            <div className="hidden sm:flex flex-col">
              <span className="text-[11px] font-bold uppercase tracking-[0.12em] text-antique-gold-dark whitespace-nowrap">
                San Telmo · Buenos Aires
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav
            aria-label="Navegación principal"
            className="hidden xl:flex items-center gap-6"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  aria-current={isActive ? 'page' : undefined}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item.id);
                  }}
                  className={`text-[13px] whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary rounded px-1 py-0.5 ${
                    isActive
                      ? 'text-secondary font-semibold underline decoration-antique-gold-dark underline-offset-8'
                      : 'text-on-surface-variant hover:text-navy-deep font-medium'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          {/* Primary CTA + Mobile Toggle */}
          <div className="flex items-center gap-3 shrink-0">
            <a
              className="inline-flex items-center gap-2 bg-whatsapp-bright text-on-secondary px-3.5 sm:px-4 py-2 sm:py-2.5 rounded-lg shadow-sm hover:bg-whatsapp-deep transition-all text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy-deep"
              href={buildWhatsAppUrl(
                'Hola, quisiera cotizar antigüedades por WhatsApp.'
              )}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="material-symbols-outlined text-[18px] sm:text-[20px]">
                chat
              </span>
              <span className="hidden xs:inline sm:inline">
                Cotizar por WhatsApp
              </span>
              <span className="sm:hidden">WhatsApp</span>
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-label={mobileMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
              className="xl:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border border-border-brass-subtle bg-surface-container-lowest text-navy-deep hover:bg-surface-cream transition-colors"
            >
              <span className="material-symbols-outlined text-[22px]">
                {mobileMenuOpen ? 'close' : 'menu'}
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile & Tablet Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="xl:hidden bg-surface-ivory border-b border-border-brass-subtle shadow-lg px-5 py-5 space-y-3">
          <nav className="flex flex-col space-y-1">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item.id);
                  }}
                  className={`px-3 py-2.5 rounded-lg text-sm transition-colors ${
                    isActive
                      ? 'bg-secondary-container text-on-secondary-container font-semibold'
                      : 'text-navy-deep hover:bg-surface-cream font-medium'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>
          <div className="pt-3 border-t border-border-brass-subtle/70 flex flex-col gap-2 text-xs text-on-surface-variant">
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-[16px] text-antique-gold-dark">
                location_on
              </span>
              <span>Defensa 1082, San Telmo, Buenos Aires</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-[16px] text-antique-gold-dark">
                local_shipping
              </span>
              <span>Fletes y peones sin cargo en CABA y GBA</span>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
