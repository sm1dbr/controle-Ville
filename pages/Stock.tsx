
import React, { useState } from 'react';
import { useApp } from '../App';
import { UserRole } from '../types';
import Header from '../components/Header';

const Stock: React.FC = () => {
  const { user, setCurrentPage, addLog } = useApp();
  if (!user) return null;

  const canEdit = user.role === UserRole.ADMIN || user.role === UserRole.ZELADOR;

  const [items, setItems] = useState([
    { id: '1', name: 'Lâmpada LED 9W', category: 'Elétrica', quantity: 45, lastUpdate: 'Hoje' },
    { id: '2', name: 'Sabão em Pó 5kg', category: 'Limpeza', quantity: 12, lastUpdate: 'Ontem' },
    { id: '3', name: 'Álcool em Gel 5L', category: 'Limpeza', quantity: 8, lastUpdate: '3 dias atrás' },
  ]);

  const handleAdjust = (id: string, amount: number) => {
    if (!canEdit) return;
    setItems(prev => prev.map(item => {
      if (item.id === id) {
        const newQty = item.quantity + amount;
        addLog('Ajuste de Estoque', `${item.name}: ${item.quantity} -> ${newQty}`);
        return { ...item, quantity: newQty, lastUpdate: 'Agora' };
      }
      return item;
    }));
  };

  return (
    <div className="bg-slate-50 min-h-screen">
      <Header 
        title="Estoque"
        subtitle="Controle de materiais"
        onBack={() => setCurrentPage('dashboard')}
        role={user.role}
        backLabel="Início"
      />

      <div className="p-6 space-y-6">
        {items.map(item => (
          <div key={item.id} className="bg-white p-6 rounded-[32px] border-2 border-slate-100 shadow-sm">
            <div className="flex justify-between items-start mb-4">
              <div>
                <span className="text-xs font-black text-blue-600 uppercase tracking-widest bg-blue-50 px-3 py-1 rounded-full">{item.category}</span>
                <h3 className="text-2xl font-black text-slate-800 mt-2">{item.name}</h3>
              </div>
              <div className="text-right">
                <p className="text-4xl font-black text-slate-900 leading-none">{item.quantity}</p>
                <p className="text-xs font-bold text-slate-400 mt-1 uppercase">unidades</p>
              </div>
            </div>

            <div className="flex items-center gap-2 text-slate-400 mb-6">
              <i className="fa-regular fa-clock text-sm"></i>
              <p className="text-xs font-bold uppercase tracking-wide">Atualizado: {item.lastUpdate}</p>
            </div>

            {canEdit && (
              <div className="grid grid-cols-2 gap-4">
                <button 
                  onClick={() => handleAdjust(item.id, 1)}
                  className="bg-emerald-500 text-white py-4 rounded-2xl font-bold text-lg active:scale-95 transition-all flex items-center justify-center gap-2"
                >
                  <i className="fa-solid fa-plus"></i> Entrada
                </button>
                <button 
                  onClick={() => handleAdjust(item.id, -1)}
                  disabled={item.quantity <= 0}
                  className="bg-rose-500 text-white py-4 rounded-2xl font-bold text-lg active:scale-95 disabled:opacity-30 transition-all flex items-center justify-center gap-2"
                >
                  <i className="fa-solid fa-minus"></i> Baixa
                </button>
              </div>
            )}
          </div>
        ))}

        {canEdit && (
          <button className="w-full bg-white border-2 border-dashed border-slate-300 py-6 rounded-[32px] text-slate-400 font-bold text-xl flex items-center justify-center gap-3 active:scale-95 transition-all">
            <i className="fa-solid fa-plus"></i> Novo Item
          </button>
        )}
      </div>
    </div>
  );
};

export default Stock;
