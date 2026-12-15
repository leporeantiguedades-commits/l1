import {
  PROCESS_STEPS,
  VALUE_PILLARS,
  buildWhatsAppUrl,
} from '../data/leporeData';

interface ValueAndStepsSectionProps {
  onGoToAppraisal: () => void;
}

export function ValueAndStepsSection({
  onGoToAppraisal,
}: ValueAndStepsSectionProps) {
  return (
    <>
      {/* VALUE PROPOSITION / 4 PILLARS */}
      <section
        id="que-compramos"
        className="w-full bg-surface-ivory py-16 scroll-mt-32"
      >
        <div className="max-w-7xl mx-auto px-5 md:px-16">
          <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
            <span className="block text-[11px] font-bold uppercase tracking-[0.14em] text-antique-gold-dark">
              Transparencia &amp; Seguridad
            </span>
            <h2 className="font-serif text-[32px] leading-[40px] md:text-[40px] md:leading-[48px] font-semibold tracking-[-0.015em] text-navy-deep [text-wrap:balance]">
              ¿Por qué vender sus antigüedades a Lepore?
            </h2>
            <p className="text-[15px] leading-[24px] text-on-surface-variant">
              Resolvemos operaciones complejas, sucesiones y herencias con la
              seriedad que amerita su patrimonio familiar.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {VALUE_PILLARS.map((pillar) => (
              <button
                key={pillar.title}
                type="button"
                onClick={onGoToAppraisal}
                className="text-left bg-surface-container-lowest p-6 rounded-2xl shadow-sm hover:shadow-md border border-border-brass-subtle/40 transition-all flex flex-col justify-between cursor-pointer group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary"
              >
                <div className="space-y-4">
                  <div
                    className={`w-12 h-12 rounded-xl flex items-center justify-center ${pillar.accentBg}`}
                  >
                    <span className="material-symbols-outlined text-[28px]">
                      {pillar.icon}
                    </span>
                  </div>
                  <h3 className="font-serif text-[22px] leading-[30px] font-medium text-navy-deep">
                    {pillar.title}
                  </h3>
                  <p className="text-[13px] leading-[20px] text-on-surface-variant">
                    {pillar.description}
                  </p>
                </div>
                <div className="mt-6 pt-4 flex items-center gap-1.5 text-secondary text-[13px] font-semibold">
                  <span>{pillar.footerLabel}</span>
                  <span className="material-symbols-outlined text-[16px] group-hover:translate-x-1 transition-transform">
                    arrow_forward
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS: 3 SIMPLE STEPS */}
      <section className="w-full bg-surface-container-low py-16">
        <div className="max-w-7xl mx-auto px-5 md:px-16">
          <div className="text-center max-w-2xl mx-auto mb-12 space-y-2">
            <span className="block text-[11px] font-bold uppercase tracking-[0.14em] text-antique-gold-dark">
              Proceso Rápido · 3 Pasos
            </span>
            <h2 className="font-serif text-[32px] leading-[40px] md:text-[40px] md:leading-[48px] font-semibold tracking-[-0.015em] text-navy-deep [text-wrap:balance]">
              Venda sus piezas sin moverse de su casa
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {PROCESS_STEPS.map((step) => (
              <div
                key={step.number}
                className="relative bg-surface-container-lowest p-8 rounded-2xl shadow-sm border border-border-brass-subtle/40"
              >
                <div className="flex items-center justify-between mb-6">
                  <span className="font-serif text-[40px] leading-none text-antique-gold-dark/35 font-bold tabular-nums">
                    {step.number}
                  </span>
                  <span
                    className={`material-symbols-outlined text-[32px] ${step.iconColor}`}
                  >
                    {step.icon}
                  </span>
                </div>
                <h3 className="font-serif text-[22px] leading-[30px] font-medium text-navy-deep mb-2">
                  {step.title}
                </h3>
                <p className="text-[13px] leading-[21px] text-on-surface-variant">
                  {step.description}
                </p>
              </div>
            ))}
          </div>

          {/* Action Banner */}
          <div className="mt-12 p-6 md:p-8 rounded-2xl bg-navy-deep text-surface-ivory flex flex-col md:flex-row items-center justify-between gap-6 shadow-md">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-antique-gold-dark/20 flex items-center justify-center text-antique-gold-light shrink-0">
                <span className="material-symbols-outlined text-[28px]">
                  support_agent
                </span>
              </div>
              <div>
                <h3 className="font-serif text-[22px] leading-[30px] font-medium text-surface-ivory">
                  ¿Prefiere consultar de inmediato por teléfono?
                </h3>
                <p className="text-[13px] text-antique-gold-light mt-0.5">
                  Atención directa con tasadores experimentados de lunes a
                  domingos.
                </p>
              </div>
            </div>

            <a
              className="px-6 py-3 rounded-xl bg-whatsapp-bright text-on-secondary font-semibold text-sm hover:bg-whatsapp-deep transition-all shrink-0 flex items-center gap-2 whitespace-nowrap shadow-sm"
              href={buildWhatsAppUrl(
                'Hola, quisiera consultar por la venta de antigüedades.'
              )}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="material-symbols-outlined text-[20px]">chat</span>
              <span>Contactar por WhatsApp</span>
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
