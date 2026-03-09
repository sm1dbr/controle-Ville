
import React, { useState } from 'react';
import { useApp } from '../App';
import { INITIAL_APARTMENTS } from '../constants';
import { UserRole } from '../types';
import Header from '../components/Header';

const Apartments: React.FC = () => {
  const { setCurrentPage, user } = useApp();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedApto, setSelectedApto] = useState<typeof INITIAL_APARTMENTS[0] | null>(null);

  const filteredApartments = INITIAL_APARTMENTS.filter(a => 
    a.number.includes(searchTerm) || a.residentName.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const isReadOnly = user?.role === UserRole.PORTEIRO || user?.role === UserRole.SINDICO;
  const currentRole = user?.role || UserRole.PORTEIRO;

  const handleSelectApto = (apt: typeof INITIAL_APARTMENTS[0]) => {
    setSelectedApto(apt);
    // O Header cuidará do window.scrollTo(0,0) via useEffect ao mudar o título
  };

  if (selectedApto) {
    return (
      <div className="bg-slate-50 min-h-screen">
        <Header 
          title={`Apto ${selectedApto.number}`}
          subtitle="Detalhes do Morador"
          onBack={() => setSelectedApto(null)}
          role={currentRole}
        />

        <div className="p-6 space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
          <Section label="Informações Principais">
            <DataField label="Nome Completo" value={selectedApto.residentName} />
            <DataField label="Ocupação" value={selectedApto.type} />
            <DataField label="Telefone" value={selectedApto.phone} icon="fa-phone" />
          </Section>

          <Section label="Contato de Emergência">
            <DataField label="Nome" value={selectedApto.emergencyContact.name} />
            <DataField label="Relação" value={selectedApto.emergencyContact.relation} />
            <DataField label="Telefone" value={selectedApto.emergencyContact.phone} icon="fa-phone" />
          </Section>

          <Section label="Observações Importantes">
            <div className="bg-amber-50 border-2 border-amber-100 p-5 rounded-2xl text-amber-900 font-medium text-lg italic">
              "{selectedApto.observations || 'Nenhuma observação cadastrada.'}"
            </div>
          </Section>

          {!isReadOnly && (
            <div className="pt-6 grid grid-cols-2 gap-4">
              <button className="bg-blue-600 text-white p-5 rounded-2xl font-bold text-lg shadow-lg active:scale-95 transition-all">Editar</button>
              <button className="bg-red-500 text-white p-5 rounded-2xl font-bold text-lg shadow-lg active:scale-95 transition-all">Excluir</button>
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="bg-slate-50 min-h-screen">
      <Header 
        title="Moradores"
        subtitle="Consulta por apartamento"
        onBack={() => setCurrentPage('dashboard')}
        role={currentRole}
        backLabel="Início"
      />

      <div className="p-6 animate-in fade-in duration-500">
        <div className="relative mb-8">
          <i className="fa-solid fa-magnifying-glass absolute left-5 top-1/2 -translate-y-1/2 text-slate-400 text-xl"></i>
          <input 
            type="text"
            placeholder="Digite apartamento ou nome"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-white border-2 border-slate-200 rounded-2xl py-5 pl-14 pr-6 text-xl shadow-sm focus:border-blue-500 outline-none transition-all"
          />
        </div>

        <div className="space-y-4">
          {filteredApartments.map(apt => (
            <button 
              key={apt.id}
              onClick={() => handleSelectApto(apt)}
              className="w-full bg-white p-6 rounded-3xl border-2 border-slate-100 shadow-sm flex items-center justify-between active:scale-[0.98] transition-all"
            >
              <div className="text-left">
                <span className="text-sm font-bold text-blue-600 uppercase tracking-widest block mb-1">Apto {apt.number}</span>
                <h3 className="text-2xl font-black text-slate-800">{apt.residentName}</h3>
                <p className="text-slate-500 font-medium">{apt.type}</p>
              </div>
              <div className="bg-slate-50 w-14 h-14 rounded-2xl flex items-center justify-center text-slate-300">
                <i className="fa-solid fa-chevron-right text-xl"></i>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

const Section: React.FC<{ label: string; children: React.ReactNode }> = ({ label, children }) => (
  <div className="space-y-4">
    <h3 className="text-sm font-black text-slate-400 uppercase tracking-widest border-b pb-2">{label}</h3>
    <div className="space-y-4">{children}</div>
  </div>
);

const DataField: React.FC<{ label: string; value: string; icon?: string }> = ({ label, value, icon }) => (
  <div>
    <p className="text-sm font-bold text-slate-400 mb-1">{label}</p>
    <div className="flex items-center gap-3">
      {icon && <i className={`fa-solid ${icon} text-blue-500 text-xl`}></i>}
      <p className="text-2xl font-bold text-slate-900">{value}</p>
    </div>
  </div>
);

export default Apartments;
