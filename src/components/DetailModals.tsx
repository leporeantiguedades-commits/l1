import {useEffect} from 'react';
import {
  CategoryItem,
  LEGAL_MODAL_CONTENT,
  LegalModalKey,
  buildWhatsAppUrl,
} from '../data/leporeData';
import {ResilientImage} from './ResilientImage';

interface CategoryModalProps {
  category: CategoryItem | null;
  onClose: () => void;
  onPrefillAppraisal: (categoryTitle: string) => void;
}

export function CategoryModal({
  category,
  onClose,
  onPrefillAppraisal,
}: CategoryModalProps) {
  useEffect(() => {
    if (!category) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [category, onClose]);

  if (!category) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="category-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-navy-deep/70 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="bg-surface-container-lowest rounded-3xl max-w-2xl w-full overflow-hidden shadow-2xl border border-border-brass-subtle max-h-[90vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top image header */}
        <div className="relative aspect-[16/9] bg-surface-container-low shrink-0">
          <ResilientImage
            src={category.image}
            alt={category.imageAlt}
            fallbackLabel={category.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-navy-deep/85 via-navy-deep/20 to-transparent" />
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar detalle"
            className="absolute top-4 right-4 w-10 h-10 rounded-full bg-surface-ivory/95 text-navy-deep flex items-center justify-center shadow-md hover:bg-white cursor-pointer"
          >
            <span className="material-symbols-outlined text-[20px]">close</span>
          </button>
          <div className="absolute bottom-4 left-6 right-6 text-surface-ivory">
            <span className="text-[11px] font-bold uppercase tracking-[0.12em] text-antique-gold-light">
              {category.tag}
            </span>
            <h3
              id="category-modal-title"
              className="font-serif text-2xl sm:text-3xl font-semibold text-white mt-0.5"
            >
              {category.title}
            </h3>
          </div>
        </div>

        {/* Scrollable body */}
        <div className="p-6 sm:p-8 space-y-5 overflow-y-auto">
          <p className="text-sm leading-relaxed text-on-surface-variant">
            {category.description}
          </p>

          <div className="space-y-2.5">
            <h4 className="text-xs font-bold uppercase tracking-[0.12em] text-antique-gold-dark">
              Piezas que priorizamos en esta categoría
            </h4>
            <ul className="space-y-2">
              {category.valuedDetails.map((detail) => (
                <li
                  key={detail}
                  className="flex items-start gap-2.5 text-sm text-navy-deep"
                >
                  <span className="material-symbols-outlined text-[18px] text-antique-gold-dark shrink-0 mt-0.5">
                    check_circle
                  </span>
                  <span>{detail}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="p-4 rounded-xl bg-surface-cream border border-border-brass-subtle/70 text-[13px] text-navy-deep flex items-start gap-3">
            <span className="material-symbols-outlined text-antique-gold-dark text-[20px] shrink-0 mt-0.5">
              tips_and_updates
            </span>
            <div>
              <strong className="block font-semibold">
                Consejo para tasación rápida
              </strong>
              <span className="text-on-surface-variant">
                {category.appraisalTip}
              </span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 pt-2">
            <a
              href={buildWhatsAppUrl(category.whatsappMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 py-3.5 px-5 rounded-xl bg-whatsapp-bright text-on-secondary font-semibold text-sm hover:bg-whatsapp-deep transition-colors flex items-center justify-center gap-2 whitespace-nowrap"
            >
              <span className="material-symbols-outlined text-[20px]">chat</span>
              <span>{category.ctaLabel} por WhatsApp</span>
            </a>

            <button
              type="button"
              onClick={() => onPrefillAppraisal(category.title)}
              className="flex-1 py-3.5 px-5 rounded-xl bg-navy-deep text-surface-ivory font-semibold text-sm hover:bg-navy-surface transition-colors flex items-center justify-center gap-2 whitespace-nowrap cursor-pointer"
            >
              <span className="material-symbols-outlined text-[18px] text-antique-gold-light">
                assignment
              </span>
              <span>Solicitar visita a domicilio</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

interface LegalModalProps {
  modalKey: LegalModalKey | null;
  onClose: () => void;
}

export function LegalModal({modalKey, onClose}: LegalModalProps) {
  useEffect(() => {
    if (!modalKey) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [modalKey, onClose]);

  if (!modalKey) return null;
  const content = LEGAL_MODAL_CONTENT[modalKey];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="legal-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-navy-deep/70 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="bg-surface-container-lowest rounded-2xl max-w-xl w-full p-6 sm:p-8 shadow-2xl border border-border-brass-subtle space-y-5 max-h-[85vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-border-brass-subtle pb-4">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-[0.12em] text-antique-gold-dark">
              {content.subtitle}
            </span>
            <h3
              id="legal-modal-title"
              className="font-serif text-2xl font-semibold text-navy-deep mt-1"
            >
              {content.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar ventana"
            className="w-9 h-9 rounded-lg bg-surface-container-low text-navy-deep flex items-center justify-center hover:bg-surface-container cursor-pointer shrink-0"
          >
            <span className="material-symbols-outlined text-[20px]">close</span>
          </button>
        </div>

        <div className="space-y-4">
          {content.sections.map((section) => (
            <div key={section.heading} className="space-y-1">
              <h4 className="font-semibold text-sm text-navy-deep">
                {section.heading}
              </h4>
              <p className="text-[13px] leading-relaxed text-on-surface-variant">
                {section.body}
              </p>
            </div>
          ))}
        </div>

        <div className="pt-2 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2.5 rounded-lg bg-navy-deep text-surface-ivory text-sm font-semibold hover:bg-navy-surface transition-colors cursor-pointer"
          >
            Entendido
          </button>
        </div>
      </div>
    </div>
  );
}
