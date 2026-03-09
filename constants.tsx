
import React from 'react';
import { UserRole } from './types';

export const ROLE_THEMES = {
  [UserRole.ADMIN]: {
    primary: 'bg-[#581c1c]', // Sophisticated Wine
    text: 'text-white',
    light: 'bg-[#f8eeee]',
    border: 'border-[#581c1c]',
    icon: <i className="fa-solid fa-user-tie"></i>
  },
  [UserRole.ZELADOR]: {
    primary: 'bg-[#7c2d12]', // Rust/Terracotta
    text: 'text-white',
    light: 'bg-[#fff7ed]',
    border: 'border-[#7c2d12]',
    icon: <i className="fa-solid fa-screwdriver-wrench"></i>
  },
  [UserRole.PORTEIRO]: {
    primary: 'bg-[#1e3a8a]', // Navy Blue
    text: 'text-white',
    light: 'bg-[#eff6ff]',
    border: 'border-[#1e3a8a]',
    icon: <i className="fa-solid fa-building-shield"></i>
  },
  [UserRole.SINDICO]: {
    primary: 'bg-[#064e3b]', // Deep Emerald
    text: 'text-white',
    light: 'bg-[#ecfdf5]',
    border: 'border-[#064e3b]',
    icon: <i className="fa-solid fa-user-check"></i>
  }
};

// Simulated data for demo purposes
export const INITIAL_APARTMENTS = [
  { id: '1', number: '101', floor: '1º', residentName: 'Maria Silva', type: 'Proprietário', phone: '(11) 98765-4321', emergencyContact: { name: 'João Silva', phone: '(11) 91111-2222', relation: 'Filho' }, observations: 'Chamar o proprietário para entregas grandes.' },
  { id: '2', number: '102', floor: '1º', residentName: 'João Pereira', type: 'Inquilino', phone: '(11) 97654-3210', emergencyContact: { name: 'Ana Pereira', phone: '(11) 92222-3333', relation: 'Esposa' }, observations: '' }
];
