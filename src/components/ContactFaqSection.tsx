import React, { useState, useEffect } from 'react';
import {
  Phone,
  Mail,
  MapPin,
  Truck,
  Send,
  CheckCircle2,
  AlertCircle,
  Loader2,
  ExternalLink,
} from 'lucide-react';
import { Language } from '../types';
import { TRANSLATIONS } from '../data/translations';

const FORMSPREE_ENDPOINT = 'https://formspree.io/f/xqpqvbpn';

interface ContactFaqSectionProps {
  language: Language;
  prefilledSubject?: string;
}

const FORM_FEEDBACK: Record<
  Language,
  {
    sending: string;
    successTitle: string;
    successDesc: string;
    errorTitle: string;
    errorDesc: string;
  }
> = {
  ca: {
    sending: 'Enviant...',
    successTitle: 'Missatge enviat correctament!',
    successDesc:
      'Gràcies per contactar amb AMAI ATELIER. Hem rebut la teva consulta i et respondrem ben aviat.',
    errorTitle: 'No s’ha pogut enviar el missatge',
    errorDesc:
      'Hi ha hagut un error en connectar amb el servei d’enviament. Torna-ho a intentar o envia’ns un correu directe.',
  },
  es: {
    sending: 'Enviando...',
    successTitle: '¡Mensaje enviado correctamente!',
    successDesc:
      'Gracias por contactar con AMAI ATELIER. Hemos recibido tu consulta y te responderemos pronto.',
    errorTitle: 'No se pudo enviar el mensaje',
    errorDesc:
      'Ha habido un error al conectar con el servicio de envío. Inténtalo de nuevo o escríbenos directamente.',
  },
  en: {
    sending: 'Sending...',
    successTitle: 'Message sent successfully!',
    successDesc:
      'Thank you for contacting AMAI ATELIER. We have received your inquiry and will reply soon.',
    errorTitle: 'Could not send message',
    errorDesc:
      'There was an error connecting to the form service. Please try again or email us directly.',
  },
};

export const ContactFaqSection: React.FC<ContactFaqSectionProps> = ({
  language,
  prefilledSubject,
}) => {
  const t = TRANSLATIONS[language];
  const feedback = FORM_FEEDBACK[language];
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>(
    'idle'
  );
  const [errorDetail, setErrorDetail] = useState<string | null>(null);

  useEffect(() => {
    if (prefilledSubject) {
      setFormData((prev) => ({
        ...prev,
        subject: prefilledSubject,
      }));
      setSubmitStatus('idle');
      setErrorDetail(null);
    }
  }, [prefilledSubject]);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitStatus('submitting');
    setErrorDetail(null);

    try {
      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          subject: formData.subject,
          message: formData.message,
          _subject: formData.subject || 'Consulta AMAI ATELIER',
        }),
      });

      if (response.ok) {
        setSubmitStatus('success');
        setFormData({
          name: '',
          email: '',
          subject: '',
          message: '',
        });
      } else {
        const data = (await response.json().catch(() => null)) as {
          errors?: { message?: string }[];
        } | null;
        const msg = data?.errors?.map((err) => err.message).filter(Boolean).join(', ');
        setErrorDetail(msg || null);
        setSubmitStatus('error');
      }
    } catch {
      setSubmitStatus('error');
    }
  };

  const mailtoHref = `mailto:hola@amaiatelier.edu?subject=${encodeURIComponent(
    formData.subject || 'Consulta AMAI ATELIER'
  )}&body=${encodeURIComponent(
    `${formData.name ? `Nom: ${formData.name}\n` : ''}${
      formData.email ? `Email: ${formData.email}\n\n` : ''
    }${formData.message}`
  )}`;

  return (
    <section id="contacte" className="py-10 md:py-12 lg:py-20 bg-white border-b border-[#80A1D4]/25">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-6 md:mb-8 lg:mb-10 space-y-1.5 sm:space-y-2">
          <div className="flex items-center gap-2 text-[#FC8184]">
            <span className="w-6 h-[2px] bg-[#80A1D4]" />
            <span className="text-xs font-sans font-bold uppercase tracking-[0.2em]">
              {t.contactSection.kicker}
            </span>
          </div>
          <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold text-[#FC8184]">
            {t.contactSection.title}
          </h2>
          <p className="font-sans text-xs sm:text-sm lg:text-base text-[#475569]">
            {t.contactSection.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 lg:gap-8">
          {/* Left: Company Contact Info & Physical Address Field */}
          <div className="md:col-span-5 space-y-5">
            <div className="bg-[#80A1D4]/10 rounded-xl p-5 border border-[#80A1D4]/30 space-y-4">
              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-lg bg-[#FC8184] text-white flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#64748B]">
                    {t.contactSection.emailLabel}
                  </p>
                  <a
                    href="mailto:hola@amaiatelier.edu"
                    className="font-sans text-base font-bold text-[#1E293B] hover:text-[#FC8184] transition-colors"
                  >
                    hola@amaiatelier.edu
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5 pt-3 border-t border-[#80A1D4]/20">
                <div className="w-10 h-10 rounded-lg bg-[#80A1D4] text-white flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#64748B]">
                    {t.contactSection.phoneLabel}
                  </p>
                  <a
                    href="tel:+9462712372"
                    className="font-sans text-base font-bold text-[#1E293B] hover:text-[#FC8184] transition-colors"
                  >
                    +9462712372
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5 pt-3 border-t border-[#80A1D4]/20">
                <div className="w-10 h-10 rounded-lg bg-[#FC8184] text-white flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#64748B]">
                    {t.contactSection.addressLabel}
                  </p>
                  <p className="text-xs sm:text-sm text-[#475569] mt-0.5 leading-relaxed">
                    {t.contactSection.addressPlaceholder}
                  </p>
                </div>
              </div>
            </div>

            {/* Shipping & Returns Summary */}
            <div className="bg-[#80A1D4]/10 rounded-xl p-5 border border-[#80A1D4]/30 space-y-2.5">
              <div className="flex items-center gap-2 text-[#FC8184]">
                <Truck className="w-5 h-5 text-[#80A1D4]" />
                <h3 className="font-serif text-xl font-bold">
                  {t.contactSection.shippingTitle}
                </h3>
              </div>
              <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">
                {t.contactSection.shippingNotice}
              </p>
            </div>
          </div>

          {/* Right: Functional Contact Form connected to Formspree */}
          <div className="md:col-span-7">
            <form
              action={FORMSPREE_ENDPOINT}
              method="POST"
              onSubmit={handleSubmit}
              className="bg-[#80A1D4]/10 rounded-xl p-6 sm:p-8 border border-[#80A1D4]/30 space-y-4"
            >
              <h3 className="font-serif text-2xl font-bold text-[#FC8184]">
                {t.contactSection.formTitle}
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label htmlFor="contact-name" className="text-xs font-bold text-[#1E293B]">
                    {t.contactSection.name}
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-md border border-[#E2E8F0] bg-white text-sm text-[#1E293B] focus:outline-none focus:border-[#80A1D4]"
                  />
                </div>
                <div className="space-y-1.5">
                  <label htmlFor="contact-email" className="text-xs font-bold text-[#1E293B]">
                    {t.contactSection.email}
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-md border border-[#E2E8F0] bg-white text-sm text-[#1E293B] focus:outline-none focus:border-[#80A1D4]"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label htmlFor="contact-subject" className="text-xs font-bold text-[#1E293B]">
                  {t.contactSection.subject}
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  required
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-md border border-[#E2E8F0] bg-white text-sm text-[#1E293B] focus:outline-none focus:border-[#80A1D4]"
                />
              </div>

              <div className="space-y-1.5">
                <label htmlFor="contact-message" className="text-xs font-bold text-[#1E293B]">
                  {t.contactSection.message}
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  required
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-md border border-[#E2E8F0] bg-white text-sm text-[#1E293B] focus:outline-none focus:border-[#80A1D4]"
                />
              </div>

              <button
                type="submit"
                disabled={submitStatus === 'submitting'}
                className="w-full py-3 px-5 rounded-md bg-[#80A1D4] hover:bg-[#FC8184] disabled:opacity-60 text-white text-sm font-semibold flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                {submitStatus === 'submitting' ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>{feedback.sending}</span>
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    <span>{t.contactSection.send}</span>
                  </>
                )}
              </button>

              {submitStatus === 'success' && (
                <div className="p-4 rounded-lg bg-emerald-50 border border-emerald-200 flex items-start gap-2.5 text-xs text-emerald-900">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <div className="space-y-1">
                    <p className="font-bold">{feedback.successTitle}</p>
                    <p className="text-emerald-800 leading-relaxed">{feedback.successDesc}</p>
                  </div>
                </div>
              )}

              {submitStatus === 'error' && (
                <div className="p-4 rounded-lg bg-red-50 border border-red-200 space-y-2.5 text-xs text-red-900">
                  <div className="flex items-start gap-2">
                    <AlertCircle className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
                    <div className="space-y-1">
                      <p className="font-bold">{feedback.errorTitle}</p>
                      <p className="text-red-800 leading-relaxed">
                        {errorDetail || feedback.errorDesc}
                      </p>
                    </div>
                  </div>
                  <a
                    href={mailtoHref}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md bg-[#FC8184] hover:bg-[#80A1D4] text-white font-semibold transition-colors"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    <span>{t.contactSection.openMailClient}</span>
                  </a>
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};
