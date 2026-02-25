import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import * as svc from '../lib/supabaseService';
import type { Goal, CriticalFinding, Recommendation, PrescriptionItem } from '../types';

// ============================================================
// QUERY KEYS
// ============================================================
export const QUERY_KEYS = {
  exams:           ['exams']           as const,
  medications:     ['medications']     as const,
  supplements:     ['supplements']     as const,
  goals:           ['goals']           as const,
  findings:        ['findings']        as const,
  recommendations: ['recommendations'] as const,
  clinicalNote:    ['clinicalNote']    as const,
};

// ============================================================
// EXAM RECORDS (read-only)
// ============================================================
export function useExamRecords() {
  return useQuery({
    queryKey: QUERY_KEYS.exams,
    queryFn: svc.fetchExamRecords,
    staleTime: 5 * 60 * 1000,
  });
}

// ============================================================
// MEDICATIONS
// ============================================================
export function useMedications() {
  return useQuery({
    queryKey: QUERY_KEYS.medications,
    queryFn: svc.fetchMedications,
  });
}

export function useDeleteMedication() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => svc.deletePrescriptionItem(id),
    onSuccess: () => qc.invalidateQueries({ queryKey: QUERY_KEYS.medications }),
  });
}

// ============================================================
// SUPPLEMENTS
// ============================================================
export function useSupplements() {
  return useQuery({
    queryKey: QUERY_KEYS.supplements,
    queryFn: svc.fetchSupplements,
  });
}

export function useDeleteSupplement() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => svc.deletePrescriptionItem(id),
    onSuccess: () => qc.invalidateQueries({ queryKey: QUERY_KEYS.supplements }),
  });
}

// ============================================================
// GOALS
// ============================================================
export function useGoals() {
  return useQuery({
    queryKey: QUERY_KEYS.goals,
    queryFn: svc.fetchGoals,
  });
}

export function useAddGoal() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (goal: Omit<Goal, 'id' | 'milestones' | 'progress'>) => svc.addGoal(goal),
    onSuccess: () => qc.invalidateQueries({ queryKey: QUERY_KEYS.goals }),
  });
}

export function useUpdateGoal() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, changes }: { id: string; changes: Partial<Goal> }) =>
      svc.updateGoal(id, changes),
    onSuccess: () => qc.invalidateQueries({ queryKey: QUERY_KEYS.goals }),
  });
}

export function useDeleteGoal() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => svc.deleteGoal(id),
    onSuccess: () => qc.invalidateQueries({ queryKey: QUERY_KEYS.goals }),
  });
}

// ============================================================
// CRITICAL FINDINGS
// ============================================================
export function useFindings() {
  return useQuery({
    queryKey: QUERY_KEYS.findings,
    queryFn: svc.fetchFindings,
  });
}

export function useAddFinding() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (finding: Omit<CriticalFinding, 'id'>) => svc.addFinding(finding),
    onSuccess: () => qc.invalidateQueries({ queryKey: QUERY_KEYS.findings }),
  });
}

export function useUpdateFinding() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, changes }: { id: string; changes: Partial<CriticalFinding> }) =>
      svc.updateFinding(id, changes),
    onSuccess: () => qc.invalidateQueries({ queryKey: QUERY_KEYS.findings }),
  });
}

export function useDeleteFinding() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => svc.deleteFinding(id),
    onSuccess: () => qc.invalidateQueries({ queryKey: QUERY_KEYS.findings }),
  });
}

// ============================================================
// RECOMMENDATIONS
// ============================================================
export function useRecommendations() {
  return useQuery({
    queryKey: QUERY_KEYS.recommendations,
    queryFn: svc.fetchRecommendations,
  });
}

export function useAddRecommendation() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (rec: Omit<Recommendation, 'id' | 'completed'>) => svc.addRecommendation(rec),
    onSuccess: () => qc.invalidateQueries({ queryKey: QUERY_KEYS.recommendations }),
  });
}

export function useUpdateRecommendation() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, changes }: { id: string; changes: Partial<Recommendation> }) =>
      svc.updateRecommendation(id, changes),
    onSuccess: () => qc.invalidateQueries({ queryKey: QUERY_KEYS.recommendations }),
  });
}

export function useDeleteRecommendation() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => svc.deleteRecommendation(id),
    onSuccess: () => qc.invalidateQueries({ queryKey: QUERY_KEYS.recommendations }),
  });
}

// ============================================================
// CLINICAL NOTE
// ============================================================
export function useClinicalNote() {
  return useQuery({
    queryKey: QUERY_KEYS.clinicalNote,
    queryFn: svc.fetchClinicalNote,
  });
}

export function useSaveClinicalNote() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (note: string) => svc.saveClinicalNote(note),
    onSuccess: () => qc.invalidateQueries({ queryKey: QUERY_KEYS.clinicalNote }),
  });
}
