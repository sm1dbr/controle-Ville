
import React from 'react';
import { useApp } from '../App';
import { ROLE_THEMES } from '../constants';

const Footer: React.FC = () => {
  const { user, setUser, setCurrentPage, addLog } = useApp();
  
  if (!user) return null;
  const theme = ROLE_THEMES[user.role];

  const handleLogout = () => {
    addLog('Logout', 'O usuário encerrou a sessão.');
    // Reseta o estado de navegação para o início antes de deslogar
    // Isso evita que o próximo usuário caia em telas indevidas (ex: Logs)
    setCurrentPage('dashboard');
    setUser(null);
  };

  const getRoleName = () => {
    switch(user.role) {
      case 'ADMIN': return 'Administrador';
      case 'ZELADOR': return 'Zelador';
      case 'PORTEIRO': return 'Porteiro';
      case 'SINDICO': return 'Síndico';
      default: return '';
    }
  };

  return (
    <footer className={`fixed bottom-0 left-0 right-0 max-w-md mx-auto ${theme.primary} ${theme.text} shadow-[0_-4px_10px_rgba(0,0,0,0.1)] py-4 px-6 flex items-center justify-between z-50`}>
      <div className="flex items-center gap-3">
        <div className="text-2xl">
          {theme.icon}
        </div>
        <div>
          <p className="text-xs opacity-80 uppercase font-bold tracking-wider">Perfil Logado</p>
          <p className="text-lg font-bold">{getRoleName()}</p>
        </div>
      </div>
      
      <button 
        onClick={handleLogout}
        className="bg-white/20 hover:bg-white/30 active:scale-95 transition-all py-2 px-4 rounded-xl flex items-center gap-2 border border-white/20"
      >
        <span className="font-bold text-sm">Sair</span>
        <i className="fa-solid fa-right-from-bracket"></i>
      </button>
    </footer>
  );
};

export default Footer;
