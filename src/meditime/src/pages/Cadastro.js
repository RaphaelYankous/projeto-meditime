import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  Image,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { Button, RadioButton, Provider as PaperProvider } from 'react-native-paper';
import { useNavigation } from '@react-navigation/native';
import { register } from '../services/auth.services';

export default function Cadastro() {
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [confirmarSenha, setConfirmarSenha] = useState('');
  const [perfil, setPerfil] = useState('idoso');

  const navigation = useNavigation();

  const handleCriarConta = () => {
    if (!nome.trim() || !email.trim() || !senha.trim() || !confirmarSenha.trim()) {
      Alert.alert('Erro', 'Preencha todos os campos para continuar.');
      return;
    }

    if (senha !== confirmarSenha) {
      Alert.alert('Erro', 'As senhas digitadas não são iguais.');
      return;
    }

    register({
      nome: nome,
      email: email,
      password: senha,
      perfil: perfil,
    }).then((res) => {
      console.log('Resposta:', res);
      if (res && res.erro) {
        Alert.alert('Erro', res.erro);
        return;
      }
      if (res) {
        console.log('Conta registrada: ', res)
        Alert.alert('Sucesso', 'Sua conta foi criada com sucesso.')
        navigation.navigate('LandingPage');
        return;
      }

      Alert.alert('Algo deu errado', 'Tente novamente em alguns instantes.');
    });
  };

  return (
    <PaperProvider>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={{ flex: 1, backgroundColor: '#fff' }}
      >
        <ScrollView
          contentContainerStyle={estilos.scrollContainer}
          showsVerticalScrollIndicator={false}
        >
          <View style={estilos.containerLogo}>
            <Image
              source={require('../../assets/logo.png')}
              style={estilos.logo}
              resizeMode="contain"
            />
            <Text style={estilos.slogan}>Cuidado e tempo em harmonia.</Text>
          </View>

          <View style={estilos.containerFormulario}>
            <Text style={estilos.titulo}>Crie sua conta</Text>

            <Text style={estilos.label}>Perfil</Text>
            <View style={estilos.containerRadios}>
              <View style={estilos.radioItem}>
                <RadioButton
                  value="idoso"
                  status={perfil === 'idoso' ? 'checked' : 'unchecked'}
                  color="#33A1DD"
                  onPress={() => setPerfil('idoso')}
                />
                <Text style={estilos.radioLabel}>Idoso</Text>
              </View>

              <View style={estilos.radioItem}>
                <RadioButton
                  value="cuidador"
                  status={perfil === 'cuidador' ? 'checked' : 'unchecked'}
                  color="#33A1DD"
                  onPress={() => setPerfil('cuidador')}
                />
                <Text style={estilos.radioLabel}>Cuidador</Text>
              </View>

              <View style={estilos.radioItem}>
                <RadioButton
                  value="familiar"
                  status={perfil === 'familiar' ? 'checked' : 'unchecked'}
                  color="#33A1DD"
                  onPress={() => setPerfil('familiar')}
                />
                <Text style={estilos.radioLabel}>Familiar</Text>
              </View>
            </View>

            <Text style={estilos.label}>Nome Completo</Text>
            <TextInput
              style={estilos.input}
              placeholder="Digite seu nome"
              value={nome}
              onChangeText={setNome}
            />

            <Text style={estilos.label}>E-mail</Text>
            <TextInput
              style={estilos.input}
              placeholder="nome@exemplo.com"
              keyboardType="email-address"
              autoCapitalize="none"
              value={email}
              onChangeText={setEmail}
            />

            <Text style={estilos.label}>Senha</Text>
            <TextInput
              style={estilos.input}
              placeholder="Crie uma senha"
              secureTextEntry
              value={senha}
              onChangeText={setSenha}
            />

            <Text style={estilos.label}>Confirmar Senha</Text>
            <TextInput
              style={estilos.input}
              placeholder="Repita a senha"
              secureTextEntry
              value={confirmarSenha}
              onChangeText={setConfirmarSenha}
            />

            <Button
              mode="contained"
              icon="account-check"
              onPress={handleCriarConta}
              style={estilos.botaoPaper}
              contentStyle={estilos.contentBotao}
              labelStyle={estilos.textoBotaoPaper}
            >
              Finalizar Cadastro
            </Button>

            <TouchableOpacity
              style={{ marginTop: 20, marginBottom: 30 }}
              onPress={() => navigation.navigate('Login')}
            >
              <Text style={{ textAlign: 'center', color: '#666' }}>
                Já tem conta? <Text style={estilos.linkLogin}>Entrar agora</Text>
              </Text>
            </TouchableOpacity>

            {/* Opção Recomendada: Usando o Button do React Native Paper */}
            <Button
              mode="text" // 'text' deixa sem fundo, apenas o texto clicável
              icon="arrow-left" // Adiciona um ícone de seta voltando
              onPress={() => navigation.navigate('LandingPage')}
              style={estilos.botaoVoltarPaper}
              labelStyle={estilos.textoBotaoVoltarPaper}
            >
              Voltar
            </Button>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </PaperProvider>
  );
}

const estilos = StyleSheet.create({
  scrollContainer: {
    paddingGrow: 1,
    paddingHorizontal: 25,
    paddingTop: 60,
  },
  containerLogo: {
    alignItems: 'center',
    marginBottom: 30,
  },
  logo: {
    width: 220,
    height: 90,
  },
  slogan: {
    fontSize: 14,
    color: '#888',
    marginTop: 5,
  },
  containerFormulario: {
    flex: 1,
  },
  titulo: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 20,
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
  contentBotao: {
    height: 58,
    flexDirection: 'row-reverse', // Ícone à direita
  },
  textoBotaoPaper: {
    fontWeight: 'bold',
    fontSize: 18,
    textTransform: 'none',
    marginHorizontal: 10,
  },
  linkLogin: {
    color: '#33A1DD',
    fontWeight: 'bold',
  },
  botaoVoltarPaper: {
    marginTop: 10,
    marginBottom: 20,
    alignSelf: 'center',
  },
  textoBotaoVoltarPaper: {
    color: '#0e8841',
    fontWeight: 'bold',
    fontSize: 16,
    textTransform: 'none',
  },
  containerRadios: {
    flexDirection: 'row',
    justifyContent: 'space-evenly',
    backgroundColor: '#F0F5F9',
    padding: 12,
    borderRadius: 12,
    fontSize: 16,
    marginBottom: 18,
    borderWidth: 1,
    borderColor: '#E1E8ED',
  },
  radioItem: {
    flexDirection: 'row', // Alinha rádio e texto na mesma linha
    alignItems: 'center', // Centraliza verticalmente o texto com a bolinha
    // marginBottom: 8,
  },
  radioLabel: {
    fontSize: 16,
    color: '#000',
  },
});
