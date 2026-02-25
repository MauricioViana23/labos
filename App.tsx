import React, { useState } from 'react';
import {
  Zap,
  Calendar,
  Target,
  TrendingUp,
  TrendingDown,
  Minus,
  Upload,
  Download,
  AlertTriangle,
  CheckCircle2,
  Plus,
  Trash2,
  Shield,
  PlusCircle,
  Stethoscope,
  Edit2,
  X,
  Save,
  Check
} from 'lucide-react';
import { Card, Badge, Button, TabsList, TabTrigger } from './components/UI';
import { EXAM_DATES } from './data';
import { Goal, Recommendation, CriticalFinding, Priority } from './types';
import {
  useExamRecords,
  useMedications, useDeleteMedication,
  useSupplements, useDeleteSupplement,
  useGoals, useAddGoal, useUpdateGoal, useDeleteGoal,
  useFindings, useAddFinding, useUpdateFinding, useDeleteFinding,
  useRecommendations, useAddRecommendation, useUpdateRecommendation, useDeleteRecommendation,
  useClinicalNote, useSaveClinicalNote,
} from './hooks/useSupabaseData';

// Helper function to check if a value is outside the reference range
const checkAbnormal = (value: number | null | undefined, reference: string): boolean => {
  if (value === null || value === undefined) return false;
  
  const cleanRef = reference.trim();

  try {
    // Case: < 190
    if (cleanRef.startsWith('<')) {
      const limit = parseFloat(cleanRef.replace('<', '').trim());
      return value >= limit;
    }

    // Case: > 40
    if (cleanRef.startsWith('>')) {
      const limit = parseFloat(cleanRef.replace('>', '').trim());
      return value <= limit;
    }

    // Case: 4.50-5.50
    if (cleanRef.includes('-')) {
      const [minStr, maxStr] = cleanRef.split('-');
      const min = parseFloat(minStr.trim());
      const max = parseFloat(maxStr.trim());
      return value < min || value > max;
    }
  } catch (e) {
    return false;
  }

  return false;
};

export const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'Resumo' | 'Exames' | 'Prescrições' | 'Metas' | 'Conduta'>('Resumo');
  
  // Data from Supabase via React Query
  const { data: exams = [] }        = useExamRecords();
  const { data: meds = [] }         = useMedications();
  const { data: supps = [] }        = useSupplements();
  const { data: goals = [] }        = useGoals();
  const { data: findings = [] }     = useFindings();
  const { data: recs = [] }         = useRecommendations();
  const { data: clinicalNote = '' } = useClinicalNote();

  // Mutations
  const deleteMed             = useDeleteMedication();
  const deleteSupp            = useDeleteSupplement();
  const addGoalMutation       = useAddGoal();
  const updateGoalMutation    = useUpdateGoal();
  const deleteGoalMutation    = useDeleteGoal();
  const addFindingMutation    = useAddFinding();
  const updateFindingMutation = useUpdateFinding();
  const deleteFindingMutation = useDeleteFinding();
  const addRecMutation        = useAddRecommendation();
  const updateRecMutation     = useUpdateRecommendation();
  const deleteRecMutation     = useDeleteRecommendation();
  const saveNoteMutation      = useSaveClinicalNote();

  // Local note draft state (only used while editing)
  const [noteDraft, setNoteDraft] = useState<string | null>(null);
  const [isEditingNote, setIsEditingNote] = useState(false);

  // Form States
  const [editingGoal, setEditingGoal] = useState<Partial<Goal> | null>(null);
  const [editingFinding, setEditingFinding] = useState<Partial<CriticalFinding> | null>(null);
  const [editingRec, setEditingRec] = useState<Partial<Recommendation> | null>(null);

  // Dates for comparison
  const comparisonDates = EXAM_DATES.slice(-2);
  const [prevDate, currDate] = comparisonDates;

  // --- HANDLERS ---
  const handleSaveGoal = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingGoal) return;
    if (editingGoal.id) {
      updateGoalMutation.mutate({ id: editingGoal.id, changes: editingGoal as Partial<Goal> });
    } else {
      addGoalMutation.mutate(editingGoal as Omit<Goal, 'id' | 'milestones' | 'progress'>);
    }
    setEditingGoal(null);
  };

  const handleSaveFinding = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingFinding) return;
    if (editingFinding.id) {
      updateFindingMutation.mutate({ id: editingFinding.id, changes: editingFinding as Partial<CriticalFinding> });
    } else {
      addFindingMutation.mutate({
        ...editingFinding,
        stats: editingFinding.stats ?? [],
      } as Omit<CriticalFinding, 'id'>);
    }
    setEditingFinding(null);
  };

  const handleSaveRec = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingRec) return;
    if (editingRec.id) {
      updateRecMutation.mutate({ id: editingRec.id, changes: editingRec as Partial<Recommendation> });
    } else {
      addRecMutation.mutate({ ...editingRec, completed: false } as Omit<Recommendation, 'id' | 'completed'>);
    }
    setEditingRec(null);
  };

  const toggleRecStatus = (id: string) => {
    const rec = recs.find(r => r.id === id);
    if (rec) {
      updateRecMutation.mutate({ id, changes: { completed: !rec.completed } });
    }
  };

  const handleNoteToggle = () => {
    if (isEditingNote) {
      if (noteDraft !== null) {
        saveNoteMutation.mutate(noteDraft);
      }
      setNoteDraft(null);
      setIsEditingNote(false);
    } else {
      setNoteDraft(clinicalNote);
      setIsEditingNote(true);
    }
  };

  return (
    <div className="min-h-screen pb-20 md:pb-0 bg-slate-50">
      <header className="bg-white border-b border-slate-200 sticky top-0 z-30 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-4 md:px-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold text-lg ring-2 ring-blue-50">WC</div>
            <div>
              <h1 className="text-xl font-bold text-slate-900">Wagner Cunha</h1>
              <div className="flex items-center gap-2 text-sm text-slate-500">
                <span>41 anos</span><span className="text-slate-300">•</span><span>ID: #92834</span>
                <Badge variant="outline">Ativo</Badge>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-3">
             <Button variant="outline" className="hidden md:flex items-center gap-2 shadow-sm"><Download size={16} /> Exportar</Button>
             <Button className="flex items-center gap-2 shadow-sm" onClick={() => setActiveTab('Conduta')}>
               <Plus size={16} /> Atualizar Conduta
             </Button>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <TabsList>
            {(['Resumo', 'Exames', 'Prescrições', 'Metas', 'Conduta'] as const).map((tab) => (
              <TabTrigger 
                key={tab} 
                active={activeTab === tab} 
                onClick={() => setActiveTab(tab)}
              >
                {tab}
              </TabTrigger>
            ))}
          </TabsList>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8 md:px-6">
        {/* TAB RESUMO */}
        {activeTab === 'Resumo' && (
          <div className="space-y-6 animate-in fade-in duration-300">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2 space-y-6">
                <Card>
                  <h3 className="font-bold text-slate-900 flex items-center gap-2 mb-6">
                    <AlertTriangle className="text-red-500" size={18} />
                    Achados Críticos Atuais
                  </h3>
                  <div className="space-y-4">
                    {findings.map(finding => (
                      <div key={finding.id} className="p-4 bg-red-50 border border-red-100 rounded-xl shadow-sm">
                        <h4 className="font-bold text-red-700 text-sm uppercase tracking-wider mb-3">{finding.title}</h4>
                        <div className="grid grid-cols-2 gap-4">
                          {finding.stats.map((s, idx) => (
                            <div key={idx}>
                              <p className="text-xs text-red-600/70 font-medium uppercase">{s.label}</p>
                              <p className="text-lg font-bold text-red-700">{s.value} <span className="text-xs font-normal opacity-70 font-sans">Ref: {s.ref}</span></p>
                            </div>
                          ))}
                        </div>
                        <p className="mt-3 text-sm text-red-700 italic border-t border-red-200 pt-3 leading-relaxed">{finding.interpretation}</p>
                      </div>
                    ))}
                    {findings.length === 0 && <p className="text-center text-slate-400 py-4 italic">Nenhum alerta crítico.</p>}
                  </div>
                </Card>

                <Card>
                  <h3 className="font-bold text-slate-900 flex items-center gap-2 mb-6">
                    <TrendingUp className="text-blue-500" size={18} />
                    Tendência de Exames ({prevDate} vs {currDate})
                  </h3>
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="border-b border-slate-100">
                          <th className="text-left py-3 font-medium text-slate-500">Marcador</th>
                          <th className="text-right py-3 font-medium text-slate-500">{prevDate}</th>
                          <th className="text-right py-3 font-medium text-slate-500">{currDate}</th>
                        </tr>
                      </thead>
                      <tbody>
                        {exams.slice(0, 8).map((exam, idx) => {
                          const valCurr = exam.values[currDate];
                          const valPrev = exam.values[prevDate];
                          const isPrevAbnormal = checkAbnormal(valPrev, exam.reference);
                          const isCurrAbnormal = checkAbnormal(valCurr, exam.reference);
                          
                          return (
                            <tr key={idx} className="border-b border-slate-50 hover:bg-slate-50 transition-colors">
                              <td className="py-3 font-medium text-slate-700">{exam.name}</td>
                              <td className={`text-right py-3 font-mono ${isPrevAbnormal ? 'text-red-600 font-bold' : 'text-slate-500'}`}>{valPrev ?? '-'}</td>
                              <td className={`text-right py-3 font-bold font-mono ${isCurrAbnormal ? 'text-red-600' : 'text-slate-900'}`}>{valCurr ?? '-'}</td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                </Card>
              </div>

              <div className="space-y-6">
                <Card>
                  <h3 className="font-bold text-slate-900 mb-4 flex items-center gap-2">
                    <Target className="text-emerald-500" size={18} />
                    Principais Metas
                  </h3>
                  <div className="space-y-4">
                    {goals.slice(0, 3).map(goal => (
                      <div key={goal.id} className="p-3 bg-slate-50 rounded-lg border border-slate-100">
                        <p className="text-sm font-bold text-slate-700 mb-2">{goal.title}</p>
                        <div className="flex justify-between items-center text-xs">
                          <span className="text-slate-500">Atual: <span className="font-bold text-slate-900">{goal.current}</span></span>
                          <span className="text-emerald-600 font-bold">Alvo: {goal.target}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </Card>

                <Card className="bg-blue-600 text-white border-none shadow-blue-200 shadow-lg">
                  <div className="flex justify-between items-center mb-2">
                    <h3 className="font-bold flex items-center gap-2"><Shield size={18} /> Nota Clínica</h3>
                    <Button variant="ghost" size="icon" className="text-blue-200 hover:text-white" onClick={handleNoteToggle}>
                      {isEditingNote ? <Check size={16} /> : <Edit2 size={16} />}
                    </Button>
                  </div>
                  {isEditingNote ? (
                    <textarea
                      className="w-full bg-blue-700 text-white p-2 rounded text-xs border border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-400"
                      value={noteDraft ?? ''}
                      onChange={(e) => setNoteDraft(e.target.value)}
                      rows={4}
                      autoFocus
                    />
                  ) : (
                    <p className="text-xs text-blue-100 leading-relaxed whitespace-pre-wrap">
                      {clinicalNote}
                    </p>
                  )}
                </Card>
              </div>
            </div>
          </div>
        )}

        {/* TAB EXAMES */}
        {activeTab === 'Exames' && (
           <div className="space-y-6 animate-in slide-in-from-bottom-2 duration-300">
             <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <h2 className="text-2xl font-bold text-slate-900">Histórico de Exames</h2>
                <div className="flex items-center gap-2">
                   <Button variant="outline" className="flex items-center gap-2"><Upload size={16} /> Importar</Button>
                   <Button className="flex items-center gap-2"><Plus size={16} /> Adicionar Valor</Button>
                </div>
             </div>
             
             {Array.from(new Set(exams.map(e => e.category))).map(category => (
               <Card key={category} className="p-0 overflow-hidden shadow-sm">
                 <div className="px-6 py-4 bg-slate-50 border-b border-slate-100">
                   <h3 className="font-bold text-slate-800 flex items-center gap-2">
                     <div className="w-2 h-2 rounded-full bg-blue-500" />
                     {category}
                   </h3>
                 </div>
                 <div className="overflow-x-auto">
                   <table className="w-full text-sm">
                      <thead>
                        <tr className="text-slate-400 border-b border-slate-50 bg-slate-50/50 uppercase text-[10px] tracking-wider">
                          <th className="text-left px-6 py-3 font-bold">Marcador</th>
                          <th className="text-right px-6 py-3 font-bold">{prevDate}</th>
                          <th className="text-right px-6 py-3 font-bold">{currDate}</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-50">
                        {exams.filter(e => e.category === category).map((exam, idx) => {
                          const vPrev = exam.values[prevDate];
                          const vCurr = exam.values[currDate];
                          
                          const isPrevAbnormal = checkAbnormal(vPrev, exam.reference);
                          const isCurrAbnormal = checkAbnormal(vCurr, exam.reference);

                          return (
                            <tr key={idx} className="hover:bg-slate-50/80 transition-colors">
                              <td className="px-6 py-4">
                                <p className="font-medium text-slate-700">{exam.name}</p>
                                <p className="text-[10px] text-slate-400 font-mono">{exam.reference} {exam.unit}</p>
                              </td>
                              <td className={`px-6 py-4 text-right font-mono ${isPrevAbnormal ? 'text-red-600 font-bold' : 'text-slate-500'}`}>
                                {vPrev ?? '-'}
                              </td>
                              <td className={`px-6 py-4 text-right font-bold font-mono ${isCurrAbnormal ? 'text-red-600' : 'text-slate-900'}`}>
                                {vCurr ?? '-'}
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                   </table>
                 </div>
               </Card>
             ))}
           </div>
        )}

        {/* TAB PRESCRIÇÕES */}
        {activeTab === 'Prescrições' && (
          <div className="space-y-8 animate-in slide-in-from-bottom-2 duration-300">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold text-slate-900">Plano de Tratamento</h2>
              <Button onClick={() => alert('Em desenvolvimento')} className="flex items-center gap-2 shadow-sm"><PlusCircle size={16} /> Novo Item</Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <Card>
                <h3 className="font-bold text-blue-600 mb-6 flex items-center gap-2"><Zap size={20} /> Medicamentos</h3>
                <div className="space-y-4">
                  {meds.map(med => (
                    <div key={med.id} className="p-4 rounded-xl border border-slate-100 bg-slate-50/50 relative shadow-sm hover:shadow-md transition-shadow">
                      <div className="flex justify-between items-start">
                        <div>
                          <p className="font-bold text-slate-900">{med.name} - {med.dosage}</p>
                          <p className="text-xs text-slate-500 mt-1 uppercase font-bold tracking-wider">{med.timing} | {med.duration}</p>
                          <p className="text-sm text-slate-700 mt-2 italic">"{med.instructions}"</p>
                        </div>
                        <Button variant="ghost" size="icon" className="text-slate-400 hover:text-red-500 p-2 z-20 relative" onClick={(e) => { e.preventDefault(); e.stopPropagation(); deleteMed.mutate(med.id); }}>
                          <Trash2 size={20} />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>

              <Card>
                <h3 className="font-bold text-emerald-600 mb-6 flex items-center gap-2"><Shield size={20} /> Suplementação</h3>
                <div className="space-y-4">
                  {supps.map(supp => (
                    <div key={supp.id} className="p-4 rounded-xl border border-slate-100 bg-emerald-50/20 relative shadow-sm hover:shadow-md transition-shadow">
                      <div className="flex justify-between items-start">
                        <div>
                          <p className="font-bold text-slate-900">{supp.name} - {supp.dosage}</p>
                          <p className="text-xs text-slate-500 mt-1 uppercase font-bold tracking-wider">{supp.timing} | {supp.duration}</p>
                          <p className="text-sm text-slate-700 mt-2 italic">"{supp.instructions}"</p>
                        </div>
                        <Button variant="ghost" size="icon" className="text-slate-400 hover:text-red-500 p-2 z-20 relative" onClick={(e) => { e.preventDefault(); e.stopPropagation(); deleteSupp.mutate(supp.id); }}>
                          <Trash2 size={20} />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
            </div>
          </div>
        )}

        {/* TAB METAS */}
        {activeTab === 'Metas' && (
          <div className="space-y-8 animate-in slide-in-from-bottom-2 duration-300">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold text-slate-900">Metas de Saúde</h2>
              <Button onClick={() => setEditingGoal({ title: '', target: '', current: '', priority: 'MÉDIA', deadline: '' })} className="flex items-center gap-2 shadow-sm">
                <PlusCircle size={16} /> Nova Meta
              </Button>
            </div>

            {editingGoal && (
              <Card className="bg-blue-50 border-blue-200 shadow-lg border-2">
                <form onSubmit={handleSaveGoal} className="space-y-4">
                  <div className="flex justify-between items-center mb-2">
                    <h3 className="font-bold text-blue-900">{editingGoal.id ? 'Editar Meta' : 'Nova Meta Clínica'}</h3>
                    <Button variant="ghost" size="icon" onClick={() => setEditingGoal(null)} className="hover:bg-blue-100"><X size={20}/></Button>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-xs font-bold text-slate-500 uppercase">Título</label>
                      <input 
                        type="text" placeholder="Ex: Normalizar Ferritina" className="w-full p-2.5 rounded border border-blue-200 bg-white shadow-sm focus:ring-2 focus:ring-blue-400 outline-none" required
                        value={editingGoal.title || ''} onChange={e => setEditingGoal({...editingGoal, title: e.target.value})}
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-xs font-bold text-slate-500 uppercase">Valor Alvo</label>
                      <input 
                        type="text" placeholder="Ex: < 100 ng/mL" className="w-full p-2.5 rounded border border-blue-200 bg-white shadow-sm focus:ring-2 focus:ring-blue-400 outline-none" required
                        value={editingGoal.target || ''} onChange={e => setEditingGoal({...editingGoal, target: e.target.value})}
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-xs font-bold text-slate-500 uppercase">Valor Atual</label>
                      <input 
                        type="text" placeholder="Ex: 450 ng/mL" className="w-full p-2.5 rounded border border-blue-200 bg-white shadow-sm focus:ring-2 focus:ring-blue-400 outline-none"
                        value={editingGoal.current || ''} onChange={e => setEditingGoal({...editingGoal, current: e.target.value})}
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-xs font-bold text-slate-500 uppercase">Prioridade</label>
                      <select 
                        className="w-full p-2.5 rounded border border-blue-200 bg-white shadow-sm focus:ring-2 focus:ring-blue-400 outline-none"
                        value={editingGoal.priority || 'MÉDIA'} onChange={e => setEditingGoal({...editingGoal, priority: e.target.value as Priority})}
                      >
                        <option value="BAIXA">BAIXA</option>
                        <option value="MÉDIA">MÉDIA</option>
                        <option value="ALTA">ALTA</option>
                        <option value="CRÍTICA">CRÍTICA</option>
                      </select>
                    </div>
                  </div>
                  <div className="flex gap-2 pt-2">
                    <Button type="submit" className="flex-1 flex items-center justify-center gap-2 shadow-md"><Save size={16} /> Salvar Meta</Button>
                    <Button type="button" variant="outline" onClick={() => setEditingGoal(null)} className="shadow-sm">Cancelar</Button>
                  </div>
                </form>
              </Card>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {goals.map(goal => (
                <Card key={goal.id} className="relative shadow-sm hover:shadow-md transition-shadow border-slate-200 group">
                  <div className="absolute top-4 right-4 flex gap-2 z-20">
                    <Button variant="ghost" size="icon" className="h-9 w-9 text-slate-400 hover:text-blue-600 hover:bg-blue-50" onClick={(e) => { e.stopPropagation(); setEditingGoal(goal); }}>
                      <Edit2 size={18} />
                    </Button>
                    <Button variant="ghost" size="icon" className="h-9 w-9 text-slate-400 hover:text-red-500 hover:bg-red-50" onClick={(e) => { e.preventDefault(); e.stopPropagation(); deleteGoalMutation.mutate(goal.id); }}>
                      <Trash2 size={18} />
                    </Button>
                  </div>
                  <div className="mb-4">
                    <Badge variant={goal.priority === 'CRÍTICA' ? 'danger' : goal.priority === 'ALTA' ? 'warning' : 'default'} className="mb-2 uppercase tracking-tighter">{goal.priority}</Badge>
                    <h3 className="font-bold text-slate-900 pr-16 leading-tight">{goal.title}</h3>
                  </div>
                  <div className="bg-slate-50 p-4 rounded-xl flex justify-between items-center mb-4 border border-slate-100">
                    <div className="text-center">
                      <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">Atual</p>
                      <p className="font-bold text-slate-900 text-lg font-mono">{goal.current}</p>
                    </div>
                    <div className="h-8 w-px bg-slate-200" />
                    <div className="text-center">
                      <p className="text-[10px] text-emerald-500 font-bold uppercase tracking-widest">Alvo</p>
                      <p className="font-bold text-emerald-600 text-lg font-mono">{goal.target}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-slate-400 font-medium">
                    <Calendar size={12} /> Prazo: {goal.deadline || 'A definir'}
                  </div>
                </Card>
              ))}
            </div>
          </div>
        )}

        {/* TAB CONDUTA */}
        {activeTab === 'Conduta' && (
          <div className="space-y-12 animate-in slide-in-from-bottom-2 duration-300">
            {/* SECTION: ACHADOS CRÍTICOS */}
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h2 className="text-2xl font-bold text-slate-900 flex items-center gap-3">
                  <Stethoscope className="text-red-500" /> Achados Clínicos
                </h2>
                <Button onClick={() => setEditingFinding({ title: '', interpretation: '', category: 'Hematologia', stats: [{label: '', value: '', ref: ''}] })} className="flex items-center gap-2 shadow-sm">
                  <Plus size={16} /> Novo Achado
                </Button>
              </div>

              {editingFinding && (
                <Card className="bg-red-50 border-red-200 shadow-xl border-2">
                  <form onSubmit={handleSaveFinding} className="space-y-4">
                    <div className="flex justify-between items-center mb-2">
                      <h3 className="font-bold text-red-900">{editingFinding.id ? 'Editar Achado' : 'Registrar Novo Achado'}</h3>
                      <Button variant="ghost" size="icon" onClick={() => setEditingFinding(null)} className="hover:bg-red-100"><X size={20}/></Button>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <label className="text-xs font-bold text-slate-500 uppercase">Título do Achado</label>
                        <input 
                          type="text" placeholder="Ex: POLICITEMIA" className="w-full p-2.5 rounded border border-red-200 bg-white shadow-sm outline-none focus:ring-2 focus:ring-red-400" required
                          value={editingFinding.title || ''} onChange={e => setEditingFinding({...editingFinding, title: e.target.value})}
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-xs font-bold text-slate-500 uppercase">Categoria</label>
                        <input 
                          type="text" placeholder="Ex: Hematologia" className="w-full p-2.5 rounded border border-red-200 bg-white shadow-sm outline-none focus:ring-2 focus:ring-red-400"
                          value={editingFinding.category || ''} onChange={e => setEditingFinding({...editingFinding, category: e.target.value})}
                        />
                      </div>
                    </div>
                    <div className="space-y-1">
                      <label className="text-xs font-bold text-slate-500 uppercase">Interpretação Médica</label>
                      <textarea 
                        placeholder="Descreva a análise clínica detalhada..." className="w-full p-2.5 rounded border border-red-200 bg-white shadow-sm outline-none focus:ring-2 focus:ring-red-400 min-h-[100px]" required
                        value={editingFinding.interpretation || ''} onChange={e => setEditingFinding({...editingFinding, interpretation: e.target.value})}
                      />
                    </div>
                    <Button type="submit" className="w-full bg-red-600 hover:bg-red-700 flex items-center justify-center gap-2 shadow-md py-3 text-base">
                      <Save size={18} /> Salvar Achado Clínico
                    </Button>
                  </form>
                </Card>
              )}

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {findings.map(finding => (
                  <Card key={finding.id} className="border-l-4 border-red-500 relative shadow-sm hover:shadow-md transition-shadow">
                    <div className="absolute top-4 right-4 flex gap-2 z-20">
                      <Button variant="ghost" size="icon" className="h-10 w-10 text-slate-400 hover:text-blue-600 hover:bg-blue-50" onClick={(e) => { e.stopPropagation(); setEditingFinding(finding); }}>
                        <Edit2 size={20} />
                      </Button>
                      <Button variant="ghost" size="icon" className="h-10 w-10 text-slate-400 hover:text-red-500 hover:bg-red-50" onClick={(e) => { e.preventDefault(); e.stopPropagation(); deleteFindingMutation.mutate(finding.id); }}>
                        <Trash2 size={20} />
                      </Button>
                    </div>
                    <div className="mb-4">
                      <Badge variant="danger" className="mb-2 shadow-sm font-bold uppercase tracking-wider">{finding.category}</Badge>
                      <h3 className="text-lg font-black text-slate-900 uppercase pr-20 leading-tight">{finding.title}</h3>
                    </div>
                    <div className="grid grid-cols-2 gap-4 mb-4">
                      {finding.stats.map((s, idx) => (
                        <div key={idx} className="bg-slate-50 p-3 rounded-lg border border-slate-100 shadow-inner">
                          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{s.label}</p>
                          <p className="text-lg font-bold text-slate-900 font-mono">{s.value}</p>
                          <p className="text-[10px] text-slate-500 font-medium">Ref: {s.ref}</p>
                        </div>
                      ))}
                    </div>
                    <div className="p-4 bg-red-50/50 rounded-lg border border-red-100/50 text-sm italic text-red-800 leading-relaxed shadow-sm">
                      {finding.interpretation}
                    </div>
                  </Card>
                ))}
                {findings.length === 0 && <p className="text-center text-slate-400 py-10 italic lg:col-span-2 border-2 border-dashed border-slate-200 rounded-xl bg-slate-50/50">Nenhum achado clínico registrado.</p>}
              </div>
            </div>

            {/* SECTION: PLANO DE AÇÃO (RECOMENDAÇÕES) */}
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h2 className="text-2xl font-bold text-slate-900 flex items-center gap-3">
                  <CheckCircle2 className="text-emerald-500" /> Recomendações e Ações
                </h2>
                <Button variant="outline" onClick={() => setEditingRec({ action: '', priority: 'ALTA', deadline: 'Hoje' })} className="flex items-center gap-2 shadow-sm">
                  <PlusCircle size={16} /> Nova Recomendação
                </Button>
              </div>

              {editingRec && (
                <Card className="bg-emerald-50 border-emerald-200 shadow-xl border-2">
                  <form onSubmit={handleSaveRec} className="space-y-4">
                    <div className="flex justify-between items-center mb-2">
                      <h3 className="font-bold text-emerald-900">Nova Recomendação Médica</h3>
                      <Button variant="ghost" size="icon" onClick={() => setEditingRec(null)} className="hover:bg-emerald-100"><X size={20}/></Button>
                    </div>
                    <div className="space-y-1">
                      <label className="text-xs font-bold text-slate-500 uppercase">Ação / Conduta</label>
                      <input 
                        type="text" placeholder="Ex: Suspender suplementação de ferro" className="w-full p-2.5 rounded border border-emerald-200 bg-white shadow-sm outline-none focus:ring-2 focus:ring-emerald-400" required
                        value={editingRec.action || ''} onChange={e => setEditingRec({...editingRec, action: e.target.value})}
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <label className="text-xs font-bold text-slate-500 uppercase">Prioridade</label>
                        <select 
                          className="w-full p-2.5 rounded border border-emerald-200 bg-white shadow-sm outline-none focus:ring-2 focus:ring-emerald-400"
                          value={editingRec.priority || 'ALTA'} onChange={e => setEditingRec({...editingRec, priority: e.target.value as Priority})}
                        >
                          <option value="URGENTE">URGENTE</option>
                          <option value="ALTA">ALTA</option>
                          <option value="MÉDIA">MÉDIA</option>
                        </select>
                      </div>
                      <div className="space-y-1">
                        <label className="text-xs font-bold text-slate-500 uppercase">Prazo</label>
                        <input 
                          type="text" placeholder="Ex: Hoje, 7 dias..." className="w-full p-2.5 rounded border border-emerald-200 bg-white shadow-sm outline-none focus:ring-2 focus:ring-emerald-400"
                          value={editingRec.deadline || ''} onChange={e => setEditingRec({...editingRec, deadline: e.target.value})}
                        />
                      </div>
                    </div>
                    <Button type="submit" className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3 rounded flex items-center justify-center gap-2 shadow-md">
                      <Check size={20} /> Confirmar Recomendação
                    </Button>
                  </form>
                </Card>
              )}

              <Card className="p-2 md:p-6 shadow-sm">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {recs.map(rec => (
                    <div 
                      key={rec.id} 
                      className={`flex items-start gap-3 p-4 rounded-xl border transition-all ${
                        rec.completed ? 'bg-slate-50 border-slate-100 opacity-60' : 'bg-white border-slate-200 hover:border-emerald-200 shadow-sm'
                      } relative group`}
                    >
                      <button 
                        onClick={(e) => { e.stopPropagation(); toggleRecStatus(rec.id); }}
                        className={`mt-1 flex-shrink-0 w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors shadow-sm cursor-pointer z-20 ${
                          rec.completed ? 'bg-emerald-500 border-emerald-500 text-white' : 'border-slate-300 hover:border-emerald-500 bg-white'
                        }`}
                      >
                        {rec.completed && <Check size={14} />}
                      </button>
                      <div className="flex-1">
                        <div className="flex justify-between items-start mb-1">
                          <Badge variant={rec.priority === 'URGENTE' ? 'danger' : 'warning'} className="text-[9px] px-2 py-0.5 font-black tracking-widest uppercase">{rec.priority}</Badge>
                          <div className="flex gap-1 z-20 relative">
                            <Button variant="ghost" size="icon" className="h-9 w-9 text-slate-400 hover:text-blue-500 hover:bg-blue-50" onClick={(e) => { e.stopPropagation(); setEditingRec(rec); }}>
                              <Edit2 size={16} />
                            </Button>
                            <Button variant="ghost" size="icon" className="h-9 w-9 text-slate-400 hover:text-red-500 hover:bg-red-50" onClick={(e) => { e.preventDefault(); e.stopPropagation(); deleteRecMutation.mutate(rec.id); }}>
                              <Trash2 size={16} />
                            </Button>
                          </div>
                        </div>
                        <p className={`text-sm md:text-base font-bold leading-tight ${rec.completed ? 'text-slate-400 line-through decoration-emerald-500' : 'text-slate-800'}`}>
                          {rec.action}
                        </p>
                        <p className="text-[10px] text-slate-400 mt-2 uppercase font-black tracking-widest flex items-center gap-1">
                          <Calendar size={10} /> Prazo: {rec.deadline}
                        </p>
                      </div>
                    </div>
                  ))}
                  {recs.length === 0 && <p className="text-center text-slate-400 py-10 italic md:col-span-2 border-2 border-dashed border-slate-200 rounded-xl bg-slate-50/50">Nenhuma recomendação registrada no plano de ação.</p>}
                </div>
              </Card>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};