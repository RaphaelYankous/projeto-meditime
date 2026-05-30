import API from './webapi.services';
import { BASE_URL } from './urls';

export async function register(params) {
  try {
    const response = await API.post(`${BASE_URL}/register`, params);
    return response.data;
  } catch (error) {
    if (error.response) {
      const status = error.response.status;
      const data = error.response.data;

      if (status >= 500 && status < 600) {
        return { erro: 'O servidor está instável. Tente novamente em alguns instantes.' };
      } else if (status === 400) {
        const mensagemErro = JSON.stringify(data);

        if (mensagemErro.includes('Email already exists')) {
          return { erro: 'Este e-mail já está cadastrado.' };
        }
        return { erro: 'Verifique os dados e tente novamente.' };
      }
    }

    return { erro: 'Não foi possível conectar ao servidor.' };
  }
}

export async function login(params) {
  try {
    const response = await API.post(`${BASE_URL}/login`, params);
    return response.data;
  } catch (error) {
    if (error.response) {
      const status = error.response.status;
      if (status >= 500 && status < 600) {
        return { erro: 'O servidor está instável. Tente novamente em alguns instantes.' };
      } else if (status === 400) {
        return { erro: 'E-mail ou senha incorretos.' };
      }
    }

    return { erro: 'Não foi possível conectar ao servidor.' };
  }
}
