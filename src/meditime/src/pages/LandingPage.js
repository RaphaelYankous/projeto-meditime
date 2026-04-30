import React from 'react';
import { View, Text, StyleSheet, ScrollView, Image } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Button, Icon } from 'react-native-paper';

export default function LandingPage() {
  const navigation = useNavigation();

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.contentContainer}
    >
      <View style={styles.header}>
        <Text style={styles.brandText}>MediTime</Text>
      </View>

      <View style={styles.heroSection}>
        <Text style={styles.heroTitle}>
          Cuidar de quem você ama, com a precisão que eles precisam.
        </Text>
        <Text style={styles.heroSubtitle}>
          MediTime é seu guardião empático. Organizamos medicações, consultas e
          alertas para que você possa focar no que realmente importa: o afeto.
        </Text>

        <View style={styles.heroButtonsRow}>
          <Button
            mode="contained"
            buttonColor="#2e9cdc"
            textColor="#ffffff"
            style={styles.buttonPrimary}
            labelStyle={styles.buttonLabel}
            onPress={() => navigation.navigate('Login')}
          >
            Entrar
          </Button>
          <Button
            mode="outlined"
            textColor="#2e9cdc"
            style={styles.buttonSecondary}
            labelStyle={styles.buttonLabel}
            onPress={() => navigation.navigate('Cadastro')}
          >
            Criar Conta
          </Button>
        </View>
      </View>

      {/* TODO - alterar imagens geradas por IA */}
      <View style={styles.profilesSection}>
        <View style={styles.card}>
          <View style={styles.iconContainer}>
            <Icon source="account" size={40} color="#2e9cdc" />
          </View>
          <Text style={styles.cardTitle}>Visão do Idoso</Text>
          <Text style={styles.cardText}>
            Interface simplificada com botões grandes e alertas sonoros para
            máxima autonomia.
          </Text>
          <Image
            source={{
              uri: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDfLjUaLUQOVba3mpCOqFo83QRof1WnbzqoFTwHSzCbo3hQzsz8I9N7ZHvRgljsM1tjUzD8CQHWo4XZR5ZmSmVwnUQWfff8aWsrzOd3RBdwok6T-xFzDlm_OtZAfPk8INpxOlrrU4lVDcZSeLmIDPtYtpofbrK-tNVjW5iPzQyqXaX3A2I3J-zQTytc1lS9tC3C3BwFI1rWJP2C3OV1MP6kPh2mvyMYD8u4J__QLzsRzYIL8gV5iWr5cIEzFU9mzRFIfjo6DuH2oBiH',
            }}
            style={styles.cardImage}
          />
        </View>

        <View style={styles.card}>
          <View style={styles.iconContainer}>
            <Icon source="account-group" size={40} color="#2e9cdc" />
          </View>
          <Text style={styles.cardTitle}>Visão da Família</Text>
          <Text style={styles.cardText}>
            Acompanhamento em tempo real e notificações de tranquilidade para
            toda a família.
          </Text>
          <Image
            source={{
              uri: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAqk9oFbl_IPkWPLcugb-Z_6M0Ee0iL5xWOeepzzSFzcp_DDfr5pg9_Y9qrBoUgnImpRimuktXMn_B5QPAW8Q4Nl0kmxnKM2y04DkEVh7tSdMGWKdaa5cMEbdE45AwX33NquEh2xtnM8XfRhYBZ7fkrNFnTSCl9GuUjmjVje7h7uK5ILGVT73ldtuyuDIImS5F4GrG2Lzf4LRiAgrp4px8Qh3Vf_Pzre0xijNW27cBoR-pWFQ2peDelB6npRgNzIAXQ5GN9z5vMsgz7',
            }}
            style={styles.cardImage}
          />
        </View>

        <View style={styles.card}>
          <View style={styles.iconContainer}>
            <Icon source="medical-bag" size={40} color="#2e9cdc" />
          </View>
          <Text style={styles.cardTitle}>Visão do Cuidador</Text>
          <Text style={styles.cardText}>
            Gestão técnica completa, prontuários e horários rigorosos para
            profissionais.
          </Text>
          <Image
            source={{
              uri: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBb1huUzkP4cFbEKzph39eS8rF-7XCv5-stXSviyG137nOGl6kFaZ6f0zsLOXBm9Ewqj8dZvCHdLapZslrfzeeoFL4nRtOEB3g8BjdcUsosND_SAvkwVhs4RS6xM48zu6UsQ38RJxmEBhJ61UPhUqT9W2DKLK9p8a2TRW2-qI1jCUfRI4LLOPPcc2LDdY8e3DIq5sMv05nXSOEXZFdg8zIgm4g4TQD9nyC8qNa3gqaAh3TAgevWeaVwHAs39eV6_gJA9n9WjCSH23BH',
            }}
            style={styles.cardImage}
          />
        </View>
      </View>

      <View style={styles.featureSection}>
        <Text style={styles.featureTitle}>A precisão que salva vidas</Text>

        <View style={styles.featureItem}>
          <Icon source="check-circle" size={28} color="#22c55e" />
          <View style={styles.featureTextContainer}>
            <Text style={styles.featureItemTitle}>
              Confirmação de Medicação
            </Text>
            <Text style={styles.featureItemSubtitle}>
              Garante que o medicamento certo foi tomado na hora certa.
            </Text>
          </View>
        </View>

        <View style={styles.featureItem}>
          <Icon source="check-circle" size={28} color="#22c55e" />
          <View style={styles.featureTextContainer}>
            <Text style={styles.featureItemTitle}>Alertas de Emergência</Text>
            <Text style={styles.featureItemSubtitle}>
              Botão de pânico direto para contatos de confiança e serviços
              médicos.
            </Text>
          </View>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f6f7f8',
  },
  contentContainer: {
    padding: 24,
    paddingBottom: 40,
  },
  header: {
    alignItems: 'center',
    marginTop: 20,
    marginBottom: 40,
  },
  brandText: {
    fontSize: 36,
    fontWeight: '900',
    color: '#0369a1',
  },
  heroSection: {
    marginBottom: 40,
  },
  heroTitle: {
    fontSize: 34,
    fontWeight: '900',
    color: '#0f172a',
    marginBottom: 16,
    lineHeight: 40,
  },
  heroSubtitle: {
    fontSize: 18,
    color: '#475569',
    marginBottom: 32,
    lineHeight: 26,
  },
  heroButtonsRow: {
    flexDirection: 'column',
    gap: 16,
  },
  buttonPrimary: {
    borderRadius: 12,
    paddingVertical: 8,
  },
  buttonSecondary: {
    borderRadius: 12,
    paddingVertical: 8,
    borderColor: '#2e9cdc',
    borderWidth: 2,
    backgroundColor: '#ffffff',
  },
  buttonLabel: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  profilesSection: {
    gap: 24,
    marginBottom: 40,
  },
  card: {
    backgroundColor: '#ffffff',
    padding: 24,
    borderRadius: 24,
    borderWidth: 2,
    borderColor: 'rgba(46, 156, 220, 0.1)',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  iconContainer: {
    width: 80,
    height: 80,
    backgroundColor: 'rgba(46, 156, 220, 0.2)',
    borderRadius: 40,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  cardTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#0f172a',
    marginBottom: 12,
  },
  cardText: {
    fontSize: 16,
    color: '#475569',
    textAlign: 'center',
    lineHeight: 24,
    marginBottom: 20,
  },
  cardImage: {
    width: '100%',
    height: 180,
    borderRadius: 16,
  },
  featureSection: {
    backgroundColor: '#d0eaff',
    borderRadius: 32,
    padding: 24,
    marginBottom: 10,
  },
  featureTitle: {
    fontSize: 28,
    fontWeight: '900',
    color: '#001e30',
    marginBottom: 24,
  },
  featureItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 15,
    gap: 12,
  },
  featureTextContainer: {
    flex: 1,
  },
  featureItemTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#001e30',
    marginBottom: 4,
  },
  featureItemSubtitle: {
    fontSize: 15,
    color: 'rgba(0, 30, 48, 0.7)',
    lineHeight: 22,
  },
  featureImage: {
    width: '100%',
    height: 250,
    borderRadius: 24,
    borderWidth: 4,
    borderColor: '#ffffff',
    marginTop: 16,
  },
});
