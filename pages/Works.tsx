
import React, { useState } from 'react';
import { useApp } from '../App';
import { UserRole, Work } from '../types';
import Header from '../components/Header';

const MOCK_WORKS: Work[] = [
  {
    id: '1',
    name: 'Reforma da Fachada',
    description: 'Pintura e reparos estruturais na fachada principal do condomínio.',
    status: 'Em andamento',
    startDate: '10/01/2024',
    endDate: '15/06/2024',
    company: 'Construtora Forte Ltda',
    technicalLead: 'Eng. Roberto Lima (CREA-SP 12345)',
    observations: 'Cuidado redobrado com a rede elétrica externa.',
    history: [
      { date: '10/01/2024', description: 'Início da montagem dos andaimes.' },
      { date: '25/01/2024', description: 'Remoção de reboco solto concluída.' }
    ]
  },
  {
    id: '2',
    name: 'Troca de Piso da Piscina',
    description: 'Substituição completa do revestimento cerâmico da área externa.',
    status: 'Planejada',
    startDate: '01/04/2024',
    endDate: '20/05/2024',
    company: 'Pisos & Cia',
    observations: 'Piso antiderrapante padrão A.',
    history: []
  }
];

const Works: React.FC = () => {
  const { setCurrentPage, user } = useApp();
  const [selectedWork, setSelectedWork] = useState<Work | null>(null);
  
  if (!user) return null;
  const canEdit = user.role === UserRole.ADMIN || user.role === UserRole.ZELADOR;

  if (selectedWork) {
    return (
      <div className="bg-slate-50 min-h-screen">
        <Header 
          title="Detalhes da Obra"
          onBack={() => setSelectedWork(null)}
          role={user.role}
        />
        
        <div className="p-6 space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
          <section className="space-y-4">
            <h2 className="text-3xl font-black text-slate-900 leading-tight">{selectedWork.name}</h2>
            <StatusBadge status={selectedWork.status} />
            <p className="text-xl text-slate-600 font-medium leading-relaxed">{selectedWork.description}</p>
          </section>

          <section className="grid grid-cols-2 gap-4">
            <InfoBlock label="Início" value={selectedWork.startDate} icon="fa-calendar" />
            <InfoBlock label="Previsão" value={selectedWork.endDate} icon="fa-clock" />
            <InfoBlock label="Empresa" value={selectedWork.company} icon="fa-building" />
            {selectedWork.technicalLead && (
              <InfoBlock label="Resp. Técnico" value={selectedWork.technicalLead} icon="fa-user-gear" />
            )}
          </section>

          <section className="bg-white p-6 rounded-3xl border border-slate-200">
            <h3 className="text-sm font-black text-slate-400 uppercase tracking-widest mb-4">Histórico de Atualizações</h3>
            <div className="space-y-6">
              {selectedWork.history.length > 0 ? selectedWork.history.map((h, i) => (
                <div key={i} className="flex gap-4 border-l-2 border-emerald-500 pl-4 relative">
                  <div className="w-3 h-3 bg-emerald-500 rounded-full absolute -left-[7px] top-1"></div>
                  <div>
                    <p className="text-sm font-black text-emerald-600">{h.date}</p>
                    <p className="text-lg font-bold text-slate-700">{h.description}</p>
                  </div>
                </div>
              )) : <p className="text-slate-400 font-bold">Nenhuma atualização registrada.</p>}
            </div>
          </section>

          {canEdit && (
            <div className="pt-6 grid grid-cols-2 gap-4">
              <button className="bg-blue-600 text-white p-5 rounded-2xl font-bold text-lg shadow-lg active:scale-95 transition-all">Editar</button>
              <button className="bg-red-500 text-white p-5 rounded-2xl font-bold text-lg shadow-lg active:scale-95 transition-all">Excluir</button>
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="bg-slate-50 min-h-screen">
      <Header 
        title="Obras do Prédio"
        subtitle="Acompanhamento geral"
        onBack={() => setCurrentPage('tracking')}
        role={user.role}
      />

      <div className="p-6 space-y-4">
        {MOCK_WORKS.map(work => (
          <button 
            key={work.id}
            onClick={() => setSelectedWork(work)}
            className="w-full bg-white p-6 rounded-[32px] border-2 border-slate-100 shadow-sm text-left active:scale-[0.98] transition-all"
          >
            <div className="flex justify-between items-start mb-2">
              <StatusBadge status={work.status} />
              <i className="fa-solid fa-chevron-right text-slate-200"></i>
            </div>
            <h3 className="text-2xl font-black text-slate-800 mb-4">{work.name}</h3>
            <div className="flex flex-col gap-2">
               <div className="flex items-center gap-2 text-slate-400 font-bold text-sm uppercase">
                 <i className="fa-solid fa-calendar"></i>
                 <span>Início: {work.startDate}</span>
               </div>
               <div className="flex items-center gap-2 text-slate-400 font-bold text-sm uppercase">
                 <i className="fa-solid fa-building"></i>
                 <span>{work.company}</span>
               </div>
            </div>
          </button>
        ))}

        {canEdit && (
          <button className="w-full bg-emerald-600 text-white p-6 rounded-[32px] font-black text-xl flex items-center justify-center gap-3 active:scale-95 transition-all shadow-xl">
            <i className="fa-solid fa-plus"></i> Nova Obra
          </button>
        )}
      </div>
    </div>
  );
};

const StatusBadge: React.FC<{ status: Work['status'] }> = ({ status }) => {
  const colors = {
    'Em andamento': 'bg-emerald-100 text-emerald-800',
    'Planejada': 'bg-blue-100 text-blue-800',
    'Finalizada': 'bg-slate-100 text-slate-800'
  };
  return (
    <span className={`${colors[status]} px-4 py-1 rounded-full text-xs font-black uppercase tracking-widest`}>
      {status}
    </span>
  );
};

const InfoBlock: React.FC<{ label: string; value: string; icon: string }> = ({ label, value, icon }) => (
  <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-sm">
    <div className="flex items-center gap-2 mb-1 text-slate-400">
      <i className={`fa-solid ${icon} text-xs`}></i>
      <span className="text-[10px] font-black uppercase tracking-widest">{label}</span>
    </div>
    <p className="text-lg font-black text-slate-800 leading-tight">{value}</p>
  </div>
);

export default Works;
