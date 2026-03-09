
import React from 'react';
import { useApp } from '../App';
import { UserRole } from '../types';

const Dashboard: React.FC = () => {
  const { user, setCurrentPage, budgets } = useApp();
  if (!user) return null;

  // Notificação apenas para Síndico e Zelador. Admin não recebe notificações de pendência aqui.
  const pendingBudgetsCount = (user.role === UserRole.SINDICO || user.role === UserRole.ZELADOR) 
    ? budgets.filter(b => b.status === 'Aguardando Aprovação do Síndico').length 
    : 0;

  const canAccess = (feature: string) => {
    if (user.role === UserRole.ADMIN || user.role === UserRole.ZELADOR) return true;
    const porterAccess = ['apartments', 'services', 'brokers', 'contacts', 'epi'];
    const sindicoAccess = ['stock', 'staff', 'contacts', 'tracking'];
    if (user.role === UserRole.PORTEIRO) return porterAccess.includes(feature);
    if (user.role === UserRole.SINDICO) return sindicoAccess.includes(feature);
    return false;
  };

  return (
    <div className="flex flex-col min-h-screen bg-white">
      <header className="p-8 pt-12">
        <p className="text-slate-500 font-bold mb-1">Bem-vindo(a),</p>
        <h1 className="text-4xl font-black text-slate-900 leading-tight">{user.name.split(' ')[0]}</h1>
        <p className="mt-4 text-slate-500 text-lg leading-relaxed">Gerencie as operações do Controle Ville com agilidade e segurança.</p>
      </header>

      <div className="grid grid-cols-2 gap-4 p-6">
        {canAccess('tracking') && (
          <NavTile 
            icon={<i className="fa-solid fa-chart-line"></i>} 
            label="Gestão" 
            sub="OBRAS / MANUT." 
            color="bg-emerald-100 text-emerald-900" 
            onClick={() => setCurrentPage('tracking')}
            badge={pendingBudgetsCount}
          />
        )}
        {canAccess('apartments') && (
          <NavTile 
            icon={<i className="fa-solid fa-house-chimney"></i>} 
            label="Moradores" 
            sub="Apartamentos" 
            color="bg-sky-100 text-sky-900" 
            onClick={() => setCurrentPage('apartments')}
          />
        )}
        {canAccess('services') && (
          <NavTile 
            icon={<i className="fa-solid fa-wrench"></i>} 
            label="Prestadores" 
            sub="Manutenção" 
            color="bg-orange-100 text-orange-900" 
            onClick={() => setCurrentPage('services')}
          />
        )}
        {canAccess('brokers') && (
          <NavTile 
            icon={<i className="fa-solid fa-briefcase"></i>} 
            label="Corretores" 
            sub="Visitas" 
            color="bg-slate-100 text-slate-900" 
            onClick={() => setCurrentPage('brokers')}
          />
        )}
        {canAccess('stock') && (
          <NavTile 
            icon={<i className="fa-solid fa-box-open"></i>} 
            label="Estoque" 
            sub="Materiais" 
            color="bg-amber-100 text-amber-900" 
            onClick={() => setCurrentPage('stock')}
          />
        )}
        {canAccess('staff') && (
          <NavTile 
            icon={<i className="fa-solid fa-id-card"></i>} 
            label="Equipe" 
            sub="Funcionários" 
            color="bg-indigo-100 text-indigo-900" 
            onClick={() => setCurrentPage('staff')}
          />
        )}
        {canAccess('epi') && (
          <NavTile 
            icon={<i className="fa-solid fa-helmet-safety"></i>} 
            label="EPIs" 
            sub="Histórico" 
            color="bg-yellow-100 text-yellow-900" 
            onClick={() => setCurrentPage('epi')}
          />
        )}
        {canAccess('contacts') && (
          <NavTile 
            icon={<i className="fa-solid fa-phone"></i>} 
            label="Contatos" 
            sub="Úteis" 
            color="bg-purple-100 text-purple-900" 
            onClick={() => setCurrentPage('contacts')}
          />
        )}
        {/* Restaurando a visualização de Logs para o Admin no final da lista */}
        {user.role === UserRole.ADMIN && (
          <NavTile 
            icon={<i className="fa-solid fa-list-check"></i>} 
            label="Logs" 
            sub="HISTÓRICO" 
            color="bg-slate-200 text-slate-700" 
            onClick={() => setCurrentPage('logs')}
          />
        )}
      </div>
    </div>
  );
};

interface NavTileProps {
  icon: React.ReactNode;
  label: string;
  sub: string;
  color: string;
  onClick: () => void;
  badge?: number;
}

const NavTile: React.FC<NavTileProps> = ({ icon, label, sub, color, onClick, badge }) => {
  return (
    <button 
      onClick={onClick}
      className={`${color} p-6 rounded-3xl flex flex-col items-start gap-4 shadow-sm active:scale-[0.97] transition-all border border-black/5 text-left h-full relative`}
    >
      {badge !== undefined && badge > 0 && (
        <div className="absolute top-4 right-4 bg-red-600 text-white w-8 h-8 rounded-full flex items-center justify-center font-black text-sm border-4 border-white shadow-lg animate-bounce">
          {badge > 1 ? badge : ''}
        </div>
      )}
      <div className="text-4xl opacity-90">{icon}</div>
      <div className="w-full">
        <h3 className="text-xl font-black leading-tight break-words">{label}</h3>
        <p className="text-[10px] font-bold opacity-60 uppercase tracking-widest break-words mt-1 leading-none">
          {sub}
        </p>
      </div>
    </button>
  );
};

export default Dashboard;
