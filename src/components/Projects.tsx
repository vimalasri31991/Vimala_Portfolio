import { Award, FolderGit2, GraduationCap, Sparkles } from 'lucide-react';
import { featuredProjects, type ProjectItem } from '../data/portfolio';
import { Reveal } from './Reveal';
import { SectionHeading } from './SectionHeading';

const accentGlow: Record<ProjectItem['accent'], string> = {
  indigo: 'from-indigo-500/20 via-purple-500/10 to-transparent',
  sky: 'from-sky-500/20 via-indigo-500/10 to-transparent',
  violet: 'from-purple-500/20 via-sky-500/10 to-transparent',
};

const accentBorder: Record<ProjectItem['accent'], string> = {
  indigo: 'group-hover:border-indigo-400/40',
  sky: 'group-hover:border-sky-400/40',
  violet: 'group-hover:border-purple-400/40',
};

export function Projects() {
  return (
    <section id="projects" className="py-20 sm:py-24 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Featured Projects"
            title="Academic & Applied Projects"
            description="Projects where I explored full-stack integration, retrieval-augmented generation, and algorithmic problem solving."
            icon={<FolderGit2 className="w-3.5 h-3.5" aria-hidden="true" />}
          />
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {featuredProjects.map((project, idx) => (
            <Reveal key={project.id} delayMs={idx * 80} className="flex">
              <article
                className={`group relative glass-card glass-card-hover rounded-2xl p-6 sm:p-7 flex flex-col justify-between w-full overflow-hidden ${accentBorder[project.accent]}`}
              >
                {/* Top subtle gradient wash */}
                <div
                  aria-hidden="true"
                  className={`absolute inset-x-0 top-0 h-28 bg-gradient-to-b ${accentGlow[project.accent]} opacity-60 pointer-events-none`}
                />

                <div className="relative space-y-4">
                  {/* Label Row */}
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[11px] font-mono font-medium bg-white/[0.06] border border-white/[0.1] text-slate-300">
                      <GraduationCap className="w-3.5 h-3.5 text-sky-400" aria-hidden="true" />
                      {project.label}
                    </span>
                    <span className="text-xs font-mono text-slate-500">
                      0{idx + 1}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-slate-50 tracking-tight leading-snug">
                    {project.title}
                  </h3>

                  <p className="text-sm text-slate-300 leading-relaxed">
                    {project.summary}
                  </p>

                  {project.exposureNote ? (
                    <div className="p-3.5 rounded-xl bg-white/[0.03] border border-white/[0.07] text-xs text-slate-400 leading-relaxed">
                      <span className="inline-flex items-center gap-1.5 text-indigo-300 font-medium mb-1">
                        <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                        Exposure Areas
                      </span>
                      <p>{project.exposureNote}</p>
                    </div>
                  ) : null}

                  {project.achievementNote ? (
                    <div className="p-3.5 rounded-xl bg-sky-500/10 border border-sky-400/20 text-xs text-sky-200 leading-relaxed flex items-start gap-2">
                      <Award className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{project.achievementNote}</span>
                    </div>
                  ) : null}
                </div>

                {/* Tech Tags */}
                <div className="relative pt-6 mt-6 border-t border-white/[0.07]">
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 rounded-md text-xs font-mono bg-[#0b0e18] border border-white/[0.09] text-slate-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
