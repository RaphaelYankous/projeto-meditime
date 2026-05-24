import React, { useState, useEffect } from 'react';
import { Alert, View, Text, StyleSheet, FlatList, TouchableOpacity, ActivityIndicator } from 'react-native';
import { Searchbar, Avatar, Provider as PaperProvider } from 'react-native-paper';
import { useUser } from '../contexts/UserContext';

export default function BuscaCuidadores({ navigation }) {
  // Pega os dados do usuário logado via Contexto
  const { user: usuarioLogado } = useUser(); 

  const [textoBusca, settextoBusca] = useState('');
  const [listaFiltrada, setListaFiltrada] = useState([]);
  const [todosCuidadoresRegiao, setTodosCuidadoresRegiao] = useState([]); // Armazena os cuidadores por regiao
  const [carregando, setCarregando] = useState(true);

  // Efeito para fazer a chamada à API e carregar os cuidadores da mesma cidade do usuário logado
  useEffect(() => {
    async function carregarCuidadores() {
      try {
        setCarregando(true);
        // Faz a requisição para a API no Render
        const response = await fetch('https://meditime-api.onrender.com/users');
        const dadosUsuarios = await response.json();

        if (usuarioLogado) {
          // Filtra apenas por perfil 'cuidador' e mesma CIDADE
          const filtradosPorRegiao = dadosUsuarios.filter(user => {
            const mesmoPerfil = user.perfil === 'cuidador';
            const mesmaCidade = user.cidade?.toLowerCase() === usuarioLogado.cidade?.toLowerCase();
            return mesmoPerfil && mesmaCidade;
          });

          setTodosCuidadoresRegiao(filtradosPorRegiao);
          setListaFiltrada(filtradosPorRegiao);
        }
      } catch (error) {
        console.error("Erro ao buscar usuários da API:", error);
        Alert.alert('Erro', 'Não foi possível carregar os cuidadores do servidor.');
      } finally {
        setCarregando(false);
      }
    }

    carregarCuidadores();
  }, [usuarioLogado]);

  // Input de busca que filtra os cuidadores por nome ou cidade diretamente da api.
  const onChangeSearch = query => {
    settextoBusca(query);
    
    const dadosFiltrados = todosCuidadoresRegiao.filter(item => {
      // Verifica se o termo digitado bate com o nome do cuidador
      const nomeValido = item.nome?.toLowerCase().includes(query.toLowerCase());
      
      // Verifica se o termo digitado bate com a cidade do cuidador
      const cidadeValida = item.cidade?.toLowerCase().includes(query.toLowerCase());

      // Retorna o item se qualquer uma das duas condições for verdadeira
      return nomeValido || cidadeValida;
    });

    setListaFiltrada(dadosFiltrados);
  };

  const renderCuidador = ({ item }) => (
    <View style={estilos.card}>
      <Avatar.Image size={60} source={{ uri: item.foto || 'https://via.placeholder.com/150' }} style={estilos.avatar} />
      <View style={estilos.info}>
        <Text style={estilos.nomeCuridador}>{item.nome}</Text>
        {/* Exibe o bairro e a cidade para o usuário saber a localização exata dentro do município */}
        <Text style={estilos.cidade}>{item.bairro || 'Bairro não informado'} - {item.cidade}</Text>
        <Text style={estilos.avaliacao}>⭐ {item.avaliacao || "5.0"}</Text>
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
        
        {usuarioLogado && (
          <Text style={estilos.subtitulo}>
            Cuidadores em: {usuarioLogado.cidade}
          </Text>
        )}
        
        <Searchbar
          placeholder="Buscar por nome ou cidade"
          onChangeText={onChangeSearch}
          value={textoBusca}
          style={estilos.searchbar}
          inputStyle={{fontSize: 16}}
          iconColor="#33A1DD"
        />

        {carregando ? (
          <ActivityIndicator size="large" color="#33A1DD" style={{ marginTop: 50 }} />
        ) : (
          <FlatList
            data={listaFiltrada}
            keyExtractor={item => item.id.toString()}
            renderItem={renderCuidador}
            contentContainerStyle={estilos.lista}
            ListEmptyComponent={
              <Text style={estilos.vazio}>Nenhum cuidador encontrado na sua cidade.</Text>
            }
          />
        )}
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
  },
  subtitulo: {
    fontSize: 14,
    color: '#666',
    marginTop: 4,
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
  cidade: {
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