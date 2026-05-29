import React, { useState, useEffect, useCallback, useRef } from 'react';
import { 
  View, Text, TouchableOpacity, Image, StyleSheet, 
  ScrollView, Platform, StatusBar, Linking, Alert 
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons } from '@expo/vector-icons';
import { Provider as PaperProvider } from 'react-native-paper';
import { useFocusEffect } from '@react-navigation/native';
import { useUser } from '../contexts/UserContext';
import * as SMS from 'expo-sms';

export default function AtivacaoPanico({ navigation }) {
  const [tempoRestante, setTempoRestante] = useState(5);
  const { user } = useUser();
  const smsEnviado = useRef(false); 
  const enderecoUsuario = user?.endereco 
    ? `${user.endereco}${user.bairro ? ` - ${user.bairro}` : ''}`
    : 'Endereço não cadastrado';

  useFocusEffect(
    useCallback(() => {
      setTempoRestante(5);
      smsEnviado.current = false;
    }, [])
  );

  const enviarSMS = useCallback(async () => {
    if (!user?.contatos || user.contatos.length === 0) {
      return;
    }

    const numeros = user.contatos.map(c => c.telefone.replace(/[^0-9+]/g, '')); 
    const nome = user?.nome || 'O(a) usuário(a)';
    const mensagem = `🚨 ALERTA DE EMERGÊNCIA: ${nome} acionou o botão de pânico e precisa de ajuda! Localização: ${enderecoUsuario}. Por favor, tente contato imediatamente!`;

    try {
      const disponivel = await SMS.isAvailableAsync();
      
      if (disponivel) {
        await SMS.sendSMSAsync(numeros, mensagem);
      } else {
        Alert.alert('Aviso', 'Este dispositivo não suporta o envio de SMS nativo.');
      }
    } catch (error) {
      console.error('Erro ao abrir o app de mensagens:', error);
      Alert.alert('Erro', 'Não foi possível abrir o aplicativo de mensagens.');
    }
  }, [user, enderecoUsuario]);

  useEffect(() => {
    if (tempoRestante > 0) {
      const timer = setTimeout(() => setTempoRestante(prev => prev - 1), 1000);
      return () => clearTimeout(timer);
    } 

    else if (tempoRestante === 0 && !smsEnviado.current) {
      console.log('Alerta definitivo disparado!');
      smsEnviado.current = true;
      enviarSMS(); 
    }
  }, [tempoRestante, enviarSMS]);

  const handleLigarEmergencia = () => {
    Linking.openURL('tel:192');
  };

  return (
    <PaperProvider>
      <SafeAreaView style={[estilos.container, tempoRestante === 0 && { backgroundColor: '#dcfce7' }]}>
        <StatusBar 
          barStyle="dark-content" 
          backgroundColor={tempoRestante === 0 ? '#dcfce7' : '#fee2e2'} 
        />
        
        <ScrollView contentContainerStyle={estilos.containerConteudo} showsVerticalScrollIndicator={false}>
          
          <View style={estilos.containerCabecalho}>
            <View style={[estilos.badgeAlerta, tempoRestante === 0 && { backgroundColor: '#22c55e' }]}>
              <MaterialIcons name={tempoRestante === 0 ? "check-circle" : "emergency"} size={20} color="white" />
              <Text style={estilos.textoBadge}>ALERTA ENVIADO</Text>
            </View>
            <Text style={estilos.tituloPrincipal}>Socorro Solicitado</Text>
          </View>

          <View style={[estilos.cartaoCronometro, tempoRestante === 0 && { borderColor: '#22c55e' }]}>
            <Text style={estilos.textoCartao}>
              {tempoRestante > 0 
                ? 'O alerta será enviado aos seus contatos em:' 
                : 'Os seus contatos foram notificados!'}
            </Text>
            
            <View style={estilos.containerCronometro}>
              <View style={[estilos.circuloCronometro, tempoRestante === 0 && { borderColor: '#22c55e' }]}>
                {tempoRestante > 0 ? (
                  <Text style={estilos.textoCronometro}>{tempoRestante}</Text>
                ) : (
                  <MaterialIcons name="check" size={64} color="#22c55e" />
                )}
              </View>
            </View>
          </View>

          <TouchableOpacity 
            style={[estilos.botaoLigarEmergencia, tempoRestante === 0 && { backgroundColor: '#22c55e', borderColor: '#16a34a' }]} 
            onPress={handleLigarEmergencia}
            activeOpacity={0.9}
          >
            <MaterialIcons name="call" size={72} color="white" />
            <View style={estilos.containerTextoLigar}>
              <Text style={estilos.subtituloLigar}>LIGAR PARA EMERGÊNCIA</Text>
              <Text style={estilos.tituloLigar}>(192)</Text>
            </View>
          </TouchableOpacity>

          <View style={estilos.cartaoMapa}>
            <View style={estilos.cabecalhoMapa}>
              <View style={estilos.cabecalhoMapaEsquerda}>
                <MaterialIcons name="location-on" size={24} color="#33A1DD" />
                <Text style={estilos.tituloMapa}>Sua Localização</Text>
              </View>
              <View style={estilos.indicadorAoVivo}>
                <View style={estilos.pontoAoVivo} />
                <Text style={estilos.textoAoVivo}>EM TEMPO REAL</Text>
              </View>
            </View>
            
            <View style={estilos.containerImagemMapa}>
              <Image 
                source={{ uri: 'https://images.unsplash.com/vector-1738926577749-2a1bf7a398f8?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8bWFwYXxlbnwwfHwwfHx8MA%3D%3D' }} 
                style={estilos.imagemMapa} 
              />
              <View style={estilos.sobreposicaoEndereco}>
                <Text style={estilos.textoEndereco}>{enderecoUsuario}</Text>
              </View>
            </View>
          </View>

          <View style={estilos.secaoContatos}>
            <Text style={[estilos.tituloSecao, tempoRestante === 0 && { color: '#166534' }]}>
              Contatos Notificados
            </Text>
            
            {user?.contatos && user.contatos.length > 0 ? (
              user.contatos.map((contato, index) => (
                <View key={contato.id || index} style={estilos.itemContato}>
                  <View style={estilos.contatoEsquerda}>
                    <View style={estilos.avatar}>
                      <Text style={estilos.textoAvatar}>
                        {contato.nome ? contato.nome.charAt(0).toUpperCase() : '?'}
                      </Text>
                    </View>
                    <View>
                      <Text style={estilos.nomeContato}>{contato.nome}</Text>
                      <Text style={[estilos.statusContato, tempoRestante === 0 && { color: '#16a34a', fontWeight: '500' }]}>
                        {tempoRestante === 0 ? 'Notificação enviada!' : `Aguardando para notificar...`}
                      </Text>
                    </View>
                  </View>
                  {tempoRestante === 0 && (
                    <MaterialIcons name="check-circle" size={32} color="#22c55e" />
                  )}
                </View>
              ))
            ) : (
              <Text style={estilos.textoSemContatos}>
                Nenhum contato de emergência configurado.
              </Text>
            )}

          </View>

          <View style={estilos.rodapeInformativo}>
            <Text style={[estilos.textoRodape, tempoRestante === 0 && { color: 'rgba(21, 128, 61, 0.8)' }]}>
              Mantenha a calma e permaneça no local.{'\n'}A ajuda está a caminho.
            </Text>
          </View>

        </ScrollView>

        <View style={estilos.containerAcaoFlutuante}>
          <TouchableOpacity 
            style={estilos.botaoVoltar} 
            activeOpacity={0.9}
            onPress={() => navigation.navigate('HomePageIdoso')}
          >
            <MaterialIcons name="arrow-back" size={24} color="white" />
            <Text style={estilos.textoBotaoVoltar}>VOLTAR PARA O INÍCIO</Text>
          </TouchableOpacity>
        </View>

      </SafeAreaView>
    </PaperProvider>
  );
}

const estilos = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: '#fee2e2', 
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0,
  },
  containerConteudo: {
    padding: 24,
    paddingBottom: 120,
  },
  containerCabecalho: { 
    alignItems: 'center', 
    marginBottom: 20 
  },
  badgeAlerta: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    backgroundColor: '#ef4444', 
    paddingHorizontal: 24, 
    paddingVertical: 12, 
    borderRadius: 30, 
    elevation: 5,
    marginBottom: 10
  },
  textoBadge: { 
    color: 'white', 
    fontWeight: 'bold', 
    fontSize: 16, 
    marginLeft: 8 
  },
  tituloPrincipal: { 
    fontSize: 42, 
    fontWeight: '900', 
    color: '#7f1d1d', 
    textAlign: 'center', 
  },
  cartaoCronometro: { 
    backgroundColor: '#ffffff', 
    borderRadius: 40, 
    padding: 32, 
    alignItems: 'center', 
    borderWidth: 4, 
    borderColor: '#ef4444', 
    elevation: 10,
    marginBottom: 30
  },
  textoCartao: { 
    fontSize: 18, 
    color: '#555', 
    textAlign: 'center', 
    fontWeight: '500', 
    marginBottom: 20
  },
  containerCronometro: { 
    alignItems: 'center', 
    justifyContent: 'center', 
    width: 128, 
    height: 128,
  },
  circuloCronometro: { 
    width: 128, 
    height: 128, 
    borderRadius: 64, 
    borderWidth: 8, 
    borderColor: '#ef4444', 
    alignItems: 'center', 
    justifyContent: 'center' 
  },
  textoCronometro: { 
    fontSize: 56, 
    fontWeight: '900', 
    color: '#ef4444' 
  },
  botaoLigarEmergencia: { 
    backgroundColor: '#ef4444', 
    borderRadius: 40, 
    padding: 32, 
    alignItems: 'center', 
    borderWidth: 4, 
    borderColor: '#ffffff', 
    elevation: 15,
    marginBottom: 30
  },
  containerTextoLigar: { 
    alignItems: 'center',
    marginTop: 10
  },
  subtituloLigar: { 
    color: 'white', 
    fontSize: 22, 
    fontWeight: '900', 
  },
  tituloLigar: { 
    color: 'white', 
    fontSize: 40, 
    fontWeight: '900', 
  },
  cartaoMapa: { 
    backgroundColor: '#ffffff', 
    borderRadius: 40, 
    overflow: 'hidden', 
    borderWidth: 4, 
    borderColor: '#ffffff', 
    elevation: 8,
    marginBottom: 30
  },
  cabecalhoMapa: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    justifyContent: 'space-between', 
    padding: 20, 
    backgroundColor: '#ffffff' 
  },
  cabecalhoMapaEsquerda: { 
    flexDirection: 'row', 
    alignItems: 'center', 
  },
  tituloMapa: { 
    fontSize: 18, 
    fontWeight: 'bold', 
    color: '#000',
    marginLeft: 8
  },
  indicadorAoVivo: { 
    flexDirection: 'row', 
    alignItems: 'center', 
  },
  pontoAoVivo: { 
    width: 8, 
    height: 8, 
    borderRadius: 4, 
    backgroundColor: '#22c55e',
    marginRight: 6
  },
  textoAoVivo: { 
    color: '#22c55e', 
    fontWeight: 'bold', 
    fontSize: 12 
  },
  containerImagemMapa: { 
    height: 200, 
    width: '100%', 
    backgroundColor: '#F0F5F9' 
  },
  imagemMapa: { 
    width: '100%', 
    height: '100%', 
    opacity: 0.8 
  },
  sobreposicaoEndereco: { 
    position: 'absolute', 
    bottom: 16, 
    left: 16, 
    right: 16, 
    backgroundColor: 'rgba(255,255,255,0.95)', 
    padding: 16, 
    borderRadius: 16, 
  },
  textoEndereco: { 
    fontSize: 14, 
    fontWeight: 'bold', 
    color: '#555', 
    textAlign: 'center' 
  },
  secaoContatos: { 
    marginBottom: 30 
  },
  tituloSecao: { 
    fontSize: 24, 
    fontWeight: '900', 
    color: '#7f1d1d', 
    marginLeft: 8,
    marginBottom: 15
  },
  itemContato: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    justifyContent: 'space-between', 
    backgroundColor: 'rgba(255,255,255,0.8)', 
    padding: 20, 
    borderRadius: 24, 
    borderWidth: 2, 
    borderColor: '#ffffff',
    marginBottom: 10
  },
  contatoEsquerda: { 
    flexDirection: 'row', 
    alignItems: 'center', 
  },
  avatar: { 
    width: 56, 
    height: 56, 
    borderRadius: 28, 
    backgroundColor: '#dbeafe', 
    alignItems: 'center', 
    justifyContent: 'center',
    marginRight: 15
  },
  textoAvatar: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#0284c7'
  },
  nomeContato: { 
    fontSize: 20, 
    fontWeight: 'bold', 
    color: '#000' 
  },
  statusContato: { 
    fontSize: 14, 
    color: '#666', 
    marginTop: 2 
  },
  textoSemContatos: {
    textAlign: 'center',
    color: '#ef4444',
    fontSize: 16,
    fontStyle: 'italic',
    marginTop: 10
  },
  rodapeInformativo: { 
    paddingVertical: 24, 
    alignItems: 'center' 
  },
  textoRodape: { 
    fontSize: 18, 
    color: 'rgba(127, 29, 29, 0.7)', 
    fontWeight: '600', 
    textAlign: 'center', 
  },
  containerAcaoFlutuante: { 
    position: 'absolute', 
    bottom: 24, 
    left: 0, 
    right: 0, 
    alignItems: 'center', 
    paddingHorizontal: 24 
  },
  botaoVoltar: { 
    width: '100%', 
    flexDirection: 'row', 
    backgroundColor: '#475569',
    paddingVertical: 20, 
    borderRadius: 32, 
    alignItems: 'center', 
    justifyContent: 'center', 
    elevation: 10 
  },
  textoBotaoVoltar: { 
    color: 'white', 
    fontSize: 16, 
    fontWeight: 'bold', 
    marginLeft: 12 
  }
});