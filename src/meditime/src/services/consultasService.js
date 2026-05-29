import API from './webapi.services';
import { BASE_URL } from './urls';

export async function getConsultas(userId) {
  try {
    const response = await API.get(`${BASE_URL}/consultas?userId=${userId}`);
    return response.data;
  } catch (error) {
    if (error.response) {
      const status = error.response.status;
      if (status >= 500) {
        return { erro: 'O servidor está instável. Tente novamente em alguns instantes.' };
      } else if (status === 401) {
        return { erro: 'Sessão expirada. Faça login novamente.' };
      }
    }
    return { erro: 'Não foi possível carregar as consultas.' };
  }
}

export async function salvarConsulta(consulta) {
  try {
    const response = await API.post(`${BASE_URL}/consultas`, consulta);
    return response.data;
  } catch (error) {
    if (error.response) {
      const status = error.response.status;
      if (status >= 500) {
        return { erro: 'O servidor está instável. Tente novamente em alguns instantes.' };
      } else if (status === 401) {
        return { erro: 'Sessão expirada. Faça login novamente.' };
      }
    }
    return { erro: 'Não foi possível salvar a consulta.' };
  }
}

export async function atualizarConsulta(id, consulta) {
  try {
    const response = await API.put(`${BASE_URL}/consultas/${id}`, consulta);
    return response.data;
  } catch (error) {
    if (error.response) {
      const status = error.response.status;
      if (status >= 500) return { erro: 'O servidor está instável. Tente novamente em alguns instantes.' };
      if (status === 401) return { erro: 'Sessão expirada. Faça login novamente.' };
    }
    return { erro: 'Não foi possível atualizar a consulta.' };
  }
}

export async function deletarConsulta(id) {
  try {
    await API.delete(`${BASE_URL}/consultas/${id}`);
    return { sucesso: true };
  } catch (error) {
    if (error.response) {
      const status = error.response.status;
      if (status >= 500) return { erro: 'O servidor está instável. Tente novamente em alguns instantes.' };
      if (status === 401) return { erro: 'Sessão expirada. Faça login novamente.' };
    }
    return { erro: 'Não foi possível excluir a consulta.' };
  }
}