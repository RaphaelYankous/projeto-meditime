import React from 'react';
import { View, TouchableOpacity, Image, StyleSheet, Alert } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';

export default function AvatarPicker({ imagemAtual, onImagemSelecionada, tamanho = 120 }) {
  const abrirCamera = async () => {
    const permissao = await ImagePicker.requestCameraPermissionsAsync();

    if (permissao.status !== 'granted') {
      Alert.alert('Permissão negada', 'Precisamos de acesso à câmera para tirar fotos.');
      return;
    }

    const resultado = await ImagePicker.launchCameraAsync({
      mediaTypes: ['images'],
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.3,
      base64: true,
    });

    processarResultado(resultado);
  };

  const abrirGaleria = async () => {
    const permissao = await ImagePicker.requestMediaLibraryPermissionsAsync();

    if (permissao.status !== 'granted') {
      Alert.alert('Permissão negada', 'Precisamos de acesso à sua galeria para escolher a foto.');
      return;
    }

    const res = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.3,
      base64: true,
    });

    processarResultado(res);
  };

  const processarResultado = (res) => {
    if (!res.canceled) {
      const imagemBase64 = `data:image/jpeg;base64,${res.assets[0].base64}`;
      onImagemSelecionada(imagemBase64);
    }
  };

  const handlePressionar = () => {
    Alert.alert('Foto de Perfil', 'Escolha como deseja adicionar sua foto:', [
      { text: 'Tirar Foto', onPress: abrirCamera },
      { text: 'Escolher da Galeria', onPress: abrirGaleria },
      { text: 'Cancelar', style: 'cancel' },
    ]);
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={[styles.botaoImagem, { width: tamanho, height: tamanho, borderRadius: tamanho / 2 }]}
        onPress={handlePressionar}
        activeOpacity={0.8}
      >
        {imagemAtual ? (
          <Image
            source={{ uri: imagemAtual }}
            style={{ width: tamanho, height: tamanho, borderRadius: tamanho / 2 }}
          />
        ) : (
          <View style={[styles.placeholder, { borderRadius: tamanho / 2 }]}>
            <MaterialIcons name="camera-alt" size={tamanho * 0.4} color="#94A3B8" />
          </View>
        )}

        <View style={styles.iconeEdicao}>
          <MaterialIcons name="edit" size={16} color="#fff" />
        </View>
      </TouchableOpacity>
    </View>
  );
}
const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    marginVertical: 20,
  },
  botaoImagem: {
    backgroundColor: '#F0F5F9',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#E1E8ED',
    position: 'relative',
  },
  placeholder: {
    width: '100%',
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F0F5F9',
  },
  iconeEdicao: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    backgroundColor: '#33A1DD',
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 3,
    borderColor: '#fff',
  },
});
