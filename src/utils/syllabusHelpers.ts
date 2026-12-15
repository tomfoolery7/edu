import { SubjectNode, SyllabusModule } from '../data/types';

export type YearFilter = 'All' | 'Year 11' | 'Year 12';

export type MasteryStatus = 'shaky' | 'confident';

export interface MasteryStats {
  total: number;
  confident: number;
  shaky: number;
  percentConfident: number;
  percentShaky: number;
}

export const getDotPointKey = (
  subjectId: string,
  moduleId: string,
  sectionIdx: number,
  dotPointIdx: number
): string => `${subjectId}::${moduleId}::${sectionIdx}::${dotPointIdx}`;

export const getLearnSectionKey = (
  subjectId: string,
  moduleId: string,
  sectionId: string
): string => `learn::${subjectId}::${moduleId}::${sectionId}`;

export const cycleMasteryStatus = (
  current: MasteryStatus | undefined
): MasteryStatus | null => {
  if (!current) return 'shaky';
  if (current === 'shaky') return 'confident';
  return null;
};

export const getModuleMasteryStats = (
  subjectId: string,
  module: SyllabusModule,
  mastery: Record<string, MasteryStatus>
): MasteryStats => {
  let total = 0;
  let confident = 0;
  let shaky = 0;

  module.syllabusSections.forEach((sec, sIdx) => {
    sec.dotPoints.forEach((_, dpIdx) => {
      total += 1;
      const st = mastery[getDotPointKey(subjectId, module.id, sIdx, dpIdx)];
      if (st === 'confident') confident += 1;
      else if (st === 'shaky') shaky += 1;
    });
  });

  return {
    total,
    confident,
    shaky,
    percentConfident: total > 0 ? Math.round((confident / total) * 100) : 0,
    percentShaky: total > 0 ? Math.round((shaky / total) * 100) : 0,
  };
};

export const getSubjectMasteryStats = (
  subject: SubjectNode,
  mastery: Record<string, MasteryStatus>,
  yearFilter: YearFilter = 'All'
): MasteryStats => {
  let total = 0;
  let confident = 0;
  let shaky = 0;

  subject.modules
    .filter((m) => yearFilter === 'All' || m.year === yearFilter)
    .forEach((mod) => {
      const mStats = getModuleMasteryStats(subject.id, mod, mastery);
      total += mStats.total;
      confident += mStats.confident;
      shaky += mStats.shaky;
    });

  return {
    total,
    confident,
    shaky,
    percentConfident: total > 0 ? Math.round((confident / total) * 100) : 0,
    percentShaky: total > 0 ? Math.round((shaky / total) * 100) : 0,
  };
};
