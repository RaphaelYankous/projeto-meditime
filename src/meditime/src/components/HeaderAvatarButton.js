import React, { useState } from 'react';
import { StyleSheet, Image, TouchableOpacity, View } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { Menu } from 'react-native-paper';
import { useNavigation } from '@react-navigation/native';
import { useUser } from '../contexts/UserContext';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function HeaderAvatarButton() {
  const navigation = useNavigation();
  const { user, setSigned, setUser } = useUser();

  const [visible, setVisible] = useState(false);

  const openMenu = () => setVisible(true);
  const closeMenu = () => setVisible(false);

  const handleIrParaPerfil = () => {
    closeMenu();
    navigation.navigate('PerfilStack', {
      screen: 'MeuPerfil',
    });
  };

  const handleSair = async () => {
    closeMenu();
    setUser('');
    setSigned(false);
    await AsyncStorage.removeItem('@TOKEN_KEY');
  };

  return (
    <Menu
      visible={visible}
      onDismiss={closeMenu}
      contentStyle={{ backgroundColor: '#fff', borderRadius: 8 }}
      anchorPosition="bottom"
      anchor={
        <TouchableOpacity onPress={openMenu} style={styles.avatarContainer}>
          {user?.fotoPerfil ? (
            <Image source={{ uri: user?.fotoPerfil }} style={styles.avatarImage} />
          ) : (
            <View style={styles.avatarPlaceholder}>
              <MaterialIcons name="person" size={28} color="#33A1DD" />
            </View>
          )}
        </TouchableOpacity>
      }
    >
      <Menu.Item onPress={handleIrParaPerfil} title="Meu Perfil" />
      <Menu.Item onPress={handleSair} title="Sair" />
    </Menu>
  );
}
const styles = StyleSheet.create({
  avatarContainer: {
    marginRight: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarImage: {
    width: 40,
    height: 40,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#E1E8ED',
  },
  avatarPlaceholder: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#e0f2fe',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E1E8ED',
  },
});
