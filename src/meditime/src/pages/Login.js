import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Image,
  Alert,
} from 'react-native';
import { Button, Provider as PaperProvider } from 'react-native-paper';
import { useUser } from '../contexts/UserContext';
import { login } from '../services/auth.services';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function Login({ navigation }) {
  const { setSigned, setUser } = useUser();
  const [email, setEmail] = useState('pedro@gmail.com');
  const [senha, setSenha] = useState('123@mudar');
  const [loading, setLoading] = useState(false);

  const handleLogin = () => {
    if (!email.trim() || !senha.trim()) {
      Alert.alert('Erro', 'Por favor, preencha todos os campos.');
      return;
    }

    const emailRegex = /\S+@\S+\.\S+/;
    if (!emailRegex.test(email)) {
      Alert.alert('E-mail inválido', 'Digite um e-mail no formato nome@exemplo.com');
      return;
    }

    setLoading(true);

    login({
      email: email,
      password: senha,
    }).then(async (res) => {
      console.log('Resposta:', res);
      if (res && res.erro) {
        Alert.alert('Atenção', res.erro);
        setLoading(false);
        return;
      }
      if (res && res.user) {
        console.log('Usuário autenticado: ', res.user);
        await AsyncStorage.setItem('@TOKEN_KEY', res.accessToken);
        setUser(res.user);
        setSigned(true);
        setLoading(false);
        return;
      }

      Alert.alert('Algo deu errado', 'Tente novamente em alguns instantes.');
    });
  };

  return (
    <PaperProvider>
      <View style={estilos.container}>
        <View style={estilos.containerLogo}>
          <Image
            source={require('../../assets/logo.png')}
            style={estilos.logo}
            resizeMode="contain"
          />
          <Text style={estilos.slogan}>Cuidado e tempo em harmonia.</Text>
        </View>

        <View style={estilos.containerFormulario}>
          <Text style={estilos.label}>E-mail</Text>
          <TextInput
            style={estilos.input}
            placeholder="nome@exemplo.com"
            placeholderTextColor="#ccc"
            keyboardType="email-address"
            autoCapitalize="none"
            value={email}
            onChangeText={setEmail}
          />

          <View style={estilos.containerSenhaLabel}>
            <Text style={estilos.label}>Senha</Text>
            <TouchableOpacity onPress={() => Alert.alert('Recuperar Senha', 'Link enviado!')}>
              <Text style={estilos.esquecisenha}>Esqueci minha senha</Text>
            </TouchableOpacity>
          </View>

          <TextInput
            style={estilos.input}
            placeholder="********"
            placeholderTextColor="#ccc"
            secureTextEntry
            value={senha}
            onChangeText={setSenha}
          />

          <Button
            mode="contained"
            icon={loading ? undefined : 'login'}
            onPress={handleLogin}
            disabled={loading}
            loading={loading}
            style={estilos.botaoPaper}
            contentStyle={estilos.contentBotao}
            labelStyle={estilos.textoBotaoPaper}
          >
            Entrar
          </Button>

          <TouchableOpacity
            style={{ marginTop: 25 }}
            onPress={() => navigation.navigate('Cadastro')}
          >
            <Text style={{ textAlign: 'center', color: '#666' }}>
              Não tem conta? <Text style={estilos.cadastre}> Criar agora</Text>
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </PaperProvider>
  );
}

const estilos = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#fff',
    paddingTop: 60,
  },
  containerLogo: {
    alignItems: 'center',
    marginBottom: 40,
  },
  logo: {
    width: 250,
    height: 100,
    marginBottom: 10,
  },
  slogan: {
    fontSize: 16,
    color: '#555',
    fontWeight: '500',
    textAlign: 'center',
  },
  containerFormulario: {
    flex: 1,
    justifyContent: 'flex-start',
  },
  label: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#000',
    marginBottom: 8,
    marginTop: 15,
  },
  containerSenhaLabel: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  input: {
    backgroundColor: '#F0F5F9',
    padding: 15,
    borderRadius: 12,
    fontSize: 16,
    color: '#000',
    marginBottom: 5,
  },
  botaoPaper: {
    backgroundColor: '#33A1DD',
    borderRadius: 12,
    marginTop: 30,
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
  esquecisenha: {
    color: '#33A1DD',
    fontWeight: '600',
    fontSize: 14,
  },
  cadastre: {
    color: '#33A1DD',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
