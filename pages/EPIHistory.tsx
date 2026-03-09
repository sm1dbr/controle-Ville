
import React from 'react';
import { useApp } from '../App';
import { UserRole } from '../types';
import Header from '../components/Header';

const EPIHistory: React.FC = () => {
  const { user, setCurrentPage } = useApp();
  if (!user) return null;

  const MOCK_EPIS = [
    { id: '1', staffName: 'Antônio (Porteiro)', item: 'Máscara PFF2', date: '10/08/2023', signature: 'Assinado' },
    { id: '2', staffName: 'Antônio (Porteiro)', item: 'Luvas de Procedimento', date: '12/08/2023', signature: 'Assinado' },
    { id: '3', staffName: 'João (Zelador)', item: 'Capacete de Obra', date: '05/08/2023', signature: 'Assinado' },
  ];

  const displayedEpis = user.role === UserRole.PORTEIRO 
    ? MOCK_EPIS.filter(e => e.staffName.includes(user.name.split(' ')[0]))
    : MOCK_EPIS;

  return (
    <div className="bg-slate-50 min-h-screen">
      <Header 
        title="Histórico de EPIs"
        subtitle="Controle de equipamentos"
        onBack={() => setCurrentPage('dashboard')}
        role={user.role}
        backLabel="Início"
      />

      <div className="p-6 space-y-4">
        {displayedEpis.length > 0 ? (
          displayedEpis.map(epi => (
            <div key={epi.id} className="bg-white border-2 border-slate-100 p-6 rounded-3xl shadow-sm">
              <div className="flex justify-between items-start mb-4">
                <span className="bg-blue-100 text-blue-800 px-4 py-1 rounded-full text-sm font-black uppercase tracking-wider">{epi.date}</span>
                <i className="fa-solid fa-check-circle text-emerald-500 text-2xl"></i>
              </div>
              <h3 className="text-2xl font-black text-slate-800 mb-1">{epi.item}</h3>
              <p className="text-slate-500 font-bold mb-4">{epi.staffName}</p>
              
              <div className="bg-slate-50 border border-slate-200 p-4 rounded-2xl flex flex-col items-center">
                <p className="text-xs text-slate-400 font-black uppercase mb-2">Assinatura Digital</p>
                <div className="h-16 w-full flex items-center justify-center italic text-slate-400 font-serif text-xl border-b border-dashed border-slate-300">
                  {epi.staffName.split(' ')[0]}
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="text-center py-20">
            <i className="fa-solid fa-box-open text-6xl text-slate-200 mb-6"></i>
            <p className="text-slate-400 font-bold text-xl">Nenhum registro encontrado.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default EPIHistory;
