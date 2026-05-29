import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  Switch,
  Alert,
  Modal,
  TextInput,
  Platform,
} from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { Button } from 'react-native-paper';
import { useUser } from '../contexts/UserContext';
import { CommonActions } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import API from '../services/webapi.services';
import { BASE_URL } from '../services/urls';

export default function ConfigPanico({ navigation, route }) {
  const [ligarSamu, setLigarSamu] = useState(true);
  const [ligarFamilia, setLigarFamilia] = useState(true);
  const [smsAtivo, setSmsAtivo] = useState(true);
  const [contatos, setContatos] = useState([]);
  const [modalVisible, setModalVisible] = useState(false);
  const [nomeContato, setNomeContato] = useState('');
  const [telefoneContato, setTelefoneContato] = useState('');
  const [contatoEditandoIndex, setContatoEditandoIndex] = useState(null);
  const { contexto, idosoId } = route.params || {};
  const { user, setUser, setSigned } = useUser();

  useEffect(() => {
    if (user && user.perfil) {
      const perfilUsuario = String(user.perfil).toLowerCase().trim();

      if (perfilUsuario === 'cuidador') {
        navigation.dispatch(
          CommonActions.reset({ index: 0, routes: [{ name: 'HomePageCuidador' }] })
        );
        return;
      // } else if (perfilUsuario === 'familiar') {
      //   navigation.dispatch(
      //     CommonActions.reset({ index: 0, routes: [{ name: 'HomePageFamiliar' }] })
      //   );
      //   return;
      } else if (perfilUsuario === 'idoso') {
        if (
          contexto !== 'editarPerfil' &&
          contexto !== 'cadastroFamiliar' &&
          user.botaoPanico === true
        ) {
          navigation.dispatch(
            CommonActions.reset({ index: 0, routes: [{ name: 'HomePageIdoso' }] })
          );
          return;
        }
      }

      if (!idosoId && user.contatos) {
        setContatos(user.contatos);
      }
      if (!idosoId && user.configPanico) {
        setLigarSamu(user.configPanico.ligarSamu ?? true);
        setLigarFamilia(user.configPanico.ligarFamilia ?? true);
        setSmsAtivo(user.configPanico.smsAtivo ?? true);
      }
    }
  }, [user, navigation, contexto, idosoId]);

  const abrirModalAdicionar = () => {
    setNomeContato('');
    setTelefoneContato('');
    setContatoEditandoIndex(null);
    setModalVisible(true);
  };

  const abrirModalEditar = (contato, index) => {
    setNomeContato(contato.nome);
    setTelefoneContato(contato.telefone);
    setContatoEditandoIndex(index);
    setModalVisible(true);
  };

  const handleSalvarContato = () => {
    if (!nomeContato.trim() || !telefoneContato.trim()) {
      Alert.alert('Atenção', 'Preencha o nome e o telefone do contato.');
      return;
    }
    if (contatoEditandoIndex !== null) {
      const novosContatos = [...contatos];
      novosContatos[contatoEditandoIndex] = {
        ...novosContatos[contatoEditandoIndex],
        nome: nomeContato,
        telefone: telefoneContato,
      };
      setContatos(novosContatos);
    } else {
      const novoContato = {
        id: Date.now().toString(),
        nome: nomeContato,
        telefone: telefoneContato,
      };
      setContatos([...contatos, novoContato]);
    }
    setModalVisible(false);
  };

  const handleRemoverContato = (indexParaRemover) => {
    const apagarDaLista = () => {

      const listaAtualizada = contatos.filter((_, i) => i !== indexParaRemover);

      setContatos(listaAtualizada);

      console.log('Contato removido. Nova lista:', listaAtualizada);
    };

    if (Platform.OS === 'web') {
      const confirmar = window.confirm(
        'Tem certeza que deseja remover este contato de emergência?'
      );
      if (confirmar) {
        apagarDaLista();
      }
    } else {
      Alert.alert('Remover Contato', 'Tem certeza que deseja remover este contato de emergência?', [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Remover',
          style: 'destructive',
          onPress: () => apagarDaLista(),
        },
      ]);
    }
  };

  const handleConcluir = async () => {
    let sucesso = false;
    try {
      const targetUserId = idosoId || user?.id;

      if (!targetUserId) {
        Alert.alert('Erro', 'Não foi possível identificar o usuário.');
        return;
      }
      const dadosAtualizados = {
        botaoPanico: true,
        contatos: contatos,
        configPanico: {
          ligarSamu: ligarSamu,
          ligarFamilia: ligarFamilia,
          smsAtivo: smsAtivo,
        },
      };

      await API.patch(`${BASE_URL}/users/${targetUserId}`, dadosAtualizados);

      if (!idosoId) {
        setUser({ ...user, ...dadosAtualizados });
      }
      sucesso = true;
    } catch (error) {
      console.error('ERRO REAL DA API:', error);
      Alert.alert('Erro', 'Não foi possível conectar ao banco de dados.');
      return;
    }

    if (sucesso) {
      if (contexto === 'onboard') {
        Alert.alert('Sucesso!', 'Configurações do botão de pânico salvas.');
        navigation.dispatch(CommonActions.reset({ index: 0, routes: [{ name: 'HomePageIdoso' }] }));
      } else if (contexto === 'cadastroFamiliar') {
        Alert.alert('Sucesso!', 'Botão de pânico do idoso cadastrado com sucesso.');
        navigation.dispatch(
          CommonActions.reset({
            index: 0,
            routes: [{ name: 'RedeDeApoio', state: { routes: [{ name: 'RedeDeApoioIndex' }] } }],
          })
        );
      } else {
        Alert.alert('Sucesso!', 'Configurações do botão de pânico atualizadas.');
        try {
          const perfilUsuario = String(user?.perfil).toLowerCase().trim();
          if (perfilUsuario === 'cuidador') {
            navigation.navigate('HomePageCuidador');
          } else if (perfilUsuario === 'familiar') {
            navigation.navigate('HomePageFamiliar');
          } else {
            navigation.navigate('HomePageIdoso');
          }
        } catch (navError) {
          navigation.goBack();
        }
      }
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.mainContent} showsVerticalScrollIndicator={false}>
        <View style={styles.introSection}>
          <Text style={styles.introTitle}>Segurança em{'\n'}Primeiro Lugar</Text>
          <Text style={styles.introText}>
            Configure o seu Botão de Pânico. Em caso de emergência, um toque rápido pode salvar sua
            vida ou alertar quem você ama.
          </Text>
        </View>

        <View style={styles.explanationCard}>
          <View style={styles.explanationIconWrapper}>
            <MaterialIcons name="health-and-safety" size={40} color="#ef4444" />
          </View>
          <View style={styles.explanationTextContainer}>
            <Text style={styles.explanationTitle}>Como funciona?</Text>
            <Text style={styles.explanationText}>
              Ao pressionar o botão por 2 segundos na sua tela inicial, o sistema executará as ações
              que você definir abaixo. Você pode selecionar mais de uma.
            </Text>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Ações Automáticas</Text>

          <View style={styles.actionGrid}>
            <TouchableOpacity
              style={[
                styles.actionCard,
                ligarSamu ? styles.actionCardActive : styles.actionCardInactive,
              ]}
              onPress={() => setLigarSamu(!ligarSamu)}
              activeOpacity={0.8}
            >
              <View style={styles.actionCardHeader}>
                <MaterialIcons
                  name="emergency"
                  size={48}
                  color={ligarSamu ? '#2e9cdc' : '#94a3b8'}
                />
                {ligarSamu && (
                  <View style={styles.checkIconWrapper}>
                    <MaterialIcons name="check" size={16} color="white" />
                  </View>
                )}
              </View>
              <Text style={styles.actionCardTitle}>Ligar para Emergência</Text>
              <Text style={styles.actionCardSubtitle}>Discar automaticamente 192/193</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[
                styles.actionCard,
                ligarFamilia ? styles.actionCardActive : styles.actionCardInactive,
              ]}
              onPress={() => setLigarFamilia(!ligarFamilia)}
              activeOpacity={0.8}
            >
              <View style={styles.actionCardHeader}>
                <MaterialIcons
                  name="group"
                  size={48}
                  color={ligarFamilia ? '#2e9cdc' : '#94a3b8'}
                />
                {ligarFamilia && (
                  <View style={styles.checkIconWrapper}>
                    <MaterialIcons name="check" size={16} color="white" />
                  </View>
                )}
              </View>
              <Text style={styles.actionCardTitle}>Contatos de Confiança</Text>
              <Text style={styles.actionCardSubtitle}>Notificar familiares salvos abaixo</Text>
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.smsCard}>
          <View style={styles.smsLeft}>
            <MaterialIcons name="location-on" size={36} color="#2e9cdc" />
            <View>
              <Text style={styles.smsTitle}>Alerta por SMS/App</Text>
              <Text style={styles.smsSubtitle}>Envia sua localização GPS</Text>
            </View>
          </View>
          <Switch
            value={smsAtivo}
            onValueChange={setSmsAtivo}
            trackColor={{ false: '#cbd5e1', true: '#86efac' }}
            thumbColor={smsAtivo ? '#22c55e' : '#f1f5f9'}
          />
        </View>

        {smsAtivo && (
          <View style={styles.previewContainer}>
            <Text style={styles.previewLabel}>Pré-visualização da Mensagem:</Text>
            <View style={styles.messageBubble}>
              <Text style={styles.previewText}>
                "🚨 <Text style={{ fontWeight: 'bold' }}>ALERTA:</Text>{' '}
                {user?.nome || 'O(a) usuário(a)'} acionou o botão de emergência. Localização atual:
                https://maps.app.goo.gl/exemplo. Por favor, tente contato imediatamente."
              </Text>
            </View>
          </View>
        )}

        <View style={styles.contactsSection}>
          <View style={styles.contactsHeader}>
            <Text style={styles.sectionTitle}>Contatos de Emergência</Text>
            <TouchableOpacity style={styles.addBtn} onPress={abrirModalAdicionar}>
              <MaterialIcons name="add" size={24} color="#2e9cdc" />
              <Text style={styles.addBtnText}>Adicionar</Text>
            </TouchableOpacity>
          </View>

          {contatos.length === 0 && (
            <Text style={styles.emptyContactsText}>
              Nenhum contato adicionado. Adicione familiares ou amigos para serem notificados.
            </Text>
          )}

          {contatos.map((contato, index) => (
            <View key={contato.id || index} style={styles.contactCard}>
              <View style={styles.contactInfo}>
                <View style={[styles.avatar, { backgroundColor: '#dbeafe' }]}>
                  <Text style={[styles.avatarText, { color: '#0284c7' }]}>
                    {contato.nome ? contato.nome.charAt(0).toUpperCase() : '?'}
                  </Text>
                </View>
                <View>
                  <Text style={styles.contactName}>{contato.nome}</Text>
                  <Text style={styles.contactPhone}>{contato.telefone}</Text>
                </View>
              </View>
              <View style={styles.contactActions}>
                <TouchableOpacity
                  style={styles.actionIconButton}
                  onPress={() => abrirModalEditar(contato, index)}
                >
                  <MaterialIcons name="edit" size={24} color="#64748b" />
                </TouchableOpacity>
                <TouchableOpacity
                  style={styles.actionIconButton}
                  onPress={() => handleRemoverContato(index)}
                >
                  <MaterialIcons name="delete" size={24} color="#ef4444" />
                </TouchableOpacity>
              </View>
            </View>
          ))}
        </View>

        <View style={styles.footer}>
          <TouchableOpacity style={styles.confirmBtn} onPress={handleConcluir} activeOpacity={0.8}>
            <Text style={styles.confirmBtnText}>Concluir Configuração</Text>
            <MaterialIcons name="check-circle" size={32} color="white" />
          </TouchableOpacity>
        </View>

        {contexto === 'onboard' && (
          <Button
            mode="contained"
            style={{ marginTop: 16 }}
            onPress={() => {
              setUser('');
              setSigned(false);
              const token = AsyncStorage.getItem('@TOKEN_KEY').then();
              if (token) {
                AsyncStorage.removeItem('@TOKEN_KEY').then();
              }
            }}
          >
            Sair
          </Button>
        )}
      </ScrollView>

      <Modal
        animationType="fade"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>
              {contatoEditandoIndex !== null ? 'Editar Contato' : 'Novo Contato'}
            </Text>

            <TextInput
              style={styles.input}
              placeholder="Nome do contato (ex: Filho)"
              value={nomeContato}
              onChangeText={setNomeContato}
              placeholderTextColor="#94a3b8"
            />

            <TextInput
              style={styles.input}
              placeholder="Telefone (ex: 31 99999-9999)"
              value={telefoneContato}
              onChangeText={setTelefoneContato}
              keyboardType="phone-pad"
              placeholderTextColor="#94a3b8"
            />

            <View style={styles.modalButtons}>
              <TouchableOpacity
                style={styles.modalCancelBtn}
                onPress={() => setModalVisible(false)}
              >
                <Text style={styles.modalCancelText}>Cancelar</Text>
              </TouchableOpacity>

              <TouchableOpacity style={styles.modalSaveBtn} onPress={handleSalvarContato}>
                <Text style={styles.modalSaveText}>Salvar</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f6f7f8' },
  mainContent: { padding: 24, paddingBottom: 60 },
  introSection: { alignItems: 'center', marginBottom: 32 },
  introTitle: {
    fontSize: 32,
    fontWeight: '900',
    color: '#0f172a',
    textAlign: 'center',
    marginBottom: 12,
    lineHeight: 36,
  },
  introText: { fontSize: 16, color: '#475569', textAlign: 'center', lineHeight: 24 },
  explanationCard: {
    flexDirection: 'row',
    backgroundColor: '#ffffff',
    padding: 24,
    borderRadius: 24,
    borderLeftWidth: 8,
    borderLeftColor: '#ef4444',
    gap: 16,
    elevation: 3,
    marginBottom: 32,
  },
  explanationIconWrapper: { backgroundColor: '#fee2e2', padding: 12, borderRadius: 16, height: 64 },
  explanationTextContainer: { flex: 1 },
  explanationTitle: { fontSize: 22, fontWeight: 'bold', color: '#0f172a', marginBottom: 4 },
  explanationText: { fontSize: 15, color: '#475569', lineHeight: 22 },
  section: { gap: 16, marginBottom: 32 },
  sectionTitle: { fontSize: 22, fontWeight: 'bold', color: '#0f172a' },
  actionGrid: { gap: 16 },
  actionCard: {
    backgroundColor: '#ffffff',
    padding: 20,
    borderRadius: 24,
    borderWidth: 4,
    minHeight: 140,
    justifyContent: 'space-between',
  },
  actionCardActive: { borderColor: '#2e9cdc', elevation: 4 },
  actionCardInactive: { borderColor: 'transparent', elevation: 1 },
  actionCardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  checkIconWrapper: { backgroundColor: '#2e9cdc', padding: 4, borderRadius: 12 },
  actionCardTitle: { fontSize: 18, fontWeight: 'bold', color: '#0f172a', marginBottom: 4 },
  actionCardSubtitle: { fontSize: 14, color: '#475569' },
  smsCard: {
    flexDirection: 'row',
    backgroundColor: '#ebeef4',
    padding: 20,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 24,
  },
  smsLeft: { flexDirection: 'row', alignItems: 'center', gap: 16, flex: 1 },
  smsTitle: { fontSize: 18, fontWeight: 'bold', color: '#0f172a' },
  smsSubtitle: { fontSize: 14, color: '#475569' },

  previewContainer: { marginBottom: 32, paddingHorizontal: 8 },
  previewLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#64748b',
    marginBottom: 8,
    marginLeft: 8,
  },
  messageBubble: {
    backgroundColor: '#e2e8f0',
    padding: 16,
    borderRadius: 20,
    borderTopLeftRadius: 4,
  },
  previewText: { fontSize: 15, color: '#334155', fontStyle: 'italic', lineHeight: 22 },

  contactsSection: { gap: 16, marginBottom: 40 },
  contactsHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center', 
    marginBottom: 8,
    flexWrap: 'wrap',
    gap: 10,
  },
  addBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: '#d0eaff',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 12,
  },
  addBtnText: { color: '#2e9cdc', fontWeight: 'bold', fontSize: 16 },
  emptyContactsText: { color: '#64748b', fontStyle: 'italic', textAlign: 'center', marginTop: 10 },
  contactCard: {
    flexDirection: 'row',
    backgroundColor: '#ffffff',
    padding: 20,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'space-between',
    elevation: 2,
  },
  contactInfo: { flexDirection: 'row', alignItems: 'center', gap: 16 },
  avatar: {
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: { fontSize: 20, fontWeight: 'bold' },
  contactName: { fontSize: 18, fontWeight: 'bold', color: '#0f172a' },
  contactPhone: { fontSize: 14, color: '#475569' },
  contactActions: { flexDirection: 'row', gap: 8 },
  actionIconButton: { padding: 8 },

  footer: { gap: 24 },
  confirmBtn: {
    flexDirection: 'row',
    backgroundColor: '#22c55e',
    paddingVertical: 24,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
    elevation: 6,
  },
  confirmBtnText: { color: 'white', fontSize: 22, fontWeight: '900' },

  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    padding: 24,
  },
  modalContent: { backgroundColor: '#ffffff', borderRadius: 24, padding: 24, elevation: 5 },
  modalTitle: { fontSize: 20, fontWeight: 'bold', color: '#0f172a', marginBottom: 20 },
  input: {
    backgroundColor: '#f1f5f9',
    borderRadius: 12,
    padding: 16,
    fontSize: 16,
    color: '#334155',
    marginBottom: 16,
  },
  modalButtons: { flexDirection: 'row', justifyContent: 'flex-end', gap: 12, marginTop: 8 },
  modalCancelBtn: { paddingVertical: 12, paddingHorizontal: 16, borderRadius: 12 },
  modalCancelText: { color: '#64748b', fontWeight: 'bold', fontSize: 16 },
  modalSaveBtn: {
    backgroundColor: '#2e9cdc',
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 12,
  },
  modalSaveText: { color: '#ffffff', fontWeight: 'bold', fontSize: 16 },
});
