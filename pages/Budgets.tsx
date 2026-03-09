
import React, { useState, useRef } from 'react';
import { useApp } from '../App';
import { UserRole, Budget } from '../types';
import Header from '../components/Header';

const Budgets: React.FC = () => {
  const { setCurrentPage, user, addLog, budgets, setBudgets } = useApp();
  const [selectedBudgetId, setSelectedBudgetId] = useState<string | null>(null);
  const [filter, setFilter] = useState<'Todos' | 'Pendentes' | 'Aprovados' | 'Rejeitados'>('Todos');
  const [decisionObs, setDecisionObs] = useState('');
  const [isSimulatingUpload, setIsSimulatingUpload] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  if (!user) return null;

  const selectedBudget = budgets.find(b => b.id === selectedBudgetId);
  const canManage = user.role === UserRole.ADMIN || user.role === UserRole.ZELADOR;
  const isSindico = user.role === UserRole.SINDICO;

  const filteredBudgets = budgets.filter(b => {
    if (filter === 'Todos') return true;
    if (filter === 'Pendentes') return b.status === 'Aguardando Aprovação do Síndico';
    if (filter === 'Aprovados') return b.status === 'Aprovado';
    if (filter === 'Rejeitados') return b.status === 'Rejeitado';
    return true;
  });

  const handleDecision = (newStatus: 'Aprovado' | 'Rejeitado') => {
    if (!selectedBudget) return;
    
    const decisionTime = new Date().toLocaleString('pt-BR');
    const updatedBudgets = budgets.map(b => {
      if (b.id === selectedBudget.id) {
        return {
          ...b,
          status: newStatus,
          decisionBy: user.name,
          decisionDate: decisionTime,
          decisionObs: decisionObs
        };
      }
      return b;
    });

    setBudgets(updatedBudgets);
    
    // Registro em Log (Gera a notificação simulada para o Zelador)
    addLog('Decisão Orçamento', 
      `${newStatus}: "${selectedBudget.title}". Analisado pelo Síndico em ${decisionTime}. Justificativa: ${decisionObs || 'Sem obs.'}`
    );
    
    setDecisionObs('');
  };

  const handleSimulateAttachment = () => {
    setIsSimulatingUpload(true);
    setTimeout(() => {
      if (selectedBudget) {
        const updated = budgets.map(b => 
          b.id === selectedBudget.id 
          ? { ...b, attachmentUrl: 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&q=80&w=400' } 
          : b
        );
        setBudgets(updated);
        addLog('Anexo Adicionado', `Zelador anexou foto ao orçamento: ${selectedBudget.title}`);
      }
      setIsSimulatingUpload(false);
    }, 1500);
  };

  if (selectedBudget) {
    return (
      <div className="bg-slate-50 min-h-screen">
        <Header title="Análise Orçamento" onBack={() => setSelectedBudgetId(null)} role={user.role} />
        
        <div className="p-6 space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
          <section className="space-y-4">
            <h2 className="text-3xl font-black text-slate-900 leading-tight">{selectedBudget.title}</h2>
            <div className={`px-4 py-1 rounded-full text-xs font-black uppercase tracking-widest inline-block border-2 ${selectedBudget.status === 'Aprovado' ? 'bg-emerald-100 text-emerald-800 border-emerald-200' : selectedBudget.status === 'Rejeitado' ? 'bg-rose-100 text-rose-800 border-rose-200' : 'bg-amber-100 text-amber-950 border-amber-400 animate-pulse'}`}>
              {selectedBudget.status}
            </div>
          </section>

          <section className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 text-center">
            <p className="text-5xl font-black text-emerald-600 mb-1">{selectedBudget.value}</p>
            <p className="text-sm font-bold text-slate-400 uppercase tracking-widest">Valor do Investimento</p>
          </section>

          {/* Seção de Anexos (Opcional para análise do síndico) */}
          <section className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
            <h3 className="text-sm font-black text-slate-400 uppercase tracking-widest mb-4 border-b pb-2">Foto / Documento do Serviço</h3>
            {selectedBudget.attachmentUrl ? (
              <div className="rounded-2xl overflow-hidden border-2 border-slate-100 relative group">
                <img src={selectedBudget.attachmentUrl} alt="Anexo" className="w-full h-56 object-cover" />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-active:opacity-100 transition-opacity flex items-center justify-center">
                  <i className="fa-solid fa-magnifying-glass-plus text-white text-4xl"></i>
                </div>
              </div>
            ) : (
              <div className="bg-slate-50 p-6 rounded-2xl border-2 border-dashed border-slate-200 flex flex-col items-center gap-3">
                {isSimulatingUpload ? (
                  <i className="fa-solid fa-circle-notch animate-spin text-4xl text-blue-500"></i>
                ) : (
                  <i className="fa-solid fa-camera text-4xl text-slate-200"></i>
                )}
                <p className="text-slate-400 font-bold text-sm text-center">
                  {isSimulatingUpload ? "Enviando arquivo..." : "Nenhum arquivo anexado para este orçamento."}
                </p>
                {canManage && selectedBudget.status.includes('Aguardando') && !isSimulatingUpload && (
                  <button onClick={handleSimulateAttachment} className="bg-blue-600 text-white px-8 py-4 rounded-xl font-black text-lg uppercase shadow-lg active:scale-95 transition-all mt-2">
                    Anexar Foto
                  </button>
                )}
              </div>
            )}
            <input type="file" ref={fileInputRef} className="hidden" />
          </section>

          <section className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-6">
             <div>
               <h3 className="text-sm font-black text-slate-400 uppercase tracking-widest mb-2 border-b pb-2">Empresa e Descrição</h3>
               <p className="text-lg font-black text-blue-600 mb-2">{selectedBudget.company}</p>
               <p className="text-xl font-bold text-slate-700 leading-relaxed">{selectedBudget.description}</p>
             </div>
             <div>
               <h3 className="text-sm font-black text-slate-400 uppercase tracking-widest mb-2 border-b pb-2">Notas do Zelador</h3>
               <p className="text-lg font-bold text-slate-500 italic">"{selectedBudget.observations}"</p>
             </div>
          </section>

          {isSindico && selectedBudget.status.includes('Aguardando') && (
            <section className="bg-emerald-50 p-6 rounded-[32px] border-2 border-emerald-100 space-y-6">
              <h3 className="text-xl font-black text-emerald-900">Decisão do Síndico</h3>
              <div className="space-y-2">
                <label className="text-sm font-black text-emerald-700 uppercase tracking-wider px-1">Observação de aprovação/recusa</label>
                <textarea 
                  value={decisionObs}
                  onChange={(e) => setDecisionObs(e.target.value)}
                  placeholder="Justifique sua decisão aqui..."
                  className="w-full bg-white border-2 border-emerald-100 rounded-2xl p-5 text-lg font-bold min-h-[120px] outline-none focus:border-emerald-400 shadow-inner"
                />
              </div>
              <div className="space-y-4">
                <button onClick={() => handleDecision('Aprovado')} className="w-full bg-emerald-600 text-white p-6 rounded-2xl font-black text-2xl shadow-xl active:scale-95 transition-all">APROVAR ORÇAMENTO</button>
                <button onClick={() => handleDecision('Rejeitado')} className="w-full bg-rose-600 text-white p-6 rounded-2xl font-black text-2xl shadow-xl active:scale-95 transition-all">REJEITAR ORÇAMENTO</button>
              </div>
            </section>
          )}

          {selectedBudget.status !== 'Aguardando Aprovação do Síndico' && (
            <section className={`p-6 rounded-[32px] border-2 ${selectedBudget.status === 'Aprovado' ? 'bg-emerald-50 border-emerald-100' : 'bg-rose-50 border-rose-100'}`}>
              <h3 className={`text-sm font-black uppercase tracking-widest mb-4 ${selectedBudget.status === 'Aprovado' ? 'text-emerald-700' : 'text-rose-700'}`}>Registro de Decisão Efetuado</h3>
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-xl ${selectedBudget.status === 'Aprovado' ? 'bg-emerald-100 text-emerald-600' : 'bg-rose-100 text-rose-600'}`}>
                    <i className="fa-solid fa-user-check"></i>
                  </div>
                  <div>
                    <p className="text-sm font-black text-slate-400 uppercase leading-none">Responsável</p>
                    <p className="text-xl font-black text-slate-800">{selectedBudget.decisionBy}</p>
                  </div>
                </div>
                <div className="bg-white/60 p-5 rounded-2xl">
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Observação do Síndico</p>
                  <p className="text-lg font-bold text-slate-800 leading-tight">"{selectedBudget.decisionObs || 'Sem observações registradas.'}"</p>
                </div>
                <p className="text-xs font-bold text-slate-400 text-right uppercase tracking-widest">Decidido em: {selectedBudget.decisionDate}</p>
              </div>
            </section>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="bg-slate-50 min-h-screen">
      <Header title="Orçamentos" onBack={() => setCurrentPage('tracking')} role={user.role} />
      <div className="p-6 space-y-6">
        <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
          {['Todos', 'Pendentes', 'Aprovados', 'Rejeitados'].map((f) => (
            <button key={f} onClick={() => setFilter(f as any)} className={`px-6 py-3 rounded-2xl font-black text-sm uppercase transition-all border-2 ${filter === f ? 'bg-slate-800 text-white border-slate-800 shadow-md' : 'bg-white text-slate-400 border-slate-100'}`}>{f}</button>
          ))}
        </div>

        <div className="space-y-4">
          {filteredBudgets.map(b => (
            <button key={b.id} onClick={() => setSelectedBudgetId(b.id)} className={`w-full bg-white p-6 rounded-[32px] border-2 shadow-sm text-left relative overflow-hidden transition-all ${b.status.includes('Aguardando') ? 'border-amber-300 ring-4 ring-amber-50' : 'border-slate-100'}`}>
              {b.status.includes('Aguardando') && (
                <div className="absolute top-0 right-0 bg-amber-400 text-amber-950 font-black text-[10px] px-4 py-1 rounded-bl-xl uppercase tracking-widest animate-pulse">Pendente</div>
              )}
              <h3 className="text-2xl font-black text-slate-800 mb-2 leading-tight pr-10">{b.title}</h3>
              <p className="text-sm font-bold text-slate-400 uppercase mb-4">{b.company}</p>
              <div className="flex justify-between items-center border-t pt-4">
                <div>
                  <span className="text-[10px] font-black text-slate-400 uppercase">Valor Total</span>
                  <p className="text-2xl font-black text-emerald-600">{b.value}</p>
                </div>
                <div className="w-12 h-12 bg-slate-50 rounded-xl flex items-center justify-center text-slate-200"><i className="fa-solid fa-chevron-right text-xl"></i></div>
              </div>
            </button>
          ))}
        </div>

        {canManage && (
          <button className="w-full bg-blue-600 text-white p-6 rounded-[32px] font-black text-xl flex items-center justify-center gap-3 active:scale-95 transition-all shadow-xl">
            <i className="fa-solid fa-plus text-2xl"></i> Novo Orçamento
          </button>
        )}
      </div>
    </div>
  );
};

export default Budgets;
