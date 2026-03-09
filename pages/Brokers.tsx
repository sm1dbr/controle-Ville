
import React from 'react';
import { useApp } from '../App';
import Header from '../components/Header';

const Brokers: React.FC = () => {
  const { user, setCurrentPage } = useApp();
  if (!user) return null;

  const BROKERS = [
    { id: '1', name: 'Carlos Mendes', company: 'Imobiliária Sul', phone: '91234-5678', aptos: ['101', '102'] },
    { id: '2', name: 'Ana Ribeiro', company: 'Casa Fácil', phone: '92345-6789', aptos: ['103', '203'] },
    { id: '3', name: 'Pedro Oliveira', company: 'Habitar Empreend.', phone: '93456-7890', aptos: ['301', '302'] },
  ];

  return (
    <div className="bg-slate-50 min-h-screen">
      <Header 
        title="Corretores"
        subtitle="Visitas e autorizações"
        onBack={() => setCurrentPage('dashboard')}
        role={user.role}
        backLabel="Início"
      />

      <div className="p-6 grid grid-cols-1 gap-4">
        {BROKERS.map(broker => (
          <div key={broker.id} className="bg-white p-6 rounded-[32px] border-2 border-slate-100 shadow-sm">
             <div className="flex items-center gap-4 mb-4">
              <div className="w-14 h-14 bg-emerald-50 text-emerald-600 rounded-2xl flex items-center justify-center text-2xl">
                <i className="fa-solid fa-id-badge"></i>
              </div>
              <div>
                <h3 className="text-2xl font-black text-slate-800 leading-tight">{broker.name}</h3>
                <p className="text-slate-500 font-bold">{broker.company}</p>
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex items-center gap-3 bg-slate-50 p-4 rounded-2xl">
                <i className="fa-solid fa-phone text-emerald-600"></i>
                <span className="font-bold text-slate-800 text-lg">{broker.phone}</span>
              </div>
              <div className="flex items-center gap-3 bg-slate-50 p-4 rounded-2xl">
                <i className="fa-solid fa-door-open text-emerald-600"></i>
                <div className="flex flex-wrap gap-2">
                  {broker.aptos.map(a => (
                    <span key={a} className="bg-emerald-100 text-emerald-800 px-3 py-1 rounded-full text-xs font-black">Apto {a}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Brokers;
