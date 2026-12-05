import { useState } from 'react';
import { Code2, Cpu, FileCode2, Layers } from 'lucide-react';

interface EditorTab {
  id: 'profile' | 'rag' | 'backend';
  filename: string;
  language: string;
  badge: string;
  lines: Array<{
    tokens: Array<{ text: string; className?: string }>;
  }>;
  footerNote: string;
}

const tabs: EditorTab[] = [
  {
    id: 'profile',
    filename: 'profile.ts',
    language: 'TypeScript',
    badge: 'Academic Overview',
    footerNote: 'B.Tech 2nd Year · KL University · Class of 2029',
    lines: [
      {
        tokens: [
          { text: 'const ', className: 'text-purple-400' },
          { text: 'student', className: 'text-sky-300' },
          { text: ' = {', className: 'text-slate-300' },
        ],
      },
      {
        tokens: [
          { text: '  name: ', className: 'text-slate-400' },
          { text: '"Vimala Sri Nimmalapudi"', className: 'text-emerald-300' },
          { text: ',', className: 'text-slate-400' },
        ],
      },
      {
        tokens: [
          { text: '  degree: ', className: 'text-slate-400' },
          { text: '"B.Tech (Second Year)"', className: 'text-emerald-300' },
          { text: ',', className: 'text-slate-400' },
        ],
      },
      {
        tokens: [
          { text: '  university: ', className: 'text-slate-400' },
          { text: '"KL University"', className: 'text-emerald-300' },
          { text: ',', className: 'text-slate-400' },
        ],
      },
      {
        tokens: [
          { text: '  specialization: ', className: 'text-slate-400' },
          { text: '"Agentic AI & Autonomous Mobility"', className: 'text-emerald-300' },
          { text: ',', className: 'text-slate-400' },
        ],
      },
      {
        tokens: [
          { text: '  courseworkStarted: ', className: 'text-slate-400' },
          { text: 'false', className: 'text-amber-300' },
          { text: ', ', className: 'text-slate-400' },
          { text: '// upcoming track', className: 'text-slate-500 italic' },
        ],
      },
      {
        tokens: [
          { text: '  focus: [', className: 'text-slate-400' },
          { text: '"Python"', className: 'text-emerald-300' },
          { text: ', ', className: 'text-slate-400' },
          { text: '"Java"', className: 'text-emerald-300' },
          { text: ', ', className: 'text-slate-400' },
          { text: '"Backend"', className: 'text-emerald-300' },
          { text: ', ', className: 'text-slate-400' },
          { text: '"RAG / AI"', className: 'text-emerald-300' },
          { text: '],', className: 'text-slate-400' },
        ],
      },
      {
        tokens: [{ text: '};', className: 'text-slate-300' }],
      },
    ],
  },
  {
    id: 'rag',
    filename: 'rag_pipeline.py',
    language: 'Python',
    badge: 'RAG Workflow',
    footerNote: 'NxtWave Kaggle Intelligent RAG Project · Score: 86',
    lines: [
      {
        tokens: [
          { text: '# HR Policy Document Q&A Pipeline', className: 'text-slate-500 italic' },
        ],
      },
      {
        tokens: [
          { text: 'def ', className: 'text-purple-400' },
          { text: 'answer_policy_query', className: 'text-sky-300' },
          { text: '(question: ', className: 'text-slate-300' },
          { text: 'str', className: 'text-amber-300' },
          { text: '):', className: 'text-slate-300' },
        ],
      },
      {
        tokens: [
          { text: '    chunks', className: 'text-slate-200' },
          { text: ' = ', className: 'text-slate-400' },
          { text: 'process_and_chunk', className: 'text-indigo-300' },
          { text: '(hr_documents)', className: 'text-slate-300' },
        ],
      },
      {
        tokens: [
          { text: '    vectors', className: 'text-slate-200' },
          { text: ' = ', className: 'text-slate-400' },
          { text: 'generate_embeddings', className: 'text-indigo-300' },
          { text: '(chunks)', className: 'text-slate-300' },
        ],
      },
      {
        tokens: [
          { text: '    context', className: 'text-slate-200' },
          { text: ' = ', className: 'text-slate-400' },
          { text: 'retrieve_relevant', className: 'text-indigo-300' },
          { text: '(question, vectors)', className: 'text-slate-300' },
        ],
      },
      {
        tokens: [
          { text: '    return ', className: 'text-purple-400' },
          { text: 'generate_grounded_answer', className: 'text-sky-300' },
          { text: '(question, context)', className: 'text-slate-300' },
        ],
      },
    ],
  },
  {
    id: 'backend',
    filename: 'civiclens_api.py',
    language: 'FastAPI',
    badge: 'Project Exposure',
    footerNote: 'React · TypeScript · FastAPI · Supabase · Gemini Vision',
    lines: [
      {
        tokens: [
          { text: '# CivicLens AI — Backend Integration Exposure', className: 'text-slate-500 italic' },
        ],
      },
      {
        tokens: [
          { text: '@app.post', className: 'text-purple-400' },
          { text: '("', className: 'text-slate-300' },
          { text: '/api/reports', className: 'text-emerald-300' },
          { text: '")', className: 'text-slate-300' },
        ],
      },
      {
        tokens: [
          { text: 'async def ', className: 'text-purple-400' },
          { text: 'submit_civic_report', className: 'text-sky-300' },
          { text: '(payload, user=Depends(verify_auth)):', className: 'text-slate-300' },
        ],
      },
      {
        tokens: [
          { text: '    vision_tags', className: 'text-slate-200' },
          { text: ' = ', className: 'text-slate-400' },
          { text: 'analyze_issue_image', className: 'text-indigo-300' },
          { text: '(payload.image)', className: 'text-slate-300' },
        ],
      },
      {
        tokens: [
          { text: '    saved', className: 'text-slate-200' },
          { text: ' = ', className: 'text-slate-400' },
          { text: 'supabase_store', className: 'text-indigo-300' },
          { text: '(payload, vision_tags, user.id)', className: 'text-slate-300' },
        ],
      },
      {
        tokens: [
          { text: '    return ', className: 'text-purple-400' },
          { text: '{"status": "recorded", "report": saved}', className: 'text-emerald-300' },
        ],
      },
    ],
  },
];

export function CodeShowcase() {
  const [activeId, setActiveId] = useState<EditorTab['id']>('profile');
  const activeTab = tabs.find((t) => t.id === activeId) ?? tabs[0];

  return (
    <div className="relative">
      {/* Ambient soft glow behind editor */}
      <div
        aria-hidden="true"
        className="absolute -inset-3 rounded-3xl bg-gradient-to-tr from-indigo-500/20 via-purple-500/15 to-sky-500/20 blur-2xl opacity-75 pointer-events-none"
      />

      <div className="relative glass-card rounded-2xl overflow-hidden border border-white/[0.1]">
        {/* Window Top Chrome */}
        <div className="flex items-center justify-between px-4 py-3 bg-white/[0.03] border-b border-white/[0.08]">
          <div className="flex items-center gap-2" aria-hidden="true">
            <span className="w-2.5 h-2.5 rounded-full bg-rose-400/70" />
            <span className="w-2.5 h-2.5 rounded-full bg-amber-400/70" />
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/70" />
          </div>
          <span className="text-[11px] font-mono text-slate-400 flex items-center gap-1.5">
            <Code2 className="w-3.5 h-3.5 text-indigo-400" aria-hidden="true" />
            {activeTab.badge}
          </span>
        </div>

        {/* File Tabs */}
        <div
          role="tablist"
          aria-label="Developer code preview tabs"
          className="flex flex-wrap items-center gap-1 px-2.5 sm:px-3 pt-2.5 bg-[#070910]/80 border-b border-white/[0.07]"
        >
          {tabs.map((tab) => {
            const selected = tab.id === activeTab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setActiveId(tab.id)}
                className={`inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 text-[11px] sm:text-xs font-mono rounded-t-lg border-t border-x transition-colors whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 ${
                  selected
                    ? 'bg-[#0b0e17] text-slate-100 border-white/[0.1]'
                    : 'bg-transparent text-slate-500 border-transparent hover:text-slate-300'
                }`}
              >
                <FileCode2
                  className={`w-3.5 h-3.5 ${
                    selected ? 'text-sky-400' : 'text-slate-500'
                  }`}
                  aria-hidden="true"
                />
                {tab.filename}
              </button>
            );
          })}
        </div>

        {/* Code Body */}
        <div
          role="tabpanel"
          className="bg-[#0b0e17]/95 px-4 py-5 font-mono text-xs sm:text-[13px] leading-6 overflow-x-auto min-h-[248px]"
        >
          {activeTab.lines.map((line, index) => (
            <div key={index} className="flex items-start gap-4">
              <span
                aria-hidden="true"
                className="select-none w-5 text-right text-slate-600 shrink-0"
              >
                {index + 1}
              </span>
              <pre className="whitespace-pre text-slate-200">
                {line.tokens.map((token, tIdx) => (
                  <span key={tIdx} className={token.className ?? ''}>
                    {token.text}
                  </span>
                ))}
              </pre>
            </div>
          ))}
        </div>

        {/* Status Bar */}
        <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 bg-white/[0.025] border-t border-white/[0.07] text-[11px] font-mono text-slate-400">
          <span className="inline-flex items-center gap-1.5">
            <Cpu className="w-3.5 h-3.5 text-purple-400" aria-hidden="true" />
            {activeTab.footerNote}
          </span>
          <span className="inline-flex items-center gap-1.5 text-sky-300/90">
            <Layers className="w-3.5 h-3.5" aria-hidden="true" />
            {activeTab.language}
          </span>
        </div>
      </div>
    </div>
  );
}
