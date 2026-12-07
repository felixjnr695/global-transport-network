import { useState } from 'preact/hooks';
import { contactIntegration, quoteIntegration, trackingIntegration } from '../lib/integrations';
import {
  validateEmail,
  validateMessage,
  validateName,
  validateQuoteMode,
  validateRequired,
  validateTrackingReference,
} from '../lib/validation';
import type { ValidationResult } from '../lib/validation';

export type FormKind = 'tracking' | 'quote' | 'contact';

type FieldValidation = 'tracking' | 'email' | 'name' | 'message' | 'mode' | 'required';

export type FormField = {
  name: string;
  label: string;
  type: 'text' | 'email' | 'textarea' | 'select';
  validation?: FieldValidation;
  required?: boolean;
  hint?: string;
  placeholder?: string;
  autoComplete?: string;
  rows?: number;
  options?: { value: string; label: string }[];
  full?: boolean;
};

interface Props {
  formId: string;
  kind: FormKind;
  fields: FormField[];
  submitLabel: string;
  statusTitle: string;
  intro?: string;
  note?: string;
  twoColumn?: boolean;
}

type Status = {
  tone: 'pending' | 'error';
  title: string;
  message: string;
};

function validateField(field: FormField, raw: string): ValidationResult {
  switch (field.validation) {
    case 'tracking':
      return validateTrackingReference(raw);
    case 'email':
      return validateEmail(raw);
    case 'name':
      return validateName(raw);
    case 'message':
      return validateMessage(raw, field.label.toLowerCase());
    case 'mode':
      return validateQuoteMode(raw);
    case 'required':
      return validateRequired(raw, field.label.toLowerCase());
    default:
      return field.required
        ? validateRequired(raw, field.label.toLowerCase())
        : { ok: true, value: raw.trim() };
  }
}

export default function FormIsland({
  formId,
  kind,
  fields,
  submitLabel,
  statusTitle,
  intro,
  note,
  twoColumn = false,
}: Props) {
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<Status | null>(null);
  const [pending, setPending] = useState(false);

  async function handleSubmit(form: HTMLFormElement): Promise<void> {
    const data = new FormData(form);
    const values: Record<string, string> = {};
    const nextErrors: Record<string, string> = {};
    let firstInvalid: FormField | null = null;

    for (const field of fields) {
      const result = validateField(field, String(data.get(field.name) ?? ''));
      if (result.ok) {
        values[field.name] = result.value;
      } else {
        nextErrors[field.name] = result.error;
        firstInvalid = firstInvalid ?? field;
      }
    }

    setErrors(nextErrors);

    if (firstInvalid) {
      setStatus({
        tone: 'error',
        title: 'Check your details',
        message: 'Please correct the highlighted fields. Nothing has been sent.',
      });
      const target = form.elements.namedItem(firstInvalid.name);
      if (target instanceof HTMLElement) target.focus();
      return;
    }

    setPending(true);
    setStatus(null);

    try {
      let message = '';

      if (kind === 'tracking') {
        const result = await trackingIntegration.lookup(values.trackingReference ?? '');
        message = result.message;
      } else if (kind === 'quote') {
        const result = await quoteIntegration.request({
          name: values.name ?? '',
          email: values.email ?? '',
          origin: values.origin ?? '',
          destination: values.destination ?? '',
          mode: values.mode ?? '',
          details: values.details ?? '',
        });
        message = result.message;
      } else {
        const result = await contactIntegration.send({
          name: values.name ?? '',
          email: values.email ?? '',
          topic: values.topic ?? '',
          message: values.message ?? '',
        });
        message = result.message;
      }

      setStatus({ tone: 'pending', title: statusTitle, message });
    } catch {
      setStatus({
        tone: 'error',
        title: 'Something went wrong',
        message: 'No information was sent. Please try again later.',
      });
    } finally {
      setPending(false);
    }
  }

  return (
    <>
      {intro && <p class="form-card__intro">{intro}</p>}
      <form
        class={`form${twoColumn ? ' form--two-column' : ''}`}
        noValidate
        aria-busy={pending ? 'true' : 'false'}
        onSubmit={(event) => {
          event.preventDefault();
          void handleSubmit(event.currentTarget as HTMLFormElement);
        }}
      >
        {fields.map((field) => {
          const id = `${formId}-${field.name}`;
          const hintId = field.hint ? `${id}-hint` : undefined;
          const errorId = errors[field.name] ? `${id}-error` : undefined;
          const describedBy = [hintId, errorId].filter(Boolean).join(' ') || undefined;
          const invalid = errors[field.name] ? 'true' : undefined;

          return (
            <div
              key={field.name}
              class={`field${
                field.full || field.type === 'textarea' ? ' field--full' : ''
              }${errors[field.name] ? ' field--invalid' : ''}`}
            >
              <label for={id}>
                {field.label}
                {field.required && (
                  <span class="field__required" aria-hidden="true">
                    *
                  </span>
                )}
              </label>

              {field.type === 'select' ? (
                <select
                  id={id}
                  name={field.name}
                  required={field.required}
                  aria-invalid={invalid}
                  aria-describedby={describedBy}
                >
                  <option value="">Select an option</option>
                  {field.options?.map((option) => (
                    <option value={option.value}>{option.label}</option>
                  ))}
                </select>
              ) : field.type === 'textarea' ? (
                <textarea
                  id={id}
                  name={field.name}
                  rows={field.rows ?? 5}
                  required={field.required}
                  placeholder={field.placeholder}
                  aria-invalid={invalid}
                  aria-describedby={describedBy}
                />
              ) : (
                <input
                  id={id}
                  name={field.name}
                  type={field.type}
                  list={undefined}
                  required={field.required}
                  autoComplete={field.autoComplete}
                  placeholder={field.placeholder}
                  spellcheck={field.type === 'email' ? false : undefined}
                  aria-invalid={invalid}
                  aria-describedby={describedBy}
                />
              )}

              {field.hint && (
                <p class="field__hint" id={hintId}>
                  {field.hint}
                </p>
              )}
              {errors[field.name] && (
                <p class="field__error" id={errorId}>
                  {errors[field.name]}
                </p>
              )}
            </div>
          );
        })}

        <div class="form__actions field--full">
          <button class="btn" type="submit" disabled={pending}>
            {pending ? 'Please wait…' : submitLabel}
          </button>
          {note && <p class="form__note">{note}</p>}
        </div>
      </form>

      <div aria-live="polite" aria-atomic="true">
        {status && (
          <div
            class={`form-status${
              status.tone === 'error' ? ' form-status--error' : ' form-status--pending'
            }`}
          >
            <p class="form-status__title">{status.title}</p>
            <p>{status.message}</p>
          </div>
        )}
      </div>
    </>
  );
}
