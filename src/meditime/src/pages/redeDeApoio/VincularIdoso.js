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
import { usuarios } from '../../services/cadastros';

export default function RegistrarIdoso({ navigation }) {
  const [email, setEmail] = useState('');

  const handleVincular = () => {
    if (!email.trim()) {
      Alert.alert(
        'Ops! Algo deu errado.',
        'Informe o e-mail do Idoso que deseja vincular a sua conta.'
      );
      return;
    }

    const idosoEncontrado = usuarios.find(
      (user) => user.email.toLowerCase() === email.toLowerCase() && user.perfil === 'idoso'
    );

    if (idosoEncontrado) {
      console.log('Idoso encontrado com sucesso:', idosoEncontrado);

      Alert.alert('Sucesso!', `O idoso de e-mail ${email} foi vinculado à sua rede de apoio.`);
      navigation.navigate('RedeDeApoioLista');
      return;
    }

    Alert.alert('Ops! Algo deu errado.', 'Não encontramos um idoso com esse e-mail.');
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
            {/* --- SEÇÃO 1: VINCULAR CONTA EXISTENTE --- */}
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
              contentStyle={styles.contentBotao}
              labelStyle={styles.textoBotaoPaper}
            >
              Vincular Idoso
            </Button>

            {/* --- DIVISOR VISUAL --- */}
            <View style={styles.containerDivisor}>
              <View style={styles.linhaDivisora} />
              <Text style={styles.textoDivisor}>OU</Text>
              <View style={styles.linhaDivisora} />
            </View>

            {/* --- SEÇÃO 2: CADASTRAR NOVA CONTA --- */}
            <Text style={styles.tituloSecundario}>O idoso ainda não tem conta?</Text>
            <Text style={styles.subtitulo}>
              Crie um novo perfil para ele e gerencie as medicações de forma integrada.
            </Text>

            <Button
              mode="outlined"
              textColor="#33A1DD" // Usando o azul padrão do seu app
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
  // Estilos do novo divisor
  containerDivisor: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 40, // Espaço generoso antes e depois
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
