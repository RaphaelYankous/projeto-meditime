import API from './webapi.services';
import { BASE_URL } from './urls';
import { cancelarNotificacaoPorConsulta } from './notificacoes.service';

export async function getConsultas(userId) {
  try {
    const url = userId ? `${BASE_URL}/consultas?userId=${userId}` : `${BASE_URL}/consultas`;
    const response = await API.get(url);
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
    try {
      await cancelarNotificacaoPorConsulta(id);
    } catch (err) {
      console.warn('Falha ao cancelar notificação ao excluir consulta:', err);
    }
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

export async function confirmarPresenca(id) {
  try {
    const lista = await getConsultas();
    const consultaAtual = Array.isArray(lista)
      ? lista.find((item) => String(item.id) === String(id))
      : null;

    if (!consultaAtual) {
      return { erro: 'Consulta não encontrada para confirmação.' };
    }

    const payloadAtualizado = {
      ...consultaAtual,
      presencaConfirmada: true,
      presencaConfirmadaEm: new Date().toISOString(),
    };

    const response = await API.put(`${BASE_URL}/consultas/${id}`, payloadAtualizado);
    try {
      await cancelarNotificacaoPorConsulta(id);
    } catch (err) {
      console.warn('Falha ao cancelar notificação após confirmar presença:', err);
    }
    return response.data;
  } catch (error) {
    if (error.response) {
      const status = error.response.status;
      if (status >= 500) return { erro: 'O servidor está instável. Tente novamente em alguns instantes.' };
      if (status === 401) return { erro: 'Sessão expirada. Faça login novamente.' };
    }
    return { erro: 'Não foi possível confirmar a presença.' };
  }
}