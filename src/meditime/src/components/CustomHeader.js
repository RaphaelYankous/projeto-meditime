import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Icon } from 'react-native-paper';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function CustomHeader({ navigation, options, back }) {
  const insets = useSafeAreaInsets();
  const title = options.title || 'MediTime';

  return (
    <View style={[styles.headerContainer, { paddingTop: insets.top }]}>
      <View style={styles.content}>
        <View style={styles.leftSection}>
          {back || options.exibirSetaRetorno ? (
            <TouchableOpacity
              onPress={() => (options.onBackPress ? options.onBackPress() : navigation.goBack())}
              style={styles.iconButton}
            >
              <Icon source="arrow-left" size={28} color="#0369a1" />
            </TouchableOpacity>
          ) : (
            <TouchableOpacity onPress={() => navigation.openDrawer()} style={styles.iconButton}>
              <Icon source="menu" size={28} color="#0369a1" />
            </TouchableOpacity>
          )}

          <Text style={styles.brandText}>{title}</Text>
        </View>

        <View style={styles.rightSection}>
          {options.headerRight ? options.headerRight() : null}
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  headerContainer: {
    backgroundColor: '#ffffff',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 3,
    elevation: 4,
    zIndex: 50,
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 12,
    minHeight: 60,
  },
  leftSection: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  menuButton: {
    marginRight: 10,
  },
  brandText: {
    fontSize: 26,
    fontWeight: '900',
    color: '#0369a1',
  },
  rightSection: {
    flexDirection: 'row',
    alignItems: 'center',
  },
});
