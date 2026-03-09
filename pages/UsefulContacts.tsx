
import React from 'react';
import { useApp } from '../App';
import Header from '../components/Header';

const UsefulContacts: React.FC = () => {
  const { user, setCurrentPage } = useApp();
  if (!user) return null;

  const CONTACTS = [
    { id: '1', name: 'Defesa Civil', type: 'Emergência', phone: '199', obs: 'Plantão 24h' },
    { id: '2', name: 'Bombeiros', type: 'Emergência', phone: '193', obs: 'Plantão 24h' },
    { id: '3', name: 'Admin Condomínio', type: 'Administrativo', phone: '(11) 4004-0000', obs: 'Seg-Sex 09h-18h' },
  ];

  return (
    <div className="bg-slate-50 min-h-screen">
      <Header 
        title="Contatos Úteis"
        subtitle="Telefones importantes"
        onBack={() => setCurrentPage('dashboard')}
        role={user.role}
        backLabel="Início"
      />

      <div className="p-6 space-y-4">
        {CONTACTS.map(c => (
          <div key={c.id} className="bg-white p-6 rounded-[32px] border-2 border-slate-100 shadow-sm flex items-center gap-5">
            <div className={`w-16 h-16 ${c.type === 'Emergência' ? 'bg-red-50 text-red-600' : 'bg-blue-50 text-blue-600'} rounded-3xl flex items-center justify-center text-3xl`}>
              <i className={c.type === 'Emergência' ? 'fa-solid fa-star-of-life' : 'fa-solid fa-building'}></i>
            </div>
            <div className="flex-1">
              <h3 className="text-2xl font-black text-slate-800 leading-tight">{c.name}</h3>
              <p className="font-black text-2xl text-blue-600 my-1">{c.phone}</p>
              <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">{c.obs}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default UsefulContacts;
