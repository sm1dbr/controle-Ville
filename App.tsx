
import React, { useState, useEffect, createContext, useContext } from 'react';
import { User, UserRole, Log, Budget } from './types';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Apartments from './pages/Apartments';
import Stock from './pages/Stock';
import Staff from './pages/Staff';
import EPIHistory from './pages/EPIHistory';
import Brokers from './pages/Brokers';
import Services from './pages/Services';
import UsefulContacts from './pages/UsefulContacts';
import Logs from './pages/Logs';
import Settings from './pages/Settings';
import BuildingTracking from './pages/BuildingTracking';
import Works from './pages/Works';
import Maintenance from './pages/Maintenance';
import Budgets from './pages/Budgets';
import Footer from './components/Footer';

interface AppContextType {
  user: User | null;
  setUser: (u: User | null) => void;
  logs: Log[];
  addLog: (action: string, details: string) => void;
  currentPage: string;
  setCurrentPage: (p: string) => void;
  budgets: Budget[];
  setBudgets: React.Dispatch<React.SetStateAction<Budget[]>>;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error("useApp must be used within AppProvider");
  return context;
};

const INITIAL_MOCK_BUDGETS: Budget[] = [
  {
    id: '1',
    title: 'Manutenção de Portões Eletrônicos',
    serviceType: 'Manutenção',
    description: 'Substituição de motores e central de comando.',
    company: 'Portões Rapidez Ltda',
    value: 'R$ 4.250,00',
    status: 'Aguardando Aprovação do Síndico',
    dateSent: '05/02/2024',
    observations: 'Urgência média. Peças com garantia de 1 ano.',
    attachmentUrl: 'https://images.unsplash.com/photo-1558002038-1055907df827?auto=format&fit=crop&q=80&w=400'
  },
  {
    id: '2',
    title: 'Reforma do Telhado G1',
    serviceType: 'Obra',
    description: 'Impermeabilização completa da laje superior.',
    company: 'Impermeabiliza Top',
    value: 'R$ 15.900,00',
    status: 'Aguardando Aprovação do Síndico',
    dateSent: '10/02/2024',
    observations: 'Orçamento inclui mão de obra e material.'
  }
];

const App: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);
  const [logs, setLogs] = useState<Log[]>([]);
  const [currentPage, setCurrentPage] = useState('dashboard');
  const [budgets, setBudgets] = useState<Budget[]>(INITIAL_MOCK_BUDGETS);

  const addLog = (action: string, details: string) => {
    if (!user) return;
    const newLog: Log = {
      id: Math.random().toString(36).substring(7),
      timestamp: new Date().toLocaleString('pt-BR'),
      userName: user.name,
      role: user.role,
      action,
      details,
      ip: '192.168.0.' + Math.floor(Math.random() * 255)
    };
    setLogs(prev => [newLog, ...prev]);
  };

  // Função customizada para mudar de página e registrar log de acesso
  const handleSetCurrentPage = (page: string) => {
    if (user && page !== currentPage) {
      const pageNames: Record<string, string> = {
        'dashboard': 'Início',
        'apartments': 'Moradores',
        'stock': 'Estoque',
        'staff': 'Equipe',
        'epi': 'EPIs',
        'brokers': 'Corretores',
        'services': 'Prestadores',
        'contacts': 'Contatos Úteis',
        'logs': 'Logs do Sistema',
        'settings': 'Ajustes',
        'tracking': 'Gestão',
        'works': 'Obras',
        'maintenance': 'Manutenções',
        'budgets': 'Orçamentos'
      };
      addLog('Acesso de Tela', `Usuário acessou a tela: ${pageNames[page] || page}`);
    }
    setCurrentPage(page);
  };

  useEffect(() => {
    const handlePopState = () => {
      if (currentPage !== 'dashboard') {
        handleSetCurrentPage('dashboard');
      }
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, [currentPage, user]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [currentPage]);

  const renderPage = () => {
    if (!user) return <Login />;

    switch (currentPage) {
      case 'dashboard': return <Dashboard />;
      case 'apartments': return <Apartments />;
      case 'stock': return <Stock />;
      case 'staff': return <Staff />;
      case 'epi': return <EPIHistory />;
      case 'brokers': return <Brokers />;
      case 'services': return <Services />;
      case 'contacts': return <UsefulContacts />;
      case 'logs': return <Logs />;
      case 'settings': return <Settings />;
      case 'tracking': return <BuildingTracking />;
      case 'works': return <Works />;
      case 'maintenance': return <Maintenance />;
      case 'budgets': return <Budgets />;
      default: return <Dashboard />;
    }
  };

  return (
    <AppContext.Provider value={{ 
      user, setUser, logs, addLog, currentPage, setCurrentPage: handleSetCurrentPage, budgets, setBudgets 
    }}>
      <div className="min-h-screen max-w-md mx-auto shadow-2xl bg-slate-50 relative flex flex-col">
        <main className="flex-1 pb-32">
          {renderPage()}
        </main>
        {user && <Footer />}
      </div>
    </AppContext.Provider>
  );
};

export default App;
