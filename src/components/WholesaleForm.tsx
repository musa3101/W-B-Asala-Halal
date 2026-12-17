import { useState, type FormEvent } from 'react';
import { Check, ChevronDown } from 'lucide-react';
import { cn } from '../lib/utils';
import { useI18n } from '../i18n';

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

/**
 * Formulario de alta para restaurantes (estilo InputForm oscuro 21st.dev).
 * Inputs y select a 16px (text-base) para evitar el auto-zoom en Safari iOS.
 */
export default function WholesaleForm({ email }: Props) {
  const { t } = useI18n();
  const f = t.hospitality.form;

  const [name, setName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [zone, setZone] = useState<string>(MALLORCA_ZONES[0].value);
  const [restaurant, setRestaurant] = useState('');
  const [address, setAddress] = useState('');
  const [touched, setTouched] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const nameInvalid = touched && !name.trim();
  const phoneInvalid = touched && !phone.trim();
  const restaurantInvalid = touched && !restaurant.trim();
  const addressInvalid = touched && !address.trim();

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

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setTouched(true);

    if (!name.trim() || !phone.trim() || !restaurant.trim() || !address.trim()) {
      return;
    }

    const { subject, body } = buildMessage();
    const mailtoUrl = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.location.href = mailtoUrl;
    setSubmitted(true);
  };

  const gmailWebUrl = () => {
    const { subject, body } = buildMessage();
    return `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(email)}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  const inputClass = (invalid?: boolean) =>
    cn(
      'w-full h-11 px-3.5 bg-transparent border rounded-lg text-base sm:text-sm text-paper placeholder:text-paper/35 focus:outline-none transition-colors duration-150 appearance-none touch-manipulation',
      invalid
        ? 'border-burgundy focus:border-burgundy'
        : 'border-white/15 focus:border-white/45'
    );

  const labelClass = 'text-sm font-medium text-paper';

  return (
    <form onSubmit={handleSubmit} noValidate className="w-full flex flex-col gap-5">
      {/* Nombre */}
      <div className="flex flex-col gap-2">
        <label htmlFor="ws-name" className={labelClass}>
          {f.name}
        </label>
        <input
          id="ws-name"
          type="text"
          autoComplete="name"
          required
          aria-invalid={nameInvalid || undefined}
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder={f.namePlaceholder}
          className={inputClass(nameInvalid)}
        />
        {nameInvalid && (
          <p className="text-xs text-gold-light">{f.nameError}</p>
        )}
      </div>

      {/* Email + nota discreta */}
      <div className="flex flex-col gap-2">
        <label htmlFor="ws-email" className={labelClass}>
          {f.email}
        </label>
        <input
          id="ws-email"
          type="email"
          dir="ltr"
          autoComplete="email"
          value={contactEmail}
          onChange={(e) => setContactEmail(e.target.value)}
          placeholder={f.emailPlaceholder}
          className={inputClass(false)}
        />
        <p className="text-xs text-paper/50">
          {f.emailPrivacy}
        </p>
      </div>

      {/* Teléfono + Zona (1 col móvil, 2 cols tablet/desktop) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="flex flex-col gap-2">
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
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder={f.phonePlaceholder}
            className={inputClass(phoneInvalid)}
          />
          {phoneInvalid && (
            <p className="text-xs text-gold-light">{f.phoneError}</p>
          )}
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor="ws-zone" className={labelClass}>
            {f.zone}
          </label>
          <div className="relative">
            <select
              id="ws-zone"
              value={zone}
              onChange={(e) => setZone(e.target.value)}
              className="w-full h-11 ps-3.5 pe-9 bg-white/[0.08] border border-white/10 rounded-lg text-base sm:text-sm text-paper font-medium focus:outline-none focus:border-white/40 transition-colors duration-150 appearance-none cursor-pointer touch-manipulation"
            >
              {MALLORCA_ZONES.map((z) => (
                <option key={z.value} value={z.value} className="bg-[#141110] text-paper">
                  {z.label}
                </option>
              ))}
            </select>
            <ChevronDown
              aria-hidden="true"
              className="size-4 text-paper/60 absolute end-3 top-1/2 -translate-y-1/2 pointer-events-none"
            />
          </div>
        </div>
      </div>

      {/* Nombre del restaurante */}
      <div className="flex flex-col gap-2">
        <label htmlFor="ws-restaurant" className={labelClass}>
          {f.restaurant}
        </label>
        <input
          id="ws-restaurant"
          type="text"
          autoComplete="organization"
          required
          aria-invalid={restaurantInvalid || undefined}
          value={restaurant}
          onChange={(e) => setRestaurant(e.target.value)}
          placeholder={f.restaurantPlaceholder}
          className={inputClass(restaurantInvalid)}
        />
        {restaurantInvalid && (
          <p className="text-xs text-gold-light">{f.restaurantError}</p>
        )}
      </div>

      {/* Dirección / Ubicación */}
      <div className="flex flex-col gap-2">
        <label htmlFor="ws-address" className={labelClass}>
          {f.address}
        </label>
        <input
          id="ws-address"
          type="text"
          autoComplete="street-address"
          required
          aria-invalid={addressInvalid || undefined}
          value={address}
          onChange={(e) => setAddress(e.target.value)}
          placeholder={f.addressPlaceholder}
          className={inputClass(addressInvalid)}
        />
        {addressInvalid && (
          <p className="text-xs text-gold-light">{f.addressError}</p>
        )}
      </div>

      {/* Botón único limpio */}
      <div className="pt-2 flex flex-col items-center sm:items-start">
        <button
          type="submit"
          className="w-full sm:w-auto inline-flex items-center justify-center min-h-[46px] px-7 rounded-lg bg-burgundy text-white text-sm font-medium hover:bg-burgundy-dark active:scale-[0.98] transition-[background-color,transform] cursor-pointer touch-manipulation"
        >
          {f.submit}
        </button>
      </div>

      {submitted && (
        <div
          role="status"
          aria-live="polite"
          className="rounded-lg bg-white/[0.06] border border-white/10 px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs sm:text-sm text-paper/85"
        >
          <div className="flex items-center gap-2">
            <Check className="size-4 text-gold-light shrink-0" />
            <span>{f.sentStatus}</span>
          </div>
          <a
            href={gmailWebUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs font-medium text-gold-light underline underline-offset-4 hover:text-paper shrink-0"
          >
            {f.openGmailWeb}
          </a>
        </div>
      )}
    </form>
  );
}
