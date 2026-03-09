
import React, { useState } from 'react';
import { useApp } from '../App';
import { UserRole, MaintenanceItem } from '../types';
import Header from '../components/Header';

const MOCK_MAINTENANCE: MaintenanceItem[] = [
  {
    id: '1',
    type: 'Preventiva',
    location: 'Elevador Torre A',
    description: 'Lubrificação de cabos e verificação de sensores de porta.',
    status: 'Pendente',
    scheduledDate: '25/02/2024',
    company: 'Elevadores S.A.',
    observations: 'Realizar no período da manhã.'
  },
  {
    id: '2',
    type: 'Corretiva',
    location: 'Garagem G2',
    description: 'Reparo em vazamento de cano de esgoto.',
    status: 'Concluída',
    scheduledDate: '12/02/2024',
    executionDate: '12/02/2024',
    company: 'HidroReparos',
    observations: 'Vazamento estancado e área higienizada.'
  }
];

const Maintenance: React.FC = () => {
  const { setCurrentPage, user } = useApp();
  const [selectedMaint, setSelectedMaint] = useState<MaintenanceItem | null>(null);
  
  if (!user) return null;
  const canEdit = user.role === UserRole.ADMIN || user.role === UserRole.ZELADOR;

  if (selectedMaint) {
    return (
      <div className="bg-slate-50 min-h-screen">
        <Header title="Detalhes Manutenção" onBack={() => setSelectedMaint(null)} role={user.role} />
        <div className="p-6 space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
          <section className="space-y-4">
            <span className={`px-4 py-1 rounded-full text-xs font-black uppercase tracking-widest ${selectedMaint.type === 'Preventiva' ? 'bg-blue-100 text-blue-800' : 'bg-rose-100 text-rose-800'}`}>
              {selectedMaint.type}
            </span>
            <h2 className="text-3xl font-black text-slate-900 leading-tight">{selectedMaint.location}</h2>
            <p className="text-xl text-slate-600 font-medium">{selectedMaint.description}</p>
          </section>

          <section className="grid grid-cols-2 gap-4">
             <DataField label="Data Programada" value={selectedMaint.scheduledDate} icon="fa-calendar" />
             <DataField label="Status" value={selectedMaint.status} icon="fa-check" />
             <DataField label="Empresa" value={selectedMaint.company} icon="fa-building" />
             {selectedMaint.executionDate && <DataField label="Executada em" value={selectedMaint.executionDate} icon="fa-calendar-check" />}
          </section>

          <section className="bg-white p-6 rounded-3xl border border-slate-200">
             <h3 className="text-sm font-black text-slate-400 uppercase tracking-widest mb-2">Observações</h3>
             <p className="text-lg font-bold text-slate-700 italic">"{selectedMaint.observations}"</p>
          </section>

          {canEdit && (
            <div className="pt-6 grid grid-cols-1 gap-4">
              <button className="bg-emerald-600 text-white p-6 rounded-2xl font-black text-xl shadow-lg active:scale-95 transition-all">Finalizar Manutenção</button>
              <div className="grid grid-cols-2 gap-4">
                <button className="bg-blue-600 text-white p-5 rounded-2xl font-bold text-lg shadow-md active:scale-95">Editar</button>
                <button className="bg-red-500 text-white p-5 rounded-2xl font-bold text-lg shadow-md active:scale-95">Excluir</button>
              </div>
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="bg-slate-50 min-h-screen">
      <Header title="Manutenções" subtitle="Controle preventivo" onBack={() => setCurrentPage('tracking')} role={user.role} />
      <div className="p-6 space-y-4">
        {MOCK_MAINTENANCE.map(m => (
          <button key={m.id} onClick={() => setSelectedMaint(m)} className="w-full bg-white p-6 rounded-[32px] border-2 border-slate-100 shadow-sm text-left active:scale-[0.98] transition-all">
            <div className="flex justify-between items-start mb-2">
              <span className={`text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-full ${m.status === 'Concluída' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'}`}>
                {m.status}
              </span>
              <span className="text-slate-300 font-bold">{m.scheduledDate}</span>
            </div>
            <h3 className="text-2xl font-black text-slate-800">{m.location}</h3>
            <p className="text-slate-500 font-bold text-sm uppercase mt-1">{m.type}</p>
          </button>
        ))}
        {canEdit && (
          <button className="w-full bg-blue-600 text-white p-6 rounded-[32px] font-black text-xl flex items-center justify-center gap-3 active:scale-95 transition-all shadow-xl">
            <i className="fa-solid fa-plus"></i> Nova Manutenção
          </button>
        )}
      </div>
    </div>
  );
};

const DataField: React.FC<{ label: string; value: string; icon: string }> = ({ label, value, icon }) => (
  <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-sm">
    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">{label}</p>
    <div className="flex items-center gap-2">
      <i className={`fa-solid ${icon} text-blue-500`}></i>
      <p className="text-lg font-black text-slate-800">{value}</p>
    </div>
  </div>
);

export default Maintenance;
