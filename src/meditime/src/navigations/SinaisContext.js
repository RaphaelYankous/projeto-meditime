import React, { createContext, useState, useContext, useEffect } from 'react';
import axios from 'axios';

const SinaisContext = createContext();


const api = axios.create({
  baseURL: 'https://backend-sinais-vitais.onrender.com', 
});


const USUARIO_LOGADO_ID = 8;

export function SinaisProvider({ children }) {
  const [historico, setHistorico] = useState([]);


  const carregarRegistros = async () => {
    try {
      const response = await api.get(`/sinaisVitais?userId=${USUARIO_LOGADO_ID}`);
      setHistorico(response.data);
    } catch (error) {
      console.error("Erro ao buscar dados do Render:", error.message);
    }
  };

  useEffect(() => {
    carregarRegistros();
  }, []);


  const salvarRegistro = async (registro) => {
    try {
      const dadosParaEnviar = {
        userId: USUARIO_LOGADO_ID,
        sis: Number(registro.sis),
        dia: Number(registro.dia),
        bpm: Number(registro.bpm),
        glicose: Number(registro.glicose),
        hora: registro.id ? registro.hora : new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        data: registro.id ? registro.data : new Date().toLocaleDateString('pt-BR'),
      };

      if (registro.id) {
      
        await api.put(`/sinaisVitais/${registro.id}`, dadosParaEnviar);
      } else {
      
        await api.post('/sinaisVitais', dadosParaEnviar);
      }

      
      await carregarRegistros();
    } catch (error) {
      console.error("Erro ao salvar no Render:", error.message);
    }
  };

  
  const excluirRegistro = async (id) => {
    try {
      await api.delete(`/sinaisVitais/${id}`);
      
      setHistorico(prev => prev.filter(item => String(item.id).trim() !== String(id).trim()));
    } catch (error) {
      console.error("Erro ao excluir do Render:", error.message);
    }
  };

  return (
    <SinaisContext.Provider value={{ historico, salvarRegistro, excluirRegistro, carregarRegistros }}>
      {children}
    </SinaisContext.Provider>
  );
}

export function useSinais() {
  return useContext(SinaisContext);
}