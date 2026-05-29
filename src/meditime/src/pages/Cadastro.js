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
import { Button, RadioButton, Provider as PaperProvider, Modal, Portal } from 'react-native-paper';
import { useNavigation } from '@react-navigation/native';
import { register } from '../services/auth.services';
import FotoPicker from '../components/FotoPicker';

const ESTADOS_BR = [
  'AC',
  'AL',
  'AP',
  'AM',
  'BA',
  'CE',
  'DF',
  'ES',
  'GO',
  'MA',
  'MT',
  'MS',
  'MG',
  'PA',
  'PB',
  'PR',
  'PE',
  'PI',
  'RJ',
  'RN',
  'RS',
  'RO',
  'RR',
  'SC',
  'SP',
  'SE',
  'TO',
];

export default function Cadastro() {
  const [nome, setNome] = useState('');
  const [fotoPerfil, setFotoPerfil] = useState('');
  const [email, setEmail] = useState('');
  const [telefone, setTelefone] = useState('');
  const [senha, setSenha] = useState('');
  const [confirmarSenha, setConfirmarSenha] = useState('');
  const [perfil, setPerfil] = useState('idoso');
  const [estado, setEstado] = useState('');
  const [cidade, setCidade] = useState('');
  const [endereco, setEndereco] = useState('');
  const [bairro, setBairro] = useState('');
  const [loading, setLoading] = useState(false);

  const [modalEstadoVisivel, setModalEstadoVisivel] = useState(false);

  const navigation = useNavigation();

  const handleCriarConta = () => {
    if (
      !nome.trim() ||
      !email.trim() ||
      !telefone.trim() ||
      !senha.trim() ||
      !confirmarSenha.trim() ||
      !estado ||
      !cidade.trim() ||
      !endereco.trim() ||
      !bairro.trim()
    ) {
      Alert.alert('Erro', 'Preencha todos os campos, incluindo o endereço, para continuar.');
      return;
    }

    if (senha !== confirmarSenha) {
      Alert.alert('Erro', 'As senhas digitadas não são iguais.');
      return;
    }

    setLoading(true);

    register({
      fotoPerfil: fotoPerfil,
      nome: nome,
      email: email,
      telefone: telefone,
      password: senha,
      perfil: perfil,
      estado: estado,
      cidade: cidade,
      endereco: endereco,
      bairro: bairro,
    }).then((res) => {
      console.log('Resposta:', res);
      if (res && res.erro) {
        Alert.alert('Erro', res.erro);
        setLoading(false);
        return;
      }
      if (res) {
        console.log('Conta registrada: ', res);
        Alert.alert('Sucesso', 'Sua conta foi criada com sucesso.');
        setLoading(false);
        navigation.navigate('LandingPage');
        return;
      }

      Alert.alert('Algo deu errado', 'Tente novamente em alguns instantes.');
    });
  };

  return (
    <PaperProvider>
      <Portal>
        <Modal
          visible={modalEstadoVisivel}
          onDismiss={() => setModalEstadoVisivel(false)}
          contentContainerStyle={estilos.modalContainer}
        >
          <Text style={estilos.modalTitulo}>Selecione o Estado (UF)</Text>
          <ScrollView style={{ maxHeight: 300 }}>
            {ESTADOS_BR.map((uf) => (
              <TouchableOpacity
                key={uf}
                style={estilos.modalItem}
                onPress={() => {
                  setEstado(uf);
                  setModalEstadoVisivel(false);
                }}
              >
                <Text style={estilos.modalItemTexto}>{uf}</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </Modal>
      </Portal>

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

            <Text style={estilos.label}>Sua foto de perfil</Text>
            <FotoPicker imagemAtual={fotoPerfil} onImagemSelecionada={setFotoPerfil} />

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

            <Text style={estilos.label}>Telefone</Text>
            <TextInput
              style={estilos.input}
              placeholder="(XX) XXXXX-XXXX"
              keyboardType="numeric"
              autoCapitalize="none"
              value={telefone}
              onChangeText={setTelefone}
            />

            <View style={estilos.linhaInput}>
              <View style={{ flex: 1, marginRight: 10 }}>
                <Text style={estilos.label}>Estado (UF)</Text>
                <TouchableOpacity
                  style={estilos.inputSelect}
                  onPress={() => setModalEstadoVisivel(true)}
                >
                  <Text style={[estilos.textoSelect, { color: estado ? '#000' : '#A9A9A9' }]}>
                    {estado || 'Selecione'}
                  </Text>
                </TouchableOpacity>
              </View>

              <View style={{ flex: 2 }}>
                <Text style={estilos.label}>Cidade</Text>
                <TextInput
                  style={estilos.input}
                  placeholder="Digite sua cidade"
                  value={cidade}
                  onChangeText={setCidade}
                />
              </View>
            </View>

            <Text style={estilos.label}>Endereço (Rua, Nº, Compl.)</Text>
            <TextInput
              style={estilos.input}
              placeholder="Ex: Av. Principal, 123 - Ap 42"
              value={endereco}
              onChangeText={setEndereco}
            />

            <Text style={estilos.label}>Bairro</Text>
            <TextInput
              style={estilos.input}
              placeholder="Digite seu bairro"
              value={bairro}
              onChangeText={setBairro}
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
              icon={loading ? undefined : 'account-check'}
              onPress={handleCriarConta}
              disabled={loading}
              loading={loading}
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

            <Button
              mode="text"
              icon="arrow-left"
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
    color: '#000',
  },
  inputSelect: {
    backgroundColor: '#F0F5F9',
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E1E8ED',
    marginBottom: 18,
    height: 58,
    justifyContent: 'center',
  },
  textoSelect: {
    fontSize: 16,
  },
  linhaInput: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  botaoPaper: {
    backgroundColor: '#33A1DD',
    borderRadius: 12,
    marginTop: 10,
    elevation: 2,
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
    flexDirection: 'row',
    alignItems: 'center',
  },
  radioLabel: {
    fontSize: 16,
    color: '#000',
  },
  modalContainer: {
    backgroundColor: 'white',
    padding: 20,
    margin: 20,
    borderRadius: 12,
  },
  modalTitulo: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 15,
    textAlign: 'center',
    color: '#333',
  },
  modalItem: {
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#E1E8ED',
    alignItems: 'center',
  },
  modalItemTexto: {
    fontSize: 16,
    color: '#333',
  },
});
