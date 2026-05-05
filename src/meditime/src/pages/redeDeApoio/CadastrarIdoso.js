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
import { Button, Switch, PaperProvider } from 'react-native-paper';

export default function RegistrarIdoso({ navigation }) {
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [telefone, setTelefone] = useState('');
  const [endereco, setEndereco] = useState('');
  const [dataNascimento, setDataNascimento] = useState('');
  const [assistido, setAssistido] = useState(false);

  const handleCadastro = () => {
    if (
      !nome.trim() ||
      !email.trim() ||
      !telefone.trim() ||
      !endereco.trim() ||
      !dataNascimento.trim()
    ) {
      Alert.alert('Ops! Algo deu errado.', 'Preencha todos os campos obrigatórios para continuar.');
      return;
    }

    console.log('Dados enviados:', {
      nome,
      email,
      telefone,
      endereco,
      dataNascimento,
      assistido,
    });

    Alert.alert('Sucesso!', 'Idoso registrado com sucesso na sua rede de apoio!');
    navigation.navigate('RedeDeApoioLista');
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
            <Text style={styles.titulo}>Vincule um idoso à sua rede</Text>

            <Text style={styles.label}>Nome Completo</Text>
            <TextInput
              style={styles.input}
              placeholder="Digite o nome do idoso"
              value={nome}
              onChangeText={setNome}
            />

            <Text style={styles.label}>E-mail</Text>
            <TextInput
              style={styles.input}
              placeholder="nome@exemplo.com"
              keyboardType="email-address"
              autoCapitalize="none"
              value={email}
              onChangeText={setEmail}
            />

            <Text style={styles.label}>Telefone / Celular</Text>
            <TextInput
              style={styles.input}
              placeholder="(00) 00000-0000"
              keyboardType="phone-pad"
              value={telefone}
              onChangeText={setTelefone}
            />

            <Text style={styles.label}>Endereço</Text>
            <TextInput
              style={styles.input}
              placeholder="Rua, número, bairro..."
              value={endereco}
              onChangeText={setEndereco}
            />

            <Text style={styles.label}>Data de Nascimento</Text>
            <TextInput
              style={styles.input}
              placeholder="DD/MM/AAAA"
              keyboardType="numeric"
              value={dataNascimento}
              onChangeText={setDataNascimento}
            />

            <Text style={styles.label}>Configuração de Autonomia</Text>
            <View style={styles.containerSwitch}>
              <View style={styles.switchTextoContainer}>
                <Text style={styles.switchLabel}>Idoso Assistido</Text>
                <Text style={styles.switchDescricao}>
                  Requer terceiros para registrar medicamentos, consultas e gerenciar a própria
                  conta.
                </Text>
              </View>
              <Switch value={assistido} onValueChange={setAssistido} color="#33A1DD" />
            </View>

            <Button
              mode="contained"
              onPress={handleCadastro}
              style={styles.botaoPaper}
              contentStyle={styles.contentBotao}
              labelStyle={styles.textoBotaoPaper}
            >
              Finalizar Registro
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
    fontSize: 22,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 25,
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
  containerSwitch: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#F0F5F9',
    padding: 16,
    borderRadius: 12,
    marginBottom: 25,
    borderWidth: 1,
    borderColor: '#E1E8ED',
  },
  switchTextoContainer: {
    flex: 1,
    paddingRight: 10,
  },
  switchLabel: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
  },
  switchDescricao: {
    fontSize: 12,
    color: '#666',
    marginTop: 4,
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
});
