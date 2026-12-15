import React, { useEffect, useMemo, useRef } from 'react';
import { ArrowLeft, ArrowRight, BookOpen, Check } from 'lucide-react';
import { ModuleLearn, SubjectLearn } from '../data/learnTypes';
import { getLearnSectionKey, MasteryStatus } from '../utils/syllabusHelpers';
import { MathText } from './MathText';
import {
  ActiveRecallList,
  AuthoritiesGrid,
  FlowDiagram,
  NoteWidget,
  TimelineView,
} from './NotesVisuals';

interface LearnReaderProps {
  subjectNotes: SubjectLearn;
  moduleNotes: ModuleLearn;
  mastery: Record<string, MasteryStatus>;
  onCycleMastery: (key: string) => void;
  onSelectModule: (moduleId: string) => void;
  onOpenSyllabusModule: (subjectId: string, moduleId: string) => void;
}

export const LearnReader: React.FC<LearnReaderProps> = ({
  subjectNotes,
  moduleNotes,
  mastery,
  onCycleMastery,
  onSelectModule,
  onOpenSyllabusModule,
}) => {
  const topRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    topRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, [moduleNotes.moduleId]);

  const currentIdx = subjectNotes.modules.findIndex(
    (m) => m.moduleId === moduleNotes.moduleId
  );
  const prevModule = currentIdx > 0 ? subjectNotes.modules[currentIdx - 1] : null;
  const nextModule =
    currentIdx >= 0 && currentIdx < subjectNotes.modules.length - 1
      ? subjectNotes.modules[currentIdx + 1]
      : null;

  const sectionStats = useMemo(() => {
    const total = moduleNotes.sections.length;
    let confident = 0;
    let shaky = 0;
    for (const sec of moduleNotes.sections) {
      const st = mastery[getLearnSectionKey(subjectNotes.subjectId, moduleNotes.moduleId, sec.id)];
      if (st === 'confident') confident += 1;
      else if (st === 'shaky') shaky += 1;
    }
    return {
      total,
      confident,
      shaky,
      pctConfident: total > 0 ? Math.round((confident / total) * 100) : 0,
      pctShaky: total > 0 ? Math.round((shaky / total) * 100) : 0,
    };
  }, [moduleNotes, subjectNotes.subjectId, mastery]);

  return (
    <div ref={topRef} className="flex-1 min-w-0">
      <div className="max-w-[840px] mx-auto w-full pb-16">
        {/* Module Header */}
        <header className="pb-6 border-b border-neutral-800/80">
          <div className="flex items-start justify-between gap-4">
            <div>
              <div className="text-[11px] font-mono uppercase tracking-wider text-neutral-500 mb-1.5">
                {moduleNotes.code} · {moduleNotes.year} · {moduleNotes.hours}
              </div>
              <h1 className="text-2xl sm:text-[28px] font-semibold text-neutral-100 tracking-tight leading-tight">
                <MathText text={moduleNotes.title} />
              </h1>
            </div>
            <button
              type="button"
              onClick={() => onOpenSyllabusModule(subjectNotes.subjectId, moduleNotes.moduleId)}
              aria-label="Open syllabus dot points"
              title="Open syllabus dot points"
              className="p-2 text-neutral-300 bg-[#121212] border border-neutral-800 rounded-lg hover:bg-neutral-800 hover:text-white transition-colors shrink-0 cursor-pointer no-print"
            >
              <BookOpen className="w-4 h-4" />
            </button>
          </div>
          <p className="mt-3 text-sm sm:text-[15px] text-neutral-300 leading-relaxed max-w-[75ch]">
            <MathText text={moduleNotes.overview} />
          </p>

          {sectionStats.total > 0 && (
            <div className="mt-4 space-y-1.5 no-print">
              <div className="flex items-center justify-between text-xs font-mono tabular-nums text-neutral-400">
                <div className="flex items-center gap-2.5">
                  <span className="text-emerald-400">
                    {sectionStats.confident}/{sectionStats.total} sections confident
                  </span>
                  {sectionStats.shaky > 0 && (
                    <>
                      <span aria-hidden="true" className="text-neutral-700">·</span>
                      <span className="text-amber-400">{sectionStats.shaky} shaky</span>
                    </>
                  )}
                </div>
                <span>{sectionStats.pctConfident}%</span>
              </div>
              <div className="h-1.5 w-full bg-[#161616] rounded-full overflow-hidden border border-neutral-800/80 flex">
                {sectionStats.pctConfident > 0 && (
                  <div
                    className="h-full bg-emerald-400 transition-all duration-300"
                    style={{ width: `${sectionStats.pctConfident}%` }}
                  />
                )}
                {sectionStats.pctShaky > 0 && (
                  <div
                    className="h-full bg-amber-400/70 transition-all duration-300"
                    style={{ width: `${sectionStats.pctShaky}%` }}
                  />
                )}
              </div>
            </div>
          )}

          {moduleNotes.startHere && (
            <div className="mt-4 bg-[#121212] border border-neutral-800 rounded-xl px-4 py-3.5">
              <div className="text-[11px] font-mono uppercase tracking-wider text-neutral-400 mb-1">
                Start from scratch
              </div>
              <p className="text-[13.5px] text-neutral-200 leading-relaxed">
                <MathText text={moduleNotes.startHere} />
              </p>
            </div>
          )}
        </header>

        {/* Quick Section Jump Links */}
        {moduleNotes.sections.length > 1 && (
          <nav aria-label="Lesson path" className="py-5 border-b border-neutral-800/80 no-print">
            <div className="text-[11px] font-mono uppercase tracking-wider text-neutral-500 mb-2.5">
              Lesson path
            </div>
            <div className="flex flex-wrap gap-2">
              {moduleNotes.sections.map((sec, idx) => (
                <a
                  key={sec.id}
                  href={`#learn-${sec.id}`}
                  className="px-3 py-1.5 text-xs text-neutral-300 bg-[#121212] border border-neutral-800 rounded-lg hover:border-neutral-600 hover:text-white transition-colors"
                >
                  <span className="font-mono text-neutral-500 mr-1.5">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <MathText text={sec.title} />
                </a>
              ))}
            </div>
          </nav>
        )}

        {/* Core Takeaways */}
        {moduleNotes.examFocus.length > 0 && (
          <section className="py-6 border-b border-neutral-800/80">
            <div className="text-[11px] font-mono uppercase tracking-wider text-neutral-400 mb-3">
              Core ideas you will master
            </div>
            <ul className="bg-[#121212] border border-neutral-800 rounded-xl px-5 py-4 space-y-2">
              {moduleNotes.examFocus.map((item, idx) => (
                <li
                  key={idx}
                  className="text-[13.5px] leading-[1.6] text-neutral-300 flex items-start gap-2.5"
                >
                  <span className="text-neutral-500 select-none shrink-0">•</span>
                  <span>
                    <MathText text={item} />
                  </span>
                </li>
              ))}
            </ul>
          </section>
        )}

        {/* Lesson Sections */}
        <div className="divide-y divide-neutral-800/80">
          {moduleNotes.sections.map((section) => {
            const secKey = getLearnSectionKey(
              subjectNotes.subjectId,
              moduleNotes.moduleId,
              section.id
            );
            const secStatus = mastery[secKey];

            return (
              <section
                key={section.id}
                id={`learn-${section.id}`}
                className="py-8 scroll-mt-20 space-y-6"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="text-[11px] font-mono text-neutral-500 tabular-nums">
                      {section.syllabusTag}
                    </div>
                    <button
                      type="button"
                      onClick={() => onCycleMastery(secKey)}
                      aria-label={`Section status: ${secStatus ?? 'not started'}. Click to cycle.`}
                      className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-[11px] font-mono rounded-md border transition-colors cursor-pointer no-print ${
                        secStatus === 'confident'
                          ? 'text-emerald-300 bg-[#0F1E18] border-emerald-500/40'
                          : secStatus === 'shaky'
                            ? 'text-amber-300 bg-[#1A1610] border-amber-500/40'
                            : 'text-neutral-400 bg-[#121212] border-neutral-800 hover:border-neutral-600 hover:text-neutral-200'
                      }`}
                    >
                      {secStatus === 'confident' && <Check className="w-3 h-3" />}
                      {secStatus === 'shaky' && <span className="leading-none">~</span>}
                      <span>
                        {secStatus === 'confident'
                          ? 'Confident'
                          : secStatus === 'shaky'
                            ? 'Shaky'
                            : 'Mark progress'}
                      </span>
                    </button>
                  </div>
                  <h2 className="mt-1 text-lg sm:text-[20px] font-semibold text-neutral-100 leading-snug">
                    <MathText text={section.title} />
                  </h2>
                  <p className="mt-2.5 text-[14px] text-neutral-300 leading-relaxed max-w-[75ch]">
                    <MathText text={section.summary} />
                  </p>
                </div>

              {/* Structured Teaching Points */}
              <div className="space-y-6">
                {section.points.map((pt, pIdx) => (
                  <div key={pIdx} className="space-y-2.5">
                    <h3 className="text-[15px] font-semibold text-neutral-100">
                      <MathText text={pt.heading} />
                    </h3>
                    <p className="text-[14px] leading-[1.7] text-neutral-300 max-w-[75ch]">
                      <MathText text={pt.explanation} />
                    </p>

                    {pt.analogy && (
                      <div className="border-l-2 border-neutral-600 pl-3.5 py-0.5 text-[13px] text-neutral-300 leading-relaxed max-w-[72ch]">
                        <span className="font-medium text-neutral-100">Think of it like: </span>
                        <MathText text={pt.analogy} />
                      </div>
                    )}

                    {pt.bullets && pt.bullets.length > 0 && (
                      <ul className="pt-0.5 space-y-2">
                        {pt.bullets.map((bullet, bIdx) => (
                          <li
                            key={bIdx}
                            className="text-[13.5px] leading-[1.65] text-neutral-200 flex items-start gap-2.5"
                          >
                            <span className="text-neutral-500 select-none shrink-0">•</span>
                            <span>
                              <MathText text={bullet} />
                            </span>
                          </li>
                        ))}
                      </ul>
                    )}

                    {pt.example && (
                      <div className="mt-2 bg-[#121212] border border-neutral-800 rounded-lg px-4 py-3 text-[13px] text-neutral-300 leading-relaxed">
                        <span className="font-medium text-neutral-100">Example: </span>
                        <MathText text={pt.example} />
                      </div>
                    )}

                    {pt.workedExample && (
                      <div className="mt-2 bg-[#121212] border border-neutral-800 rounded-xl px-4 py-3.5 space-y-2.5">
                        <div className="text-[11px] font-mono uppercase tracking-wider text-neutral-400">
                          <MathText text={pt.workedExample.title ?? 'Step-by-step worked example'} />
                        </div>
                        <div className="text-[13.5px] font-medium text-neutral-100 leading-relaxed">
                          <MathText text={pt.workedExample.problem} />
                        </div>
                        <ol className="space-y-1.5 border-t border-neutral-800/80 pt-2.5">
                          {pt.workedExample.steps.map((step, sIdx) => (
                            <li
                              key={sIdx}
                              className="text-[13px] leading-relaxed text-neutral-300 flex items-start gap-2.5"
                            >
                              <span className="text-[11px] font-mono text-neutral-500 pt-0.5 shrink-0 tabular-nums">
                                {sIdx + 1}.
                              </span>
                              <span>
                                <MathText text={step} />
                              </span>
                            </li>
                          ))}
                        </ol>
                        {pt.workedExample.answer && (
                          <div className="border-t border-neutral-800/80 pt-2 text-[13px] text-neutral-100 leading-relaxed">
                            <span className="font-medium text-neutral-400">Result: </span>
                            <MathText text={pt.workedExample.answer} />
                          </div>
                        )}
                      </div>
                    )}

                    {pt.commonMistake && (
                      <div className="mt-2 bg-[#121212] border border-neutral-800 rounded-lg px-4 py-3 text-[13px] space-y-1 leading-relaxed">
                        <div className="text-neutral-400">
                          <span className="font-medium text-neutral-200">Common trap: </span>
                          <MathText text={pt.commonMistake.misconception} />
                        </div>
                        <div className="text-neutral-200">
                          <span className="font-medium text-neutral-100">Instead: </span>
                          <MathText text={pt.commonMistake.correction} />
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>

              {/* Formulas */}
              {section.formulas && section.formulas.length > 0 && (
                <div className="pt-1">
                  <div className="text-[11px] font-mono uppercase tracking-wider text-neutral-500 mb-2.5">
                    Key Formulas & Rules
                  </div>
                  <div className="grid grid-cols-1 gap-2.5">
                    {section.formulas.map((formula, fIdx) => (
                      <div
                        key={fIdx}
                        className="bg-[#121212] border border-neutral-800 rounded-lg px-4 py-3 text-[13.5px] text-neutral-100 overflow-x-auto"
                      >
                        <MathText text={formula} formulaMode />
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Comparison / Reference Table */}
              {section.table && (
                <div className="pt-1">
                  {section.table.caption && (
                    <div className="text-[11px] font-mono uppercase tracking-wider text-neutral-500 mb-2.5">
                      <MathText text={section.table.caption} />
                    </div>
                  )}
                  <div className="overflow-x-auto border border-neutral-800 rounded-xl bg-[#121212]">
                    <table className="w-full text-left border-collapse text-[13px]">
                      <thead>
                        <tr className="border-b border-neutral-800">
                          {section.table.headers.map((h, hIdx) => (
                            <th
                              key={hIdx}
                              className="px-4 py-2.5 font-medium text-neutral-200 whitespace-nowrap"
                            >
                              <MathText text={h} />
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-neutral-800/80">
                        {section.table.rows.map((row, rIdx) => (
                          <tr key={rIdx}>
                            {row.map((cell, cIdx) => (
                              <td
                                key={cIdx}
                                className={`px-4 py-2.5 leading-relaxed align-top ${
                                  cIdx === 0
                                    ? 'font-medium text-neutral-100 whitespace-nowrap'
                                    : 'text-neutral-300'
                                }`}
                              >
                                <MathText text={cell} />
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {/* Process Flow Diagram */}
              {section.flow && (
                <FlowDiagram caption={section.flow.caption} steps={section.flow.steps} />
              )}

              {/* Chronological Timeline */}
              {section.timeline && (
                <TimelineView
                  caption={section.timeline.caption}
                  events={section.timeline.events}
                />
              )}

              {/* Interactive Sandbox / Visualiser */}
              {section.widget && <NoteWidget type={section.widget} />}

              {/* Key Legislation / Cases / Case Studies */}
              {section.authorities && section.authorities.items.length > 0 && (
                <AuthoritiesGrid
                  caption={section.authorities.caption}
                  items={section.authorities.items}
                />
              )}

              {/* Key Terms */}
              {section.keyTerms && section.keyTerms.length > 0 && (
                <div className="pt-1">
                  <div className="text-[11px] font-mono uppercase tracking-wider text-neutral-500 mb-2.5">
                    Plain-English Glossary
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {section.keyTerms.map((kt, kIdx) => (
                      <div
                        key={kIdx}
                        className="bg-[#121212] border border-neutral-800 rounded-lg px-4 py-3"
                      >
                        <div className="text-[13px] font-semibold text-neutral-100">
                          <MathText text={kt.term} />
                        </div>
                        <div className="mt-1 text-[12.5px] leading-relaxed text-neutral-400">
                          <MathText text={kt.definition} />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Active Recall Checkpoints */}
              {section.recall && section.recall.length > 0 && (
                <ActiveRecallList items={section.recall} />
              )}
              </section>
            );
          })}
        </div>

        {/* Previous / Next Module Footer */}
        {(prevModule || nextModule) && (
          <footer className="mt-4 pt-6 border-t border-neutral-800/80 grid grid-cols-1 sm:grid-cols-2 gap-3 no-print">
            {prevModule ? (
              <button
                type="button"
                onClick={() => onSelectModule(prevModule.moduleId)}
                className="flex items-center justify-between gap-3 p-4 bg-[#121212] border border-neutral-800 rounded-xl hover:border-neutral-600 transition-colors text-left cursor-pointer group"
              >
                <div className="min-w-0">
                  <div className="text-[11px] font-mono text-neutral-500 flex items-center gap-1.5">
                    <ArrowLeft className="w-3 h-3" />
                    <span>Previous · {prevModule.year}</span>
                  </div>
                  <div className="mt-1 text-sm font-medium text-neutral-200 group-hover:text-white truncate">
                    <MathText text={prevModule.title} />
                  </div>
                </div>
              </button>
            ) : (
              <div />
            )}

            {nextModule && (
              <button
                type="button"
                onClick={() => onSelectModule(nextModule.moduleId)}
                className="flex items-center justify-end gap-3 p-4 bg-[#121212] border border-neutral-800 rounded-xl hover:border-neutral-600 transition-colors text-right cursor-pointer group"
              >
                <div className="min-w-0">
                  <div className="text-[11px] font-mono text-neutral-500 flex items-center justify-end gap-1.5">
                    <span>Next · {nextModule.year}</span>
                    <ArrowRight className="w-3 h-3" />
                  </div>
                  <div className="mt-1 text-sm font-medium text-neutral-200 group-hover:text-white truncate">
                    <MathText text={nextModule.title} />
                  </div>
                </div>
              </button>
            )}
          </footer>
        )}
      </div>
    </div>
  );
};
