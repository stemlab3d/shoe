import { useEffect, useRef, useState, type FormEvent } from 'react';
import { t, type Locale } from './i18n';
import { manufacturers, products, productName } from './data/catalog';
import { url } from './routing';
import { Icon } from './components';

type Turnstile = {
  render(el: HTMLElement, options: Record<string, unknown>): string;
  reset(id: string): void;
  remove(id: string): void;
};
declare global {
  interface Window {
    turnstile?: Turnstile;
  }
}
export function InquiryForm({ locale }: { locale: Locale }) {
  const [productId, setProductId] = useState('');
  const [manufacturerId, setManufacturerId] = useState('');
  const [type, setType] = useState('general');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');
  const [feedback, setFeedback] = useState('');
  const [reference, setReference] = useState('');
  const [token, setToken] = useState('');
  const widget = useRef<HTMLDivElement>(null);
  const widgetId = useRef<string | null>(null);
  const errorSummary = useRef<HTMLDivElement>(null);
  const inFlight = useRef(false);
  const siteKey = import.meta.env.VITE_TURNSTILE_SITE_KEY;
  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    const p = products.find((p) => p.id === q.get('product'));
    const m = manufacturers.find((m) => m.id === q.get('manufacturer'));
    if (p) {
      setProductId(p.id);
      setManufacturerId(p.manufacturerId);
      setType('product');
    } else if (m) {
      setManufacturerId(m.id);
      setType('manufacturer');
    } else if (
      ['general', 'product', 'oem', 'odm', 'wholesale', 'other'].includes(q.get('type') || '')
    )
      setType(q.get('type')!);
  }, []);
  useEffect(() => {
    if (!siteKey) return;
    let cancelled = false;
    const mount = () => {
      if (cancelled || !widget.current || !window.turnstile || widgetId.current) return;
      widgetId.current = window.turnstile.render(widget.current, {
        sitekey: siteKey,
        action: 'inquiry',
        language: locale,
        theme: 'light',
        callback: (value: string) => setToken(value),
        'expired-callback': () => setToken(''),
        'error-callback': () => setToken(''),
      });
    };
    let script = document.getElementById('turnstile-script') as HTMLScriptElement | null;
    if (!script) {
      script = document.createElement('script');
      script.id = 'turnstile-script';
      script.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';
      script.async = true;
      script.addEventListener('load', mount);
      document.head.appendChild(script);
    } else {
      script.addEventListener('load', mount);
      mount();
    }
    return () => {
      cancelled = true;
      script?.removeEventListener('load', mount);
      if (widgetId.current) {
        window.turnstile?.remove(widgetId.current);
        widgetId.current = null;
      }
    };
  }, [siteKey, locale]);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (inFlight.current) return;
    const form = event.currentTarget;
    const data = new FormData(form);
    const value = (key: string) => String(data.get(key) || '').trim();
    const next: Record<string, string> = {};
    for (const field of ['fullName', 'email', 'country', 'message'])
      if (!value(field)) next[field] = t(locale, 'requiredError');
    if (value('email') && !/^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(value('email')))
      next.email = t(locale, 'emailError');
    if (!data.has('consent')) next.consent = t(locale, 'consentError');
    if (siteKey && !token) next.security = t(locale, 'securityCheck');
    setErrors(next);
    if (Object.keys(next).length) {
      setStatus('idle');
      setTimeout(() => errorSummary.current?.focus(), 0);
      return;
    }
    inFlight.current = true;
    setStatus('sending');
    const controller = new AbortController();
    const timer = window.setTimeout(() => controller.abort(), 30000);
    try {
      const source = productId
        ? url(locale, `products/${productId}`)
        : manufacturerId
          ? url(locale, `manufacturers/${manufacturerId}`)
          : url(locale, 'contact');
      const response = await fetch('/api/inquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        signal: controller.signal,
        body: JSON.stringify({
          fullName: value('fullName'),
          company: value('company'),
          email: value('email'),
          country: value('country'),
          whatsapp: value('whatsapp'),
          quantity: value('quantity'),
          message: value('message'),
          website: value('website'),
          consent: true,
          type,
          productId,
          manufacturerId,
          locale,
          sourceUrl: new URL(source, window.location.origin).href,
          turnstileToken: token,
        }),
      });
      const result = await response.json().catch(() => null);
      if (!response.ok || !result?.ok || !result.inquiryId) {
        if (result?.error === 'INVALID_FIELDS' && Array.isArray(result.fields)) {
          const serverErrors: Record<string, string> = {};
          for (const key of result.fields)
            if (
              typeof key === 'string' &&
              [
                'fullName',
                'company',
                'email',
                'country',
                'whatsapp',
                'quantity',
                'message',
                'consent',
              ].includes(key)
            )
              serverErrors[key] = t(locale, key === 'email' ? 'emailError' : 'requiredError');
          setErrors(serverErrors);
        }
        setStatus('error');
        setFeedback(t(locale, response.status === 503 ? 'unconfiguredMessage' : 'errorMessage'));
        return;
      }
      setReference(result.inquiryId);
      setStatus('success');
      form.reset();
      window.dispatchEvent(new CustomEvent('inquiry:submitted', { detail: { locale, type } }));
    } catch {
      setStatus('error');
      setFeedback(t(locale, 'errorMessage'));
    } finally {
      clearTimeout(timer);
      inFlight.current = false;
      setToken('');
      if (widgetId.current) window.turnstile?.reset(widgetId.current);
    }
  }

  const selectedProduct = products.find((p) => p.id === productId);
  const selectedManufacturer = manufacturers.find((m) => m.id === manufacturerId);
  if (status === 'success')
    return (
      <div className="form-success" role="status">
        <span className="success-icon">
          <Icon name="check" size={32} />
        </span>
        <h2>{t(locale, 'successTitle')}</h2>
        <p>{t(locale, 'successMessage')}</p>
        <code>{reference}</code>
        <a className="button" href={url(locale, 'products')}>
          {t(locale, 'exploreProducts')}
          <Icon />
        </a>
      </div>
    );
  const field = (
    name: 'fullName' | 'company' | 'email' | 'country' | 'whatsapp' | 'quantity',
    required = false,
    inputType = 'text',
    autoComplete?: string,
  ) => (
    <div className="field">
      <label htmlFor={name}>
        {t(locale, name)}
        {required && <span aria-hidden="true"> *</span>}
      </label>
      <input
        id={name}
        name={name}
        type={inputType}
        required={required}
        maxLength={
          { fullName: 120, company: 160, email: 254, country: 100, whatsapp: 40, quantity: 100 }[
            name
          ]
        }
        autoComplete={autoComplete}
        aria-invalid={Boolean(errors[name])}
        aria-describedby={errors[name] ? `${name}-error` : undefined}
      />
      {errors[name] && (
        <span className="field-error" id={`${name}-error`}>
          {errors[name]}
        </span>
      )}
    </div>
  );
  return (
    <form className="inquiry-form" onSubmit={submit} noValidate>
      <div className="form-heading">
        <span className="eyebrow">{t(locale, 'sendInquiry')}</span>
        <p>{t(locale, 'formHint')}</p>
      </div>
      {(selectedProduct || selectedManufacturer) && (
        <div className="inquiry-context">
          {selectedProduct && (
            <img
              src={selectedProduct.image}
              alt={productName(locale, selectedProduct)}
              width="64"
              height="64"
            />
          )}
          <div>
            <strong>
              {selectedProduct ? productName(locale, selectedProduct) : selectedManufacturer?.name}
            </strong>
            <span>
              {selectedProduct?.model} {selectedProduct && '·'} {selectedManufacturer?.name}
            </span>
          </div>
          <button
            type="button"
            className="icon-button"
            aria-label={t(locale, 'remove')}
            onClick={() => {
              setProductId('');
              setManufacturerId('');
              setType('general');
            }}
          >
            <Icon name="close" size={16} />
          </button>
        </div>
      )}
      {Object.keys(errors).length > 0 && (
        <div className="form-alert" ref={errorSummary} tabIndex={-1} role="alert">
          {t(locale, 'requiredError')}
          <ul>
            {Object.entries(errors).map(([key, text]) => (
              <li key={key}>
                <a href={`#${key === 'security' ? 'security-check' : key}`}>
                  {key === 'security' ? text : `${t(locale, key as 'fullName')} — ${text}`}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
      <div className="form-grid">
        {field('fullName', true, 'text', 'name')}
        {field('company', false, 'text', 'organization')}
        {field('email', true, 'email', 'email')}
        {field('country', true, 'text', 'country-name')}
        {field('whatsapp', false, 'tel', 'tel')}
        <div className="field">
          <label htmlFor="inquiryType">{t(locale, 'inquiryType')} *</label>
          <select
            id="inquiryType"
            name="type"
            value={type}
            onChange={(e) => setType(e.target.value)}
          >
            {[
              ['general', t(locale, 'general')],
              ['product', t(locale, 'productType')],
              ['manufacturer', t(locale, 'manufacturer')],
              ['oem', 'OEM'],
              ['odm', 'ODM'],
              ['wholesale', t(locale, 'wholesale')],
              ['other', t(locale, 'other')],
            ].map(([v, label]) => (
              <option value={v} key={v}>
                {label}
              </option>
            ))}
          </select>
        </div>
        {field('quantity')}
      </div>
      <div className="field">
        <label htmlFor="message">{t(locale, 'message')} *</label>
        <textarea
          id="message"
          name="message"
          rows={5}
          maxLength={5000}
          required
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? 'message-error' : undefined}
        />
        {errors.message && (
          <span className="field-error" id="message-error">
            {errors.message}
          </span>
        )}
      </div>
      <div className="honeypot" aria-hidden="true">
        <label htmlFor="website">
          Website
          <input id="website" name="website" autoComplete="off" tabIndex={-1} />
        </label>
      </div>
      <label className="consent-row">
        <input
          id="consent"
          name="consent"
          type="checkbox"
          required
          aria-invalid={Boolean(errors.consent)}
          aria-describedby="consent-help"
        />
        <span>
          {t(locale, 'consent')}{' '}
          <a href={url(locale, 'privacy')} target="_blank" rel="noreferrer">
            {t(locale, 'privacy')} ↗
          </a>
        </span>
      </label>
      <p id="consent-help" className="form-help">
        {t(locale, 'consentSharing')}
      </p>
      {errors.consent && <p className="field-error">{errors.consent}</p>}
      <div ref={widget} id="security-check" className="turnstile-container" />
      {status === 'error' && (
        <div className="form-alert" role="alert">
          {feedback}
        </div>
      )}
      <button className="button submit-button" type="submit" disabled={status === 'sending'}>
        {t(locale, status === 'sending' ? 'sending' : 'submit')}
        <Icon size={19} />
      </button>
    </form>
  );
}
