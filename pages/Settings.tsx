
import React from 'react';
import { useApp } from '../App';
import { UserRole } from '../types';
import Header from '../components/Header';

const Settings: React.FC = () => {
  const { user, setCurrentPage } = useApp();
  if (!user || (user.role !== UserRole.ADMIN && user.role !== UserRole.ZELADOR)) return <div className="p-8 font-bold text-center">Acesso Negado</div>;

  return (
    <div className="bg-slate-50 min-h-screen">
      <Header 
        title="Ajustes"
        subtitle="Configurações gerais"
        onBack={() => setCurrentPage('dashboard')}
        role={user.role}
        backLabel="Início"
      />

      <div className="p-6 space-y-6">
        {user.role === UserRole.ADMIN && (
          <div className="bg-slate-800 p-6 rounded-[32px] border-2 border-slate-700 shadow-xl">
            <h3 className="text-xl font-black text-white mb-6 flex items-center gap-3">
              <i className="fa-solid fa-user-gear text-blue-400"></i>
              Administração
            </h3>
            <div className="space-y-4">
               <SettingsButton 
                icon="fa-list-check" 
                label="Logs de Segurança" 
                onClick={() => setCurrentPage('logs')}
                dark
               />
            </div>
          </div>
        )}

        <div className="bg-white p-6 rounded-[32px] border-2 border-slate-100 shadow-sm">
          <h3 className="text-xl font-black text-slate-800 mb-6 flex items-center gap-3">
            <i className="fa-solid fa-shield-halved text-blue-600"></i>
            Segurança
          </h3>
          <div className="space-y-4">
             <SettingsButton icon="fa-key" label="Redefinir Senhas" />
             <SettingsButton icon="fa-user-plus" label="Novo Usuário" />
             <SettingsButton icon="fa-location-crosshairs" label="Área de Geolocalização" />
          </div>
        </div>

        <div className="bg-white p-6 rounded-[32px] border-2 border-slate-100 shadow-sm">
          <h3 className="text-xl font-black text-slate-800 mb-6 flex items-center gap-3">
            <i className="fa-solid fa-bullhorn text-orange-600"></i>
            Comunicação
          </h3>
          <div className="space-y-4">
             <SettingsButton icon="fa-comment-dots" label="Emitir Comunicado" />
             <SettingsButton icon="fa-file-signature" label="Coletar Assinaturas" />
          </div>
        </div>
      </div>
    </div>
  );
};

interface SettingsButtonProps {
  icon: string;
  label: string;
  onClick?: () => void;
  dark?: boolean;
}

const SettingsButton: React.FC<SettingsButtonProps> = ({ icon, label, onClick, dark }) => (
  <button 
    onClick={onClick}
    className={`w-full flex items-center justify-between p-5 rounded-2xl active:scale-[0.98] transition-all border ${dark ? 'bg-slate-700 border-slate-600 text-white' : 'bg-slate-50 border-slate-100 text-slate-700'}`}
  >
    <div className="flex items-center gap-4">
      <i className={`fa-solid ${icon} ${dark ? 'text-blue-400' : 'text-slate-400'} text-xl w-8`}></i>
      <span className="font-bold text-lg">{label}</span>
    </div>
    <i className={`fa-solid fa-chevron-right ${dark ? 'text-slate-500' : 'text-slate-300'}`}></i>
  </button>
);

export default Settings;
