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

      Alert.alert('Sucesso!', `O idoso de e-mail ${email} foi vinculado à sua rede de apoio`);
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
            <Text style={styles.titulo}>Busque um idoso cadastrado</Text>

            <Text style={styles.label}>Insira o e-mail do idoso que deseja vincular</Text>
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
              Vincular
            </Button>

            <Text style={styles.titulo}>Ou cadastre uma nova conta</Text>
            <Button
              mode="outlined"
              textColor="#2e9cdc"
              onPress={() => navigation.navigate('CadastrarIdoso')}
              style={styles.buttonSecondary}
              contentStyle={styles.contentBotao}
              labelStyle={styles.textoBotaoPaper}
            >
              Cadastrar Idoso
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
  buttonSecondary: {
    borderRadius: 12,
    marginTop: 10,
    elevation: 2,
    borderColor: '#2e9cdc',
    backgroundColor: '#ffffff',
  },
});
