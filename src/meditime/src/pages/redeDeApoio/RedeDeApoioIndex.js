import React from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import { Button } from 'react-native-paper';
import { MaterialIcons } from '@expo/vector-icons';
import { useUser } from '../../contexts/UserContext';

const MOCK_IDOSOS = [
  { id: '11', nome: 'Dona Maria Silva', email: 'maria.silva@email.com', perfil: 'Idoso' },
  { id: '12', nome: 'Seu Roberto Gomes', email: 'roberto.g@email.com', perfil: 'Idoso' },
];

export default function RedeDeApoioIndex({ navigation }) {
  const { user } = useUser();

  const renderItem = ({ item }) => (
    <TouchableOpacity
      style={styles.card}
      activeOpacity={0.7}
      onPress={() => console.log(`Navegar para detalhes do idoso: ${item.id}`)}
    >
      <View style={styles.avatarContainer}>
        <MaterialIcons name="person" size={32} color="#33A1DD" />
      </View>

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
      </View>

      <MaterialIcons name="chevron-right" size={24} color="#94A3B8" />
    </TouchableOpacity>
  );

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
        data={MOCK_IDOSOS}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        contentContainerStyle={styles.listaContainer}
        showsVerticalScrollIndicator={false}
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
