// import React, { useState } from 'react';
// import { Drawer } from 'react-native-paper';

// export default function MenuLateral() {
//   const [active, setActive] = useState('');

//   return (
//     <Drawer.Section title="Título teste">
//       <Drawer.Item
//         icon="search"
//         label="Buscar Cuidador"
//         active={active === 'primeiro'}
//         onPress={() => setActive('primeiro')}
//       />
//       <Drawer.Item
//         icon="star"
//         label="Avaliar Cuidador"
//         active={active === 'segundo'}
//         onPress={() => setActive('segundo')}
//       />
//     </Drawer.Section>
//   );
// }

import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Drawer } from 'react-native-paper';

export default function MenuLateral({ navigation, state }) {
  const rotaAtual = state ? state.routeNames[state.index] : '';

  return (
    <View style={styles.container}>
      <Drawer.Section title="MediTime Menu" style={styles.section}>
        <Drawer.Item
          icon="home"
          label="Início"
          active={rotaAtual === 'TelaInicialTemporaria'}
          onPress={() => navigation.navigate('TelaInicialTemporaria')}
        />

        <Drawer.Item
          icon="account-search"
          label="Buscar Cuidador"
          active={rotaAtual === 'BuscarCuidador'}
          onPress={() => navigation.navigate('BuscarCuidador')}
        />

        <Drawer.Item
          icon="star"
          label="Avaliar Cuidador"
          active={rotaAtual === 'AvaliarCuidador'}
          onPress={() => navigation.navigate('AvaliarCuidador')}
        />
      </Drawer.Section>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 40,
  },
  section: {
    paddingHorizontal: 10,
    fontSize: 20,
  },
});
