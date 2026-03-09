
import React, { useState } from 'react';
import { useApp } from '../App';
import { UserRole, User } from '../types';
import { ROLE_THEMES } from '../constants';

const Login: React.FC = () => {
  const { setUser, addLog } = useApp();
  const [selectedRole, setSelectedRole] = useState<UserRole | null>(null);
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleRoleSelect = (role: UserRole) => {
    setSelectedRole(role);
    setError('');
    setPassword('');
  };

  // VALIDACAO GEOGRAFICA COMENTADA TEMPORARIAMENTE
  /*
  const validateGeolocation = (): Promise<boolean> => {
    return new Promise((resolve) => {
      if (!navigator.geolocation) {
        setError('Geolocalização não suportada neste navegador.');
        return resolve(false);
      }
      navigator.geolocation.getCurrentPosition(
        (position) => { resolve(true); },
        () => {
          setError('Acesso negado: É necessário permitir a localização para o perfil Porteiro.');
          resolve(false);
        }
      );
    });
  };
  */

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedRole) return;
    
    setIsLoading(true);

    // Regra: Porteiros exigiam geolocalização (Desativado temporariamente)
    /*
    if (selectedRole === UserRole.PORTEIRO) {
      const isGeoValid = await validateGeolocation();
      if (!isGeoValid) {
        setIsLoading(false);
        return;
      }
    }
    */

    setTimeout(() => {
      const isValidPassword = password === '1234' || (selectedRole === UserRole.ADMIN && password === 'admin');
      
      if (isValidPassword) {
        const mockUser: User = {
          id: Math.random().toString(),
          name: selectedRole === UserRole.ADMIN ? 'Marcos (Admin)' : 
                selectedRole === UserRole.ZELADOR ? 'Ricardo (Zelador)' :
                selectedRole === UserRole.PORTEIRO ? 'Antônio (Porteiro)' : 'Seu Jorge (Síndico)',
          role: selectedRole,
          email: `${selectedRole.toLowerCase()}@controleville.com`
        };
        setUser(mockUser);
        addLog('Login com Sucesso', `Usuário entrou como ${selectedRole}`);
      } else {
        setError('Senha incorreta. Tente novamente.');
        addLog('Falha no Login', `Tentativa frustrada para o perfil ${selectedRole}`);
      }
      setIsLoading(false);
    }, 800);
  };

  if (selectedRole) {
    const theme = ROLE_THEMES[selectedRole];
    return (
      <div className="min-h-screen flex flex-col p-8 bg-white">
        <button 
          onClick={() => setSelectedRole(null)}
          className="mb-8 text-slate-500 font-bold flex items-center gap-2 text-xl"
        >
          <i className="fa-solid fa-chevron-left"></i> Voltar
        </button>

        <div className="flex-1 flex flex-col justify-center">
          <div className={`w-24 h-24 ${theme.primary} ${theme.text} rounded-3xl flex items-center justify-center text-4xl mb-6 mx-auto shadow-lg`}>
            {theme.icon}
          </div>
          
          <h1 className="text-3xl font-extrabold text-center mb-2">Entrar como {selectedRole.charAt(0) + selectedRole.slice(1).toLowerCase()}</h1>
          <form onSubmit={handleLogin} className="space-y-6">
            <input 
              type="password"
              placeholder="Senha de acesso"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full text-center text-2xl tracking-widest bg-slate-100 border-2 border-slate-200 rounded-2xl py-5 px-4 focus:border-blue-500 focus:bg-white transition-all outline-none"
            />
            {error && <div className="bg-red-50 text-red-600 p-4 rounded-xl text-center font-bold">{error}</div>}
            <button type="submit" disabled={isLoading} className={`w-full py-5 rounded-2xl ${theme.primary} ${theme.text} font-bold text-xl shadow-xl active:scale-95 transition-all`}>
              {isLoading ? <i className="fa-solid fa-circle-notch animate-spin"></i> : "Acessar Sistema"}
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-8 bg-slate-50">
      <div className="mb-10 text-center">
        <div className="w-20 h-20 bg-blue-600 rounded-2xl flex items-center justify-center text-white text-4xl mb-4 mx-auto shadow-xl">
          <i className="fa-solid fa-building-user"></i>
        </div>
        <h1 className="text-3xl font-black text-slate-900 mb-1">Controle Ville</h1>
      </div>
      <div className="w-full space-y-3">
        <LoginButton icon={ROLE_THEMES[UserRole.PORTEIRO].icon} label="Porteiro" color={ROLE_THEMES[UserRole.PORTEIRO].primary} onClick={() => handleRoleSelect(UserRole.PORTEIRO)} />
        <LoginButton icon={ROLE_THEMES[UserRole.ZELADOR].icon} label="Zelador" color={ROLE_THEMES[UserRole.ZELADOR].primary} onClick={() => handleRoleSelect(UserRole.ZELADOR)} />
        <LoginButton icon={ROLE_THEMES[UserRole.SINDICO].icon} label="Síndico" color={ROLE_THEMES[UserRole.SINDICO].primary} onClick={() => handleRoleSelect(UserRole.SINDICO)} />
        <div className="pt-2">
          <LoginButton icon={ROLE_THEMES[UserRole.ADMIN].icon} label="Administrador" color={ROLE_THEMES[UserRole.ADMIN].primary} onClick={() => handleRoleSelect(UserRole.ADMIN)} />
        </div>
      </div>
    </div>
  );
};

const LoginButton: React.FC<any> = ({ icon, label, color, onClick }) => (
  <button onClick={onClick} className={`w-full ${color} text-white flex items-center p-5 rounded-2xl shadow-md active:scale-[0.98] transition-all`}>
    <div className="text-2xl mr-5 w-10 flex justify-center">{icon}</div>
    <span className="text-xl font-bold">{label}</span>
  </button>
);

export default Login;
