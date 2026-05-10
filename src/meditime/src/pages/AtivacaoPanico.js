import React, { useState, useEffect } from 'react';
import { 
  View, Text, TouchableOpacity, Image, StyleSheet, 
  SafeAreaView, ScrollView, Platform, StatusBar, Linking, Alert 
} from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { Provider as PaperProvider } from 'react-native-paper'; // Importação padrão do projeto

export default function AtivacaoPanico({ navigation }) {
  const [tempoRestante, setTempoRestante] = useState(5);

  useEffect(() => {
    if (tempoRestante > 0) {
      const timer = setTimeout(() => setTempoRestante(tempoRestante - 1), 1000);
      return () => clearTimeout(timer);
    } else {
      console.log('Alerta definitivo disparado!');
    }
  }, [tempoRestante]);

  const handleCancelar = () => {
    Alert.alert("Alerta Cancelado", "O pedido de socorro foi cancelado com sucesso.");
    navigation.goBack();
  };

  const handleLigarEmergencia = () => {
    Linking.openURL('tel:192');
  };

  return (
    <PaperProvider>
      <SafeAreaView style={estilos.container}>
        <StatusBar barStyle="dark-content" backgroundColor="#fee2e2" />
        
        <ScrollView contentContainerStyle={estilos.containerConteudo} showsVerticalScrollIndicator={false}>
          
          <View style={estilos.containerCabecalho}>
            <View style={estilos.badgeAlerta}>
              <MaterialIcons name="emergency" size={20} color="white" />
              <Text style={estilos.textoBadge}>ALERTA ENVIADO</Text>
            </View>
            <Text style={estilos.tituloPrincipal}>Socorro Solicitado</Text>
          </View>

          <View style={estilos.cartaoCancelamento}>
            <Text style={estilos.textoCartao}>
              Toque abaixo se isto foi um erro.{'\n'}O alerta será cancelado em:
            </Text>
            
            <View style={estilos.containerCronometro}>
              <View style={[estilos.circuloCronometro, tempoRestante === 0 && { borderColor: '#ef4444' }]}>
                <Text style={estilos.textoCronometro}>{tempoRestante}</Text>
              </View>
            </View>

            <TouchableOpacity style={estilos.botaoCancelar} onPress={handleCancelar} activeOpacity={0.8}>
              <Text style={estilos.textoBotaoCancelar}>CANCELAR AGORA</Text>
            </TouchableOpacity>
          </View>

          <TouchableOpacity 
            style={estilos.botaoLigarEmergencia} 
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
                source={{ uri: 'https://images.unsplash.com/photo-1524661135-423995f22d0b?w=800' }} 
                style={estilos.imagemMapa} 
              />
              <View style={estilos.sobreposicaoEndereco}>
                <Text style={estilos.textoEndereco}>Rua das Azaleias, 452 - Bela Vista</Text>
              </View>
            </View>
          </View>

          <View style={estilos.secaoContatos}>
            <Text style={estilos.tituloSecao}>Contatos Notificados</Text>
            
            <View style={estilos.itemContato}>
              <View style={estilos.contatoEsquerda}>
                <View style={estilos.avatar}>
                  <MaterialIcons name="person" size={32} color="#33A1DD" />
                </View>
                <View>
                  <Text style={estilos.nomeContato}>Maria Filha</Text>
                  <Text style={estilos.statusContato}>Mensagem enviada há 1 min</Text>
                </View>
              </View>
              <MaterialIcons name="check-circle" size={32} color="#22c55e" />
            </View>

            <View style={estilos.itemContato}>
              <View style={estilos.contatoEsquerda}>
                <View style={estilos.avatar}>
                  <MaterialIcons name="medical-services" size={32} color="#33A1DD" />
                </View>
                <View>
                  <Text style={estilos.nomeContato}>João Médico</Text>
                  <Text style={estilos.statusContato}>Notificação recebida</Text>
                </View>
              </View>
              <MaterialIcons name="check-circle" size={32} color="#22c55e" />
            </View>
          </View>

          <View style={estilos.rodapeInformativo}>
            <Text style={estilos.textoRodape}>
              Mantenha a calma e permaneça no local.{'\n'}A ajuda está a caminho.
            </Text>
          </View>

        </ScrollView>

        <View style={estilos.containerAcaoFlutuante}>
          <TouchableOpacity style={estilos.botaoChatOrientacao} activeOpacity={0.9}>
            <MaterialIcons name="chat-bubble" size={24} color="white" />
            <Text style={estilos.textoBotaoChat}>ABRIR CHAT DE ORIENTAÇÃO</Text>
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
  cartaoCancelamento: { 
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
    marginBottom: 20
  },
  circuloCronometro: { 
    width: 128, 
    height: 128, 
    borderRadius: 64, 
    borderWidth: 8, 
    borderColor: '#F0F5F9', 
    alignItems: 'center', 
    justifyContent: 'center' 
  },
  textoCronometro: { 
    fontSize: 56, 
    fontWeight: '900', 
    color: '#ef4444' 
  },
  botaoCancelar: { 
    width: '100%', 
    backgroundColor: '#F0F5F9', 
    paddingVertical: 24, 
    borderRadius: 20, 
    alignItems: 'center' 
  },
  textoBotaoCancelar: { 
    fontSize: 20, 
    fontWeight: 'bold', 
    color: '#000' 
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
    backgroundColor: '#F0F5F9', 
    alignItems: 'center', 
    justifyContent: 'center',
    marginRight: 15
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
  botaoChatOrientacao: { 
    width: '100%', 
    flexDirection: 'row', 
    backgroundColor: '#000', 
    paddingVertical: 20, 
    borderRadius: 32, 
    alignItems: 'center', 
    justifyContent: 'center', 
    elevation: 10 
  },
  textoBotaoChat: { 
    color: 'white', 
    fontSize: 16, 
    fontWeight: 'bold', 
    marginLeft: 12 
  }
});
