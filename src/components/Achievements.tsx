import { Award, BadgeCheck, Trophy } from 'lucide-react';
import { achievements } from '../data/portfolio';
import { Reveal } from './Reveal';
import { SectionHeading } from './SectionHeading';

export function Achievements() {
  return (
    <section id="achievements" className="py-20 sm:py-24 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Achievements"
            title="Milestones & Recognition"
            description="Hackathon participation and applied AI evaluation milestones during my undergraduate journey."
            icon={<Trophy className="w-3.5 h-3.5" aria-hidden="true" />}
          />
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {achievements.map((item, idx) => (
            <Reveal key={item.id} delayMs={idx * 80}>
              <div className="glass-card glass-card-hover rounded-2xl p-6 sm:p-7 h-full flex flex-col justify-between gap-5">
                <div className="flex items-start justify-between gap-4">
                  <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-indigo-500/20 to-sky-500/20 border border-indigo-400/25 flex items-center justify-center text-sky-300 shrink-0">
                    <Award className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-medium bg-indigo-500/12 border border-indigo-400/25 text-indigo-200">
                    <BadgeCheck className="w-3.5 h-3.5 text-sky-400" aria-hidden="true" />
                    {item.highlight}
                  </span>
                </div>

                <div className="space-y-2">
                  <p className="text-xs font-mono uppercase tracking-wider text-slate-400">
                    {item.issuer}
                  </p>
                  <h3 className="text-lg sm:text-xl font-bold text-slate-50 leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-sm text-slate-400 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
