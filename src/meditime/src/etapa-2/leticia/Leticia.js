import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Button, Card, Text, Avatar, List } from 'react-native-paper';

const TelaLeticia = () => {
  return (
    <View style={styles.container}>

      <Text style={styles.titulo}>Olá</Text>
      <Text style={styles.subtitulo}>Tela da Letícia</Text>

      <Card style={styles.card}>
        <List.Item
          title="Bem-vinda!"
          description="Essa é sua tela inicial"
          left={props => <Avatar.Icon {...props} icon="account" />}
        />
      </Card>

      <Card style={styles.card}>
        <List.Item
          title="Acessar Dados"
          description="Visualizar indicadores"
          left={props => <Avatar.Icon {...props} icon="chart-bar" />}
        />
      </Card>

      <Card style={styles.card}>
        <List.Item
          title="Configurações"
          description="Ajustar preferências"
          left={props => <Avatar.Icon {...props} icon="cog" />}
        />
      </Card>

      <Button 
        icon="rocket-launch"
        mode="contained" 
        style={styles.button}
        contentStyle={{ height: 60 }} 
      >
        Começar
      </Button>

      <Button  
        mode="outlined" 
        style={styles.voltarButton}
        contentStyle={{ height: 40 }} 
      >
        Voltar
      </Button>

    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#f5f5f5',
  },

  titulo: { 
    fontSize: 28, 
    fontWeight: 'bold', 
    marginTop: 20,
    color: '#1a1a1a' 
  },

  subtitulo: { 
    fontSize: 18,
    marginBottom: 20,
    color: '#555'
  },
    
  card: {
    marginBottom: 15,
    elevation: 4,
    borderRadius: 12
  },

  button: {
    marginTop: 20,
    borderRadius: 50,
  },

  voltarButton: {
    marginTop: 10,
    borderRadius: 10,
  }
});

export default TelaLeticia;
