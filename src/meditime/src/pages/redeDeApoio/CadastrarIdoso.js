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
import { MaterialIcons } from '@expo/vector-icons';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useUser } from '../../contexts/UserContext';
import { register } from '../../services/auth.services';
import { criarRedeDeApoio } from '../../services/redeDeApoioService';
import { ESTADOS_BR } from '../../components/EstadosBr';
import FotoPicker from '../../components/FotoPicker';

const schemaCadastroIdoso = z
  .object({
    fotoPerfil: z.string().optional(),
    nome: z.string().min(3, 'O nome deve ter no mínimo 3 caracteres.'),
    email: z.string().email('Digite um e-mail válido.'),
    telefone: z.string().min(10, 'Informe um telefone válido.'),
    cidade: z.string().min(2, 'Informe a cidade.'),
    endereco: z.string().min(5, 'Informe o endereço completo.'),
    bairro: z.string().min(2, 'Informe o bairro.'),
    estado: z.string().length(2, 'Selecione um estado.'),
    senha: z.string().min(6, 'A senha deve ter no mínimo 6 caracteres.'),
    confirmarSenha: z.string().min(6, 'Confirme a senha.'),
  })
  .refine((dados) => dados.senha === dados.confirmarSenha, {
    message: 'As senhas não coincidem.',
    path: ['confirmarSenha'],
  });

export default function RegistrarIdoso({ navigation }) {
  const { user } = useUser();
  const [loading, setLoading] = useState(false);
  const [modalEstadoVisivel, setModalEstadoVisivel] = useState(false);

  const {
    control,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(schemaCadastroIdoso),
    mode: 'onBlur',
    defaultValues: {
      fotoPerfil: '',
      nome: 'Meu Idodo',
      email: 'meuidoso@gmail.com',
      telefone: '2199901284',
      cidade: 'Cidade 1',
      endereco: 'Rua 1',
      bairro: 'Bairro 1',
      estado: 'MG',
      senha: '123@mudar',
      confirmarSenha: '123@mudar',
    },
  });

  const handleCadastro = (dadosValidados) => {
    setLoading(true);

    const { confirmarSenha, senha: password, ...dadosParaEnvio } = dadosValidados;

    const payload = {
      ...dadosParaEnvio,
      password: password,
      perfil: 'idoso',
      assistido: true,
    };

    register(payload).then(async (res) => {
      if (res && res.erro) {
        Alert.alert('Erro', res.erro);
        setLoading(false);
        if (res.erro === 'Este e-mail já está cadastrado.') {
          setError('email', {
            type: 'manual',
            message: 'E-mail em uso.',
          });
        }
        return;
      }

      if (res && res.user) {
        try {
          await criarRedeDeApoio({
            familiarId: user.perfil === 'familiar' ? user.id : null,
            idosoId: res.user.id,
            cuidadorId: user.perfil === 'cuidador' ? user.id : null,
          });

          Alert.alert('Sucesso', `Idoso(a) ${res.user.nome} cadastrado e vinculado à sua conta.`);
          setLoading(false);
          navigation.popToTop();
          return navigation.navigate('ConfigPanico', {
            contexto: 'cadastroFamiliar',
            idosoId: res.user.id,
          });
        } catch (erro) {
          setLoading(false);
          Alert.alert(
            'Atenção',
            'O cadastro foi concluído, mas houve um problema ao vincular o idoso à sua conta. Por favor, tente vincular manualmente mais tarde.'
          );
          return;
        }
      }
      Alert.alert('Algo deu errado', 'Tente novamente em alguns instantes.');
      setLoading(false);
    });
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
        <View style={styles.containerFormulario}>
          <Text style={styles.titulo}>Vincule um idoso à sua rede</Text>

          <Controller
            control={control}
            name="fotoPerfil"
            render={({ field: { onChange, value } }) => (
              <FotoPicker imagemAtual={value} onImagemSelecionada={onChange} />
            )}
          />

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Nome Completo</Text>
            <Controller
              control={control}
              name="nome"
              render={({ field: { onChange, onBlur, value } }) => (
                <TextInput
                  style={[styles.input, errors.nome && styles.inputError]}
                  onBlur={onBlur}
                  onChangeText={onChange}
                  value={value}
                  placeholder="Digite o nome"
                  autoCapitalize="words"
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
              render={({ field: { onChange, onBlur, value } }) => (
                <TextInput
                  style={[styles.input, errors.email && styles.inputError]}
                  onBlur={onBlur}
                  onChangeText={onChange}
                  value={value}
                  keyboardType="email-address"
                  autoCapitalize="none"
                  placeholder="nome@exemplo.com"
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
              render={({ field: { onChange, onBlur, value } }) => (
                <TextInput
                  style={[styles.input, errors.telefone && styles.inputError]}
                  onBlur={onBlur}
                  onChangeText={onChange}
                  value={value}
                  keyboardType="phone-pad"
                  placeholder="(XX) XXXXX-XXXX"
                />
              )}
            />
            {errors.telefone && <Text style={styles.errorText}>{errors.telefone.message}</Text>}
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
              render={({ field: { onChange, onBlur, value } }) => (
                <TextInput
                  style={[styles.input, errors.cidade && styles.inputError]}
                  onBlur={onBlur}
                  onChangeText={onChange}
                  value={value}
                  placeholder="Ex: São Paulo"
                />
              )}
            />
            {errors.cidade && <Text style={styles.errorText}>{errors.cidade.message}</Text>}
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Bairro</Text>
            <Controller
              control={control}
              name="bairro"
              render={({ field: { onChange, onBlur, value } }) => (
                <TextInput
                  style={[styles.input, errors.bairro && styles.inputError]}
                  onBlur={onBlur}
                  onChangeText={onChange}
                  value={value}
                  placeholder="Digite o bairro"
                />
              )}
            />
            {errors.bairro && <Text style={styles.errorText}>{errors.bairro.message}</Text>}
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Endereço (Rua, Nº, Compl.)</Text>
            <Controller
              control={control}
              name="endereco"
              render={({ field: { onChange, onBlur, value } }) => (
                <TextInput
                  style={[styles.input, errors.endereco && styles.inputError]}
                  onBlur={onBlur}
                  onChangeText={onChange}
                  value={value}
                  placeholder="Ex: Av. Principal, 123"
                />
              )}
            />
            {errors.endereco && <Text style={styles.errorText}>{errors.endereco.message}</Text>}
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Senha</Text>
            <Controller
              control={control}
              name="senha"
              render={({ field: { onChange, onBlur, value } }) => (
                <TextInput
                  style={[styles.input, errors.senha && styles.inputError]}
                  onBlur={onBlur}
                  onChangeText={onChange}
                  value={value}
                  secureTextEntry
                  placeholder="Crie uma senha"
                />
              )}
            />
            {errors.senha && <Text style={styles.errorText}>{errors.senha.message}</Text>}
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Confirmar Senha</Text>
            <Controller
              control={control}
              name="confirmarSenha"
              render={({ field: { onChange, onBlur, value } }) => (
                <TextInput
                  style={[styles.input, errors.confirmarSenha && styles.inputError]}
                  onBlur={onBlur}
                  onChangeText={onChange}
                  value={value}
                  secureTextEntry
                  placeholder="Repita a senha"
                />
              )}
            />
            {errors.confirmarSenha && (
              <Text style={styles.errorText}>{errors.confirmarSenha.message}</Text>
            )}
          </View>

          <View style={styles.infoContainer}>
            <MaterialIcons name="info-outline" size={24} color="#0369a1" style={styles.infoIcon} />
            <Text style={styles.infoText}>
              Após o cadastro, você será redirecionado para configurar o Botão de Pânico. Essa
              configuração é <Text style={{ fontWeight: 'bold' }}>obrigatória</Text> para que o
              idoso consiga acessar o aplicativo.
            </Text>
          </View>

          <Button
            mode="contained"
            onPress={handleSubmit(handleCadastro)}
            disabled={loading}
            loading={loading}
            style={styles.botaoPaper}
            contentStyle={styles.contentBotao}
            labelStyle={styles.textoBotaoPaper}
          >
            Cadastrar e Configurar Botão
          </Button>
        </View>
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
    fontSize: 12,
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
    fontSize: 16,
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
  infoContainer: {
    flexDirection: 'row',
    backgroundColor: '#e0f2fe',
    padding: 16,
    borderRadius: 8,
    borderLeftWidth: 4,
    borderLeftColor: '#0369a1',
    marginBottom: 15,
    alignItems: 'center',
  },
  infoIcon: {
    marginRight: 12,
  },
  infoText: {
    flex: 1,
    fontSize: 13,
    color: '#334155',
    lineHeight: 20,
  },
});