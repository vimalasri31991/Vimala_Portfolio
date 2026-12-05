import { BrainCircuit, Code, Database, Globe, Layers } from 'lucide-react';
import type { ReactNode } from 'react';
import { skillCategories, type SkillTier } from '../data/portfolio';
import { Reveal } from './Reveal';
import { SectionHeading } from './SectionHeading';

const categoryIcons: Record<string, ReactNode> = {
  programming: <Code className="w-5 h-5 text-indigo-300" aria-hidden="true" />,
  web: <Globe className="w-5 h-5 text-sky-300" aria-hidden="true" />,
  backend: <Database className="w-5 h-5 text-purple-300" aria-hidden="true" />,
  ai: <BrainCircuit className="w-5 h-5 text-cyan-300" aria-hidden="true" />,
};

function tierBadgeStyle(tier: SkillTier): string {
  if (tier === 'foundational') {
    return 'bg-sky-500/10 text-sky-300 border-sky-400/25';
  }
  return 'bg-purple-500/12 text-purple-300 border-purple-400/25';
}

export function Skills() {
  return (
    <section id="skills" className="py-20 sm:py-24 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <SectionHeading
              eyebrow="Technical Skills"
              title="Foundations & Project Exposure"
              description="An honest view of my technical toolkit, clearly separating foundational concepts from hands-on project exposure."
              icon={<Layers className="w-3.5 h-3.5" aria-hidden="true" />}
            />

            {/* Legend */}
            <div className="flex flex-wrap items-center gap-3 pb-1 lg:mb-12">
              <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-medium bg-sky-500/10 border border-sky-400/25 text-sky-300">
                <span className="w-2 h-2 rounded-full bg-sky-400" aria-hidden="true" />
                Foundational Knowledge
              </span>
              <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-medium bg-purple-500/12 border border-purple-400/25 text-purple-300">
                <span className="w-2 h-2 rounded-full bg-purple-400" aria-hidden="true" />
                Project / Basic Exposure
              </span>
            </div>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {skillCategories.map((category, idx) => (
            <Reveal key={category.id} delayMs={idx * 70}>
              <div className="glass-card glass-card-hover rounded-2xl p-6 sm:p-7 h-full">
                <div className="flex items-start gap-3.5 mb-5">
                  <div className="w-10 h-10 rounded-xl bg-white/[0.05] border border-white/[0.09] flex items-center justify-center shrink-0">
                    {categoryIcons[category.id]}
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-slate-100">
                      {category.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-400 mt-0.5">
                      {category.subtitle}
                    </p>
                  </div>
                </div>

                <ul className="space-y-2.5">
                  {category.items.map((skill) => (
                    <li
                      key={skill.name}
                      className="flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl bg-white/[0.025] border border-white/[0.06] hover:border-white/[0.14] transition-colors"
                    >
                      <span className="text-sm font-medium text-slate-200">
                        {skill.name}
                      </span>
                      <span
                        className={`shrink-0 px-2.5 py-0.5 rounded-md text-[11px] font-mono border ${tierBadgeStyle(
                          skill.tier,
                        )}`}
                      >
                        {skill.qualifier}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
