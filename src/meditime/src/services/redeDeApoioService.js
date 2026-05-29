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
