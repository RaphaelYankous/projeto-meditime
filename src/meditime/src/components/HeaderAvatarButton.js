import React, { useState } from 'react';
import { StyleSheet, Image, TouchableOpacity } from 'react-native';
import { Menu } from 'react-native-paper';
import { useNavigation } from '@react-navigation/native';
import { useUser } from '../contexts/UserContext';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function HeaderAvatarButton({ profileImage }) {
  const navigation = useNavigation();
  const { setSigned, setUser } = useUser();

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
          <Image
            source={
              profileImage
                ? { uri: profileImage }
                : {
                    uri: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDCWvpApNX3Igd2v9pnL-QTRxs4X8n4Ri3wtS9RdC6xVh_G0Cfv79jUXd2PXSMJ62Er0Q-NMXnadblakIABxGsxxpxJLloOyMgb0RYOFhb4t4QVNsOAB4VRavkRmY_FrEd9mYzIGOih3UM3unLp_PXvxN6jZOHW9DMF9r5-0-cQxsaLr1eEFf4nXt5Ic7DxAOqldzVVdu3GHbd6Lp__7gAouWiXeZXxA0bHPMW2btXsakfpwKPqZWHizsnqSR488-05thClT4Z80Oc0',
                  }
            }
            style={styles.avatarImage}
          />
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
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#ebeef4',
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 15,
  },
  avatarImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
});
