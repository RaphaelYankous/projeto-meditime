import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { useUser } from '../contexts/UserContext';
import { useNavigation } from '@react-navigation/native';

export default function Login() {
  const navigation = useNavigation();
  const [tipoUsuario, setTipoUsuario] = useState('idoso');
  const { setSigned } = useUser();

  return (
    <View style={estilos.container}>
      <Text style={estilos.titulo}>MediTime - Login</Text>

      <View style={estilos.containerToggle}>
        <TouchableOpacity
          style={[
            estilos.botaoToggle,
            tipoUsuario === 'idoso' && estilos.toggleAtivo,
          ]}
          onPress={() => setTipoUsuario('idoso')}
        >
          <Text
            style={
              tipoUsuario === 'idoso'
                ? estilos.textoAtivo
                : estilos.textoInativo
            }
          >
            Entrar como Idoso
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            estilos.botaoToggle,
            tipoUsuario === 'cuidador' && estilos.toggleAtivo,
          ]}
          onPress={() => setTipoUsuario('cuidador')}
        >
          <Text
            style={
              tipoUsuario === 'cuidador'
                ? estilos.textoAtivo
                : estilos.textoInativo
            }
          >
            Entrar como Cuidador
          </Text>
        </TouchableOpacity>
      </View>

      <TextInput style={estilos.input} placeholder="E-mail" />
      <TextInput style={estilos.input} placeholder="Senha" secureTextEntry />

      <TouchableOpacity
        style={[estilos.botaoPrincipal, { backgroundColor: '#2196F3' }]}
        onPress={() => setSigned(true)} // vamos deixar isso hardcoded por enquanto
        // será substituído pela lógica de login no futuro
      >
        <Text style={estilos.textoBotao}>ENTRAR</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={{ marginTop: 20 }}
        onPress={() => navigation.navigate('Cadastro')}
      >
        <Text style={{ textAlign: 'center', color: '#666' }}>
          Não tem conta? Cadastre-se
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const estilos = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 20,
    backgroundColor: '#fff',
  },
  titulo: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 30,
    textAlign: 'center',
  },
  containerToggle: {
    flexDirection: 'row',
    marginBottom: 20,
  },
  botaoToggle: {
    flex: 1,
    padding: 12,
    borderWidth: 1,
    borderColor: '#ccc',
    alignItems: 'center',
  },
  toggleAtivo: {
    backgroundColor: '#2196F3',
    borderColor: '#2196F3',
  },
  textoAtivo: {
    color: '#fff',
    fontWeight: 'bold',
  },
  textoInativo: {
    color: '#000',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    padding: 15,
    borderRadius: 8,
    marginBottom: 15,
  },
  botaoPrincipal: {
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
  },
  textoBotao: {
    color: '#fff',
    fontWeight: 'bold',
  },
});
