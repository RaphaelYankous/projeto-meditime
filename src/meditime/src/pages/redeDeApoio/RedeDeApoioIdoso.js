import React, { useState, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  ActivityIndicator,
  ScrollView,
  Alert,
  TouchableOpacity,
} from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { useFocusEffect } from '@react-navigation/native';
import { useUser } from '../../contexts/UserContext';
import API from '../../services/webapi.services';
import { BASE_URL } from '../../services/urls';

async function buscarRedeDoIdoso(idosoId) {
  const response = await API.get(`${BASE_URL}/redeDeApoio`, {
    params: { idosoId: idosoId },
  });
  return response.data && response.data.length > 0 ? response.data[0] : null;
}

async function buscarUsuarioPorId(id) {
  if (!id) return null;
  const response = await API.get(`${BASE_URL}/users/${id}`);
  return response.data;
}

export default function RedeDeApoioIdoso({ navigation }) {
  const { user } = useUser();
  const [loading, setLoading] = useState(true);
  const [familiar, setFamiliar] = useState(null);
  const [cuidador, setCuidador] = useState(null);

  const carregarRede = useCallback(async () => {
    try {
      setLoading(true);
      const rede = await buscarRedeDoIdoso(user.id);

      if (!rede) {
        setFamiliar(null);
        setCuidador(null);
        return;
      }

      const [dadosFamiliar, dadosCuidador] = await Promise.all([
        buscarUsuarioPorId(rede.familiarId),
        buscarUsuarioPorId(rede.cuidadorId),
      ]);

      setFamiliar(dadosFamiliar);
      setCuidador(dadosCuidador);
    } catch (error) {
      console.error('Erro ao buscar rede do idoso:', error);
      Alert.alert('Erro', 'Não foi possível carregar a sua rede de apoio.');
    } finally {
      setLoading(false);
    }
  }, [user]);

  useFocusEffect(
    useCallback(() => {
      carregarRede();
    }, [carregarRede])
  );

  const handleNavegarPerfil = (idUsuarioClicado) => {
    navigation.navigate('PerfilStack', {
      screen: 'MeuPerfil',
      params: {
        usuarioId: idUsuarioClicado,
        origemStack: 'RedeDeApoio',
        origemScreen: 'RedeDeApoioIdoso',
      },
    });
  };

  if (loading) {
    return (
      <View style={[styles.container, styles.centralizado]}>
        <ActivityIndicator size="large" color="#33A1DD" />
        <Text style={styles.loadingText}>Carregando sua rede...</Text>
      </View>
    );
  }

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.contentContainer}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.helperBanner}>
        <View style={styles.helperIcon}>
          <MaterialIcons name="info" size={32} color="#0369a1" />
        </View>
        <Text style={styles.helperText}>
          Estas são as pessoas que te ajudam no dia a dia. Toque em um cartão para ver o perfil.
        </Text>
      </View>

      {!familiar && !cuidador && (
        <View style={styles.emptyContainer}>
          <MaterialIcons name="group-off" size={64} color="#94A3B8" />
          <Text style={styles.emptyText}>Você ainda não possui uma rede de apoio vinculada.</Text>
        </View>
      )}

      {familiar && (
        <TouchableOpacity
          style={[styles.card, { borderColor: '#33A1DD' }]}
          activeOpacity={0.8}
          onPress={() => handleNavegarPerfil(familiar.id)}
        >
          <View style={styles.cardLayout}>
            <View style={styles.avatarWrapper}>
              {familiar.fotoPerfil ? (
                <Image source={{ uri: familiar.fotoPerfil }} style={styles.avatarImage} />
              ) : (
                <View style={styles.avatarPlaceholder}>
                  <MaterialIcons name="person" size={64} color="#33A1DD" />
                </View>
              )}
            </View>

            <View style={styles.infoWrapper}>
              <Text style={styles.nome} numberOfLines={1}>
                {familiar.nome}
              </Text>

              <View style={styles.badgeFamiliar}>
                <Text style={styles.badgeTextFamiliar}>FAMILIAR RESPONSÁVEL</Text>
              </View>

              <View style={styles.emailWrapper}>
                <MaterialIcons name="mail" size={20} color="#0369a1" />
                <Text style={styles.emailText} numberOfLines={1}>
                  {familiar.email}
                </Text>
              </View>
            </View>
          </View>
        </TouchableOpacity>
      )}

      {cuidador && (
        <TouchableOpacity
          style={[styles.card, { borderColor: '#94A3B8' }]}
          activeOpacity={0.8}
          onPress={() => handleNavegarPerfil(cuidador.id)}
        >
          <View style={styles.cardLayout}>
            <View style={styles.avatarWrapper}>
              {cuidador.fotoPerfil ? (
                <Image source={{ uri: cuidador.fotoPerfil }} style={styles.avatarImage} />
              ) : (
                <View style={styles.avatarPlaceholder}>
                  <MaterialIcons name="person" size={64} color="#475569" />
                </View>
              )}
              <View style={styles.seloCuidador}>
                <MaterialIcons name="check-circle" size={24} color="#fff" />
              </View>
            </View>

            <View style={styles.infoWrapper}>
              <Text style={styles.nome} numberOfLines={1}>
                {cuidador.nome}
              </Text>

              <View style={styles.badgeCuidador}>
                <Text style={styles.badgeTextCuidador}>CUIDADOR PRINCIPAL</Text>
              </View>

              <View style={styles.turnoBadge}>
                <View style={styles.bolinhaPulsante} />
                <Text style={styles.turnoText}>Turno Ativo</Text>
              </View>
            </View>
          </View>
        </TouchableOpacity>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  contentContainer: {
    padding: 24,
    paddingBottom: 40,
  },
  centralizado: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    marginTop: 12,
    fontSize: 18,
    color: '#64748b',
  },
  helperBanner: {
    flexDirection: 'row',
    backgroundColor: '#e0f2fe',
    padding: 20,
    borderRadius: 20,
    alignItems: 'center',
    marginBottom: 32,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
  },
  helperIcon: {
    backgroundColor: '#bae6fd',
    padding: 12,
    borderRadius: 30,
    marginRight: 16,
  },
  helperText: {
    flex: 1,
    fontSize: 18,
    color: '#0f172a',
    fontWeight: '500',
    lineHeight: 26,
  },
  emptyContainer: {
    alignItems: 'center',
    padding: 40,
  },
  emptyText: {
    marginTop: 16,
    fontSize: 18,
    color: '#64748b',
    textAlign: 'center',
    lineHeight: 26,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 24,
    borderWidth: 4,
    marginBottom: 24,
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    overflow: 'hidden',
  },
  cardLayout: {
    flexDirection: 'column',
    padding: 32,
    alignItems: 'center',
  },
  avatarWrapper: {
    width: 120,
    height: 120,
    marginBottom: 20,
    position: 'relative',
  },
  avatarImage: {
    width: '100%',
    height: '100%',
    borderRadius: 60,
    borderWidth: 3,
    borderColor: '#e2e8f0',
  },
  avatarPlaceholder: {
    width: '100%',
    height: '100%',
    borderRadius: 60,
    backgroundColor: '#f1f5f9',
    borderWidth: 3,
    borderColor: '#e2e8f0',
    justifyContent: 'center',
    alignItems: 'center',
  },
  seloCuidador: {
    position: 'absolute',
    bottom: -2,
    right: -2,
    backgroundColor: '#0f766e',
    padding: 6,
    borderRadius: 24,
    borderWidth: 3,
    borderColor: '#fff',
  },
  infoWrapper: {
    width: '100%',
    alignItems: 'center',
  },
  nome: {
    fontSize: 28,
    fontWeight: '900',
    color: '#0f172a',
    marginBottom: 12,
    textAlign: 'center',
  },
  badgeFamiliar: {
    alignSelf: 'center',
    backgroundColor: '#0369a1',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    marginBottom: 16,
  },
  badgeTextFamiliar: {
    color: '#fff',
    fontSize: 12,
    fontWeight: 'bold',
    letterSpacing: 0.5,
  },
  badgeCuidador: {
    alignSelf: 'center',
    backgroundColor: '#f1f5f9',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    marginBottom: 16,
  },
  badgeTextCuidador: {
    color: '#475569',
    fontSize: 12,
    fontWeight: 'bold',
    letterSpacing: 0.5,
  },
  emailWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  emailText: {
    fontSize: 16,
    color: '#475569',
    marginLeft: 8,
  },
  turnoBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'center',
    backgroundColor: '#ccfbf1',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
  },
  bolinhaPulsante: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#0f766e',
    marginRight: 8,
  },
  turnoText: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#115e59',
  },
});
