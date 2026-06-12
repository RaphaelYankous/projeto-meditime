import * as Notifications from 'expo-notifications';
import { Platform } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import API from './webapi.services';
import { BASE_URL } from './urls';

const CHANNEL_ID = 'meditime-alarmes';

let notificacoesConfiguradas = false;

function obterTelaDestino(data = {}) {
  if (data.screen) return data.screen;
  if (data.tela) return data.tela;
  if (data.tipo === 'consulta') return 'AvisoConsulta';
  if (data.tipo === 'medicamento') return 'ConfirmacaoMedicamento';
  return null;
}

// Mapeamentos de compatibilidade para nomes de tela legados
function mapearTelaCompatibilidade(tela) {
  if (!tela) return tela;
  const t = String(tela).trim();
  if (t === 'Consultas' || t === 'ConsultasHome' || t === 'Consulta') return 'MinhasConsultas';
  if (t === 'MinhasConsultas') return 'MinhasConsultas';
  return t;
}

async function persistirNotificacaoPorChave(storageKey, itemId, notificationId) {
  try {
    const raw = await AsyncStorage.getItem(storageKey);
    const map = raw ? JSON.parse(raw) : {};
    map[String(itemId)] = notificationId;
    await AsyncStorage.setItem(storageKey, JSON.stringify(map));
  } catch (err) {
    console.warn('Falha ao persistir notificationId:', err);
  }
}

async function obterNotificationIdPorChave(storageKey, itemId) {
  try {
    const raw = await AsyncStorage.getItem(storageKey);
    const map = raw ? JSON.parse(raw) : {};
    return map[String(itemId)];
  } catch (err) {
    console.warn('Erro ao obter notificationId:', err);
    return null;
  }
}

export async function configurarNotificacoes() {
  if (!notificacoesConfiguradas) {
    Notifications.setNotificationHandler({
      handleNotification: async () => ({
        shouldShowAlert: true,
        shouldShowBanner: true,
        shouldShowList: true,
        shouldPlaySound: true,
        shouldSetBadge: false,
      }),
    });

    notificacoesConfiguradas = true;
  }

  if (Platform.OS === 'android') {
    try {
      await Notifications.setNotificationChannelAsync(CHANNEL_ID, {
        name: 'Alarmes MediTime',
        importance: Notifications.AndroidImportance.MAX,
        vibrationPattern: [0, 300, 250, 300],
        lightColor: '#00C0EA',
        sound: 'default',
      });
    } catch (e) {
      console.warn('Falha ao criar canal de notificações Android:', e);
    }
  }
}

export async function solicitarPermissaoNotificacao() {
  const permissaoAtual = await Notifications.getPermissionsAsync();

  const grantedNow = Boolean(permissaoAtual.granted) || String(permissaoAtual.status || '').toLowerCase() === 'granted';
  if (grantedNow) return true;

  const solicitacao = await Notifications.requestPermissionsAsync();
  return Boolean(solicitacao.granted) || String(solicitacao.status || '').toLowerCase() === 'granted';
}

export async function agendarNotificacaoAlarme({
  titulo,
  corpo,
  dataHora,
  tipo,
  tela,
  parametros = {},
  repetirDiariamente = false,
}) {
  const autorizado = await solicitarPermissaoNotificacao();

  if (!autorizado) {
    return { erro: 'Permissão de notificação negada.' };
  }

  const content = {
    title: titulo,
    body: corpo,
    sound: 'default',
    data: {
      tipo,
      screen: tela,
      params: parametros,
    },
  };

  // Suporta:
  // - agendamento pontual: dataHora = Date
  // - repetição diária: repetirDiariamente = true, dataHora = Date (usa hour/minute)
  // - repetição por intervalo em horas: dataHora pode ser Date, e passar intervalHours (número)
  let trigger = null;

  // se foi passado um campo intervalHours dentro de parametros, usar repetição por intervalo
  const intervalHours = parametros?.intervalHours || null;

  if (intervalHours && Number(intervalHours) > 0) {
    // Se foi informado um horário/data inicial (dataHora), agendar o primeiro disparo
    // para essa data. Repetições por intervalo deverão ser tratadas separadamente
    // (ex.: reagendar após confirmação) para evitar problemas com timers em background.
    if (dataHora instanceof Date) {
      trigger = {
        type: Notifications.SchedulableTriggerInputTypes.DATE,
        date: dataHora,
        channelId: Platform.OS === 'android' ? CHANNEL_ID : undefined,
      };
    } else {
      const seconds = Math.max(60, Math.floor(Number(intervalHours) * 3600));
      trigger = {
        type: Notifications.SchedulableTriggerInputTypes.TIME_INTERVAL,
        seconds,
        repeats: true,
        channelId: Platform.OS === 'android' ? CHANNEL_ID : undefined,
      };
    }
  } else if (repetirDiariamente && dataHora instanceof Date) {
    trigger = {
      type: Notifications.SchedulableTriggerInputTypes.DAILY,
      hour: dataHora.getHours(),
      minute: dataHora.getMinutes(),
      repeats: true,
      channelId: Platform.OS === 'android' ? CHANNEL_ID : undefined,
    };
  } else if (dataHora instanceof Date) {
    trigger = {
      type: Notifications.SchedulableTriggerInputTypes.DATE,
      date: dataHora,
      channelId: Platform.OS === 'android' ? CHANNEL_ID : undefined,
    };
  } else {
    // fallback: if caller provided a compatible object, use it as-is
    trigger = dataHora;
  }

  // Log payload for debugging triggers
  try {
    console.warn('Agendando notificação — content:', JSON.stringify(content));
    console.warn('Agendando notificação — trigger:', JSON.stringify(trigger));
  } catch (e) {
    console.warn('Agendamento: erro ao serializar payload para log', e);
  }

  let notificationId;
  try {
    notificationId = await Notifications.scheduleNotificationAsync({ content, trigger });
  } catch (err) {
    console.warn('Falha ao agendar notificacao:', err?.message || err);
    return { erro: 'Falha ao agendar notificação local.' };
  }

  // Persistir association entre medicamento e notificationId se fornecido
  try {
    const medicamentoId = parametros?.medicamentoId || parametros?.medicamento?.id;
    const consultaId = parametros?.consultaId || parametros?.consulta?.id;

    if (medicamentoId) {
      await persistirNotificacaoPorChave('meditime_notificacoes_medicamentos', medicamentoId, notificationId);
    }

    if (consultaId) {
      await persistirNotificacaoPorChave('meditime_notificacoes_consultas', consultaId, notificationId);
    }
  } catch (err) {
    // não falhar em caso de erro de persistência; apenas logar
    console.warn('Falha ao persistir notificationId:', err);
  }

  // Tentar sincronizar o notificationId com o backend para permitir cancelamento remoto
  (async () => {
    try {
      const medicamentoId = parametros?.medicamentoId || parametros?.medicamento?.id;
      const consultaId = parametros?.consultaId || parametros?.consulta?.id;
      const tipoItem = medicamentoId ? 'medicamento' : (consultaId ? 'consulta' : null);
      const itemId = medicamentoId || consultaId || null;

      if (!itemId) return;

      const payload = {
        notificationId,
        tipo: tipoItem,
        itemId,
        titulo: titulo,
        corpo: corpo,
      };

      // Tentativas de endpoints comuns - tolerantes
      const attempts = [];
      attempts.push({ method: 'post', url: `${BASE_URL}/notificacoes`, data: payload });
      attempts.push({ method: 'post', url: `${BASE_URL}/notifications`, data: payload });

      if (tipoItem === 'medicamento') {
        attempts.push({ method: 'put', url: `${BASE_URL}/medicamentos/${itemId}/notification`, data: { notificationId } });
        attempts.push({ method: 'patch', url: `${BASE_URL}/medicamentos/${itemId}`, data: { notificationId } });
      }

      if (tipoItem === 'consulta') {
        attempts.push({ method: 'put', url: `${BASE_URL}/consultas/${itemId}/notification`, data: { notificationId } });
        attempts.push({ method: 'patch', url: `${BASE_URL}/consultas/${itemId}`, data: { notificationId } });
      }

      for (const a of attempts) {
        try {
          // usar API (axios) para incluir token se houver
          if (a.method === 'post') await API.post(a.url, a.data);
          else if (a.method === 'put') await API.put(a.url, a.data);
          else if (a.method === 'patch') await API.patch(a.url, a.data);
          console.warn('Sincronizado notificationId no backend via', a.url);
          break; // parar após sucesso
        } catch (e) {
          // continuar tentativas
          // console.warn('Tentativa sync falhou:', a.url, e?.response?.status || e.message);
          continue;
        }
      }
    } catch (err) {
      console.warn('Erro ao sincronizar notificationId com backend:', err);
    }
  })();

  return { sucesso: true, notificationId };
}

export async function cancelarNotificacao(notificationId) {
  await Notifications.cancelScheduledNotificationAsync(notificationId);
  return { sucesso: true };
}

export async function cancelarNotificacaoPorMedicamento(medicamentoId) {
  try {
    const key = 'meditime_notificacoes_medicamentos';
    const notificationId = await obterNotificationIdPorChave(key, medicamentoId);
    if (notificationId) {
      await Notifications.cancelScheduledNotificationAsync(notificationId);
      const raw = await AsyncStorage.getItem(key);
      const map = raw ? JSON.parse(raw) : {};
      delete map[String(medicamentoId)];
      await AsyncStorage.setItem(key, JSON.stringify(map));
      // tentar remover referência no backend (tolerante)
      (async () => {
        try {
          const attempts = [
            `${BASE_URL}/notificacoes/${notificationId}`,
            `${BASE_URL}/notifications/${notificationId}`,
            `${BASE_URL}/medicamentos/${medicamentoId}/notification`,
            `${BASE_URL}/medicamentos/${medicamentoId}`,
          ];
          for (const url of attempts) {
            try {
              if (url.endsWith('/notification') || url.endsWith(`/medicamentos/${medicamentoId}`)) {
                await API.patch(url, { notificationId: null });
              } else {
                await API.delete(url);
              }
              console.warn('Removido notificationId no backend via', url);
              break;
            } catch (e) {
              continue;
            }
          }
        } catch (err) {
          console.warn('Erro ao remover notificationId no backend:', err);
        }
      })();
      return { sucesso: true };
    }
    return { erro: 'Nenhuma notificação encontrada para este medicamento.' };
  } catch (err) {
    console.warn('Erro ao cancelar notificação por medicamento:', err);
    return { erro: 'Falha ao cancelar notificação.' };
  }
}

export async function obterNotificationIdPorMedicamento(medicamentoId) {
  return obterNotificationIdPorChave('meditime_notificacoes_medicamentos', medicamentoId);
}

export async function cancelarNotificacaoPorConsulta(consultaId) {
  try {
    const key = 'meditime_notificacoes_consultas';
    const notificationId = await obterNotificationIdPorChave(key, consultaId);
    if (notificationId) {
      await Notifications.cancelScheduledNotificationAsync(notificationId);
      const raw = await AsyncStorage.getItem(key);
      const map = raw ? JSON.parse(raw) : {};
      delete map[String(consultaId)];
      await AsyncStorage.setItem(key, JSON.stringify(map));
      // tentar remover referência no backend (tolerante)
      (async () => {
        try {
          const attempts = [
            `${BASE_URL}/notificacoes/${notificationId}`,
            `${BASE_URL}/notifications/${notificationId}`,
            `${BASE_URL}/consultas/${consultaId}/notification`,
            `${BASE_URL}/consultas/${consultaId}`,
          ];
          for (const url of attempts) {
            try {
              if (url.endsWith('/notification') || url.endsWith(`/consultas/${consultaId}`)) {
                await API.patch(url, { notificationId: null });
              } else {
                await API.delete(url);
              }
              console.warn('Removido notificationId no backend via', url);
              break;
            } catch (e) {
              continue;
            }
          }
        } catch (err) {
          console.warn('Erro ao remover notificationId no backend:', err);
        }
      })();
      return { sucesso: true };
    }
    return { erro: 'Nenhuma notificação encontrada para esta consulta.' };
  } catch (err) {
    console.warn('Erro ao cancelar notificação por consulta:', err);
    return { erro: 'Falha ao cancelar notificação da consulta.' };
  }
}

export async function obterNotificationIdPorConsulta(consultaId) {
  return obterNotificationIdPorChave('meditime_notificacoes_consultas', consultaId);
}

export async function agendarSoneca({ minutos = 5, titulo, corpo, tipo, tela, parametros = {} }) {
  const quando = new Date(Date.now() + Math.max(1, Number(minutos)) * 60 * 1000);
  return agendarNotificacaoAlarme({
    titulo,
    corpo,
    dataHora: quando,
    tipo,
    tela,
    parametros,
    repetirDiariamente: false,
  });
}

export function abrirTelaDaNotificacao(response, navigationRef) {
  const data = response?.notification?.request?.content?.data;
  const telaDestinoRaw = obterTelaDestino(data);
  const telaDestino = mapearTelaCompatibilidade(telaDestinoRaw);

  if (!telaDestino || !navigationRef?.isReady?.()) {
    console.warn('abrirTelaDaNotificacao: navegação não pronta ou tela inválida', { telaDestino, telaDestinoRaw });
    return false;
  }

  try {
    navigationRef.navigate(telaDestino, data?.params || {});
    return true;
  } catch (err) {
    console.warn('abrirTelaDaNotificacao: falha ao navegar para', telaDestino, err);
    // fallback: tente navegar para tela principal de consultas se aplicável
    if (telaDestino === 'MinhasConsultas') {
      try {
        navigationRef.navigate('MinhasConsultas');
        return true;
      } catch (e) {
        console.warn('abrirTelaDaNotificacao: fallback MinhasConsultas falhou', e);
      }
    }
    return false;
  }
}