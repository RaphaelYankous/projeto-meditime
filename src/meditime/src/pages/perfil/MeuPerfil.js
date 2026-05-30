import React, { useEffect, useLayoutEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  ActivityIndicator,
  Alert,
} from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { useUser } from '../../contexts/UserContext';
import API from '../../services/webapi.services';
import { BASE_URL } from '../../services/urls';
import { Image } from 'react-native';

export default function MeuPerfil({ navigation, route }) {
  const [usuario, setUsuario] = useState(null);
  const [loading, setLoading] = useState(false);
  const { user } = useUser();
  const origemStack = route.params?.origemStack;
  const origemScreen = route.params?.origemScreen;
  const usuarioId = route.params?.usuarioId;
  const targetId = usuarioId || user.id;
  const visualizandoProprioPerfil = targetId === user.id;
  const perfilFormatado = usuario?.perfil.charAt(0).toUpperCase() + usuario?.perfil.slice(1);

  useLayoutEffect(() => {
    navigation.setOptions({
      title: visualizandoProprioPerfil ? 'Meu Perfil' : `Perfil do ${perfilFormatado}`,
      exibirSetaRetorno: !visualizandoProprioPerfil,

      onBackPress: !visualizandoProprioPerfil
        ? () => {
            if (origemStack && origemScreen) {
              navigation.navigate(origemStack, { screen: origemScreen });
            } else {
              navigation.navigate('BuscarCuidador');
            }
          }
        : null,
    });
  }, [navigation, visualizandoProprioPerfil, perfilFormatado, origemStack, origemScreen]);

  useEffect(() => {
    async function carregarPerfil() {
      try {
        setLoading(true);
        if (visualizandoProprioPerfil) {
          setUsuario(user);
        } else {
          const res = await API.get(`${BASE_URL}/users/${targetId}`);
          setUsuario(res.data);
        }
      } catch (error) {
        console.error(error);
        Alert.alert('Erro', 'Não foi possível carregar os dados do perfil.', [
          {
            text: 'Voltar',
            onPress: () => navigation.goBack(),
          },
        ]);
      } finally {
        setLoading(false);
      }
    }
    carregarPerfil();
  }, [targetId, user, visualizandoProprioPerfil, navigation]);

  if (loading || !usuario) {
    return (
      <View style={[styles.container, { justifyContent: 'center', alignItems: 'center' }]}>
        <ActivityIndicator size="large" color="#2e9cdc" />
      </View>
    );
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.contentContainer}>
      <View style={styles.profileHeader}>
        <View style={styles.avatarWrapper}>
          {usuario?.fotoPerfil ? (
            <Image source={{ uri: usuario?.fotoPerfil }} style={styles.avatarImage} />
          ) : (
            <View style={styles.avatarPlaceholder}>
              <MaterialIcons name="person" size={80} color="#33A1DD" />
            </View>
          )}
        </View>
        <Text style={styles.name}>{usuario?.nome}</Text>
        <View style={styles.badge}>
          <Text style={styles.badgeText}>{perfilFormatado}</Text>
        </View>
      </View>

      <View style={styles.grid}>
        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <View style={styles.iconContainer}>
              <MaterialIcons name="contact-mail" size={24} color="#2e9cdc" />
            </View>
            <Text style={styles.cardTitle}>Contato</Text>
          </View>

          <View style={styles.cardBody}>
            <View style={styles.infoGroup}>
              <Text style={styles.label}>EMAIL</Text>
              <Text style={styles.value}>{usuario?.email}</Text>
            </View>
            <View style={styles.infoGroup}>
              <Text style={styles.label}>TELEFONE</Text>
              <Text style={styles.value}>{usuario?.telefone || 'Não informado'}</Text>
            </View>
          </View>
        </View>

        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <View style={styles.iconContainer}>
              <MaterialIcons name="location-on" size={24} color="#2e9cdc" />
            </View>
            <Text style={styles.cardTitle}>Localização</Text>
          </View>

          <View style={styles.cardBody}>
            <View style={styles.row}>
              <View style={styles.col}>
                <Text style={styles.label}>ESTADO</Text>
                <Text style={styles.value}>{usuario?.estado || '--'}</Text>
              </View>
              <View style={styles.col}>
                <Text style={styles.label}>CIDADE</Text>
                <Text style={styles.value}>{usuario?.cidade || '--'}</Text>
              </View>
            </View>

            <View style={styles.infoGroup}>
              <Text style={styles.label}>BAIRRO</Text>
              <Text style={styles.value}>{usuario?.bairro}</Text>
            </View>

            <View style={styles.infoGroup}>
              <Text style={styles.label}>ENDEREÇO</Text>
              <Text style={styles.value}>{usuario?.endereco}</Text>
            </View>
          </View>
        </View>
      </View>
      {visualizandoProprioPerfil && (
        <TouchableOpacity
          onPress={() => navigation.navigate('EditarPerfil')}
          style={styles.editButton}
          activeOpacity={0.8}
        >
          <MaterialIcons name="edit" size={24} color="#2e9cdc" />
          <Text style={styles.editButtonText}>Editar Perfil</Text>
        </TouchableOpacity>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f6f7f8',
  },
  contentContainer: {
    paddingHorizontal: 24,
    paddingTop: 32,
    paddingBottom: 48,
    gap: 32,
  },

  profileHeader: {
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  avatarWrapper: {
    width: 160,
    height: 160,
    borderRadius: 80,
    marginBottom: 20,
    borderWidth: 2,
    borderColor: '#33A1DD',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
    backgroundColor: '#fff',
  },
  avatarImage: {
    width: '100%',
    height: '100%',
    borderRadius: 80,
  },
  avatarPlaceholder: {
    width: '100%',
    height: '100%',
    borderRadius: 80,
    backgroundColor: '#e0f2fe',
    alignItems: 'center',
    justifyContent: 'center',
  },
  name: {
    fontSize: 36,
    fontWeight: '800',
    color: '#0f172a',
    textAlign: 'center',
    marginBottom: 8,
  },
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#d0eaff',
    paddingVertical: 6,
    paddingHorizontal: 16,
    borderRadius: 20,
    gap: 8,
  },
  badgeText: {
    color: '#001e30',
    fontSize: 16,
    fontWeight: '600',
  },

  grid: {
    gap: 24,
  },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 24,
    borderLeftWidth: 4,
    borderLeftColor: '#2e9cdc',
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#dfe3e8',
    paddingBottom: 12,
    marginBottom: 16,
  },
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: 'rgba(46, 156, 220, 0.2)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#0f172a',
  },
  cardBody: {
    gap: 16,
  },
  row: {
    flexDirection: 'row',
    gap: 16,
  },
  col: {
    flex: 1,
  },
  infoGroup: {
    marginBottom: 4,
  },
  label: {
    fontSize: 12,
    fontWeight: '600',
    color: '#475569',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: 4,
  },
  value: {
    fontSize: 18,
    fontWeight: '500',
    color: '#0f172a',
  },

  editButton: {
    backgroundColor: '#ebeef4',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 18,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: 'rgba(46, 156, 220, 0.2)',
    gap: 12,
    marginTop: 16,
  },
  editButtonText: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#2e9cdc',
  },
});
