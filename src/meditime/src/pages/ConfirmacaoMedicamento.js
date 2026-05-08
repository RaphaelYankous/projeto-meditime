import React from 'react';
import { View, Text, StyleSheet, ScrollView, Image } from 'react-native';
import { Button, Provider as PaperProvider, Avatar } from 'react-native-paper';

export default function ConfirmacaoMedicamento() {
  return (
    <PaperProvider>
      <ScrollView style={estilos.container} contentContainerStyle={{ paddingBottom: 40 }}>
        
        {/* Cabeçalho de Boas-vindas */}
        <View style={estilos.header}>
          <Text style={estilos.ola}>Olá, João</Text>
          <Text style={estilos.subtitulo}>Hoje é uma bela manhã para cuidar de você.</Text>
        </View>

        {/* Card Principal - Próxima Dose */}
        <View style={estilos.cardPrincipal}>
          <View style={estilos.tagProxima}>
            <Text style={estilos.tagTexto}>💊 PRÓXIMA DOSE</Text>
          </View>
          
          <Text style={estilos.horarioGrande}>09:30</Text>
          <Text style={estilos.nomeMedicamento}>
            Paracetamol <Text style={{ color: '#A0A0A0', fontWeight: '400' }}>500mg</Text>
          </Text>

          <Image
            source={require('../../assets/paracetamol.jpeg')}
            style={estilos.imagemRemedio}
            resizeMode="contain"
          />

          <Button 
            mode="contained" 
            icon="check-circle-outline"
            onPress={() => console.log('Dose confirmada')}
            style={estilos.botaoConfirmar}
            contentStyle={estilos.botaoConfirmarConteudo}
            labelStyle={estilos.botaoLabel}
          >
            Confirmar Dose Agora
          </Button>
        </View>

        {/* Seção de Progresso Diário */}
        <View style={estilos.containerProgresso}>
          <View style={estilos.circuloExterno}>
             <View style={estilos.circuloInterno}>
                <Text style={estilos.textoProgressoNum}>1/4</Text>
                <Text style={estilos.textoProgressoSub}>TOMADOS</Text>
             </View>
          </View>
          <Text style={estilos.tituloProgresso}>Progresso Diário</Text>
        </View>

      </ScrollView>
    </PaperProvider>
  );
}

const estilos = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FDFF', 
  },
  header: {
    paddingHorizontal: 25,
    paddingTop: 50,
    marginBottom: 30,
  },
  ola: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#191C1E', 
  },
  subtitulo: {
    fontSize: 16,
    color: '#41484D',
    marginTop: 5,
  },
  cardPrincipal: {
    backgroundColor: '#F0F1F3',
    marginHorizontal: 25,
    borderRadius: 30,
    padding: 25,
    alignItems: 'center',
    elevation: 4, 
    shadowColor: '#191C1E', 
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
  },
  tagProxima: {
    backgroundColor: '#DEE3E6',
    paddingVertical: 6,
    paddingHorizontal: 15,
    borderRadius: 15,
    marginBottom: 15,
  },
  tagTexto: {
    color: '#00C0EA',
    fontWeight: '700',
    fontSize: 12,
  },
  horarioGrande: {
    fontSize: 56,
    fontWeight: 'bold',
    color: '#191C1E',
  },
  nomeMedicamento: {
    fontSize: 20,
    fontWeight: '600',
    color: '#41484D',
    marginBottom: 30,
  },
  botaoConfirmar: {
    backgroundColor: "#00C0EA", 
    borderRadius: 30,
    width: '100%',
  },
  botaoConfirmarConteudo: {
    height: 60,
    flexDirection: 'row-reverse',
  },
  botaoLabel: {
    fontSize: 16,
    fontWeight: 'bold',
    textTransform: 'none',
  },
  imagemRemedio: {
    width: '100%',
    maxWidth: 220,
    height: 140,
    borderRadius: 20,
    marginBottom: 25,
    backgroundColor: '#F0F1F3',
    alignSelf: 'center',
  },
  containerProgresso: {
    alignItems: 'center',
    marginTop: 40,
  },
  circuloExterno: {
    width: 140,
    height: 140,
    borderRadius: 70,
    borderWidth: 8,
    borderColor: '#DEE3E6', 
    borderLeftColor: '#00C0EA',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 15,
  },
  circuloInterno: {
    alignItems: 'center',
  },
  textoProgressoNum: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#191C1E',
  },
  textoProgressoSub: {
    fontSize: 10,
    color: '#41484D',
    fontWeight: '700',
  },
  tituloProgresso: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#191C1E',
  },
});
