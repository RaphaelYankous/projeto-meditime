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