import { StageYear } from './types';

export interface LearnKeyTerm {
  term: string;
  definition: string;
}

export interface LearnTable {
  caption?: string;
  headers: string[];
  rows: string[][];
}

export interface LearnWorkedExample {
  title?: string;
  problem: string;
  steps: string[];
  answer?: string;
}

export interface LearnCommonMistake {
  misconception: string;
  correction: string;
}

export interface LearnPoint {
  heading: string;
  explanation: string;
  analogy?: string;
  bullets?: string[];
  example?: string;
  workedExample?: LearnWorkedExample;
  commonMistake?: LearnCommonMistake;
}

export interface LearnFlowStep {
  title: string;
  detail: string;
}

export interface LearnTimelineEvent {
  date: string;
  title: string;
  detail: string;
}

export interface LearnAuthority {
  name: string;
  kind: 'Legislation' | 'Case' | 'Treaty' | 'Case Study' | 'Experiment';
  summary: string;
}

export interface LearnRecallItem {
  question: string;
  answer: string;
}

export type LearnWidgetType =
  | 'break-even'
  | 'financial-ratios'
  | 'court-hierarchy'
  | 'risk-matrix'
  | 'sql-sandbox'
  | 'expert-system'
  | 'projectile-motion'
  | 'snell-optics'
  | 'special-relativity'
  | 'trig-unit-circle'
  | 'calculus-curve'
  | 'normal-zscore'
  | 'essay-architect'
  | 'craft-modes';

export interface LearnSection {
  id: string;
  title: string;
  syllabusTag: string;
  summary: string;
  points: LearnPoint[];
  flow?: {
    caption?: string;
    steps: LearnFlowStep[];
  };
  timeline?: {
    caption?: string;
    events: LearnTimelineEvent[];
  };
  authorities?: {
    caption?: string;
    items: LearnAuthority[];
  };
  widget?: LearnWidgetType;
  formulas?: string[];
  table?: LearnTable;
  keyTerms?: LearnKeyTerm[];
  recall?: LearnRecallItem[];
}

export interface ModuleLearn {
  moduleId: string;
  code: string;
  title: string;
  year: StageYear;
  hours: string;
  overview: string;
  startHere?: string;
  examFocus: string[];
  sections: LearnSection[];
}

export interface SubjectLearn {
  subjectId: string;
  subjectName: string;
  code: string;
  overview: string;
  modules: ModuleLearn[];
}
