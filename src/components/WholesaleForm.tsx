import { useState, type FormEvent } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { Field } from './ui/Field';
import { cn } from '../lib/utils';

interface Props {
  whatsappIntl: string;
}

export default function WholesaleForm({ whatsappIntl }: Props) {
  const [business, setBusiness] = useState('');
  const [contactName, setContactName] = useState('');
  const [phone, setPhone] = useState('');
  const [notes, setNotes] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [touched, setTouched] = useState(false);

  const businessInvalid = touched && !business.trim();
  const contactInvalid = touched && !contactName.trim();
  const phoneInvalid = touched && !phone.trim();

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setTouched(true);

    if (!business.trim() || !contactName.trim() || !phone.trim()) {
      return;
    }

    const lines = [
      'Hola, solicito el alta mayorista en Carnicería Asalam Halal.',
      `• Restaurante / Negocio: ${business.trim()}`,
      `• Persona de contacto: ${contactName.trim()}`,
      `• Teléfono: ${phone.trim()}`,
      notes.trim() ? `• Notas: ${notes.trim()}` : '',
    ].filter(Boolean);

    const url = `https://wa.me/${whatsappIntl}?text=${encodeURIComponent(lines.join('\n'))}`;
    window.open(url, '_blank', 'noopener,noreferrer');
    setSubmitted(true);
  };

  const inputClass = (invalid?: boolean) =>
    cn(
      'w-full min-h-[48px] px-4 bg-white border text-ink placeholder:text-ink-muted/50 focus:outline-none transition-colors duration-200',
      invalid
        ? 'border-burgundy focus:border-burgundy'
        : 'border-hairline focus:border-ink'
    );

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <Field
          label="Restaurante o negocio"
          htmlFor="ws-business"
          required
          invalid={businessInvalid}
          errorText="Indica el nombre del negocio."
        >
          <input
            id="ws-business"
            type="text"
            required
            aria-invalid={businessInvalid || undefined}
            value={business}
            onChange={(e) => setBusiness(e.target.value)}
            placeholder="Ej. Restaurante Al-Andalus"
            className={inputClass(businessInvalid)}
          />
        </Field>

        <Field
          label="Persona de contacto"
          htmlFor="ws-contact"
          required
          invalid={contactInvalid}
          errorText="Indica tu nombre."
        >
          <input
            id="ws-contact"
            type="text"
            required
            aria-invalid={contactInvalid || undefined}
            value={contactName}
            onChange={(e) => setContactName(e.target.value)}
            placeholder="Nombre y apellidos"
            className={inputClass(contactInvalid)}
          />
        </Field>
      </div>

      <Field
        label="Teléfono de contacto"
        htmlFor="ws-phone"
        required
        invalid={phoneInvalid}
        errorText="Indica un teléfono de contacto."
      >
        <input
          id="ws-phone"
          type="tel"
          required
          aria-invalid={phoneInvalid || undefined}
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          placeholder="600 000 000"
          className={inputClass(phoneInvalid)}
        />
      </Field>

      <Field label="Cortes y frecuencia semanal" htmlFor="ws-notes">
        <textarea
          id="ws-notes"
          rows={3}
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Ternera, cordero, pollo, frecuencia aproximada..."
          className="w-full p-4 bg-white border border-hairline text-ink placeholder:text-ink-muted/50 focus:outline-none focus:border-ink transition-colors duration-200 resize-none"
        />
      </Field>

      <div className="flex flex-col sm:flex-row sm:items-center gap-4 pt-1">
        <button
          type="submit"
          className="inline-flex items-center justify-center gap-3 px-7 py-4 min-h-[50px] bg-burgundy text-white text-xs font-semibold uppercase tracking-[0.14em] hover:bg-burgundy-dark active:scale-[0.97] transition-[background-color,transform] duration-200 cursor-pointer"
        >
          <span>Solicitar alta mayorista</span>
          <ArrowRight className="size-4" />
        </button>

        {submitted && (
          <p className="flex items-center gap-2 text-sm text-burgundy font-medium">
            <Check className="size-4 shrink-0" />
            <span>Solicitud preparada en WhatsApp.</span>
          </p>
        )}
      </div>
    </form>
  );
}
