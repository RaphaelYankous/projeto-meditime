import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  Alert,
} from 'react-native';
import { Button, PaperProvider } from 'react-native-paper';
import API from '../../services/webapi.services';
import { BASE_URL } from '../../services/urls';
import { useUser } from '../../contexts/UserContext';

export default function VincularIdoso({ navigation }) {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const { user } = useUser();

  const buscarIdosoPorEmail = async (emailBusca) => {
    const response = await API.get(`${BASE_URL}/users`, {
      params: { email: emailBusca.trim().toLowerCase(), perfil: 'idoso' },
    });

    if (!response.data || response.data.length === 0) {
      throw new Error('Não encontramos nenhum idoso cadastrado com esse e-mail.');
    }
    return response.data[0];
  };

  const buscarRedeDoIdoso = async (idosoId) => {
    const response = await API.get(`${BASE_URL}/redeDeApoio`, {
      params: { idosoId },
    });

    return response.data && response.data.length > 0 ? response.data[0] : null;
  };

  const processarVinculo = async (idosoId, userId, userPerfil, redeAtual) => {
    if (redeAtual) {
      if (userPerfil === 'familiar') {
        if (redeAtual.familiarId === userId) throw new Error('Você já está vinculado a este idoso.');
        if (redeAtual.familiarId) throw new Error('Este idoso já possui um familiar responsável vinculado a ele.');
        await API.patch(`${BASE_URL}/redeDeApoio/${redeAtual.id}`, { familiarId: userId });
      } else if (userPerfil === 'cuidador') {
        if (redeAtual.cuidadorId === userId) throw new Error('Você já está vinculado a este idoso.');
        if (redeAtual.cuidadorId) throw new Error('Este idoso já possui um cuidador vinculado a ele.');
        await API.patch(`${BASE_URL}/redeDeApoio/${redeAtual.id}`, { cuidadorId: userId });
      }
    } else {
      await API.post(`${BASE_URL}/redeDeApoio`, {
        idosoId: idosoId,
        familiarId: userPerfil === 'familiar' ? userId : null,
        cuidadorId: userPerfil === 'cuidador' ? userId : null,
      });
    }
  };

  const handleVincular = async () => {
    if (!email.trim()) {
      Alert.alert('Atenção', 'Informe o e-mail do Idoso que deseja vincular a sua conta.');
      return;
    }

    try {
      setLoading(true);

      const idoso = await buscarIdosoPorEmail(email);
      const redeAtual = await buscarRedeDoIdoso(idoso.id);

      await processarVinculo(idoso.id, user.id, user.perfil, redeAtual);

      Alert.alert('Sucesso!', `O idoso ${idoso.nome} foi vinculado à sua rede de apoio.`);
      navigation.goBack();
    } catch (error) {
      const mensagemErro = error.message || 'Não foi possível realizar o vínculo. Tente novamente.';
      Alert.alert('Erro', mensagemErro);
    } finally {
      setLoading(false);
    }
  };

  return (
    <PaperProvider>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={{ flex: 1, backgroundColor: '#fff' }}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContainer}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.containerFormulario}>
            <Text style={styles.titulo}>Vincular conta existente</Text>
            <Text style={styles.subtitulo}>
              O idoso já possui o MediTime instalado? Insira o e-mail dele abaixo para adicioná-lo à
              sua rede.
            </Text>

            <Text style={styles.label}>E-mail do idoso</Text>
            <TextInput
              style={styles.input}
              placeholder="nome@exemplo.com"
              keyboardType="email-address"
              autoCapitalize="none"
              value={email}
              onChangeText={setEmail}
            />

            <Button
              mode="contained"
              onPress={handleVincular}
              style={styles.botaoPaper}
              disabled={loading}
              loading={loading}
              contentStyle={styles.contentBotao}
              labelStyle={styles.textoBotaoPaper}
            >
              Vincular Idoso
            </Button>

            <View style={styles.containerDivisor}>
              <View style={styles.linhaDivisora} />
              <Text style={styles.textoDivisor}>OU</Text>
              <View style={styles.linhaDivisora} />
            </View>

            <Text style={styles.tituloSecundario}>O idoso ainda não tem conta?</Text>
            <Text style={styles.subtitulo}>
              Crie um novo perfil para ele e gerencie as medicações de forma integrada.
            </Text>

            <Button
              mode="outlined"
              textColor="#33A1DD"
              onPress={() => navigation.navigate('CadastrarIdoso')}
              style={styles.buttonSecondary}
              contentStyle={styles.contentBotao}
              labelStyle={styles.textoBotaoPaper}
            >
              Cadastrar Novo Idoso
            </Button>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </PaperProvider>
  );
}

const styles = StyleSheet.create({
  scrollContainer: {
    flexGrow: 1,
    paddingHorizontal: 25,
    paddingTop: 30,
    paddingBottom: 40,
  },
  containerFormulario: {
    flex: 1,
  },
  titulo: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 8,
  },
  tituloSecundario: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 8,
    textAlign: 'center',
  },
  subtitulo: {
    fontSize: 14,
    color: '#666',
    marginBottom: 25,
    lineHeight: 20,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#444',
    marginBottom: 8,
  },
  input: {
    backgroundColor: '#F0F5F9',
    padding: 16,
    borderRadius: 12,
    fontSize: 16,
    marginBottom: 18,
    borderWidth: 1,
    borderColor: '#E1E8ED',
  },
  botaoPaper: {
    backgroundColor: '#33A1DD',
    borderRadius: 12,
    marginTop: 10,
    elevation: 2,
  },
  buttonSecondary: {
    borderRadius: 12,
    elevation: 0,
    borderColor: '#33A1DD',
    borderWidth: 2,
    backgroundColor: '#ffffff',
  },
  contentBotao: {
    height: 58,
    flexDirection: 'row-reverse',
  },
  textoBotaoPaper: {
    fontWeight: 'bold',
    fontSize: 18,
    textTransform: 'none',
    marginHorizontal: 10,
  },
  containerDivisor: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 40,
  },
  linhaDivisora: {
    flex: 1,
    height: 1,
    backgroundColor: '#E1E8ED',
  },
  textoDivisor: {
    marginHorizontal: 15,
    color: '#888',
    fontWeight: 'bold',
    fontSize: 14,
  },
});