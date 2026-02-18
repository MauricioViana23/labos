
export type ExamStatus = 'Normal' | 'Acima' | 'Abaixo' | 'Limítrofe' | 'Pendente';
export type Priority = 'CRÍTICA' | 'ALTA' | 'MÉDIA' | 'BAIXA' | 'URGENTE';

export interface ExamRecord {
  name: string;
  category: string;
  unit: string;
  reference: string;
  values: {
    [date: string]: number | null;
  };
}

export interface PrescriptionItem {
  id: string;
  name: string;
  dosage: string;
  timing: string;
  duration: string;
  instructions: string;
  takenToday?: boolean;
}

export interface Goal {
  id: string;
  title: string;
  target: string;
  current: string;
  currentValue: number;
  targetValue: number;
  deadline: string;
  priority: Priority;
  progress: number;
  milestones: {
    description: string;
    date: string;
    completed: boolean;
  }[];
}

export interface CriticalFinding {
  id: string;
  title: string;
  category: string;
  stats: { label: string; value: string; ref: string }[];
  interpretation: string;
  action: string;
}

export interface Recommendation {
  id: string;
  priority: Priority;
  action: string;
  deadline: string;
  completed: boolean;
}
