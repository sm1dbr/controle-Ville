
import React, { useState, useEffect, useLayoutEffect } from 'react';
import { UserRole } from '../types';
import { ROLE_THEMES } from '../constants';

interface HeaderProps {
  title: string;
  subtitle?: string;
  onBack: () => void;
  role: UserRole;
  backLabel?: string;
}

const Header: React.FC<HeaderProps> = ({ title, subtitle, onBack, role, backLabel = "Voltar" }) => {
  const [scrolled, setScrolled] = useState(false);
  const theme = ROLE_THEMES[role];

  // useLayoutEffect executa antes da pintura da tela, evitando "pulos" visuais
  useLayoutEffect(() => {
    // 1. Força o scroll para o topo sempre que o título mudar (navegação entre telas)
    window.scrollTo({ top: 0, behavior: 'instant' });
    
    // 2. Garante que o cabeçalho comece expandido
    setScrolled(false);
  }, [title]);

  useEffect(() => {
    const handleScroll = () => {
      // Threshold de 20px para uma resposta rápida ao arrastar
      const isScrolled = window.scrollY > 20;
      setScrolled(isScrolled);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []); // Monitoramento contínuo de scroll

  return (
    <>
      {/* Container Principal do Header - Fixed para flutuar sobre o conteúdo */}
      <header 
        className={`fixed top-0 left-0 right-0 z-50 max-w-md mx-auto transition-all duration-500 ease-out
        ${scrolled ? 'h-24' : 'h-52'}`}
      >
        {/* Camada de Fundo Sólida e Vibrante - Sem transparência no fundo */}
        <div 
          className={`absolute inset-0 transition-all duration-500 ease-out shadow-xl ${theme.primary}
          ${scrolled ? 'rounded-b-2xl' : 'rounded-b-[40px]'}`}
        >
          {/* Overlay de gradiente sutil apenas para profundidade, mantendo a cor base */}
          <div className="absolute inset-0 bg-black opacity-10 rounded-inherit"></div>
          <div className="absolute inset-0 bg-gradient-to-b from-white/10 to-transparent opacity-20 rounded-inherit"></div>
        </div>

        <div className="relative h-full w-full flex flex-col px-6">
          
          {/* Barra Superior (Navegação) */}
          <div className="flex items-center justify-between pt-6 h-16 relative">
            <button 
              onClick={onBack}
              className="flex items-center gap-2 text-white active:scale-90 transition-all p-2 -ml-2 z-50"
              aria-label="Voltar"
            >
              <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center border border-white/20">
                <i className="fa-solid fa-arrow-left text-xl"></i>
              </div>
              <span className={`text-lg font-bold transition-all duration-300 ${scrolled ? 'opacity-0 -translate-x-4' : 'opacity-100 translate-x-0'}`}>
                {backLabel}
              </span>
            </button>

            {/* Título Compacto Centralizado (Modo Scrolled) */}
            <div className={`absolute inset-0 flex items-center justify-center pointer-events-none transition-all duration-300 pt-6
              ${scrolled ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-4 scale-90'}`}>
              <h1 className="text-xl font-black text-white text-center truncate max-w-[200px]">
                {title}
              </h1>
            </div>
          </div>

          {/* Área Expandida (Título Grande) */}
          <div className={`flex-1 flex flex-col justify-end pb-8 transition-all duration-300
            ${scrolled ? 'opacity-0 translate-y-4 pointer-events-none' : 'opacity-100 translate-y-0'}`}>
            <h1 className="text-4xl font-black text-white leading-tight tracking-tight drop-shadow-md">
              {title}
            </h1>
            {subtitle && (
              <p className="text-white/80 text-base font-bold mt-1 truncate tracking-wider uppercase">
                {subtitle}
              </p>
            )}
          </div>
        </div>
      </header>

      {/* Espaçador Dinâmico para o conteúdo não "sumir" sob o header fixo */}
      <div className={`transition-all duration-500 ${scrolled ? 'h-24' : 'h-52'}`} />
    </>
  );
};

export default Header;
