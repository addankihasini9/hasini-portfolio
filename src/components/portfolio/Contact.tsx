import { motion } from 'framer-motion';
import { useState } from 'react';
import { AlertCircle, CheckCircle2, Download, Loader2 } from 'lucide-react';
import { socialLinks, resumeUrl } from '@/data/portfolio';
import { db } from '@/lib/firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { toast } from 'sonner';

const GithubIcon = ({ size = 24 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
  </svg>
);

const LinkedinIcon = ({ size = 24 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect x="2" y="9" width="4" height="12" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const CONTACT_EMAIL = 'hasiniaddanki16@gmail.com';
const FORMSUBMIT_AJAX_URL = `https://formsubmit.co/ajax/${CONTACT_EMAIL}`;

type FormStatus = 'idle' | 'sending' | 'success' | 'error';

export const Contact = () => {
  const [status, setStatus] = useState<FormStatus>('idle');
  const [statusMessage, setStatusMessage] = useState('');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });

  const hasResume = Boolean(resumeUrl.trim());
  const isSubmitting = status === 'sending';

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const name = formData.name.trim();
    const email = formData.email.trim();
    const message = formData.message.trim();

    if (!name || !email || !message) {
      const msg = 'Please fill in your name, email, and message before sending.';
      setStatus('error');
      setStatusMessage(msg);
      toast.error(msg);
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      const msg = 'Please enter a valid email address before sending.';
      setStatus('error');
      setStatusMessage(msg);
      toast.error(msg);
      return;
    }

    setStatus('sending');
    setStatusMessage('Sending your message...');

    try {
      const response = await fetch(FORMSUBMIT_AJAX_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name,
          email,
          message,
          _subject: `Portfolio Contact from ${name}`,
          _replyto: email,
          _template: 'table',
        }),
      });

      const result = await response.json().catch(() => null);
      const isSuccess =
        response.ok && (result?.success === true || result?.success === 'true');

      if (!isSuccess) {
        throw new Error(result?.message || 'Unable to deliver your message right now.');
      }

      // Keep Firestore contacts collection updated as a non-blocking backup.
      try {
        await addDoc(collection(db, 'contacts'), {
          name,
          email,
          message,
          createdAt: serverTimestamp(),
        });
      } catch (firestoreError) {
        console.warn('Firestore backup failed:', firestoreError);
      }

      const successMsg = `Message sent! Thank you for reaching out — your note was delivered to ${CONTACT_EMAIL}.`;
      setStatus('success');
      setStatusMessage(successMsg);
      toast.success('Message sent successfully!');
      setFormData({ name: '', email: '', message: '' });
    } catch (error) {
      console.error('Error submitting form:', error);
      const errorMsg =
        error instanceof Error && error.message
          ? `Could not send message (${error.message}). You can email ${CONTACT_EMAIL} directly.`
          : `Could not send message right now. Please email ${CONTACT_EMAIL} directly.`;
      setStatus('error');
      setStatusMessage(errorMsg);
      toast.error('Failed to send message.');
    }
  };

  return (
    <section id="contact" className="py-20 md:py-24 bg-surface-alt scroll-mt-20 overflow-x-clip">
      <div className="mx-auto max-w-[1500px] px-6 md:px-12 lg:px-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7 }}
          className="glass p-6 sm:p-10 md:p-14 lg:p-16 rounded-3xl md:rounded-[2.5rem] relative overflow-hidden border border-border"
        >
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
            <div>
              <p className="text-xs font-bold text-primary uppercase tracking-[0.25em] mb-4">
                06 <span className="text-accent">/</span> CONTACT
              </p>
              <h2 className="font-display text-3xl sm:text-4xl md:text-6xl font-medium mb-6 tracking-tight leading-[1.08]">
                Have an idea? <br />
                Let's <span className="text-accent italic">build it.</span>
              </h2>
              <p className="text-base sm:text-lg text-muted-foreground mb-8 leading-relaxed max-w-lg">
                Open to internship opportunities, collaborative AI/data projects, and web engineering roles.
              </p>

              <div className="flex flex-col gap-6">
                <div className="flex flex-wrap items-center gap-4">
                  <a
                    href={socialLinks.email}
                    className="inline-flex min-h-[48px] items-center justify-center px-8 py-3 bg-primary text-primary-foreground rounded-full font-semibold shadow-xl shadow-primary/20 hover:opacity-95 active:scale-[0.98] transition-all"
                  >
                    Email Me
                  </a>
                  {hasResume && (
                    <a
                      href={resumeUrl}
                      download
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex min-h-[48px] items-center gap-2 px-6 py-3 rounded-full border border-white/15 text-foreground font-semibold hover:bg-white/5 transition-all"
                    >
                      <Download size={18} aria-hidden="true" />
                      Download Resume
                    </a>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <a
                    href={socialLinks.github}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="GitHub"
                    className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl border border-border bg-secondary/70 text-foreground hover:text-primary hover:border-primary/40 transition-colors"
                  >
                    <GithubIcon size={22} />
                  </a>
                  <a
                    href={socialLinks.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="LinkedIn"
                    className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl border border-border bg-secondary/70 text-foreground hover:text-primary hover:border-primary/40 transition-colors"
                  >
                    <LinkedinIcon size={22} />
                  </a>
                  <a
                    href={socialLinks.email}
                    className="inline-flex min-h-[44px] items-center px-2 text-sm font-medium text-foreground hover:text-primary transition-colors break-all"
                  >
                    {CONTACT_EMAIL}
                  </a>
                </div>
              </div>
            </div>

            <div className="relative">
              <form className="space-y-5" onSubmit={handleSubmit} noValidate>
                <div className="grid sm:grid-cols-2 gap-5">
                  <div className="space-y-2">
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-bold uppercase tracking-wider text-foreground/85 ml-1"
                    >
                      Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      placeholder="Your name"
                      value={formData.name}
                      disabled={isSubmitting}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full min-h-[48px] px-4 py-3 rounded-xl bg-white/5 border border-white/15 focus:border-primary outline-none transition-all text-foreground placeholder:text-muted-foreground disabled:opacity-60"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-bold uppercase tracking-wider text-foreground/85 ml-1"
                    >
                      Email
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      placeholder="you@example.com"
                      value={formData.email}
                      disabled={isSubmitting}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full min-h-[48px] px-4 py-3 rounded-xl bg-white/5 border border-white/15 focus:border-primary outline-none transition-all text-foreground placeholder:text-muted-foreground disabled:opacity-60"
                      required
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-bold uppercase tracking-wider text-foreground/85 ml-1"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    placeholder="Tell me about the role or project..."
                    rows={5}
                    value={formData.message}
                    disabled={isSubmitting}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/15 focus:border-primary outline-none transition-all resize-y text-foreground placeholder:text-muted-foreground disabled:opacity-60"
                    required
                  />
                </div>

                {status === 'sending' && (
                  <div
                    role="status"
                    aria-live="polite"
                    className="flex items-center gap-3 rounded-xl border border-primary/30 bg-primary/10 px-4 py-3 text-sm text-foreground"
                  >
                    <Loader2 size={18} className="animate-spin text-primary shrink-0" aria-hidden="true" />
                    <span>{statusMessage}</span>
                  </div>
                )}

                {status === 'success' && (
                  <div
                    role="status"
                    aria-live="polite"
                    className="flex items-start gap-3 rounded-xl border border-primary/40 bg-primary/15 px-4 py-3 text-sm text-foreground"
                  >
                    <CheckCircle2 size={18} className="text-primary mt-0.5 shrink-0" aria-hidden="true" />
                    <span>{statusMessage}</span>
                  </div>
                )}

                {status === 'error' && (
                  <div
                    role="alert"
                    aria-live="assertive"
                    className="flex items-start gap-3 rounded-xl border border-destructive/50 bg-destructive/15 px-4 py-3 text-sm text-foreground"
                  >
                    <AlertCircle size={18} className="text-destructive mt-0.5 shrink-0" aria-hidden="true" />
                    <span>
                      {statusMessage}{' '}
                      <a href={socialLinks.email} className="underline font-semibold hover:text-primary">
                        Open mail app
                      </a>
                    </span>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full min-h-[52px] py-3.5 px-6 bg-primary text-primary-foreground hover:opacity-95 disabled:opacity-60 disabled:cursor-not-allowed rounded-xl font-bold uppercase tracking-wider text-sm transition-all active:scale-[0.99] flex items-center justify-center gap-2"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 size={18} className="animate-spin" aria-hidden="true" />
                      <span>Sending...</span>
                    </>
                  ) : (
                    <span>Send Message</span>
                  )}
                </button>
              </form>
            </div>
          </div>
        </motion.div>

        <footer className="mt-16 text-center border-t border-border pt-10">
          <p className="text-muted-foreground text-xs uppercase tracking-[0.25em]">
            Hasini Addanki &copy; {new Date().getFullYear()} &bull; Built with Intelligence
          </p>
        </footer>
      </div>
    </section>
  );
};
