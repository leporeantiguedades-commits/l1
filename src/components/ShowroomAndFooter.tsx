import {useState} from 'react';
import {
  CATEGORIES,
  CategoryItem,
  GOOGLE_MAPS_URL,
  IMAGES,
  LegalModalKey,
  WHATSAPP_DISPLAY,
  buildWhatsAppUrl,
} from '../data/leporeData';
import {ResilientImage} from './ResilientImage';

interface ShowroomAndFooterProps {
  onSelectCategory: (category: CategoryItem) => void;
  onOpenLegalModal: (key: LegalModalKey) => void;
}

export function ShowroomAndFooter({
  onSelectCategory,
  onOpenLegalModal,
}: ShowroomAndFooterProps) {
  const [footerLogoError, setFooterLogoError] = useState(false);

  const handleFooterCategory = (categoryId: string) => {
    const found = CATEGORIES.find((c) => c.id === categoryId);
    if (found) {
      onSelectCategory(found);
    }
  };

  return (
    <>
      {/* SAN TELMO LOCATION & HOUSE CLEARANCE CALLOUT */}
      <section
        id="donde-estamos"
        className="w-full bg-surface-ivory py-16 scroll-mt-32"
      >
        <div className="max-w-7xl mx-auto px-5 md:px-16 space-y-12">
          {/* House Clearance High-Impact Box */}
          <div className="rounded-3xl bg-gradient-to-r from-navy-deep via-navy-surface to-navy-deep text-surface-ivory p-8 md:p-12 shadow-xl relative overflow-hidden">
            <div className="relative z-10 max-w-3xl space-y-4">
              <span className="block text-[11px] font-bold uppercase tracking-[0.14em] text-antique-gold-light">
                Sucesiones · Casas Completas · Mudanzas
              </span>
              <h2 className="font-serif text-[32px] leading-[40px] md:text-[40px] md:leading-[48px] font-semibold text-surface-ivory [text-wrap:balance]">
                ¿Tiene que desocupar una propiedad o tasar una sucesión?
                Compramos casas completas.
              </h2>
              <p className="text-[15px] leading-[24px] text-on-primary-container">
                Evite remates y comisiones inmobiliarias excesivas. Nos
                encargamos del vaciamiento total o selectivo con máxima
                discreción, pagando el valor total al contado antes de mover
                cualquier pieza.
              </p>
              <div className="pt-4 flex flex-wrap gap-4">
                <a
                  className="px-6 py-3.5 rounded-xl bg-whatsapp-bright text-on-secondary font-semibold text-sm hover:bg-whatsapp-deep transition-all flex items-center gap-2 shadow-sm whitespace-nowrap"
                  href={buildWhatsAppUrl(
                    'Hola, necesito tasación para vaciamiento o sucesión completa.'
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span className="material-symbols-outlined text-[20px]">
                    chat
                  </span>
                  <span>Consultar por Sucesión o Casa Completa</span>
                </a>
                <a
                  className="px-6 py-3.5 rounded-xl bg-surface-ivory/10 hover:bg-surface-ivory/20 text-surface-ivory font-semibold text-sm transition-all flex items-center gap-2 whitespace-nowrap"
                  href="tel:+5491144905810"
                >
                  <span className="material-symbols-outlined text-[20px] text-antique-gold-light">
                    call
                  </span>
                  <span>Llamar al {WHATSAPP_DISPLAY}</span>
                </a>
              </div>
            </div>
          </div>

          {/* San Telmo Showroom & Map Info */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center pt-6">
            <div className="lg:col-span-6 space-y-6">
              <div className="space-y-2">
                <span className="block text-[11px] font-bold uppercase tracking-[0.14em] text-antique-gold-dark">
                  Nuestro Local en San Telmo
                </span>
                <h3 className="font-serif text-[32px] leading-[40px] md:text-[40px] md:leading-[48px] font-semibold text-navy-deep">
                  Defensa 1082, San Telmo
                </h3>
                <p className="text-[15px] leading-[24px] text-on-surface-variant">
                  En el corazón histórico de Buenos Aires, a metros de Plaza
                  Dorrego. Puede acercarnos sus piezas de vitrina, platería,
                  cuadros u objetos pequeños para tasación presencial de
                  nuestros especialistas.
                </p>
              </div>

              <div className="space-y-3 text-[13px] text-navy-deep">
                <div className="flex items-center gap-3 p-3.5 rounded-xl bg-surface-cream">
                  <span className="material-symbols-outlined text-antique-gold-dark shrink-0">
                    schedule
                  </span>
                  <span>
                    <strong>Horarios de Atención:</strong> Lunes a Sábados de
                    10:00 a 19:00 hs · Domingos de Feria de 10:00 a 18:00 hs
                  </span>
                </div>
                <div className="flex items-center gap-3 p-3.5 rounded-xl bg-surface-cream">
                  <span className="material-symbols-outlined text-antique-gold-dark shrink-0">
                    directions_car
                  </span>
                  <span>
                    <strong>Acceso Cómodo:</strong> Fácil estacionamiento en la
                    zona y guardia para carga y descarga directa.
                  </span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="w-full h-80 rounded-2xl shadow-lg relative overflow-hidden bg-surface-container-low border border-border-brass-subtle/50">
                <ResilientImage
                  src={IMAGES.sanTelmoShowroom}
                  alt="Defensa 1082, San Telmo, Buenos Aires — Galería Lepore Antigüedades"
                  fallbackIcon="location_city"
                  fallbackLabel="Defensa 1082 · San Telmo, Buenos Aires"
                  className="w-full h-full object-cover"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-navy-deep/20 pointer-events-none"
                />
                <div className="absolute bottom-4 left-4 right-4 bg-surface-ivory/95 backdrop-blur-md p-4 rounded-xl flex items-center justify-between gap-4 shadow-md">
                  <div>
                    <p className="font-serif text-sm text-navy-deep font-bold">
                      Lepore Antigüedades
                    </p>
                    <p className="text-[13px] text-on-surface-variant">
                      Defensa 1082, C1065 San Telmo, CABA
                    </p>
                  </div>
                  <a
                    className="px-3.5 py-2 rounded-lg bg-navy-deep text-surface-ivory font-semibold text-xs hover:bg-navy-surface transition-colors flex items-center gap-1.5 whitespace-nowrap shrink-0"
                    href={GOOGLE_MAPS_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <span>Cómo Llegar</span>
                    <span className="material-symbols-outlined text-[14px]">
                      open_in_new
                    </span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer id="contacto" className="w-full bg-surface-cream scroll-mt-32">
        <div className="max-w-7xl mx-auto px-5 md:px-16 pt-12 pb-7">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 pb-8 border-b border-border-brass-subtle/60">
            {/* Brand Column */}
            <div className="space-y-4">
              <div className="flex flex-col gap-2">
                {!footerLogoError ? (
                  <img
                    src={IMAGES.logo}
                    alt="Lepore Antigüedades"
                    referrerPolicy="no-referrer"
                    onError={() => setFooterLogoError(true)}
                    className="w-auto object-contain h-[72px] max-w-[260px] object-left"
                  />
                ) : (
                  <span className="font-serif text-2xl font-bold text-navy-deep">
                    Lepore Antigüedades
                  </span>
                )}
                <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-antique-gold-dark">
                  Casa de Antigüedades
                </span>
              </div>
              <p className="text-[13px] leading-[20px] text-on-surface-variant">
                Compramos antigüedades, obras de arte, platería y piezas
                históricas con máxima discreción, tasación profesional inmediata
                y pago al contado.
              </p>
              <div className="pt-1 flex items-center gap-2 text-navy-deep">
                <span className="material-symbols-outlined text-antique-gold-dark text-[20px]">
                  verified
                </span>
                <span className="text-sm font-semibold">
                  San Telmo, Buenos Aires
                </span>
              </div>
            </div>

            {/* Categories Links */}
            <div className="space-y-3">
              <h4 className="font-serif text-lg font-medium text-navy-deep">
                Categorías de Compra
              </h4>
              <ul className="space-y-2 text-[13px] text-on-surface-variant">
                <li>
                  <button
                    type="button"
                    onClick={() => handleFooterCategory('muebles')}
                    className="hover:text-secondary transition-colors text-left cursor-pointer"
                  >
                    Mobiliario Francés &amp; Art Deco
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => handleFooterCategory('plateria')}
                    className="hover:text-secondary transition-colors text-left cursor-pointer"
                  >
                    Platería Criolla, Colonial y Europea
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => handleFooterCategory('iluminacion')}
                    className="hover:text-secondary transition-colors text-left cursor-pointer"
                  >
                    Arañas, Apliques &amp; Iluminación Antigua
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => handleFooterCategory('esculturas')}
                    className="hover:text-secondary transition-colors text-left cursor-pointer"
                  >
                    Joyas Antiguas, Oro &amp; Relojes de Bolsillo
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => handleFooterCategory('pinturas')}
                    className="hover:text-secondary transition-colors text-left cursor-pointer"
                  >
                    Pinturas, Esculturas &amp; Objetos de Vitrina
                  </button>
                </li>
              </ul>
            </div>

            {/* Guarantees */}
            <div className="space-y-3">
              <h4 className="font-serif text-lg font-medium text-navy-deep">
                Garantías Lepore
              </h4>
              <div className="space-y-2.5 text-[13px] text-on-surface-variant">
                <div className="flex items-start gap-2.5">
                  <span className="material-symbols-outlined text-antique-gold-dark text-[18px] mt-0.5 shrink-0">
                    verified_user
                  </span>
                  <span>Tasación honesta y en el acto a domicilio</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <span className="material-symbols-outlined text-antique-gold-dark text-[18px] mt-0.5 shrink-0">
                    local_shipping
                  </span>
                  <span>Flete y peones a cargo de la casa sin costo</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <span className="material-symbols-outlined text-antique-gold-dark text-[18px] mt-0.5 shrink-0">
                    lock
                  </span>
                  <span>Absoluta reserva y confidencialidad</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <span className="material-symbols-outlined text-antique-gold-dark text-[18px] mt-0.5 shrink-0">
                    payments
                  </span>
                  <span>Pago inmediato 100% en efectivo</span>
                </div>
              </div>
            </div>

            {/* Contact & Gallery */}
            <div className="space-y-3">
              <h4 className="font-serif text-lg font-medium text-navy-deep">
                Atención &amp; Galería
              </h4>
              <div className="space-y-2.5 text-[13px] text-on-surface-variant">
                <p className="flex items-start gap-2">
                  <span className="material-symbols-outlined text-antique-gold-dark text-[18px] shrink-0">
                    location_on
                  </span>
                  <span>Defensa 1082, San Telmo, CABA, Argentina</span>
                </p>
                <p className="flex items-start gap-2">
                  <span className="material-symbols-outlined text-antique-gold-dark text-[18px] shrink-0">
                    schedule
                  </span>
                  <span>
                    Lunes a Sábados: 10:00 a 19:00 hs
                    <br />
                    Domingos de Feria: 10:00 a 18:00 hs
                  </span>
                </p>
                <p className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-antique-gold-dark text-[18px] shrink-0">
                    phone
                  </span>
                  <a
                    href="tel:+5491144905810"
                    className="hover:text-navy-deep font-medium transition-colors"
                  >
                    {WHATSAPP_DISPLAY}
                  </a>
                </p>
              </div>
            </div>
          </div>

          {/* Bottom Copyright & Legal Links */}
          <div className="pt-5 flex flex-col md:flex-row items-center justify-between gap-4 text-[13px] text-on-surface-variant">
            <p>
              © 2026 Lepore Antigüedades. Todos los derechos reservados. San
              Telmo, Buenos Aires.
            </p>
            <div className="flex flex-wrap justify-center gap-6">
              <button
                type="button"
                onClick={() => onOpenLegalModal('terminos')}
                className="hover:text-on-surface transition-colors cursor-pointer"
              >
                Términos y Condiciones
              </button>
              <button
                type="button"
                onClick={() => onOpenLegalModal('privacidad')}
                className="hover:text-on-surface transition-colors cursor-pointer"
              >
                Política de Privacidad
              </button>
              <button
                type="button"
                onClick={() => onOpenLegalModal('protocolo')}
                className="hover:text-on-surface transition-colors cursor-pointer"
              >
                Protocolo de Tasación
              </button>
            </div>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Button */}
      <div className="fixed bottom-6 right-6 z-40 flex items-center group">
        <div className="hidden md:flex items-center bg-navy-deep text-surface-ivory text-[13px] px-4 py-2 rounded-lg shadow-lg mr-3 opacity-0 pointer-events-none group-hover:opacity-95 transition-opacity">
          <span className="font-medium whitespace-nowrap">
            ¿Tiene antigüedades para vender? Envíe fotos aquí
          </span>
        </div>
        <a
          aria-label="Cotizar por WhatsApp"
          className="flex items-center justify-center w-14 h-14 rounded-full bg-whatsapp-bright text-on-secondary shadow-lg hover:bg-whatsapp-deep transition-transform transform hover:scale-105 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy-deep"
          href={buildWhatsAppUrl(
            'Hola, tengo antigüedades para vender y quisiera enviar fotos.'
          )}
          target="_blank"
          rel="noopener noreferrer"
        >
          <span className="material-symbols-outlined text-[30px]">chat</span>
        </a>
      </div>
    </>
  );
}
