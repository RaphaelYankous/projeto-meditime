import React, { createContext, useState, useContext } from 'react';

const SinaisContext = createContext();

export function SinaisProvider({ children }) {
  const [historico, setHistorico] = useState([
    { id: '1', data: '30 de mai.', hora: '12:10 AM', sis: 120, dia: 80, bpm: 72, glicose: 94 },
    { id: '2', data: '29 de mai.', hora: '08:30 PM', sis: 145, dia: 95, bpm: 105, glicose: 130 },
    { id: '3', data: '28 de mai.', hora: '07:15 AM', sis: 118, dia: 76, bpm: 58, glicose: 65 },
  ]);

  const salvarRegistro = (registro) => {
    if (registro.id) {
      setHistorico(prev => prev.map(item => String(item.id) === String(registro.id) ? registro : item));
    } else {
      const novoRegistro = {
        ...registro,
        id: String(Date.now()), // Gera um ID único baseado no timestamp
        data: '30 de mai.',
        hora: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setHistorico(prev => [novoRegistro, ...prev]);
    }
  };

  const excluirRegistro = (id) => {
    // Filtragem ultra-segura convertendo ambos para string e removendo espaços
    setHistorico(prev => prev.filter(item => String(item.id).trim() !== String(id).trim()));
  };

  return (
    <SinaisContext.Provider value={{ historico, salvarRegistro, excluirRegistro }}>
      {children}
    </SinaisContext.Provider>
  );
}

export function useSinais() {
  return useContext(SinaisContext);
}