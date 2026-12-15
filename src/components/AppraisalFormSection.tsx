import {FormEvent, useEffect, useState} from 'react';
import {
  FORMSPREE_ENDPOINT,
  PROPERTY_TYPES,
  WHATSAPP_DISPLAY,
  buildWhatsAppUrl,
} from '../data/leporeData';

interface AppraisalFormSectionProps {
  preselectedCategory: string | null;
  onClearPreselectedCategory: () => void;
}

export function AppraisalFormSection({
  preselectedCategory,
  onClearPreselectedCategory,
}: AppraisalFormSectionProps) {
  const [nombre, setNombre] = useState('');
  const [telefono, setTelefono] = useState('');
  const [email, setEmail] = useState('');
  const [barrio, setBarrio] = useState('');
  const [tipoPropiedad, setTipoPropiedad] = useState<string>(PROPERTY_TYPES[0]);
  const [descripcion, setDescripcion] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedData, setSubmittedData] = useState<{
    nombre: string;
    barrio: string;
    tipoPropiedad: string;
    descripcion: string;
  } | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    if (preselectedCategory) {
      setDescripcion((prev) => {
        if (prev.trim().length > 0) return prev;
        return `Consulta por ${preselectedCategory}: `;
      });
    }
  }, [preselectedCategory]);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMessage(null);

    if (
      !nombre.trim() ||
      !telefono.trim() ||
      !email.trim() ||
      !barrio.trim() ||
      !descripcion.trim()
    ) {
      setErrorMessage('Por favor complete todos los campos obligatorios (*).');
      return;
    }

    setIsSubmitting(true);

    const payload = {
      nombre: nombre.trim(),
      telefono: telefono.trim(),
      email: email.trim(),
      _replyto: email.trim(),
      _subject: `Nueva tasación web: ${nombre.trim()} (${barrio.trim()})`,
      barrio: barrio.trim(),
      tipo_propiedad: tipoPropiedad,
      categoria_interes: preselectedCategory ?? 'General',
      descripcion: descripcion.trim(),
    };

    try {
      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        let serverError = 'No pudimos registrar el envío en el servidor.';
        try {
          const data = (await response.json()) as {
            errors?: Array<{message?: string}>;
          };
          if (data?.errors?.[0]?.message) {
            serverError = data.errors[0].message;
          }
        } catch {
          // Ignore JSON parse error
        }
        throw new Error(serverError);
      }

      setSubmittedData({
        nombre: payload.nombre,
        barrio: payload.barrio,
        tipoPropiedad: payload.tipo_propiedad,
        descripcion: payload.descripcion,
      });
      setNombre('');
      setTelefono('');
      setEmail('');
      setBarrio('');
      setDescripcion('');
      onClearPreselectedCategory();
    } catch {
      setErrorMessage(
        'No se pudo enviar el formulario en este momento. Puede reintentar o enviarnos su consulta directamente por WhatsApp.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="cotizador"
      className="w-full bg-surface-cream py-20 scroll-mt-32"
    >
      <div className="max-w-7xl mx-auto px-5 md:px-16">
        <div className="bg-surface-container-lowest rounded-3xl shadow-xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 border border-border-brass-subtle/40">
          {/* Left Side: Trust & Info */}
          <div className="lg:col-span-5 bg-navy-deep text-surface-ivory p-8 md:p-12 flex flex-col justify-between space-y-8">
            <div className="space-y-6">
              <span className="block text-[11px] font-bold uppercase tracking-[0.14em] text-antique-gold-light">
                Formulario Oficial de Tasación
              </span>
              <h2 className="font-serif text-[32px] leading-[40px] md:text-[38px] md:leading-[46px] font-semibold text-surface-ivory [text-wrap:balance]">
                Solicite su Cotización Gratuita a Domicilio
              </h2>
              <p className="text-[13px] leading-[21px] text-on-primary-container">
                Complete los datos requeridos para que podamos calcular el tipo
                de vehículo y el personal necesario (peones y fletes sin costo
                para usted).
              </p>

              <div className="space-y-4 pt-4">
                <div className="flex items-start gap-3">
                  <span className="material-symbols-outlined text-whatsapp-accent text-[22px] shrink-0 mt-0.5">
                    verified
                  </span>
                  <div>
                    <h3 className="text-sm font-semibold text-surface-ivory">
                      Respuesta en menos de 2 horas
                    </h3>
                    <p className="text-[13px] text-on-primary-container mt-0.5">
                      Revisamos cada mensaje con tasadores matriculados.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <span className="material-symbols-outlined text-whatsapp-accent text-[22px] shrink-0 mt-0.5">
                    security
                  </span>
                  <div>
                    <h3 className="text-sm font-semibold text-surface-ivory">
                      Privacidad &amp; Discreción Absoluta
                    </h3>
                    <p className="text-[13px] text-on-primary-container mt-0.5">
                      Sus datos personales y la dirección de su domicilio están
                      estrictamente protegidos.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <span className="material-symbols-outlined text-whatsapp-accent text-[22px] shrink-0 mt-0.5">
                    local_shipping
                  </span>
                  <div>
                    <h3 className="text-sm font-semibold text-surface-ivory">
                      Cobertura Total CABA y GBA
                    </h3>
                    <p className="text-[13px] text-on-primary-container mt-0.5">
                      Recolectamos en Norte, Sur, Oeste y toda Capital Federal.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-navy-surface text-surface-ivory">
              <a
                href="tel:+5491144905810"
                className="text-[13px] flex items-center gap-2 hover:text-antique-gold-light transition-colors"
              >
                <span className="material-symbols-outlined text-antique-gold-light">
                  phone_in_talk
                </span>
                <span>
                  Línea Directa: <strong>{WHATSAPP_DISPLAY}</strong>
                </span>
              </a>
            </div>
          </div>

          {/* Right Side: Interactive Form */}
          <div className="lg:col-span-7 p-8 md:p-12">
            <form
              id="antique-appraisal-form"
              action={FORMSPREE_ENDPOINT}
              method="POST"
              onSubmit={handleSubmit}
              className="space-y-6"
              noValidate
            >
              {preselectedCategory && (
                <div className="flex items-center justify-between gap-3 px-4 py-2.5 rounded-lg bg-surface-cream border border-border-brass-subtle text-sm text-navy-deep">
                  <span>
                    Categoría seleccionada:{' '}
                    <strong className="text-secondary">
                      {preselectedCategory}
                    </strong>
                  </span>
                  <button
                    type="button"
                    onClick={onClearPreselectedCategory}
                    className="text-xs text-on-surface-variant hover:text-navy-deep underline cursor-pointer"
                  >
                    Quitar
                  </button>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label
                    htmlFor="form-name"
                    className="block text-[13px] text-navy-deep font-semibold"
                  >
                    Nombre y Apellido *
                  </label>
                  <input
                    id="form-name"
                    name="nombre"
                    type="text"
                    required
                    value={nombre}
                    onChange={(e) => setNombre(e.target.value)}
                    placeholder="Ej. Carlos Martínez"
                    className="w-full px-4 py-3 rounded-lg bg-surface-container-low text-navy-deep placeholder:text-outline focus:outline-none focus:ring-2 focus:ring-secondary text-sm"
                  />
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="form-phone"
                    className="block text-[13px] text-navy-deep font-semibold"
                  >
                    Teléfono o Celular (WhatsApp) *
                  </label>
                  <input
                    id="form-phone"
                    name="telefono"
                    type="tel"
                    required
                    value={telefono}
                    onChange={(e) => setTelefono(e.target.value)}
                    placeholder="Ej. 11 4490-5810"
                    className="w-full px-4 py-3 rounded-lg bg-surface-container-low text-navy-deep placeholder:text-outline focus:outline-none focus:ring-2 focus:ring-secondary text-sm"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label
                    htmlFor="form-email"
                    className="block text-[13px] text-navy-deep font-semibold"
                  >
                    Correo Electrónico *
                  </label>
                  <input
                    id="form-email"
                    name="email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="nombre@correo.com"
                    className="w-full px-4 py-3 rounded-lg bg-surface-container-low text-navy-deep placeholder:text-outline focus:outline-none focus:ring-2 focus:ring-secondary text-sm"
                  />
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="form-barrio"
                    className="block text-[13px] text-navy-deep font-semibold"
                  >
                    Barrio o Localidad *
                  </label>
                  <input
                    id="form-barrio"
                    name="barrio"
                    type="text"
                    required
                    value={barrio}
                    onChange={(e) => setBarrio(e.target.value)}
                    placeholder="Ej. Recoleta, Belgrano, San Isidro..."
                    className="w-full px-4 py-3 rounded-lg bg-surface-container-low text-navy-deep placeholder:text-outline focus:outline-none focus:ring-2 focus:ring-secondary text-sm"
                  />
                </div>
              </div>

              {/* Property Type Radio Group */}
              <div className="space-y-2">
                <span className="block text-[13px] text-navy-deep font-semibold">
                  Los artículos se retiran en: (para cálculo de peones)
                </span>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {PROPERTY_TYPES.map((type) => {
                    const checked = tipoPropiedad === type;
                    return (
                      <label
                        key={type}
                        className={`flex items-center gap-2 p-3 rounded-lg cursor-pointer transition-colors border ${
                          checked
                            ? 'bg-surface-cream border-antique-gold-dark/60'
                            : 'bg-surface-container-low border-transparent hover:bg-surface-container'
                        }`}
                      >
                        <input
                          type="radio"
                          name="tipo_propiedad"
                          value={type}
                          checked={checked}
                          onChange={() => setTipoPropiedad(type)}
                          className="accent-secondary"
                        />
                        <span className="text-[13px] text-navy-deep font-medium">
                          {type}
                        </span>
                      </label>
                    );
                  })}
                </div>
              </div>

              {/* Description */}
              <div className="space-y-1.5">
                <label
                  htmlFor="form-details"
                  className="block text-[13px] text-navy-deep font-semibold"
                >
                  Comentario o descripción de las piezas *
                </label>
                <textarea
                  id="form-details"
                  name="descripcion"
                  rows={3}
                  required
                  value={descripcion}
                  onChange={(e) => setDescripcion(e.target.value)}
                  placeholder="Describa brevemente qué artículos desea vender (ej. juego de comedor francés, lámparas, cubiertos de plata, cuadro al óleo, vaciamiento de casa...)"
                  className="w-full px-4 py-3 rounded-lg bg-surface-container-low text-navy-deep placeholder:text-outline focus:outline-none focus:ring-2 focus:ring-secondary text-sm"
                />
              </div>

              {errorMessage && (
                <div
                  role="alert"
                  className="p-3.5 rounded-xl bg-red-50 border border-red-200 text-red-800 text-[13px] font-medium flex items-center gap-2"
                >
                  <span className="material-symbols-outlined text-[18px]">
                    error
                  </span>
                  <span>{errorMessage}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-4 rounded-xl bg-navy-deep text-surface-ivory font-semibold text-sm hover:bg-navy-surface disabled:opacity-60 transition-all flex items-center justify-center gap-2 shadow-md cursor-pointer"
              >
                <span className="material-symbols-outlined text-[20px] text-antique-gold-light">
                  {isSubmitting ? 'hourglass_top' : 'send'}
                </span>
                <span>
                  {isSubmitting
                    ? 'Enviando solicitud...'
                    : 'Solicitar Tasación Gratuita'}
                </span>
              </button>

              {submittedData && (
                <div
                  role="status"
                  className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-950 text-[13px] space-y-3"
                >
                  <div className="flex items-start gap-2.5 font-medium">
                    <span className="material-symbols-outlined text-[20px] text-emerald-700 shrink-0">
                      check_circle
                    </span>
                    <span>
                      ¡Solicitud enviada con éxito, {submittedData.nombre}! Nos
                      comunicaremos con usted en el transcurso del día. También
                      puede acelerar la tasación enviando fotos por WhatsApp.
                    </span>
                  </div>
                  <div className="pl-7">
                    <a
                      href={buildWhatsAppUrl(
                        `Hola, soy ${submittedData.nombre} (${submittedData.barrio} · ${submittedData.tipoPropiedad}). Acabo de enviar el formulario de tasación: ${submittedData.descripcion}`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-whatsapp-bright text-white font-semibold text-xs hover:bg-whatsapp-deep transition-colors"
                    >
                      <span className="material-symbols-outlined text-[16px]">
                        chat
                      </span>
                      <span>Enviar este detalle y fotos por WhatsApp</span>
                    </a>
                  </div>
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
