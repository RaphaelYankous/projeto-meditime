import React from 'react';
import { TouchableOpacity } from 'react-native';
import { Icon } from 'react-native-paper';

export default function HeaderRightButton({ profileImage, navigation, telaDestino, icone }) {
  return (
    <TouchableOpacity
      onPress={() => navigation.navigate(telaDestino)}
      style={{
        marginLeft: 4,
        marginRight: 4,
      }}
    >
      <Icon source={icone} size={28} color="#0284c7" />
    </TouchableOpacity>
  );
}
