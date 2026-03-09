
import React from 'react';
import { useApp } from '../App';
import { UserRole } from '../types';
import { ROLE_THEMES } from '../constants';
import Header from '../components/Header';

const Logs: React.FC = () => {
  const { user, logs, setCurrentPage } = useApp();
  if (!user || user.role !== UserRole.ADMIN) return <div className="p-8 font-bold">Acesso Negado</div>;

  return (
    <div className="bg-slate-50 min-h-screen">
      <Header 
        title="Logs do Sistema"
        subtitle="Histórico de segurança"
        onBack={() => setCurrentPage('dashboard')}
        role={user.role}
        backLabel="Início"
      />

      <div className="px-4 py-8 space-y-3">
        {logs.map(log => (
          <div key={log.id} className="bg-white border border-slate-200 p-5 rounded-2xl overflow-hidden shadow-sm">
            <div className="flex justify-between items-start mb-2">
              <span className="text-[10px] font-black text-slate-400 uppercase bg-slate-50 px-2 py-1 rounded-md border border-slate-100">{log.timestamp}</span>
              <span className="text-[10px] font-bold text-slate-400 bg-slate-100 px-2 py-1 rounded-md">{log.ip}</span>
            </div>
            <h4 className="font-black text-lg text-slate-800 leading-tight mb-1">{log.action}</h4>
            <p className="text-sm font-medium text-slate-600 mb-3">{log.details}</p>
            <div className="flex items-center gap-2">
              <div className={`w-6 h-6 rounded-full ${ROLE_THEMES[log.role].primary} flex items-center justify-center text-[10px] text-white`}>
                {ROLE_THEMES[log.role].icon}
              </div>
              <span className="text-xs font-bold text-slate-500 uppercase">{log.userName}</span>
            </div>
          </div>
        ))}
        {logs.length === 0 && (
          <div className="text-center py-20 text-slate-400 font-bold">Aguardando novos eventos...</div>
        )}
      </div>
    </div>
  );
};

export default Logs;
