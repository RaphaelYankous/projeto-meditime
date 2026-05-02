import React, { useState } from 'react';
import { Drawer } from 'react-native-paper';

export default function CustomDrawer() {
  const [active, setActive] = useState('');

  return (
    <Drawer.Section title="Título teste">
      <Drawer.Item
        icon="search"
        label="Buscar Cuidador"
        active={active === 'primeiro'}
        onPress={() => setActive('primeiro')}
      />
      <Drawer.Item
        icon="star"
        label="Avaliar Cuidador"
        active={active === 'segundo'}
        onPress={() => setActive('segundo')}
      />
    </Drawer.Section>
  );
}
