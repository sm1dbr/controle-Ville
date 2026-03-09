
import React from 'react';
import { useApp } from '../App';
import Header from '../components/Header';

const Services: React.FC = () => {
  const { user, setCurrentPage } = useApp();
  if (!user) return null;

  const PROVIDERS = [
    { id: '1', name: 'Henrique Souza', role: 'Eletricista', phone: '98765-4321', schedule: 'Seg-Sex 08h-18h' },
    { id: '2', name: 'Ricardo Melo', role: 'Encanador', phone: '97654-3210', schedule: 'Seg-Sex 08h-18h' },
    { id: '3', name: 'Paulo Almeida', role: 'Elevadores', phone: '96543-2109', schedule: 'Plantão 24h' },
  ];

  return (
    <div className="bg-slate-50 min-h-screen">
      <Header 
        title="Prestadores"
        subtitle="Manutenção e serviços"
        onBack={() => setCurrentPage('dashboard')}
        role={user.role}
        backLabel="Início"
      />

      <div className="p-6 space-y-4">
        {PROVIDERS.map(p => (
          <div key={p.id} className="bg-white p-6 rounded-[32px] border-2 border-slate-100 shadow-sm">
             <div className="flex items-center gap-4 mb-4">
              <div className="w-14 h-14 bg-orange-50 text-orange-600 rounded-2xl flex items-center justify-center text-2xl">
                <i className="fa-solid fa-tools"></i>
              </div>
              <div>
                <h3 className="text-2xl font-black text-slate-800 leading-tight">{p.name}</h3>
                <p className="text-orange-600 font-black uppercase text-xs tracking-widest">{p.role}</p>
              </div>
            </div>

            <div className="flex flex-col gap-2">
               <div className="flex items-center gap-3 p-3 rounded-xl bg-slate-50 font-bold text-slate-700">
                <i className="fa-solid fa-phone text-orange-400"></i>
                {p.phone}
              </div>
              <div className="flex items-center gap-3 p-3 rounded-xl bg-slate-50 font-bold text-slate-700">
                <i className="fa-solid fa-calendar-check text-orange-400"></i>
                {p.schedule}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Services;
