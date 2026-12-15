import {
  CATEGORIES,
  HERO_TRUST_BADGES,
  CategoryItem,
  buildWhatsAppUrl,
} from '../data/leporeData';
import {ResilientImage} from './ResilientImage';

interface HeroSectionProps {
  onRequestHomeAppraisal: () => void;
  onSelectCategory: (category: CategoryItem) => void;
}

export function HeroSection({
  onRequestHomeAppraisal,
  onSelectCategory,
}: HeroSectionProps) {
  const heroItems = CATEGORIES.slice(0, 4);

  return (
    <section
      id="inicio"
      className="relative w-full bg-surface-cream overflow-hidden scroll-mt-32"
    >
      {/* Subtle architectural dot pattern */}
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-35 pointer-events-none bg-[radial-gradient(#9E7D47_1px,transparent_1px)] [background-size:24px_24px]"
      />

      <div className="relative max-w-7xl mx-auto px-5 md:px-16 pt-10 md:pt-12 pb-16 md:pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left Text Column */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.12em] text-antique-gold-dark">
              <span className="material-symbols-outlined text-[17px]">
                verified_user
              </span>
              <span>San Telmo · Trayectoria y Seriedad</span>
            </div>

            <h1 className="font-serif text-[36px] leading-[44px] md:text-[48px] md:leading-[56px] xl:text-[54px] xl:leading-[62px] font-semibold tracking-[-0.02em] text-navy-deep [text-wrap:balance]">
              Compramos Antigüedades, Platería y Obras de Arte con la{' '}
              <span className="italic font-normal text-antique-gold-dark">
                Máxima Cotización
              </span>{' '}
              en Efectivo.
            </h1>

            <p className="text-[17px] md:text-[18px] leading-[28px] text-on-surface-variant max-w-2xl">
              Tasación sin cargo y en el acto. Retiramos a domicilio con fletes y
              peones a nuestro cargo en CABA y Gran Buenos Aires. Superamos
              cualquier oferta comprobable por piezas individuales o sucesiones
              completas.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="flex flex-col sm:flex-row gap-4 pt-2">
              <a
                className="inline-flex items-center justify-center gap-3 px-6 py-4 rounded-xl bg-whatsapp-bright text-on-secondary shadow-lg hover:bg-whatsapp-deep transition-all transform hover:-translate-y-0.5 font-semibold text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy-deep"
                href={buildWhatsAppUrl(
                  'Hola, quisiera enviar fotos de antigüedades para tasación.'
                )}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span className="material-symbols-outlined text-[24px]">
                  chat
                </span>
                <span className="text-left">
                  <span className="block font-bold leading-tight">
                    Enviar Fotos por WhatsApp
                  </span>
                  <span className="block text-[12px] font-normal opacity-95">
                    Respuesta y cotización en el acto
                  </span>
                </span>
              </a>

              <button
                type="button"
                onClick={onRequestHomeAppraisal}
                className="inline-flex items-center justify-center gap-2 px-6 py-4 rounded-xl bg-navy-surface text-surface-ivory hover:bg-navy-deep transition-all shadow-sm font-semibold text-sm whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-antique-gold-dark"
              >
                <span className="material-symbols-outlined text-[20px] text-antique-gold-light">
                  calendar_month
                </span>
                <span>Solicitar Tasación a Domicilio</span>
              </button>
            </div>

            {/* 4 Trust Badges Row */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-4">
              {HERO_TRUST_BADGES.map((badge) => (
                <div
                  key={badge.label}
                  className="flex items-center gap-2 p-2.5 rounded-lg bg-surface-container-lowest shadow-sm border border-border-brass-subtle/40"
                >
                  <span className="material-symbols-outlined text-antique-gold-dark text-[18px] shrink-0">
                    {badge.icon}
                  </span>
                  <span className="text-[13px] text-navy-deep font-semibold whitespace-nowrap">
                    {badge.label}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Curated Hero Visual Showcase */}
          <div className="lg:col-span-5 relative">
            <div className="relative bg-surface-container-lowest p-4 rounded-2xl shadow-xl border border-border-brass-subtle/50">
              <div className="grid grid-cols-2 gap-3">
                {heroItems.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => onSelectCategory(item)}
                    className="group relative rounded-xl overflow-hidden bg-surface-container-low aspect-[4/3] shadow-sm text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary"
                  >
                    <ResilientImage
                      src={item.image}
                      alt={item.imageAlt}
                      fallbackLabel={item.heroTitle ?? item.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-navy-deep/85 via-navy-deep/20 to-transparent opacity-85 group-hover:opacity-95 transition-opacity" />
                    <div className="absolute bottom-2.5 left-3 right-3 text-surface-ivory">
                      <span className="block text-[10px] font-bold uppercase text-antique-gold-light tracking-[0.12em]">
                        {item.heroTag ?? item.tag}
                      </span>
                      <p className="font-serif text-[14px] leading-tight text-white font-medium mt-0.5">
                        {item.heroTitle ?? item.title}
                      </p>
                    </div>
                  </button>
                ))}
              </div>

              {/* Verification Status Strip */}
              <div className="mt-3 flex items-center justify-between px-3.5 py-2.5 rounded-lg bg-surface-container-high text-navy-deep">
                <div className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-[18px] text-whatsapp-deep">
                    verified
                  </span>
                  <span className="text-[13px] font-semibold">
                    Tasadores en guardia activa
                  </span>
                </div>
                <span className="text-[13px] text-antique-gold-dark font-semibold whitespace-nowrap">
                  San Telmo, CABA
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
