import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Button, Card, Text, Avatar, List } from 'react-native-paper';


const MyComponent = () => {
  return (
    <View style={styles.container}>

      <Text style={styles.titulo}>Rede de Apoio</Text>

      <Card style={styles.card}>
        <List.Item
          title="Dr. João (Médico)"
          description="(31) 88888-8888"
          left={props => <Avatar.Icon  {...props} icon="account" />}
        />
      </Card>
      
      <Card style={styles.card}>
        <List.Item
          title="Ana Flavia (Filha)"
          description="(31) 88888-8888"
          left={props => <Avatar.Icon {...props} icon="account" />}
        />
      </Card>

      <Card style={styles.card}>
        <List.Item
          title="Matheus (Neto)"
          description="(31) 88888-8888"
          left={props => <Avatar.Icon {...props} icon="account" />}
        />
      </Card>

            <Card style={styles.card}>
        <List.Item
          title="Raphael (Cuidador)"
          description="(31) 88888-8888"
          left={props => <Avatar.Icon {...props} icon="account" />}
        />
      </Card>

      <Button 
        icon="alert-decagram" 
        mode="contained" 
        style={styles.Button}
        contentStyle={{ height: 70 }} 
      >
        LIGAR EMERGENCIA 
      </Button>

      <Button 
        
        mode="contained" 
        style={styles.Button}
        contentStyle={{ height: 40 }} 
      >
        ACIONAR  CONTATO 
      </Button>

      <Button  
        mode="contained" 
        style={styles.VoltarButton}
        contentStyle={{ height: 30 }} 
      >
        voltar
      </Button>

    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#F882',
  },

  titulo: { 
    fontSize: 24, 
    fontWeight: 'bold', 
    marginVertical: 2, 
    color: '#1a1a1a' },
    
  card: {
    marginBottom: 15,
    elevation: 10,
    
  },

  Button: {
    marginBottom: 15,
    marginTop: 20,
    borderRadius: 100,
  },

  VoltarButton: {
    marginBottom: 15,
    marginTop: 2,
    borderRadius: 10,
  }
});

export default MyComponent;
