import API from './webapi.services';
import { BASE_URL } from './urls';

export async function criarRedeDeApoio(params) {
  try {
    const response = await API.post(`${BASE_URL}/redeDeApoio`, params);
    return response.data;
  } catch (error) {
    throw error;
  }
}

export async function buscarRedesPorFamiliar(familiarId) {
  try {
    const response = await API.get(`${BASE_URL}/redeDeApoio?familiarId=${familiarId}`);
    return response.data;
  } catch (error) {
    throw error;
  }
}

export async function buscarUsuarioPorId(id) {
  try {
    const response = await API.get(`${BASE_URL}/users/${id}`);
    return response.data;
  } catch (error) {
    throw error;
  }
}
