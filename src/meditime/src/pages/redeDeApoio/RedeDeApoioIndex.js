import { View, Text } from 'react-native';
import React from 'react';
import { StyleSheet } from 'react-native';
import { Button } from 'react-native-paper';
import { useUser } from '../../contexts/UserContext';

export default function RedeDeApoioIndex({ navigation }) {
  const { user } = useUser();

  return (
    <View style={styles.container}>
      <Text>Listagem da sua Rede de Apoio</Text>

      {user.perfil !== 'idoso' && (
        <Button
          mode="contained"
          icon="account-plus"
          onPress={() => navigation.navigate('VincularIdoso')}
          style={styles.botaoPaper}
          contentStyle={styles.contentBotao}
          labelStyle={styles.textoBotaoPaper}
        >
          Vincular Idoso
        </Button>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 22,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    marginBottom: 15,
  },
  botaoPaper: {
    backgroundColor: '#33A1DD',
    borderRadius: 12,
    marginTop: 30,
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
    marginRight: 20,
  },
});
