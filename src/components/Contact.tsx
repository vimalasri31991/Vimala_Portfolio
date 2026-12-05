import { useState } from 'react';
import {
  ArrowUpRight,
  Check,
  Copy,
  Github,
  Linkedin,
  Mail,
  MessageSquare,
  Phone,
} from 'lucide-react';
import { personalInfo } from '../data/portfolio';
import { Reveal } from './Reveal';
import { SectionHeading } from './SectionHeading';

export function Contact() {
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null);

  const handleCopy = async (value: string, field: 'email' | 'phone') => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      window.setTimeout(() => setCopiedField(null), 2000);
    } catch {
      // Clipboard API unavailable in restricted contexts; mailto/tel links remain functional.
    }
  };

  return (
    <section id="contact" className="py-20 sm:py-28 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="relative glass-card rounded-3xl p-7 sm:p-10 lg:p-12 overflow-hidden">
            {/* Soft corner glow */}
            <div
              aria-hidden="true"
              className="absolute -top-24 -right-24 w-72 h-72 rounded-full bg-indigo-500/20 blur-3xl pointer-events-none"
            />
            <div
              aria-hidden="true"
              className="absolute -bottom-24 -left-24 w-72 h-72 rounded-full bg-sky-500/15 blur-3xl pointer-events-none"
            />

            <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
              {/* Left Column */}
              <div className="lg:col-span-5">
                <SectionHeading
                  eyebrow="Contact"
                  title={personalInfo.contactHeading}
                  description={personalInfo.contactDescription}
                  icon={<MessageSquare className="w-3.5 h-3.5" aria-hidden="true" />}
                />
                <a
                  href={`mailto:${personalInfo.email}`}
                  className="inline-flex items-center gap-2.5 px-5 py-3 rounded-xl font-medium text-sm text-white bg-gradient-to-r from-indigo-600 via-indigo-500 to-sky-500 hover:from-indigo-500 hover:to-sky-400 shadow-lg shadow-indigo-500/25 transition-all duration-200 hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
                >
                  <Mail className="w-4 h-4" aria-hidden="true" />
                  Send an Email
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>

              {/* Right Column: Contact Cards */}
              <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Email */}
                <div className="rounded-2xl bg-white/[0.03] border border-white/[0.08] p-5 hover:border-indigo-400/35 transition-colors flex flex-col justify-between gap-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className="w-9 h-9 rounded-lg bg-indigo-500/15 border border-indigo-400/25 flex items-center justify-center text-indigo-300">
                      <Mail className="w-4 h-4" aria-hidden="true" />
                    </span>
                    <button
                      type="button"
                      onClick={() => handleCopy(personalInfo.email, 'email')}
                      aria-label="Copy email address"
                      className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[11px] font-mono text-slate-300 hover:text-white bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.08] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
                    >
                      {copiedField === 'email' ? (
                        <>
                          <Check className="w-3 h-3 text-emerald-400" aria-hidden="true" />
                          Copied
                        </>
                      ) : (
                        <>
                          <Copy className="w-3 h-3" aria-hidden="true" />
                          Copy
                        </>
                      )}
                    </button>
                  </div>
                  <div>
                    <p className="text-xs font-mono uppercase tracking-wider text-slate-400">
                      Email
                    </p>
                    <a
                      href={`mailto:${personalInfo.email}`}
                      className="mt-1 block text-sm font-medium text-slate-100 hover:text-sky-300 transition-colors break-all"
                    >
                      {personalInfo.email}
                    </a>
                  </div>
                </div>

                {/* Phone */}
                <div className="rounded-2xl bg-white/[0.03] border border-white/[0.08] p-5 hover:border-sky-400/35 transition-colors flex flex-col justify-between gap-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className="w-9 h-9 rounded-lg bg-sky-500/15 border border-sky-400/25 flex items-center justify-center text-sky-300">
                      <Phone className="w-4 h-4" aria-hidden="true" />
                    </span>
                    <button
                      type="button"
                      onClick={() => handleCopy(personalInfo.phone, 'phone')}
                      aria-label="Copy phone number"
                      className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[11px] font-mono text-slate-300 hover:text-white bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.08] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
                    >
                      {copiedField === 'phone' ? (
                        <>
                          <Check className="w-3 h-3 text-emerald-400" aria-hidden="true" />
                          Copied
                        </>
                      ) : (
                        <>
                          <Copy className="w-3 h-3" aria-hidden="true" />
                          Copy
                        </>
                      )}
                    </button>
                  </div>
                  <div>
                    <p className="text-xs font-mono uppercase tracking-wider text-slate-400">
                      Phone
                    </p>
                    <a
                      href={`tel:${personalInfo.phone}`}
                      className="mt-1 block text-sm font-medium text-slate-100 hover:text-sky-300 transition-colors"
                    >
                      {personalInfo.phone}
                    </a>
                  </div>
                </div>

                {/* LinkedIn */}
                <a
                  href={personalInfo.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group rounded-2xl bg-white/[0.03] border border-white/[0.08] p-5 hover:border-sky-400/40 hover:bg-white/[0.05] transition-all flex items-center justify-between gap-4 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <span className="w-9 h-9 rounded-lg bg-sky-500/15 border border-sky-400/25 flex items-center justify-center text-sky-300 shrink-0">
                      <Linkedin className="w-4 h-4" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-xs font-mono uppercase tracking-wider text-slate-400">
                        LinkedIn
                      </p>
                      <p className="mt-0.5 text-sm font-medium text-slate-100 truncate">
                        Vimala Sri Nimmalapudi
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight
                    className="w-4 h-4 text-slate-400 group-hover:text-sky-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform shrink-0"
                    aria-hidden="true"
                  />
                </a>

                {/* GitHub */}
                <a
                  href={personalInfo.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group rounded-2xl bg-white/[0.03] border border-white/[0.08] p-5 hover:border-indigo-400/40 hover:bg-white/[0.05] transition-all flex items-center justify-between gap-4 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <span className="w-9 h-9 rounded-lg bg-indigo-500/15 border border-indigo-400/25 flex items-center justify-center text-indigo-300 shrink-0">
                      <Github className="w-4 h-4" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-xs font-mono uppercase tracking-wider text-slate-400">
                        GitHub
                      </p>
                      <p className="mt-0.5 text-sm font-medium text-slate-100 truncate">
                        @vimalasri31991
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight
                    className="w-4 h-4 text-slate-400 group-hover:text-indigo-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform shrink-0"
                    aria-hidden="true"
                  />
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
