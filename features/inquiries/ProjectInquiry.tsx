'use client';
import { useState, useEffect, useRef, type FormEvent } from 'react';
import { takeConcept } from '@/lib/project-brief';
import { Estimator } from './Estimator';
const formId = process.env.NEXT_PUBLIC_FORMSPREE_ID;
const endpoint =
  formId && /^[a-z0-9]{8}$/i.test(formId)
    ? 'https://formspree.io/f/' + formId
    : null;

export function ProjectInquiry() {
  const [message, setMessage] = useState('');
  const [brief, setBrief] = useState('');
  const [status, setStatus] = useState('');
  const messageRef = useRef<HTMLTextAreaElement>(null);
  useEffect(() => {
    const concept = takeConcept();
    if (concept) setMessage(concept);
    if (location.hash.startsWith('#contact?concept=')) {
      try {
        setMessage(decodeURIComponent(location.hash.split('?concept=')[1]));
        history.replaceState(null, '', '#contact');
      } catch {}
    }
  }, []);
  const [delivery, setDelivery] = useState<
    'idle' | 'sending' | 'failed' | 'accepted'
  >('idle');
  const pending = useRef(false);
  const sending = delivery === 'sending';
  function clear() {
    setDelivery('idle');
    setBrief('');
    setStatus('');
  }
  function useEstimate(text: string) {
    if (pending.current) return;
    setMessage((old) => (old.trim() ? old.trim() + '\n\n' : '') + text);
    clear();
    location.hash = 'contact';
    messageRef.current?.focus({ preventScroll: true });
  }
  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (pending.current || delivery === 'accepted') return;
    const form = e.currentTarget;
    const data = new FormData(form);
    const field = (key: string) => String(data.get(key) ?? '').trim();
    const name = field('name'),
      email = field('email'),
      website = field('website'),
      details = field('message');
    function invalid(key: string, reason: string) {
      const input = form.elements.namedItem(key) as
        | HTMLInputElement
        | HTMLTextAreaElement;
      input.setCustomValidity(reason);
      input.reportValidity();
    }
    if (!name) return invalid('name', 'Enter your name.');
    if (website && !/^https?:\/\//i.test(website))
      return invalid('website', 'Use an http:// or https:// website address.');
    if (!details) return invalid('message', 'Describe your project.');
    setBrief(
      `BUILT BY ROD | CONSULTATION REQUEST\n\nName: ${name}\nEmail: ${email}\nWebsite: ${website || 'Not provided'}\n\nProject details:\n${details}`,
    );
    setStatus('Your brief is ready. Nothing has been sent.');
  }

  async function send(form: HTMLFormElement) {
    if (
      !endpoint ||
      !brief ||
      pending.current ||
      delivery === 'accepted' ||
      !form.reportValidity()
    )
      return;
    pending.current = true;
    setDelivery('sending');
    setStatus('');
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 15000);
    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        body: new FormData(form),
        headers: { Accept: 'application/json' },
        signal: controller.signal,
        redirect: 'error',
        credentials: 'omit',
      });
      if (!response.ok || (await response.json())?.ok !== true)
        throw new Error('Unconfirmed');
      setDelivery('accepted');
    } catch {
      setDelivery('failed');
    } finally {
      clearTimeout(timer);
      pending.current = false;
    }
  }
  async function copy() {
    try {
      await navigator.clipboard.writeText(brief);
      setStatus('Brief copied to clipboard.');
    } catch {
      setStatus('Clipboard unavailable. Download your brief instead.');
    }
  }
  function download() {
    const url = URL.createObjectURL(new Blob([brief], { type: 'text/plain' }));
    const a = document.createElement('a');
    a.href = url;
    a.download = 'builtbyrod-project-brief.txt';
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    setStatus('Brief download started.');
  }
  return (
    <>
      <section id="contact" className="section contact">
        <div className="wrap contact-layout">
          <div className="reveal">
            <p className="eyebrow">Your next move</p>
            <h2>
              Tell me about <em>your idea.</em>
            </h2>
            <p>
              Tell me a little about your business, your goals and what you want
              to create.
            </p>
            <p className="contact-note">
              {endpoint
                ? 'Prepare your brief, then send it via Formspree or keep a copy.'
                : 'Prepare a brief to copy or download. Online submission is unavailable.'}
            </p>
            <p>
              <a className="text-button" href="#estimate">
                Need a ballpark price? Try the estimator.
              </a>
            </p>
            <div className="mini-audit">
              <h3>Already have a website?</h3>
              <p>
                Include its URL in your inquiry to request a website health
                check.
              </p>
            </div>
          </div>
          <form
            id="contact-form"
            method="post"
            onSubmit={submit}
            onInput={(e) => {
              const input = e.target;
              if (
                input instanceof HTMLInputElement ||
                input instanceof HTMLTextAreaElement
              )
                input.setCustomValidity('');
            }}
            onChange={clear}
          >
            <div className="form-grid">
              <label>
                Name
                <input
                  id="name"
                  name="name"
                  readOnly={sending}
                  maxLength={120}
                  required
                  autoComplete="name"
                  placeholder="Your name"
                />
              </label>
              <label>
                Email
                <input
                  id="email"
                  name="email"
                  readOnly={sending}
                  maxLength={254}
                  type="email"
                  required
                  autoComplete="email"
                  placeholder="you@example.com"
                />
              </label>
            </div>
            <label>
              Existing website (optional)
              <input
                id="website"
                name="website"
                readOnly={sending}
                maxLength={2048}
                type="url"
                placeholder="https://yourwebsite.com"
              />
            </label>
            <label>
              What are we building?
              <textarea
                id="message"
                name="message"
                readOnly={sending}
                maxLength={5000}
                ref={messageRef}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                rows={5}
                required
                placeholder="Tell me about your project..."
              ></textarea>
            </label>
            <button
              disabled={sending || delivery === 'accepted'}
              type="submit"
              className="btn"
            >
              Prepare consultation request
            </button>
            <div id="contact-status" role="status">
              {status}
            </div>
            <div id="brief-actions" hidden={!brief}>
              {' '}
              {endpoint && (
                <button
                  type="button"
                  className="btn"
                  disabled={sending || delivery === 'accepted'}
                  onClick={(e) => send(e.currentTarget.form!)}
                >
                  {sending
                    ? 'Sending…'
                    : delivery === 'accepted'
                      ? 'Request accepted'
                      : delivery === 'failed'
                        ? 'Try again'
                        : 'Send consultation request'}
                </button>
              )}
              <button
                type="button"
                className="btn outline"
                id="copy-brief"
                onClick={copy}
              >
                Copy brief
              </button>
              <button
                type="button"
                className="btn outline"
                id="download-brief"
                onClick={download}
              >
                Download brief
              </button>
            </div>
            <div role="status">
              {sending && 'Sending your request…'}
              {delivery === 'accepted' &&
                'Formspree accepted your consultation request.'}
              {delivery === 'failed' &&
                'We couldn’t confirm submission. Your brief is still available. Retrying may send a duplicate.'}
            </div>
          </form>
        </div>
      </section>
      <Estimator onUse={useEstimate} />
    </>
  );
}
