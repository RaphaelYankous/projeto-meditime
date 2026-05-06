import React, { useState } from 'react';
import { Alert, View, Text, StyleSheet, FlatList, Image, TouchableOpacity, TextInput } from 'react-native';
import { Searchbar, Avatar, Button, Provider as PaperProvider } from 'react-native-paper';
import { usuarios } from '../services/cadastros'

export default function BuscaCuidadores({ navigation }) {
  const [searchQuery, setSearchQuery] = useState('');
  const perfilCuidadores = usuarios.filter(user => user.perfil == 'cuidador')
  const [listaFiltrada, setListaFiltrada] = useState(perfilCuidadores);

  const onChangeSearch = query => {
    setSearchQuery(query);
    const dadosFiltrados = perfilCuidadores.filter(item =>
      item.nome.toLowerCase().includes(query.toLowerCase()) ||
      item.especialidade.toLowerCase().includes(query.toLowerCase())
    );
    setListaFiltrada(dadosFiltrados);
  };

  const renderCuidador = ({ item }) => (
    <View style={estilos.card}>
      <Avatar.Image size={60} source={{ uri: item.foto }} style={estilos.avatar} />
      <View style={estilos.info}>
        <Text style={estilos.nomeCuridador}>{item.nome}</Text>
        <Text style={estilos.especialidade}>{item.especialidade}</Text>
        <Text style={estilos.avaliacao}>⭐ {item.avaliacao}</Text>
      </View>
      <TouchableOpacity 
        style={estilos.botaoPerfil}
        onPress={() => Alert.alert('Perfil', `Ver perfil de ${item.nome}`)}
      >
        <Text style={estilos.textoBotaoPerfil}>Ver</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <PaperProvider>
      <View style={estilos.container}>
        <Text style={estilos.titulo}>Encontre um Cuidador</Text>
        
        <Searchbar
          placeholder="Buscar por nome ou especialidade"
          onChangeText={onChangeSearch}
          value={searchQuery}
          style={estilos.searchbar}
          inputStyle={{fontSize: 16}}
          iconColor="#33A1DD"
        />

        <FlatList
          data={listaFiltrada}
          keyExtractor={item => item.id}
          renderItem={renderCuidador}
          contentContainerStyle={estilos.lista}
          ListEmptyComponent={
            <Text style={estilos.vazio}>Nenhum cuidador encontrado.</Text>
          }
        />
      </View>
    </PaperProvider>
  );
}

const estilos = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    paddingHorizontal: 20,
    paddingTop: 60,
  },
  titulo: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 20,
  },
  searchbar: {
    backgroundColor: '#F0F5F9',
    borderRadius: 12,
    elevation: 0,
    borderWidth: 1,
    borderColor: '#E1E8ED',
    marginBottom: 20,
  },
  lista: {
    paddingBottom: 20,
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 15,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#F0F5F9',
    // Sombra leve para destacar
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  avatar: {
    backgroundColor: '#33A1DD',
  },
  info: {
    flex: 1,
    marginLeft: 15,
  },
  nomeCuridador: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
  },
  especialidade: {
    fontSize: 14,
    color: '#666',
    marginTop: 2,
  },
  avaliacao: {
    fontSize: 12,
    color: '#33A1DD',
    fontWeight: 'bold',
    marginTop: 4,
  },
  botaoPerfil: {
    backgroundColor: '#E8F6FD',
    paddingVertical: 8,
    paddingHorizontal: 15,
    borderRadius: 8,
  },
  textoBotaoPerfil: {
    color: '#33A1DD',
    fontWeight: 'bold',
  },
  vazio: {
    textAlign: 'center',
    marginTop: 50,
    color: '#999',
    fontSize: 16,
  }
});