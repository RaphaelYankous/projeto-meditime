import React, { createContext, useState, useContext, useEffect } from 'react';
import axios from 'axios';

const SinaisContext = createContext();

// Conexão do Axios configurada com o IP oficial do seu computador
const api = axios.create({
  baseURL: 'http://192.168.18.8:3000', 
});

// ID simulado do usuário ativo (Ex: Idoso Teste - ID 8)
const USUARIO_LOGADO_ID = 8;

export function SinaisProvider({ children }) {
  const [historico, setHistorico] = useState([]);

  // LER (GET): Busca os dados do db.json baseados no usuário logado
  const carregarRegistros = async () => {
    try {
      const response = await api.get(`/sinaisVitais?userId=${USUARIO_LOGADO_ID}`);
      setHistorico(response.data);
    } catch (error) {
      console.error("Erro ao buscar dados do db.json:", error.message);
    }
  };

  useEffect(() => {
    carregarRegistros();
  }, []);

  // CRIAR/EDITAR (POST/PUT): Envia os novos dados ou atualizações para o banco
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
        // Se tem ID, atualiza o item existente via PUT
        await api.put(`/sinaisVitais/${registro.id}`, dadosParaEnviar);
      } else {
        // Se não tem ID, cria um novo registro via POST
        await api.post('/sinaisVitais', dadosParaEnviar);
      }

      // Recarrega a lista para atualizar as telas do app
      await carregarRegistros();
    } catch (error) {
      console.error("Erro ao salvar no db.json:", error.message);
    }
  };

  // EXCLUIR (DELETE): Remove o item do arquivo db.json
  const excluirRegistro = async (id) => {
    try {
      await api.delete(`/sinaisVitais/${id}`);
      // Remove do estado local instantaneamente para atualizar a tela sem travar
      setHistorico(prev => prev.filter(item => String(item.id).trim() !== String(id).trim()));
    } catch (error) {
      console.error("Erro ao excluir do db.json:", error.message);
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