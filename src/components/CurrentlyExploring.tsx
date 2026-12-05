import { Compass, Sparkles } from 'lucide-react';
import { learningTopics, type LearningTopic } from '../data/portfolio';
import { Reveal } from './Reveal';
import { SectionHeading } from './SectionHeading';

const categoryBadge: Record<LearningTopic['category'], string> = {
  'Core CS': 'bg-sky-500/10 text-sky-300 border-sky-400/25',
  Backend: 'bg-indigo-500/10 text-indigo-300 border-indigo-400/25',
  'AI Systems': 'bg-purple-500/10 text-purple-300 border-purple-400/25',
};

export function CurrentlyExploring() {
  return (
    <section id="exploring" className="py-20 sm:py-24 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Learning Roadmap"
            title="Currently Exploring"
            description="Active learning goals I am focusing on to grow as a software engineer and prepare for AI-driven systems."
            icon={<Compass className="w-3.5 h-3.5" aria-hidden="true" />}
          />
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {learningTopics.map((topic, idx) => (
            <Reveal key={topic.id} delayMs={idx * 55}>
              <div className="glass-card glass-card-hover rounded-2xl p-5 sm:p-6 h-full flex flex-col justify-between gap-4">
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`px-2.5 py-0.5 rounded-md text-[11px] font-mono border ${
                      categoryBadge[topic.category]
                    }`}
                  >
                    {topic.category}
                  </span>
                  <span className="inline-flex items-center gap-1 text-[11px] font-mono text-slate-400">
                    <Sparkles className="w-3 h-3 text-sky-400" aria-hidden="true" />
                    Learning Goal
                  </span>
                </div>

                <div className="space-y-1.5">
                  <h3 className="text-base sm:text-lg font-semibold text-slate-100">
                    {topic.title}
                  </h3>
                  <p className="text-sm text-slate-400 leading-relaxed">
                    {topic.focus}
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
