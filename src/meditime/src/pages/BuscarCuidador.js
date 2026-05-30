import React, { useState, useEffect } from 'react';
import {
  Alert,
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  ActivityIndicator,
} from 'react-native';
import { Searchbar, Avatar, Provider as PaperProvider } from 'react-native-paper';
import { useUser } from '../contexts/UserContext';
import { BASE_URL } from '../services/urls';
import API from '../services/webapi.services';

export default function BuscaCuidadores({ navigation }) {
  const { user: usuarioLogado, setUser } = useUser();

  const [textoBusca, settextoBusca] = useState('');
  const [listaFiltrada, setListaFiltrada] = useState([]);
  const [todosCuidadoresRegiao, setTodosCuidadoresRegiao] = useState([]);
  const [carregando, setCarregando] = useState(true);

  // Puxa os cuidadores do mesmo estado do usuário logado
  useEffect(() => {
    async function carregarCuidadores() {
      try {
        setCarregando(true);

        // Filtra por perfil direto na API ( 'a pedido de Pedro, testando' )
        const response = await API.get(`${BASE_URL}/users`, {
          params: {
            perfil: 'cuidador',
          },
        });

        const dadosUsuarios = response.data;

        if (usuarioLogado) {
          // Filtra no app só por estado, já que o perfil veio certo do banco
          const filtradosPorRegiao = dadosUsuarios.filter((user) => {
            return user.estado?.toLowerCase() === usuarioLogado.estado?.toLowerCase();
          });

          setTodosCuidadoresRegiao(filtradosPorRegiao);
          setListaFiltrada(filtradosPorRegiao);
        }
      } catch (error) {
        console.error('Erro ao buscar usuários da API:', error);
        Alert.alert('Erro', 'Não foi possível carregar os cuidadores do servidor.');
      } finally {
        setCarregando(false);
      }
    }

    carregarCuidadores();
  }, [usuarioLogado]);

  // Salva o vínculo do cuidador no banco (PATCH)
  const vincularCuidador = async (nomeCuidador) => {
    if (!usuarioLogado) return;

    try {
      setCarregando(true);

      const dadosAtualizados = {
        cuidador: nomeCuidador,
      };

      const response = await API.patch(`${BASE_URL}/users/${usuarioLogado.id}`, dadosAtualizados);

      // Validação caso a resposta da api seja 200
      if (response.status === 200 || response.status === 204) {
        const usuarioServidorAtualizado = response.data;

        if (setUser) {
          setUser(usuarioServidorAtualizado);
        }

        Alert.alert('Sucesso', `Você se vinculou ao cuidador ${nomeCuidador}!`);
      } else {
        Alert.alert('Erro', 'Não foi possível salvar o vínculo no servidor.');
      }
    } catch (error) {
      console.error('Erro ao vincular cuidador:', error);
      Alert.alert('Erro', 'Ocorreu um erro ao tentar vincular o cuidador.');
    } finally {
      setCarregando(false);
    }
  };

  // Abre o alerta com as opções ao clicar no cuidador
  const lidarComCliquePerfil = (cuidador) => {
    Alert.alert(
      'Opções do Cuidador',
      `O que deseja fazer com ${cuidador.nome}?`,
      [
        {
          text: 'Cancelar',
          style: 'cancel',
        },
        {
          text: 'Ver Perfil',
          onPress: () =>
            navigation.navigate('PerfilStack', {
              screen: 'MeuPerfil',
              params: { usuarioId: cuidador.id },
            }),
          style: 'default',
        },
        {
          text: 'Vincular Cuidador',
          onPress: () => vincularCuidador(cuidador.nome),
          style: 'default',
        },
      ],
      { cancelable: true }
    );
  };

  // Filtro local da barra de pesquisa (busca por nome, cidade ou estado)
  const onChangeSearch = (query) => {
    settextoBusca(query);

    const dadosFiltrados = todosCuidadoresRegiao.filter((item) => {
      const nomeValido = item.nome?.toLowerCase().includes(query.toLowerCase());
      const cidadeValida = item.cidade?.toLowerCase().includes(query.toLowerCase());
      const estadoValido = item.estado?.toLowerCase().includes(query.toLowerCase());
      return nomeValido || cidadeValida || estadoValido;
    });

    setListaFiltrada(dadosFiltrados);
  };

  const renderCuidador = ({ item }) => (
    <View style={estilos.card}>
      <Avatar.Image
        size={60}
        source={{ uri: item.foto || 'https://via.placeholder.com/150' }}
        style={estilos.avatar}
      />
      <View style={estilos.info}>
        <Text style={estilos.nomeCuridador}>{item.nome}</Text>
        <Text style={estilos.cidade}>
          {item.bairro || 'Bairro não informado'} - {item.cidade}
        </Text>
        <Text style={estilos.avaliacao}>⭐ {item.avaliacao || '5.0'}</Text>
      </View>
      <TouchableOpacity style={estilos.botaoPerfil} onPress={() => lidarComCliquePerfil(item)}>
        <Text style={estilos.textoBotaoPerfil}>Ver</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <PaperProvider>
      <View style={estilos.container}>
        <Text style={estilos.titulo}>Encontre um Cuidador</Text>

        {usuarioLogado && (
          <Text style={estilos.subtitulo}>Cuidadores em: {usuarioLogado.estado}</Text>
        )}

        <Searchbar
          placeholder="Buscar por nome, cidade ou estado"
          onChangeText={onChangeSearch}
          value={textoBusca}
          style={estilos.searchbar}
          inputStyle={{ fontSize: 16 }}
          iconColor="#33A1DD"
        />

        {carregando ? (
          <ActivityIndicator size="large" color="#33A1DD" style={{ marginTop: 50 }} />
        ) : (
          <FlatList
            data={listaFiltrada}
            keyExtractor={(item) => item.id.toString()}
            renderItem={renderCuidador}
            contentContainerStyle={estilos.lista}
            ListEmptyComponent={
              <Text style={estilos.vazio}>Nenhum cuidador encontrado no seu estado.</Text>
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
  },
});
