import { supabase } from './supabase';
import type { ExamRecord, PrescriptionItem, Goal, CriticalFinding, Recommendation } from '../types';

// ============================================================
// EXAM RECORDS
// ============================================================

interface ExamRecordRow {
  id: number;
  name: string;
  category: string;
  unit: string;
  reference: string;
  values: Record<string, number | null>;
  sort_order: number;
}

function rowToExamRecord(row: ExamRecordRow): ExamRecord {
  return {
    name: row.name,
    category: row.category,
    unit: row.unit,
    reference: row.reference,
    values: row.values,
  };
}

export async function fetchExamRecords(): Promise<ExamRecord[]> {
  const { data, error } = await supabase
    .from('exam_records')
    .select('*')
    .order('sort_order', { ascending: true });

  if (error) throw error;
  return (data as ExamRecordRow[]).map(rowToExamRecord);
}

// ============================================================
// PRESCRIPTION ITEMS (medications and supplements)
// ============================================================

interface PrescriptionItemRow {
  id: string;
  type: 'medication' | 'supplement';
  name: string;
  dosage: string;
  timing: string;
  duration: string;
  instructions: string;
  taken_today: boolean;
  sort_order: number;
}

function rowToPrescriptionItem(row: PrescriptionItemRow): PrescriptionItem {
  return {
    id: row.id,
    name: row.name,
    dosage: row.dosage,
    timing: row.timing,
    duration: row.duration,
    instructions: row.instructions,
    takenToday: row.taken_today,
  };
}

export async function fetchMedications(): Promise<PrescriptionItem[]> {
  const { data, error } = await supabase
    .from('prescription_items')
    .select('*')
    .eq('type', 'medication')
    .order('sort_order', { ascending: true });

  if (error) throw error;
  return (data as PrescriptionItemRow[]).map(rowToPrescriptionItem);
}

export async function fetchSupplements(): Promise<PrescriptionItem[]> {
  const { data, error } = await supabase
    .from('prescription_items')
    .select('*')
    .eq('type', 'supplement')
    .order('sort_order', { ascending: true });

  if (error) throw error;
  return (data as PrescriptionItemRow[]).map(rowToPrescriptionItem);
}

export async function addPrescriptionItem(
  item: Omit<PrescriptionItem, 'id'>,
  type: 'medication' | 'supplement'
): Promise<PrescriptionItem> {
  const newId = Date.now().toString(36) + Math.random().toString(36).slice(2);
  const row = {
    id: newId,
    type,
    name: item.name,
    dosage: item.dosage,
    timing: item.timing,
    duration: item.duration,
    instructions: item.instructions,
    taken_today: item.takenToday ?? false,
    sort_order: Date.now(),
  };

  const { data, error } = await supabase
    .from('prescription_items')
    .insert(row)
    .select()
    .single();

  if (error) throw error;
  return rowToPrescriptionItem(data as PrescriptionItemRow);
}

export async function deletePrescriptionItem(id: string): Promise<void> {
  const { error } = await supabase
    .from('prescription_items')
    .delete()
    .eq('id', id);

  if (error) throw error;
}

// ============================================================
// GOALS
// ============================================================

export async function fetchGoals(): Promise<Goal[]> {
  const { data, error } = await supabase
    .from('goals')
    .select('*')
    .order('created_at', { ascending: true });

  if (error) throw error;

  return (data as any[]).map((row) => ({
    id: row.id,
    title: row.title,
    target: row.target,
    current: row.current,
    currentValue: Number(row.current_value),
    targetValue: Number(row.target_value),
    deadline: row.deadline,
    priority: row.priority,
    progress: row.progress,
    milestones: row.milestones ?? [],
  } as Goal));
}

export async function addGoal(goal: Omit<Goal, 'id' | 'milestones' | 'progress'>): Promise<Goal> {
  const newId = Math.random().toString(36).substr(2, 9);
  const row = {
    id: newId,
    title: goal.title,
    target: goal.target,
    current: goal.current ?? '',
    current_value: goal.currentValue ?? 0,
    target_value: goal.targetValue ?? 0,
    deadline: goal.deadline ?? '',
    priority: goal.priority,
    progress: 0,
    milestones: [],
  };

  const { data, error } = await supabase
    .from('goals')
    .insert(row)
    .select()
    .single();

  if (error) throw error;

  return {
    id: data.id,
    title: data.title,
    target: data.target,
    current: data.current,
    currentValue: Number(data.current_value),
    targetValue: Number(data.target_value),
    deadline: data.deadline,
    priority: data.priority,
    progress: data.progress,
    milestones: data.milestones ?? [],
  };
}

export async function updateGoal(id: string, changes: Partial<Goal>): Promise<void> {
  const row: Record<string, unknown> = {};
  if (changes.title !== undefined)        row.title         = changes.title;
  if (changes.target !== undefined)       row.target        = changes.target;
  if (changes.current !== undefined)      row.current       = changes.current;
  if (changes.currentValue !== undefined) row.current_value = changes.currentValue;
  if (changes.targetValue !== undefined)  row.target_value  = changes.targetValue;
  if (changes.deadline !== undefined)     row.deadline      = changes.deadline;
  if (changes.priority !== undefined)     row.priority      = changes.priority;
  if (changes.progress !== undefined)     row.progress      = changes.progress;
  if (changes.milestones !== undefined)   row.milestones    = changes.milestones;

  const { error } = await supabase
    .from('goals')
    .update(row)
    .eq('id', id);

  if (error) throw error;
}

export async function deleteGoal(id: string): Promise<void> {
  const { error } = await supabase
    .from('goals')
    .delete()
    .eq('id', id);

  if (error) throw error;
}

// ============================================================
// CRITICAL FINDINGS
// ============================================================

export async function fetchFindings(): Promise<CriticalFinding[]> {
  const { data, error } = await supabase
    .from('critical_findings')
    .select('*')
    .order('created_at', { ascending: true });

  if (error) throw error;

  return (data as any[]).map((row) => ({
    id: row.id,
    title: row.title,
    category: row.category,
    stats: row.stats ?? [],
    interpretation: row.interpretation,
    action: row.action,
  } as CriticalFinding));
}

export async function addFinding(finding: Omit<CriticalFinding, 'id'>): Promise<CriticalFinding> {
  const newId = Math.random().toString(36).substr(2, 9);
  const row = {
    id: newId,
    title: finding.title,
    category: finding.category,
    stats: finding.stats ?? [],
    interpretation: finding.interpretation,
    action: finding.action,
  };

  const { data, error } = await supabase
    .from('critical_findings')
    .insert(row)
    .select()
    .single();

  if (error) throw error;

  return {
    id: data.id,
    title: data.title,
    category: data.category,
    stats: data.stats ?? [],
    interpretation: data.interpretation,
    action: data.action,
  };
}

export async function updateFinding(id: string, changes: Partial<CriticalFinding>): Promise<void> {
  const row: Record<string, unknown> = {};
  if (changes.title !== undefined)          row.title          = changes.title;
  if (changes.category !== undefined)       row.category       = changes.category;
  if (changes.stats !== undefined)          row.stats          = changes.stats;
  if (changes.interpretation !== undefined) row.interpretation = changes.interpretation;
  if (changes.action !== undefined)         row.action         = changes.action;

  const { error } = await supabase
    .from('critical_findings')
    .update(row)
    .eq('id', id);

  if (error) throw error;
}

export async function deleteFinding(id: string): Promise<void> {
  const { error } = await supabase
    .from('critical_findings')
    .delete()
    .eq('id', id);

  if (error) throw error;
}

// ============================================================
// RECOMMENDATIONS
// ============================================================

export async function fetchRecommendations(): Promise<Recommendation[]> {
  const { data, error } = await supabase
    .from('recommendations')
    .select('*')
    .order('created_at', { ascending: true });

  if (error) throw error;

  return (data as any[]).map((row) => ({
    id: row.id,
    priority: row.priority,
    action: row.action,
    deadline: row.deadline,
    completed: row.completed,
  } as Recommendation));
}

export async function addRecommendation(
  rec: Omit<Recommendation, 'id' | 'completed'>
): Promise<Recommendation> {
  const newId = Math.random().toString(36).substr(2, 9);
  const row = {
    id: newId,
    priority: rec.priority,
    action: rec.action,
    deadline: rec.deadline,
    completed: false,
  };

  const { data, error } = await supabase
    .from('recommendations')
    .insert(row)
    .select()
    .single();

  if (error) throw error;

  return {
    id: data.id,
    priority: data.priority,
    action: data.action,
    deadline: data.deadline,
    completed: data.completed,
  };
}

export async function updateRecommendation(
  id: string,
  changes: Partial<Recommendation>
): Promise<void> {
  const row: Record<string, unknown> = {};
  if (changes.priority !== undefined)  row.priority  = changes.priority;
  if (changes.action !== undefined)    row.action    = changes.action;
  if (changes.deadline !== undefined)  row.deadline  = changes.deadline;
  if (changes.completed !== undefined) row.completed = changes.completed;

  const { error } = await supabase
    .from('recommendations')
    .update(row)
    .eq('id', id);

  if (error) throw error;
}

export async function deleteRecommendation(id: string): Promise<void> {
  const { error } = await supabase
    .from('recommendations')
    .delete()
    .eq('id', id);

  if (error) throw error;
}

// ============================================================
// CLINICAL NOTE (app_settings)
// ============================================================

export async function fetchClinicalNote(): Promise<string> {
  const { data, error } = await supabase
    .from('app_settings')
    .select('value')
    .eq('key', 'clinical_note')
    .single();

  if (error) throw error;
  return data?.value ?? '';
}

export async function saveClinicalNote(note: string): Promise<void> {
  const { error } = await supabase
    .from('app_settings')
    .upsert({ key: 'clinical_note', value: note, updated_at: new Date().toISOString() });

  if (error) throw error;
}
