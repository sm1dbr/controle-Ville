
import React from 'react';
import { useApp } from '../App';
import { UserRole } from '../types';
import Header from '../components/Header';

const BuildingTracking: React.FC = () => {
  const { setCurrentPage, user, budgets } = useApp();
  if (!user) return null;

  // Notificação real para o Síndico
  const pendingCount = (user.role === UserRole.SINDICO || user.role === UserRole.ADMIN) 
    ? budgets.filter(b => b.status === 'Aguardando Aprovação do Síndico').length 
    : 0;

  return (
    <div className="bg-slate-50 min-h-screen">
      <Header 
        title="Gestão"
        subtitle="Obras e Manutenção"
        onBack={() => setCurrentPage('dashboard')}
        role={user.role}
        backLabel="Início"
      />

      <div className="p-6 space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
        <TrackingCard 
          icon="fa-person-digging" 
          title="Obras" 
          desc="Acompanhe obras em andamento e finalizadas" 
          onClick={() => setCurrentPage('works')}
        />
        <TrackingCard 
          icon="fa-screwdriver-wrench" 
          title="Manutenções" 
          desc="Manutenções preventivas e corretivas" 
          onClick={() => setCurrentPage('maintenance')}
        />
        <TrackingCard 
          icon="fa-file-invoice-dollar" 
          title="Orçamentos" 
          desc="Orçamentos solicitados e aprovados" 
          onClick={() => setCurrentPage('budgets')}
          badge={pendingCount}
        />
      </div>
    </div>
  );
};

const TrackingCard: React.FC<{ icon: string; title: string; desc: string; onClick: () => void; badge?: number }> = ({ icon, title, desc, onClick, badge }) => (
  <button 
    onClick={onClick}
    className="w-full bg-white p-8 rounded-[32px] border-2 border-slate-100 shadow-sm flex items-center gap-6 text-left active:scale-[0.98] transition-all relative"
  >
    {badge !== undefined && badge > 0 && (
      <div className="absolute top-6 right-6 bg-red-600 text-white w-10 h-10 rounded-full flex items-center justify-center font-black text-lg border-4 border-white shadow-xl animate-pulse">
        {badge > 1 ? badge : ''}
      </div>
    )}
    <div className="w-20 h-20 bg-emerald-50 text-emerald-600 rounded-3xl flex items-center justify-center text-4xl shrink-0">
      <i className={`fa-solid ${icon}`}></i>
    </div>
    <div>
      <h3 className="text-2xl font-black text-slate-800 mb-1">{title}</h3>
      <p className="text-slate-500 font-medium text-lg leading-tight">{desc}</p>
    </div>
  </button>
);

export default BuildingTracking;
