
import React from 'react';
import { useApp } from '../App';
import { UserRole } from '../types';
import Header from '../components/Header';

const Staff: React.FC = () => {
  const { user, setCurrentPage } = useApp();
  if (!user) return null;

  const canEdit = user.role === UserRole.ADMIN || user.role === UserRole.ZELADOR;

  const STAFF_LIST = [
    { id: '1', name: 'Carlos Silva', role: 'Porteiro', phone: '(11) 98765-4321', shift: '6h às 14h' },
    { id: '2', name: 'Ana Souza', role: 'Faxineira', phone: '(11) 97654-3210', shift: 'Seg-Sex' },
    { id: '3', name: 'Ricardo Melo', role: 'Porteiro', phone: '(11) 96543-2109', shift: '14h às 22h' },
  ];

  return (
    <div className="bg-slate-50 min-h-screen">
      <Header 
        title="Equipe"
        subtitle="Cadastro de funcionários"
        onBack={() => setCurrentPage('dashboard')}
        role={user.role}
        backLabel="Início"
      />

      <div className="p-6 space-y-4">
        {STAFF_LIST.map(staff => (
          <div key={staff.id} className="bg-white p-6 rounded-[32px] border-2 border-slate-100 shadow-sm">
            <div className="flex items-center gap-5 mb-4">
              <div className="w-16 h-16 bg-slate-100 rounded-2xl flex items-center justify-center text-slate-400 text-3xl">
                <i className="fa-solid fa-user"></i>
              </div>
              <div>
                <h3 className="text-2xl font-black text-slate-800 leading-tight">{staff.name}</h3>
                <p className="text-blue-600 font-bold uppercase text-xs tracking-widest">{staff.role}</p>
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-2 mb-6">
              <div className="bg-slate-50 p-3 rounded-xl">
                <p className="text-[10px] font-black text-slate-400 uppercase">Telefone</p>
                <p className="font-bold text-slate-700">{staff.phone}</p>
              </div>
              <div className="bg-slate-50 p-3 rounded-xl">
                <p className="text-[10px] font-black text-slate-400 uppercase">Turno</p>
                <p className="font-bold text-slate-700">{staff.shift}</p>
              </div>
            </div>

            <div className="flex gap-2">
              <button className="flex-1 bg-blue-50 text-blue-700 py-3 rounded-xl font-bold active:scale-95 transition-all border border-blue-100">
                <i className="fa-solid fa-phone mr-2"></i> Ligar
              </button>
              {canEdit && (
                <button className="flex-1 bg-slate-50 text-slate-700 py-3 rounded-xl font-bold active:scale-95 transition-all border border-slate-200">
                  <i className="fa-solid fa-pen-to-square mr-2"></i> Editar
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Staff;
