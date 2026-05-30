import API from './webapi.services';
import { BASE_URL } from './urls';
import { cancelarNotificacaoPorMedicamento } from './notificacoes.service';

function filtrarPorUsuario(medicamentos, userId) {
  if (!Array.isArray(medicamentos)) return [];

  const correspondentes = medicamentos.filter((medicamento) => {
    const candidatos = [
      medicamento.userId,
      medicamento.usuarioId,
      medicamento.idosoId,
      medicamento.idoso_id,
      medicamento.user_id,
    ];

    return candidatos.some((valor) => String(valor) === String(userId));
  });

  return correspondentes.length > 0 ? correspondentes : medicamentos;
}

export async function getMedicamentos(userId) {
  try {
    const response = await API.get(`${BASE_URL}/medicamentos`);
    return filtrarPorUsuario(response.data, userId);
  } catch (error) {
    if (error.response) {
      const status = error.response.status;
      if (status >= 500) {
        return { erro: 'O servidor está instável. Tente novamente em alguns instantes.' };
      } else if (status === 401) {
        return { erro: 'Sessão expirada. Faça login novamente.' };
      }
    }

    return { erro: 'Não foi possível carregar os medicamentos.' };
  }
}

export async function atualizarMedicamento(id, medicamento) {
  try {
    const response = await API.put(`${BASE_URL}/medicamentos/${id}`, medicamento);
    // após atualizar, cancelar notificação antiga (será reagendada pela UI se necessário)
    try {
      await cancelarNotificacaoPorMedicamento(id);
    } catch (err) {
      console.warn('Falha ao cancelar notificação após atualizar medicamento:', err);
    }
    return response.data;
  } catch (error) {
    if (error.response) {
      const status = error.response.status;
      if (status >= 500) return { erro: 'O servidor está instável. Tente novamente em alguns instantes.' };
      if (status === 401) return { erro: 'Sessão expirada. Faça login novamente.' };
    }

    return { erro: 'Não foi possível atualizar o medicamento.' };
  }
}

export async function deletarMedicamento(id) {
  try {
    await API.delete(`${BASE_URL}/medicamentos/${id}`);
    // cancelar notificação associada
    try {
      await cancelarNotificacaoPorMedicamento(id);
    } catch (err) {
      console.warn('Falha ao cancelar notificação ao deletar medicamento:', err);
    }
    return { sucesso: true };
  } catch (error) {
    if (error.response) {
      const status = error.response.status;
      if (status >= 500) return { erro: 'O servidor está instável. Tente novamente em alguns instantes.' };
      if (status === 401) return { erro: 'Sessão expirada. Faça login novamente.' };
    }
    return { erro: 'Não foi possível excluir o medicamento.' };
  }
}

export async function confirmarMedicamento(id) {
  try {
    const lista = await getMedicamentos();
    const medicamentoAtual = Array.isArray(lista)
      ? lista.find((item) => String(item.id) === String(id))
      : null;

    if (!medicamentoAtual) {
      return { erro: 'Medicamento não encontrado para confirmação.' };
    }

    const payloadAtualizado = {
      ...medicamentoAtual,
      confirmado: true,
      confirmadoEm: new Date().toISOString(),
    };

    const response = await API.put(`${BASE_URL}/medicamentos/${id}`, payloadAtualizado);
    return response.data;
  } catch (error) {
    if (error.response) {
      const status = error.response.status;
      if (status >= 500) return { erro: 'O servidor está instável. Tente novamente em alguns instantes.' };
      if (status === 401) return { erro: 'Sessão expirada. Faça login novamente.' };
    }

    return { erro: 'Não foi possível confirmar o medicamento.' };
  }
}

export async function salvarMedicamento(medicamento) {
  try {
    const response = await API.post(`${BASE_URL}/medicamentos`, medicamento);
    return response.data;
  } catch (error) {
    if (error.response) {
      const status = error.response.status;
      if (status >= 500) return { erro: 'O servidor está instável. Tente novamente em alguns instantes.' };
      if (status === 401) return { erro: 'Sessão expirada. Faça login novamente.' };
    }

    return { erro: 'Não foi possível salvar o medicamento.' };
  }
}

// Tenta obter registros de ingestão (registro_ingestao) para um medicamento.
// Faz várias tentativas de endpoint por compatibilidade com APIs diferentes.
export async function getRegistrosIngestaoPorMedicamento(medicamentoId) {
  const attempts = [
    `${BASE_URL}/registro_ingestao?medicamento_id=${medicamentoId}`,
    `${BASE_URL}/registro_ingestao?medicamentoId=${medicamentoId}`,
    `${BASE_URL}/registro-ingestao?medicamentoId=${medicamentoId}`,
    `${BASE_URL}/registros/ingestao?medicamentoId=${medicamentoId}`,
    `${BASE_URL}/registros?medicamentoId=${medicamentoId}`,
  ];

  for (const url of attempts) {
    try {
      const response = await API.get(url);
      if (response && response.data) return response.data;
    } catch (err) {
      // tentar próximo formato
      // console.warn('getRegistrosIngestaoPorMedicamento tentativa falhou:', url, err?.response?.status || err.message);
    }
  }

  return { erro: 'Não foi possível obter registros de ingestão para este medicamento.' };
}