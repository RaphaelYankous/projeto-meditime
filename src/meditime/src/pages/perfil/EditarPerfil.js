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
  TouchableOpacity,
} from 'react-native';
import { Button, Portal, Modal } from 'react-native-paper';
import { useNavigation } from '@react-navigation/native';
import { useUser } from '../../contexts/UserContext';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import API from '../../services/webapi.services';
import { BASE_URL } from '../../services/urls';
import FotoPicker from '../../components/FotoPicker';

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

const schemaEdicao = z.object({
  fotoPerfil: z.string().optional(),
  nome: z.string().min(3, 'O nome deve ter no mínimo 3 caracteres.'),
  email: z.email('Digite um e-mail válido.'),
  telefone: z.string().min(10, 'O telefone deve ter no mínimo 10 caracteres.'),
  cidade: z.string().min(2, 'Informe a sua cidade.'),
  endereco: z.string().min(5, 'Informe seu endereço completo.'),
  bairro: z.string().min(2, 'Informe o seu bairro.'),
  estado: z.string().length(2, 'Selecione um estado.'),
});

export default function EditarPerfil() {
  const navigation = useNavigation();
  const { user, setUser } = useUser();
  const [loading, setLoading] = useState(false);
  const [modalEstadoVisivel, setModalEstadoVisivel] = useState(false);

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(schemaEdicao),
    mode: 'onChange',
    defaultValues: {
      fotoPerfil: user?.fotoPerfil || '',
      nome: user?.nome || '',
      email: user?.email || '',
      telefone: user?.telefone || '',
      cidade: user?.cidade || '',
      endereco: user?.endereco || '',
      bairro: user?.bairro || '',
      estado: user?.estado || '',
    },
  });

  const handleSalvar = async (dadosValidados) => {
    try {
      setLoading(true);
      const response = await API.patch(`${BASE_URL}/660/users/${user.id}`, dadosValidados);
      setUser(response.data);
      Alert.alert('Sucesso', 'Seus dados foram atualizados!');
      navigation.goBack();
    } catch (error) {
      console.error(error);
      Alert.alert('Erro', 'Não foi possível atualizar o perfil.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={styles.container}
    >
      <ScrollView
        contentContainerStyle={styles.scrollContainer}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.titulo}>Dados Pessoais</Text>

        <Controller
          control={control}
          name="fotoPerfil"
          render={({ field: { onChange, value } }) => (
            <FotoPicker
              imagemAtual={value}
              onImagemSelecionada={onChange}
            />
          )}
        />

        <View style={styles.inputGroup}>
          <Text style={styles.label}>Nome Completo</Text>
          <Controller
            control={control}
            name="nome"
            render={({ field: { onChange, value } }) => (
              <TextInput
                style={[styles.input, errors.nome && styles.inputError]}
                value={value}
                onChangeText={onChange}
                placeholder="Digite seu nome"
                placeholderTextColor="#A9A9A9"
              />
            )}
          />
          {errors.nome && <Text style={styles.errorText}>{errors.nome.message}</Text>}
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>E-mail</Text>
          <Controller
            control={control}
            name="email"
            render={({ field: { onChange, value } }) => (
              <TextInput
                style={[styles.input, errors.email && styles.inputError]}
                value={value}
                onChangeText={onChange}
                keyboardType="email-address"
                autoCapitalize="none"
                placeholder="nome@exemplo.com"
                placeholderTextColor="#A9A9A9"
              />
            )}
          />
          {errors.email && <Text style={styles.errorText}>{errors.email.message}</Text>}
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>Telefone</Text>
          <Controller
            control={control}
            name="telefone"
            render={({ field: { onChange, value } }) => (
              <TextInput
                style={[styles.input, errors.telefone && styles.inputError]}
                value={value}
                onChangeText={onChange}
                keyboardType="numeric"
                autoCapitalize="none"
                placeholder="(XX) XXXXX-XXXX"
                placeholderTextColor="#A9A9A9"
              />
            )}
          />
          {errors.telefone && <Text style={styles.errorText}>{errors.telefone.message}</Text>}
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>Endereço (Rua, Nº, Compl.)</Text>
          <Controller
            control={control}
            name="endereco"
            render={({ field: { onChange, onBlur, value } }) => (
              <TextInput
                style={[styles.input, errors.endereco && styles.inputError]}
                value={value}
                onChangeText={onChange}
                onBlur={onBlur}
                placeholder="Ex: Av. Principal, 123 - Ap 42"
                placeholderTextColor="#A9A9A9"
              />
            )}
          />
          {errors.endereco && <Text style={styles.errorText}>{errors.endereco.message}</Text>}
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>Bairro</Text>
          <Controller
            control={control}
            name="bairro"
            render={({ field: { onChange, onBlur, value } }) => (
              <TextInput
                style={[styles.input, errors.bairro && styles.inputError]}
                value={value}
                onChangeText={onChange}
                onBlur={onBlur}
                placeholder="Digite seu bairro"
                placeholderTextColor="#A9A9A9"
              />
            )}
          />
          {errors.bairro && <Text style={styles.errorText}>{errors.bairro.message}</Text>}
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>Estado (UF)</Text>
          <Controller
            control={control}
            name="estado"
            render={({ field: { onChange, value } }) => (
              <View>
                <TouchableOpacity
                  style={[
                    styles.input,
                    { justifyContent: 'center' },
                    errors.estado && styles.inputError,
                  ]}
                  onPress={() => setModalEstadoVisivel(true)}
                  activeOpacity={0.8}
                >
                  <Text style={{ color: value ? '#000' : '#A9A9A9', fontSize: 16 }}>
                    {value || 'Selecione o Estado'}
                  </Text>
                </TouchableOpacity>

                <Portal>
                  <Modal
                    visible={modalEstadoVisivel}
                    onDismiss={() => setModalEstadoVisivel(false)}
                    contentContainerStyle={styles.modalContainer}
                  >
                    <Text style={styles.modalTitulo}>Selecione o Estado (UF)</Text>
                    <ScrollView style={{ maxHeight: 300 }} showsVerticalScrollIndicator={false}>
                      {ESTADOS_BR.map((uf) => (
                        <TouchableOpacity
                          key={uf}
                          style={styles.modalItem}
                          onPress={() => {
                            onChange(uf);
                            setModalEstadoVisivel(false);
                          }}
                        >
                          <Text style={styles.modalItemTexto}>{uf}</Text>
                        </TouchableOpacity>
                      ))}
                    </ScrollView>
                  </Modal>
                </Portal>
              </View>
            )}
          />
          {errors.estado && <Text style={styles.errorText}>{errors.estado.message}</Text>}
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>Cidade</Text>
          <Controller
            control={control}
            name="cidade"
            render={({ field: { onChange, value } }) => (
              <TextInput
                style={[styles.input, errors.cidade && styles.inputError]}
                value={value}
                onChangeText={onChange}
                placeholder="Ex: São Paulo"
                placeholderTextColor="#A9A9A9"
              />
            )}
          />
          {errors.cidade && <Text style={styles.errorText}>{errors.cidade.message}</Text>}
        </View>

        <Button
          mode="contained"
          onPress={handleSubmit(handleSalvar)}
          disabled={loading}
          loading={loading}
          style={styles.botaoPaper}
          contentStyle={styles.contentBotao}
          labelStyle={styles.textoBotaoPaper}
        >
          Salvar Alterações
        </Button>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  scrollContainer: {
    padding: 24,
  },

  titulo: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 20,
  },
  inputGroup: {
    marginBottom: 4,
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

  inputError: {
    borderColor: '#ef4444',
    backgroundColor: '#fef2f2',
    marginBottom: 4,
  },
  errorText: {
    color: '#ef4444',
    fontSize: 14,
    marginBottom: 14,
    marginLeft: 4,
    fontWeight: '500',
  },

  botaoPaper: {
    backgroundColor: '#33A1DD',
    borderRadius: 12,
    marginTop: 10,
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
    color: '#333',
    textAlign: 'center',
  },
  modalItem: {
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#f1f5f9',
  },
  modalItemTexto: {
    fontSize: 16,
    color: '#0f172a',
    textAlign: 'center',
  },
});
