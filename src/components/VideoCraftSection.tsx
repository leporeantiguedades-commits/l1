import {
  CRAFT_PILLARS,
  YOUTUBE_EMBED_URL,
  buildWhatsAppUrl,
} from '../data/leporeData';

interface VideoCraftSectionProps {
  onGoToLocation: () => void;
}

export function VideoCraftSection({onGoToLocation}: VideoCraftSectionProps) {
  return (
    <section
      id="experiencia-lepore"
      className="w-full bg-surface-cream py-20 border-t border-b border-border-brass-subtle/50 scroll-mt-32"
    >
      <div className="max-w-7xl mx-auto px-5 md:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Vertical Smartphone Mockup with YouTube Short */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative w-full max-w-sm">
              <div className="relative bg-navy-deep rounded-3xl p-3 shadow-2xl overflow-hidden">
                <div
                  aria-hidden="true"
                  className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-4 bg-navy-surface rounded-b-xl z-10 flex items-center justify-center"
                >
                  <div className="w-10 h-1 rounded-full bg-surface-ivory/20" />
                </div>
                <div className="relative rounded-2xl overflow-hidden aspect-[9/16] w-full bg-black">
                  <iframe
                    className="w-full h-full rounded-[1.5rem]"
                    src={YOUTUBE_EMBED_URL}
                    title="Lepore Antigüedades en San Telmo"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                    loading="lazy"
                  />
                </div>
              </div>

              <div className="absolute -bottom-3 -right-3 hidden sm:flex items-center gap-2 px-4 py-2.5 rounded-xl bg-surface-container-lowest shadow-lg border border-border-brass-subtle/60 text-navy-deep z-20">
                <span className="material-symbols-outlined text-antique-gold-dark text-[20px]">
                  verified
                </span>
                <div className="text-left leading-tight">
                  <span className="block text-sm font-bold text-navy-deep">
                    Video Oficial
                  </span>
                  <span className="block text-[11px] text-on-surface-variant">
                    Defensa 1082, San Telmo
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Craft & Trust Details */}
          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-3">
              <div className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.14em] text-antique-gold-dark">
                <span className="material-symbols-outlined text-[17px]">
                  videocam
                </span>
                <span>Conozca Nuestro Oficio en Vivo</span>
              </div>
              <h2 className="font-serif text-[32px] leading-[40px] md:text-[40px] md:leading-[48px] font-semibold tracking-[-0.015em] text-navy-deep [text-wrap:balance]">
                Vea cómo tasamos y compramos en nuestro local de San Telmo
              </h2>
              <p className="text-[15px] leading-[24px] text-on-surface-variant">
                En Lepore creemos que la confianza se forja cara a cara y con
                total claridad. Conozca nuestra dinámica de trabajo, el trato
                respetuoso con cada visitante y el rigor técnico con el que
                catalogamos y valoramos cada pieza antigua.
              </p>
            </div>

            {/* 3 Key Pillars */}
            <div className="space-y-4 pt-2">
              {CRAFT_PILLARS.map((item) => (
                <div
                  key={item.title}
                  className="flex items-start gap-4 p-4 rounded-2xl bg-surface-container-lowest shadow-sm border border-border-brass-subtle/40 hover:shadow-md transition-shadow"
                >
                  <div
                    className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${item.accentBg}`}
                  >
                    <span className="material-symbols-outlined text-[24px]">
                      {item.icon}
                    </span>
                  </div>
                  <div>
                    <h3 className="font-serif text-[18px] leading-[26px] font-medium text-navy-deep">
                      {item.title}
                    </h3>
                    <p className="text-[13px] leading-[20px] text-on-surface-variant mt-1">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* CTAs */}
            <div className="pt-2 flex flex-col sm:flex-row items-center gap-4">
              <a
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-whatsapp-bright text-on-secondary font-semibold text-sm hover:bg-whatsapp-deep transition-all shadow-md whitespace-nowrap"
                href={buildWhatsAppUrl(
                  'Hola, vi el video de Lepore y quisiera consultar por una tasación.'
                )}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span className="material-symbols-outlined text-[20px]">
                  chat
                </span>
                <span>Enviar Fotos por WhatsApp</span>
              </a>

              <button
                type="button"
                onClick={onGoToLocation}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-surface-container-lowest hover:bg-surface-container text-navy-deep font-semibold text-sm transition-colors border border-border-brass-subtle shadow-sm whitespace-nowrap cursor-pointer"
              >
                <span className="material-symbols-outlined text-[20px] text-antique-gold-dark">
                  location_on
                </span>
                <span>Conocer Nuestra Ubicación</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
