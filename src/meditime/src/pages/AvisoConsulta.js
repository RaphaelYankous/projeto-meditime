import React from 'react';
import { View, Text, StyleSheet, ScrollView, Image } from 'react-native';
import { Button, Provider as PaperProvider } from 'react-native-paper';

export default function AvisoConsulta() {
  return (
    <PaperProvider>
      <ScrollView style={estilos.container} contentContainerStyle={{ paddingBottom: 40 }}>

        {/* Cabeçalho de Boas-vindas */}
        <View style={estilos.header}>
          <Text style={estilos.ola}>Olá, João</Text>
          <Text style={estilos.subtitulo}>Lembrete importante para sua saúde.</Text>
        </View>

        {/* Card Principal - Consulta Agendada */}
        <View style={estilos.cardPrincipal}>
          <View style={estilos.tagProxima}>
            <Text style={estilos.tagTexto}>📅 CONSULTA AGENDADA</Text>
          </View>

          <Text style={estilos.dataConsulta}>11 de Maio</Text>
          <Text style={estilos.horarioGrande}>14:30</Text>
          <Text style={estilos.nomeMedico}>
            Dr. Carlos Silva <Text style={{ color: '#A0A0A0', fontWeight: '400' }}>Cardiologista</Text>
          </Text>

          <View style={estilos.iconeConsulta}>
            <Text style={estilos.iconeTexto}>🏥</Text>
          </View>

          <Text style={estilos.lembreteTexto}>
            Sua consulta está agendada para daqui 2 dias.
          </Text>

          <Button
            mode="contained"
            icon="check-circle-outline"
            onPress={() => console.log('Aviso visualizado')}
            style={estilos.botaoConfirmar}
            contentStyle={estilos.botaoConfirmarConteudo}
            labelStyle={estilos.botaoLabel}
          >
            Ok, Anotado!
          </Button>
        </View>

        {/* Seção de Informações Adicionais */}
        <View style={estilos.containerInfo}>
          <View style={estilos.infoItem}>
            <Text style={estilos.infoIcon}>🏥</Text>
            <Text style={estilos.infoTexto}>Hospital Santa Maria</Text>
          </View>
          <View style={estilos.infoItem}>
            <Text style={estilos.infoIcon}>📍</Text>
            <Text style={estilos.infoTexto}>Rua das Flores, 123</Text>
          </View>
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
  dataConsulta: {
    fontSize: 18,
    color: '#666',
    marginBottom: 5,
  },
  horarioGrande: {
    fontSize: 56,
    fontWeight: 'bold',
    color: '#191C1E',
  },
  nomeMedico: {
    fontSize: 20,
    fontWeight: '600',
    color: '#41484D',
    marginBottom: 30,
    textAlign: 'center',
  },
  botaoConfirmar: {
    backgroundColor: "#00C0EA",
    borderRadius: 30,
    width: '100%',
    marginTop: 20,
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
  containerInfo: {
    marginHorizontal: 25,
    marginTop: 30,
    gap: 15,
  },
  infoItem: {
    backgroundColor: '#FFFFFF',
    borderRadius: 15,
    padding: 18,
    flexDirection: 'row',
    alignItems: 'center',
    elevation: 2,
    shadowColor: '#191C1E',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
  },
  infoIcon: {
    fontSize: 28,
    marginRight: 15,
  },
  infoTexto: {
    fontSize: 16,
    color: '#41484D',
    fontWeight: '500',
    flex: 1,
  },
});