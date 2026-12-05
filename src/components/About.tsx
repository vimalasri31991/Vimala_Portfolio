import { BookOpen, GraduationCap, Lightbulb, User } from 'lucide-react';
import { personalInfo } from '../data/portfolio';
import { Reveal } from './Reveal';
import { SectionHeading } from './SectionHeading';

export function About() {
  const { education } = personalInfo;

  return (
    <section id="about" className="py-20 sm:py-24 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="About Me"
            title="Curious Builder, Grounded in Fundamentals"
            description="Focused on building a strong engineering foundation through hands-on academic projects and consistent practice."
            icon={<User className="w-3.5 h-3.5" aria-hidden="true" />}
          />
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Narrative Card */}
          <Reveal className="lg:col-span-7" delayMs={60}>
            <div className="glass-card rounded-2xl p-6 sm:p-8 h-full flex flex-col justify-between space-y-6">
              <div className="space-y-4 text-slate-300 text-base leading-relaxed">
                <p>
                  I am a second-year{' '}
                  <span className="text-slate-100 font-medium">
                    {education.degree} student at {education.institution}
                  </span>{' '}
                  (expected graduation in {education.expectedGraduation}), with an
                  academic specialization in{' '}
                  <span className="text-indigo-300 font-medium">
                    {education.specialization}
                  </span>
                  . My specialization coursework has not started yet, and I am
                  currently focusing on building core computer science and
                  software development fundamentals.
                </p>
                <p>
                  I am especially interested in{' '}
                  <span className="text-slate-100 font-medium">
                    Python, Java, backend development, and AI-powered applications
                  </span>
                  . Rather than rushing ahead, I enjoy learning through academic
                  projects and practical experimentation — exploring how APIs,
                  databases, and retrieval workflows fit together in real
                  applications.
                </p>
                <p>
                  My goal is to continuously strengthen my technical,
                  analytical, and problem-solving skills so I can contribute
                  thoughtfully to software engineering and AI teams.
                </p>
              </div>

              <div className="pt-4 border-t border-white/[0.08] flex flex-wrap gap-2.5">
                {[
                  'Python & Java Fundamentals',
                  'Backend APIs',
                  'Applied AI Workflows',
                  'Learning Through Projects',
                ].map((pill) => (
                  <span
                    key={pill}
                    className="px-3 py-1 rounded-lg text-xs font-medium bg-white/[0.04] border border-white/[0.08] text-slate-300"
                  >
                    {pill}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>

          {/* Education & Focus Cards */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <Reveal delayMs={120}>
              <div className="glass-card glass-card-hover rounded-2xl p-6">
                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-xl bg-indigo-500/15 border border-indigo-400/25 flex items-center justify-center text-indigo-300 shrink-0">
                    <GraduationCap className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div className="space-y-1.5">
                    <span className="text-xs font-mono uppercase tracking-wider text-sky-400">
                      Education
                    </span>
                    <h3 className="text-lg font-semibold text-slate-100">
                      {education.degree} — {education.institution}
                    </h3>
                    <p className="text-sm text-slate-400">
                      {education.currentYear} · Expected Graduation:{' '}
                      <span className="text-slate-200 font-medium">
                        {education.expectedGraduation}
                      </span>
                    </p>
                  </div>
                </div>

                <div className="mt-5 pt-4 border-t border-white/[0.07] space-y-2">
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="text-slate-400">Academic Specialization</span>
                    <span className="px-2 py-0.5 rounded-md bg-amber-500/10 border border-amber-400/20 text-amber-300 font-medium">
                      Coursework Not Yet Started
                    </span>
                  </div>
                  <p className="text-sm font-medium text-slate-200">
                    {education.specialization}
                  </p>
                </div>
              </div>
            </Reveal>

            <Reveal delayMs={180} className="flex-1">
              <div className="glass-card glass-card-hover rounded-2xl p-6 h-full">
                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-xl bg-sky-500/15 border border-sky-400/25 flex items-center justify-center text-sky-300 shrink-0">
                    <Lightbulb className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div className="space-y-2">
                    <span className="text-xs font-mono uppercase tracking-wider text-purple-300">
                      Approach
                    </span>
                    <h3 className="text-lg font-semibold text-slate-100">
                      Practical, Project-Driven Learning
                    </h3>
                    <p className="text-sm text-slate-400 leading-relaxed">
                      Every project is an opportunity to understand backend
                      integration, data flow, debugging, and structured software
                      design from the ground up.
                    </p>
                  </div>
                </div>
                <div className="mt-4 pt-4 border-t border-white/[0.07] flex items-center gap-2 text-xs text-slate-400">
                  <BookOpen className="w-4 h-4 text-indigo-400 shrink-0" aria-hidden="true" />
                  <span>Committed to continuous improvement in engineering &amp; DSA</span>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
