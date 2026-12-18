import type { GradeNumber } from '../types';

export interface PlanetStyle {
  id: GradeNumber;
  label: string;
  name: string;
  color: string;
  emissive: string;
}

export const planetStyles: PlanetStyle[] = [
  { id: 0, label: 'K', name: 'Sunbeam', color: '#7dd3fc', emissive: '#0284c7' },
  { id: 1, label: '1', name: 'Bluebird', color: '#93c5fd', emissive: '#2563eb' },
  { id: 2, label: '2', name: 'Brook', color: '#5eead4', emissive: '#0f766e' },
  { id: 3, label: '3', name: 'Marmalade', color: '#c4b5fd', emissive: '#6d28d9' },
  { id: 4, label: '4', name: 'Ember', color: '#67e8f9', emissive: '#0891b2' },
  { id: 5, label: '5', name: 'Comet', color: '#f0abfc', emissive: '#a21caf' },
];

export interface OrbitGrade extends PlanetStyle {
  correct: number;
  answered: number;
  moons: number;
  mastery: number;
}

export const SECTION_MILESTONES = [5, 10, 20] as const;

export function masteryRatio(correct: number, answered: number): number {
  if (answered <= 0) return 0;
  return Math.max(0, Math.min(1, correct / answered));
}

export function litMoons(correct: number, answered: number): number {
  if (answered <= 0 || correct <= 0) return 0;
  const ratio = masteryRatio(correct, answered);
  if (ratio >= 0.9) return 5;
  if (ratio >= 0.72) return 4;
  if (ratio >= 0.5) return 3;
  if (ratio >= 0.28) return 2;
  return 1;
}

export function decorateGrade(style: PlanetStyle, correct: number, answered: number): OrbitGrade {
  return {
    ...style,
    correct,
    answered,
    moons: litMoons(correct, answered),
    mastery: Math.round(masteryRatio(correct, answered) * 100),
  };
}

export function crossedSectionMilestone(before: number, after: number): boolean {
  return SECTION_MILESTONES.some((mark) => before < mark && after >= mark);
}

export function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function webglAvailable(): boolean {
  if (typeof document === 'undefined') return false;
  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2') || canvas.getContext('webgl');
    return Boolean(gl);
  } catch {
    return false;
  }
}
