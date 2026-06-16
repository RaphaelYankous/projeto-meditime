import React, { useState, useCallback } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, Alert, ActivityIndicator, Image } from 'react-native';
import { Button } from 'react-native-paper';
import { MaterialIcons } from '@expo/vector-icons';
import { useFocusEffect } from '@react-navigation/native';
import { useUser } from '../../contexts/UserContext';
import { buscarUsuarioPorId } from '../../services/redeDeApoioService';
import API from '../../services/webapi.services';
import { BASE_URL } from '../../services/urls';

export default function RedeDeApoioIndex({ navigation }) {
  const { user } = useUser();
  const [idosos, setIdosos] = useState([]);
  const [loading, setLoading] = useState(true);

  const carregarRedeDeApoio = useCallback(async () => {
    try {
      setLoading(true);

      let queryParams = '';
      if (user.perfil === 'familiar') {
        queryParams = `familiarId=${user.id}`;
      } else if (user.perfil === 'cuidador') {
        queryParams = `cuidadorId=${user.id}`;
      }

      const response = await API.get(`${BASE_URL}/redeDeApoio?${queryParams}`);
      const redes = response.data;

      if (!redes || redes.length === 0) {
        setIdosos([]);
        return;
      }

      const promessasDeBusca = redes.map((rede) => buscarUsuarioPorId(rede.idosoId));
      const idososEncontrados = await Promise.all(promessasDeBusca);

      setIdosos(idososEncontrados);
    } catch (error) {
      console.error('Erro ao carregar rede:', error);
      Alert.alert('Erro', 'Não foi possível carregar a sua rede de apoio.');
    } finally {
      setLoading(false);
    }
  }, [user.id, user.perfil]);

  useFocusEffect(
    useCallback(() => {
      carregarRedeDeApoio();
    }, [carregarRedeDeApoio])
  );

  const renderItem = ({ item }) => (
    <TouchableOpacity
      style={styles.card}
      activeOpacity={0.7}
      onPress={() =>
        navigation.navigate('PerfilStack', {
          screen: 'MeuPerfil',
          params: {
            usuarioId: item.id,
            origemStack: 'RedeDeApoio',
            origemScreen: 'RedeDeApoioIndex',
          },
        })
      }
    >
      {item.fotoPerfil ? (
        <Image source={{ uri: item.fotoPerfil }} style={styles.avatarContainer} />
      ) : (
        <View style={styles.avatarContainer}>
          <MaterialIcons name="person" size={32} color="#33A1DD" />
        </View>
      )}

      <View style={styles.cardInfo}>
        <View style={styles.cardHeader}>
          <Text style={styles.nome} numberOfLines={1}>
            {item.nome}
          </Text>
          <View style={styles.tagBadge}>
            <Text style={styles.tagText}>{item.perfil}</Text>
          </View>
        </View>
        <Text style={styles.email} numberOfLines={1}>
          {item.email}
        </Text>
        {!item.botaoPanico && (
          <View style={styles.alertaBadge}>
            <MaterialIcons name="error-outline" size={14} color="#ef4444" />
            <Text style={styles.alertaText}>Sem Botão de Pânico</Text>
          </View>
        )}
      </View>

      <MaterialIcons name="chevron-right" size={24} color="#94A3B8" />
    </TouchableOpacity>
  );

  if (loading) {
    return (
      <View style={[styles.container, { justifyContent: 'center', alignItems: 'center' }]}>
        <ActivityIndicator size="large" color="#33A1DD" />
        <Text style={{ marginTop: 10, color: '#64748b' }}>Carregando sua rede...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.infoContainer}>
        <MaterialIcons name="info-outline" size={28} color="#0369a1" style={styles.infoIcon} />
        <Text style={styles.infoText}>
          Aqui estão os idosos vinculados à sua rede. Toque em um contato para gerenciar informações
          ou adicionar cuidadores.
        </Text>
      </View>

      <FlatList
        data={idosos}
        keyExtractor={(item) => String(item.id)}
        renderItem={renderItem}
        contentContainerStyle={styles.listaContainer}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <Text style={{ textAlign: 'center', color: '#64748b', marginTop: 50, fontSize: 18 }}>
            Você ainda não vinculou nenhum paciente à sua conta.
          </Text>
        }
      />

      {user.perfil !== 'idoso' && (
        <Button
          mode="contained"
          icon="account-plus"
          onPress={() => navigation.navigate('VincularIdoso')}
          style={styles.botaoPaper}
          contentStyle={styles.contentBotao}
          labelStyle={styles.textoBotaoPaper}
        >
          Vincular Novo Idoso
        </Button>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 20,
  },
  infoContainer: {
    flexDirection: 'row',
    backgroundColor: '#e0f2fe',
    padding: 16,
    borderRadius: 12,
    borderLeftWidth: 4,
    borderLeftColor: '#0369a1',
    marginBottom: 20,
    alignItems: 'center',
  },
  infoIcon: {
    marginRight: 12,
  },
  infoText: {
    flex: 1,
    fontSize: 14,
    color: '#334155',
    lineHeight: 20,
  },
  listaContainer: {
    paddingBottom: 20,
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F0F5F9',
    padding: 16,
    borderRadius: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#E1E8ED',
  },
  avatarContainer: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#e0f2fe',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  cardInfo: {
    flex: 1,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  nome: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#0f172a',
    marginRight: 8,
    flexShrink: 1,
  },
  tagBadge: {
    backgroundColor: '#e0f2fe',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 12,
  },
  tagText: {
    fontSize: 10,
    fontWeight: 'bold',
    color: '#0369a1',
    textTransform: 'uppercase',
  },
  email: {
    fontSize: 14,
    color: '#64748b',
  },
  alertaBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fef2f2',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
    alignSelf: 'flex-start',
    marginTop: 6,
    borderWidth: 1,
    borderColor: '#fee2e2',
  },
  alertaText: {
    fontSize: 11,
    fontWeight: 'bold',
    color: '#ef4444',
    marginLeft: 4,
  },
  botaoPaper: {
    backgroundColor: '#33A1DD',
    borderRadius: 12,
    marginTop: 10,
    marginBottom: 10,
    elevation: 0,
  },
  contentBotao: {
    height: 55,
    flexDirection: 'row-reverse',
  },
  textoBotaoPaper: {
    fontWeight: 'bold',
    fontSize: 18,
    textTransform: 'none',
    marginRight: 20,
  },
});