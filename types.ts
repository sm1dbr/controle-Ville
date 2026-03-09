
export enum UserRole {
  ADMIN = 'ADMIN',
  ZELADOR = 'ZELADOR',
  SINDICO = 'SINDICO',
  PORTEIRO = 'PORTEIRO'
}

export interface User {
  id: string;
  name: string;
  role: UserRole;
  email: string;
}

export interface Log {
  id: string;
  timestamp: string;
  userName: string;
  action: string;
  details: string;
  ip: string;
  role: UserRole;
}

export interface Work {
  id: string;
  name: string;
  description: string;
  status: 'Planejada' | 'Em andamento' | 'Finalizada';
  startDate: string;
  endDate: string;
  company: string;
  technicalLead?: string;
  observations: string;
  history: { date: string; description: string }[];
}

export interface MaintenanceItem {
  id: string;
  type: 'Preventiva' | 'Corretiva';
  location: string;
  description: string;
  status: 'Pendente' | 'Concluída';
  scheduledDate: string;
  executionDate?: string;
  company: string;
  observations: string;
}

export interface Budget {
  id: string;
  title: string;
  serviceType: 'Obra' | 'Manutenção' | 'Outros';
  description: string;
  company: string;
  value: string;
  status: 'Aguardando Aprovação do Síndico' | 'Aprovado' | 'Rejeitado';
  dateSent: string;
  observations: string;
  attachmentUrl?: string; // Simulação de anexo (base64 ou link)
  decisionBy?: string;
  decisionDate?: string;
  decisionObs?: string;
}

export interface Apartment {
  id: string;
  number: string;
  floor: string;
  residentName: string;
  type: 'Proprietário' | 'Inquilino';
  phone: string;
  emergencyContact: {
    name: string;
    phone: string;
    relation: string;
  };
  observations: string;
}
