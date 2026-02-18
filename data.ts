
import { ExamRecord, PrescriptionItem, Goal, CriticalFinding, Recommendation } from './types';

export const EXAM_DATES = ['Jun/2025', 'Jul/2025', 'Nov/2025', 'Fev/2026'];

export const INITIAL_EXAM_DATA: ExamRecord[] = [
  // Hematologia
  { category: 'Hemograma', name: 'Eritrócitos', unit: '10^6/µL', reference: '4.50-5.50', values: { 'Jun/2025': 5.57, 'Nov/2025': 5.57, 'Fev/2026': 5.96 } },
  { category: 'Hemograma', name: 'Hemoglobina', unit: 'g/dL', reference: '13.0-17.0', values: { 'Jun/2025': 16.4, 'Nov/2025': 16.4, 'Fev/2026': 17.8 } },
  { category: 'Hemograma', name: 'Hematócrito', unit: '%', reference: '40.0-50.0', values: { 'Jun/2025': 49.1, 'Nov/2025': 49.1, 'Fev/2026': 53.9 } },
  { category: 'Hemograma', name: 'RDW', unit: '%', reference: '11.6-14.0', values: { 'Jun/2025': 13.7, 'Nov/2025': 13.7, 'Fev/2026': 14.6 } },
  { category: 'Hemograma', name: 'Leucócitos', unit: '/µL', reference: '4000-10000', values: { 'Jun/2025': 5480, 'Nov/2025': 5480, 'Fev/2026': 7020 } },
  { category: 'Hemograma', name: 'Plaquetas', unit: '/µL', reference: '150000-450000', values: { 'Jun/2025': 296000, 'Nov/2025': 296000, 'Fev/2026': 308000 } },
  
  // Perfil Lipídico
  { category: 'Perfil Lipídico', name: 'Colesterol Total', unit: 'mg/dL', reference: '< 190', values: { 'Nov/2025': 197, 'Fev/2026': 211 } },
  { category: 'Perfil Lipídico', name: 'LDL Colesterol', unit: 'mg/dL', reference: '< 130', values: { 'Nov/2025': 133, 'Fev/2026': 129 } },
  { category: 'Perfil Lipídico', name: 'HDL Colesterol', unit: 'mg/dL', reference: '> 40', values: { 'Nov/2025': 43, 'Fev/2026': 57 } },
  { category: 'Perfil Lipídico', name: 'Triglicérides', unit: 'mg/dL', reference: '< 150', values: { 'Nov/2025': 99, 'Fev/2026': 132 } },
  { category: 'Perfil Lipídico', name: 'Apolipoproteína B', unit: 'mg/dL', reference: '< 100', values: { 'Fev/2026': 115 } },

  // Tireoide
  { category: 'Função Tireoidiana', name: 'TSH', unit: 'µUI/mL', reference: '0.40-4.30', values: { 'Jun/2025': 6.03, 'Jul/2025': 3.33, 'Nov/2025': 4.36, 'Fev/2026': 4.74 } },
  { category: 'Função Tireoidiana', name: 'T4 Livre', unit: 'ng/dL', reference: '0.89-1.76', values: { 'Jun/2025': 1.38, 'Jul/2025': 1.27, 'Nov/2025': 1.30, 'Fev/2026': 1.23 } },

  // Hormônios Sexuais
  { category: 'Hormônios Sexuais', name: 'Testosterona Total', unit: 'ng/dL', reference: '164-753', values: { 'Jun/2025': 381.99, 'Jul/2025': 467.67, 'Nov/2025': 623.50 } },
  { category: 'Hormônios Sexuais', name: 'FSH', unit: 'mUI/mL', reference: '1.4-18.1', values: { 'Jun/2025': 5.9, 'Nov/2025': 1.3, 'Fev/2026': 0.3 } },
  { category: 'Hormônios Sexuais', name: 'LH', unit: 'mUI/mL', reference: '1.5-9.3', values: { 'Jun/2025': 5.8, 'Nov/2025': 0.7, 'Fev/2026': 0.12 } },
  { category: 'Hormônios Sexuais', name: 'Estradiol', unit: 'pg/mL', reference: '< 39.8', values: { 'Jul/2025': 12.1, 'Nov/2025': 16.9, 'Fev/2026': 50.1 } },

  // Renal e Hepática
  { category: 'Função Renal', name: 'Creatinina', unit: 'mg/dL', reference: '0.70-1.30', values: { 'Jun/2025': 1.07, 'Jul/2025': 1.10, 'Nov/2025': 0.94, 'Fev/2026': 1.16 } },
  { category: 'Função Renal', name: 'eGFR', unit: 'mL/min/1.73m²', reference: '> 90', values: { 'Nov/2025': 90, 'Fev/2026': 81 } },
  { category: 'Função Hepática', name: 'TGO (AST)', unit: 'U/L', reference: '< 34', values: { 'Jun/2025': 21, 'Nov/2025': 33, 'Fev/2026': 26 } },
  { category: 'Função Hepática', name: 'TGP (ALT)', unit: 'U/L', reference: '10-49', values: { 'Jun/2025': 18, 'Nov/2025': 18, 'Fev/2026': 21 } },

  // Vitaminas
  { category: 'Vitaminas', name: 'Vitamina D', unit: 'ng/mL', reference: '30-60', values: { 'Jun/2025': 31.42, 'Jul/2025': 29.64, 'Nov/2025': 62.48, 'Fev/2026': 77 } },
  { category: 'Vitaminas', name: 'Vitamina B12', unit: 'pg/mL', reference: '223-672', values: { 'Nov/2025': 601, 'Fev/2026': 570 } },
];

export const INITIAL_MEDICATIONS: PrescriptionItem[] = [
  { id: '1', name: 'Levotiroxina', dosage: '25mcg', timing: 'Manhã', duration: 'Contínuo', instructions: 'Em jejum 30min antes do café', takenToday: false },
  { id: '2', name: 'Anastrozol', dosage: '0.5mg', timing: 'Manhã', duration: '30 dias', instructions: 'Com alimentos', takenToday: false }
];

export const INITIAL_SUPPLEMENTS: PrescriptionItem[] = [
  { id: '3', name: 'Vitamina D3', dosage: '2000 UI', timing: 'Após almoço', duration: 'Contínuo', instructions: 'Gordura ajuda absorção' },
  { id: '4', name: 'Ômega 3', dosage: '1g', timing: 'Após jantar', duration: 'Contínuo', instructions: 'Livre de metais pesados' }
];

export const INITIAL_GOALS: Goal[] = [
  {
    id: 'g1',
    title: 'Normalizar TSH',
    target: 'TSH < 4.3 µUI/mL',
    current: '4.74',
    currentValue: 4.74,
    targetValue: 4.3,
    deadline: '2026-04-30',
    priority: 'ALTA',
    progress: 80,
    milestones: [
      { description: 'Iniciar levotiroxina', date: '2026-02-15', completed: true },
      { description: 'Refazer TSH', date: '2026-03-30', completed: false }
    ]
  },
  {
    id: 'g2',
    title: 'Reduzir Hematócrito',
    target: '< 50%',
    current: '53.9%',
    currentValue: 53.9,
    targetValue: 50,
    deadline: '2026-04-30',
    priority: 'CRÍTICA',
    progress: 10,
    milestones: [
      { description: 'Consultar Hematologista', date: '2026-02-25', completed: false }
    ]
  }
];

export const INITIAL_FINDINGS: CriticalFinding[] = [
  {
    id: 'cf1',
    title: 'POLICITEMIA SECUNDÁRIA',
    category: 'Hematologia',
    stats: [
      { label: 'Hemoglobina', value: '17.8', ref: '13-17' },
      { label: 'Hematócrito', value: '53.9%', ref: '40-50%' }
    ],
    interpretation: 'Aumento significativo de massa eritrocitária. Provável policitemia secundária.',
    action: 'Suspender TRT imediatamente. Agendar hematologia urgente.'
  }
];

export const INITIAL_RECOMMENDATIONS: Recommendation[] = [
  { id: 'r1', priority: 'URGENTE', action: 'Suspender TRT imediatamente', deadline: 'Hoje', completed: false },
  { id: 'r2', priority: 'URGENTE', action: 'Agendar hematologia', deadline: 'Esta semana', completed: false },
  { id: 'r3', priority: 'ALTA', action: 'Iniciar Levotiroxina 25mcg', deadline: 'Amanhã', completed: true }
];
