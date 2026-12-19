import { useEffect, useRef, useState, type FormEvent } from 'react';
import { AlertCircle, Check, ChevronDown, X } from 'lucide-react';
import { cn } from '../lib/utils';
import { useI18n } from '../i18n';
import ShimmerButton from './ui/shimmer-button';
import LinkButton from './ui/link-button';

interface Props {
  email: string;
}

const MALLORCA_ZONES = [
  { label: 'Palma Centro', value: 'Palma Centro' },
  { label: 'Santa Catalina / Plaza Progreso', value: 'Santa Catalina / Plaza Progreso' },
  { label: 'Paseo Marítimo / Ponent', value: 'Paseo Marítimo / Ponent' },
  { label: 'Pere Garau / Llevant', value: 'Pere Garau / Llevant' },
  { label: 'Playa de Palma / Arenal', value: 'Playa de Palma / Arenal' },
  { label: 'Otra zona de Mallorca', value: 'Otra zona de Mallorca' },
] as const;

const FAKE_WORDS = new Set([
  'test', 'testing', 'prueba', 'asdf', 'asdfg', 'qwerty', 'qwert',
  'zxcv', 'fake', 'falso', 'aaaa', 'bbbb', 'xxxx', 'abcd', 'abcde',
  'nombre', 'name', 'none', 'null', 'na', 'n/a', 'hola', 'pepito',
]);

function isLikelyFakeText(value: string, minLetters = 2): boolean {
  const trimmed = value.trim();
  if (trimmed.length < minLetters) return true;
  const letters = trimmed.match(/\p{L}/gu) ?? [];
  if (letters.length < minLetters) return true;
  // Detecta 4+ caracteres iguales seguidos (ej. "aaaaa", "11111")
  if (/(.)\1{3,}/u.test(trimmed)) return true;
  const normalized = trimmed.toLowerCase().replace(/\s+/g, '');
  if (FAKE_WORDS.has(normalized)) return true;
  return false;
}

function isValidEmailOptional(value: string): boolean {
  const trimmed = value.trim();
  if (!trimmed) return true;
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(trimmed);
}

function isValidPhone(value: string): boolean {
  const cleaned = value.trim().replace(/[\s().-]+/g, '');
  if (!cleaned) return false;

  // Extraer solo dígitos para detectar secuencias falsas
  const digits = cleaned.replace(/^\+/, '').replace(/^00/, '');
  if (!/^\d+$/.test(digits)) return false;

  // Rechazar todos los dígitos iguales (ej. 666666666, 000000000) o secuencias obvias
  if (/^(\d)\1+$/.test(digits)) return false;
  if (/^(012345678|123456789|987654321|12345678|87654321)$/.test(digits.slice(-9))) return false;

  // España: 9 dígitos empezando por 6, 7, 8 o 9 (con o sin prefijo +34 / 0034)
  if (/^((\+|00)?34)?[6789]\d{8}$/.test(cleaned)) return true;

  // Internacional: obligatorio prefijo + o 00 y entre 8 y 15 dígitos en total
  if (/^(\+|00)[1-9]\d{7,14}$/.test(cleaned)) return true;

  return false;
}

function isValidAddress(value: string): boolean {
  const trimmed = value.trim();
  if (trimmed.length < 5) return false;
  return !isLikelyFakeText(trimmed, 3);
}

const SUCCESS_DURATION_MS = 20_000;

/**
 * Formulario de alta para restaurantes (estilo InputForm oscuro 21st.dev).
 * Incluye validación inteligente, consentimiento RGPD y protección anti-bot silenciosa sin CAPTCHA.
 * Al enviar con éxito: limpia y remonta el formulario al instante (evita autofill amarillo en Safari iOS)
 * y muestra una confirmación elegante que desaparece automáticamente a los 20 segundos.
 */
export default function WholesaleForm({ email }: Props) {
  const { t } = useI18n();
  const f = t.hospitality.form;

  const [formKey, setFormKey] = useState(0);
  const [name, setName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [zone, setZone] = useState<string>(MALLORCA_ZONES[0].value);
  const [restaurant, setRestaurant] = useState('');
  const [address, setAddress] = useState('');
  const [consent, setConsent] = useState(false);
  const [honey, setHoney] = useState('');
  const [touched, setTouched] = useState(false);
  const [status, setStatus] = useState<'idle' | 'submitting' | 'sent' | 'error'>('idle');
  const mountTimeRef = useRef<number>(Date.now());
  const hideTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (hideTimerRef.current !== null) {
        window.clearTimeout(hideTimerRef.current);
      }
    };
  }, []);

  const scheduleHideSuccess = () => {
    if (hideTimerRef.current !== null) {
      window.clearTimeout(hideTimerRef.current);
    }
    hideTimerRef.current = window.setTimeout(() => {
      setStatus('idle');
      hideTimerRef.current = null;
    }, SUCCESS_DURATION_MS);
  };

  const dismissSuccess = () => {
    if (hideTimerRef.current !== null) {
      window.clearTimeout(hideTimerRef.current);
      hideTimerRef.current = null;
    }
    setStatus('idle');
  };

  const nameInvalid = touched && isLikelyFakeText(name, 2);
  const emailInvalid = touched && !isValidEmailOptional(contactEmail);
  const phoneInvalid = touched && !isValidPhone(phone);
  const restaurantInvalid = touched && isLikelyFakeText(restaurant, 2);
  const addressInvalid = touched && !isValidAddress(address);
  const consentInvalid = touched && !consent;

  const buildMessage = () => {
    const subject = `${f.mailSubjectPrefix} — ${restaurant.trim()}`;
    const bodyLines = [
      f.mailIntro,
      '',
      `${f.name}: ${name.trim()}`,
      contactEmail.trim() ? `${f.email}: ${contactEmail.trim()}` : '',
      `${f.phone}: ${phone.trim()}`,
      `${f.restaurant}: ${restaurant.trim()}`,
      `${f.zone}: ${zone}`,
      `${f.address}: ${address.trim()}`,
    ].filter((line, idx) => line !== '' || idx === 1);

    return { subject, body: bodyLines.join('\n') };
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (status === 'submitting') return;
    setTouched(true);

    if (isLikelyFakeText(name, 2)) {
      document.getElementById('ws-name')?.focus();
      return;
    }
    if (!isValidEmailOptional(contactEmail)) {
      document.getElementById('ws-email')?.focus();
      return;
    }
    if (!isValidPhone(phone)) {
      document.getElementById('ws-phone')?.focus();
      return;
    }
    if (isLikelyFakeText(restaurant, 2)) {
      document.getElementById('ws-restaurant')?.focus();
      return;
    }
    if (!isValidAddress(address)) {
      document.getElementById('ws-address')?.focus();
      return;
    }
    if (!consent) {
      document.getElementById('ws-consent')?.focus();
      return;
    }

    // Protección anti-bot silenciosa sin CAPTCHA: honeypot + tiempo mínimo humano (2.5s tras carga)
    if (honey.trim() || Date.now() - mountTimeRef.current < 2500) {
      setStatus('sent');
      scheduleHideSuccess();
      return;
    }

    if (hideTimerRef.current !== null) {
      window.clearTimeout(hideTimerRef.current);
      hideTimerRef.current = null;
    }

    setStatus('submitting');
    const { subject } = buildMessage();

    try {
      const res = await fetch(`https://formsubmit.co/ajax/${encodeURIComponent(email)}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          _subject: subject,
          _template: 'table',
          _captcha: 'false',
          ...(contactEmail.trim() ? { _replyto: contactEmail.trim() } : {}),
          Nombre: name.trim(),
          Email: contactEmail.trim() || 'No indicado',
          Teléfono: phone.trim(),
          Restaurante: restaurant.trim(),
          Zona: zone,
          Dirección: address.trim(),
          Consentimiento_RGPD: 'Aceptado',
        }),
      });

      if (!res.ok) {
        throw new Error(`HTTP ${res.status}`);
      }

      // Reset limpio + remontaje de inputs para que Safari iOS elimine cualquier estado de autofill
      setTouched(false);
      setName('');
      setContactEmail('');
      setPhone('');
      setZone(MALLORCA_ZONES[0].value);
      setRestaurant('');
      setAddress('');
      setConsent(false);
      setFormKey((k) => k + 1);
      setStatus('sent');
      scheduleHideSuccess();
    } catch {
      setStatus('error');
    }
  };

  const gmailWebUrl = () => {
    const { subject, body } = buildMessage();
    return `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(email)}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  const inputClass = (invalid?: boolean) =>
    cn(
      'ws-input w-full h-10 sm:h-11 px-3 sm:px-3.5 bg-white border rounded-lg text-base sm:text-sm text-ink placeholder:text-ink-muted/50 focus:outline-none focus:ring-2 focus:ring-ink/10 transition-colors duration-150 appearance-none touch-manipulation',
      invalid
        ? 'border-burgundy focus:border-burgundy focus:ring-burgundy/15'
        : 'border-ink/25 hover:border-ink/40 focus:border-ink'
    );

  const labelClass = 'text-xs sm:text-sm font-medium text-ink';

  return (
    <form
      key={formKey}
      data-zone="wholesale-form-card"
      onSubmit={handleSubmit}
      noValidate
      className="w-full rounded-2xl bg-[#FAF7F2] border-[1.5px] border-ink shadow-[0_14px_34px_rgba(22,18,17,0.08)] p-4 sm:p-8 flex flex-col gap-3.5 sm:gap-5"
    >
      {/* Honeypot invisible anti-spam */}
      <input
        type="text"
        name="_honey"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        value={honey}
        onChange={(e) => setHoney(e.target.value)}
        className="hidden"
      />
      {/* Nombre */}
      <div className="flex flex-col gap-1.5 sm:gap-2">
        <label htmlFor="ws-name" className={labelClass}>
          {f.name}
        </label>
        <input
          id="ws-name"
          type="text"
          autoComplete="name"
          required
          aria-invalid={nameInvalid || undefined}
          aria-describedby={nameInvalid ? 'ws-name-error' : undefined}
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder={f.namePlaceholder}
          className={inputClass(nameInvalid)}
        />
        {nameInvalid && (
          <p id="ws-name-error" className="text-xs font-medium text-burgundy">{f.nameError}</p>
        )}
      </div>

      {/* Email + nota discreta */}
      <div className="flex flex-col gap-1.5 sm:gap-2">
        <label htmlFor="ws-email" className={labelClass}>
          {f.email}
        </label>
        <input
          id="ws-email"
          type="email"
          dir="ltr"
          autoComplete="email"
          aria-invalid={emailInvalid || undefined}
          aria-describedby={emailInvalid ? 'ws-email-error' : undefined}
          value={contactEmail}
          onChange={(e) => setContactEmail(e.target.value)}
          placeholder={f.emailPlaceholder}
          className={inputClass(emailInvalid)}
        />
        {emailInvalid ? (
          <p id="ws-email-error" className="text-xs font-medium text-burgundy">{f.emailError}</p>
        ) : (
          <p className="text-xs text-ink-muted">
            {f.emailPrivacy}
          </p>
        )}
      </div>

      {/* Teléfono + Zona (2 cols compactas en móvil y desktop) */}
      <div className="grid grid-cols-2 gap-2.5 sm:gap-4">
        <div className="flex flex-col gap-1.5 sm:gap-2">
          <label htmlFor="ws-phone" className={labelClass}>
            {f.phone}
          </label>
          <input
            id="ws-phone"
            type="tel"
            dir="ltr"
            inputMode="tel"
            autoComplete="tel"
            required
            aria-invalid={phoneInvalid || undefined}
            aria-describedby={phoneInvalid ? 'ws-phone-error' : undefined}
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder={f.phonePlaceholder}
            className={inputClass(phoneInvalid)}
          />
          {phoneInvalid && (
            <p id="ws-phone-error" className="text-xs font-medium text-burgundy">{f.phoneError}</p>
          )}
        </div>

        <div className="flex flex-col gap-1.5 sm:gap-2">
          <label htmlFor="ws-zone" className={labelClass}>
            {f.zone}
          </label>
          <div className="relative">
            <select
              id="ws-zone"
              value={zone}
              onChange={(e) => setZone(e.target.value)}
              className="w-full h-10 sm:h-11 ps-3 pe-8 sm:ps-3.5 sm:pe-9 bg-white border border-ink/25 hover:border-ink/40 rounded-lg text-base sm:text-sm text-ink font-medium focus:outline-none focus:border-ink focus:ring-2 focus:ring-ink/10 transition-colors duration-150 appearance-none cursor-pointer touch-manipulation"
            >
              {MALLORCA_ZONES.map((z) => (
                <option key={z.value} value={z.value} className="bg-white text-ink">
                  {z.value === 'Otra zona de Mallorca' ? f.otherZone : z.label}
                </option>
              ))}
            </select>
            <ChevronDown
              aria-hidden="true"
              className="size-4 text-ink-muted absolute end-3 top-1/2 -translate-y-1/2 pointer-events-none"
            />
          </div>
        </div>
      </div>

      {/* Nombre del restaurante */}
      <div className="flex flex-col gap-1.5 sm:gap-2">
        <label htmlFor="ws-restaurant" className={labelClass}>
          {f.restaurant}
        </label>
        <input
          id="ws-restaurant"
          type="text"
          autoComplete="organization"
          required
          aria-invalid={restaurantInvalid || undefined}
          aria-describedby={restaurantInvalid ? 'ws-restaurant-error' : undefined}
          value={restaurant}
          onChange={(e) => setRestaurant(e.target.value)}
          placeholder={f.restaurantPlaceholder}
          className={inputClass(restaurantInvalid)}
        />
        {restaurantInvalid && (
          <p id="ws-restaurant-error" className="text-xs font-medium text-burgundy">{f.restaurantError}</p>
        )}
      </div>

      {/* Dirección / Ubicación */}
      <div className="flex flex-col gap-1.5 sm:gap-2">
        <label htmlFor="ws-address" className={labelClass}>
          {f.address}
        </label>
        <input
          id="ws-address"
          type="text"
          autoComplete="street-address"
          required
          aria-invalid={addressInvalid || undefined}
          aria-describedby={addressInvalid ? 'ws-address-error' : undefined}
          value={address}
          onChange={(e) => setAddress(e.target.value)}
          placeholder={f.addressPlaceholder}
          className={inputClass(addressInvalid)}
        />
        {addressInvalid && (
          <p id="ws-address-error" className="text-xs font-medium text-burgundy">{f.addressError}</p>
        )}
      </div>

      {/* Consentimiento RGPD obligatorio + primera capa informativa */}
      <div className="flex flex-col gap-2 pt-1">
        <label
          htmlFor="ws-consent"
          className="flex items-start gap-3 min-h-[44px] py-1 cursor-pointer select-none touch-manipulation"
        >
          <input
            id="ws-consent"
            type="checkbox"
            required
            checked={consent}
            onChange={(e) => setConsent(e.target.checked)}
            aria-invalid={consentInvalid || undefined}
            aria-describedby={consentInvalid ? 'ws-consent-error' : undefined}
            className="mt-0.5 size-5 shrink-0 rounded border border-ink/30 bg-white accent-[#6D0E18] cursor-pointer"
          />
          <span className="text-xs sm:text-sm text-ink/85 leading-snug">
            {f.consentPrefix}{' '}
            <a
              href="/privacidad"
              target="_blank"
              rel="noopener noreferrer"
              className="text-burgundy underline underline-offset-4 hover:text-burgundy-dark transition-colors"
            >
              {f.consentLink}
            </a>
            .
          </span>
        </label>
        {consentInvalid && (
          <p id="ws-consent-error" className="text-xs font-medium text-burgundy">
            {f.consentError}
          </p>
        )}
        <p className="text-[11px] leading-relaxed text-ink-muted">
          {f.consentInfo}
        </p>
      </div>

      {/* Botón único limpio */}
      <div className="pt-2 flex flex-col items-center sm:items-start">
        <ShimmerButton
          type="submit"
          variant="burgundy"
          text={status === 'submitting' ? f.sending : f.submit}
          className={cn('w-full sm:w-auto', status === 'submitting' && 'opacity-65 pointer-events-none')}
        />
      </div>

      {status === 'sent' && (
        <div
          key={`sent-${formKey}`}
          role="status"
          aria-live="polite"
          className="relative overflow-hidden rounded-xl bg-[#ECFDF5] border border-[#18A352]/40 shadow-[0_10px_28px_rgba(24,163,82,0.10)] px-4 py-4"
        >
          <div className="flex items-center gap-3.5">
            <span
              aria-hidden="true"
              className="size-9 rounded-full bg-[#18A352]/15 border border-[#18A352]/40 text-[#15803D] flex items-center justify-center shrink-0"
            >
              <Check className="size-4.5 stroke-[2.5]" />
            </span>
            <p className="flex-1 text-xs sm:text-sm font-medium text-[#0F2F1D] leading-relaxed">
              {f.sentStatus}
            </p>
            <button
              type="button"
              onClick={dismissSuccess}
              aria-label={f.closeNotice}
              className="size-9 -me-1 rounded-full text-[#0F2F1D]/60 hover:text-[#0F2F1D] hover:bg-[#18A352]/10 flex items-center justify-center shrink-0 transition-colors cursor-pointer touch-manipulation"
            >
              <X className="size-4" />
            </button>
          </div>
          {/* Barra sutil de cuenta atrás de 20 segundos */}
          <div
            aria-hidden="true"
            className="absolute inset-x-0 bottom-0 h-[2.5px] bg-[#18A352]/15"
          >
            <div
              className="h-full w-full origin-left rtl:origin-right bg-gradient-to-r from-[#18A352] to-[#34D399] motion-reduce:hidden"
              style={{ animation: `ws-countdown ${SUCCESS_DURATION_MS}ms linear forwards` }}
            />
          </div>
        </div>
      )}

      {status === 'error' && (
        <div
          role="alert"
          className="rounded-lg bg-burgundy/8 border border-burgundy/30 px-4 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 text-xs sm:text-sm text-ink"
        >
          <div className="flex items-center gap-2">
            <AlertCircle className="size-4 text-burgundy shrink-0" aria-hidden="true" />
            <span>{f.errorStatus}</span>
          </div>
          <LinkButton
            href={gmailWebUrl()}
            linkProps={{ target: '_blank', rel: 'noopener noreferrer' }}
            btnText={f.openGmailWeb}
            mobileText={f.openGmailWeb}
            textColor="#6D0E18"
            hoverColor="#4C0810"
            clickedColor="#4C0810"
            className="text-xs sm:text-sm py-1 shrink-0"
          />
        </div>
      )}
    </form>
  );
}
