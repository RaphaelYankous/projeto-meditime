import React, { useState } from 'react';
import { StyleSheet, View, Text, TextInput, TouchableOpacity, ScrollView, StatusBar } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons } from '@expo/vector-icons';

const COLORS = {
    background: '#f8fdff', primary: '#006880', primaryDim: '#00c0ea', secondary: '#006b51',
    surfaceContainer: '#f0f1f3', outlineVariant: '#dee3e6', onSurface: '#191c1e', white: '#ffffff',
};

export default function SinaisVitais({ navigation }) {
    const handleSave = () => {
        // Lógica de salvamento aqui
        navigation.goBack();
    };

    return (
        <SafeAreaProvider>
            <SafeAreaView style={styles.container}>
                <StatusBar barStyle="dark-content" />
                <View style={styles.navHeader}>
                    <TouchableOpacity onPress={() => navigation.goBack()}>
                        <MaterialIcons name="arrow-back" size={28} color={COLORS.primary} />
                    </TouchableOpacity>
                </View>

                <ScrollView contentContainerStyle={styles.scrollContent}>
                    <View style={styles.header}>
                        <View style={styles.badgeRow}>
                            <View style={styles.blueLine} />
                            <Text style={styles.badgeText}>NOVO REGISTRO</Text>
                        </View>
                        <Text style={styles.title}>Registrar Sinais</Text>
                    </View>

                    <View style={styles.section}>
                        <Text style={styles.sectionTitle}>Pressão Arterial (mmHg)</Text>
                        <View style={styles.grid}>
                            <View style={styles.vitalCard}>
                                <Text style={styles.label}>SISTÓLICA</Text>
                                <TextInput style={styles.vitalInput} placeholder="120" keyboardType="numeric" />
                            </View>
                            <View style={styles.vitalCard}>
                                <Text style={styles.label}>DIASTÓLICA</Text>
                                <TextInput style={styles.vitalInput} placeholder="80" keyboardType="numeric" />
                            </View>
                        </View>
                    </View>

                    <View style={styles.section}>
                        <Text style={styles.sectionTitle}>Glicose (mg/dL)</Text>
                        <View style={styles.largeCard}>
                            <TextInput style={styles.largeInput} placeholder="94" keyboardType="numeric" />
                            <MaterialIcons name="opacity" size={32} color={COLORS.secondary} />
                        </View>
                    </View>

                    <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
                        <Text style={styles.saveButtonText}>Salvar Registro</Text>
                    </TouchableOpacity>
                </ScrollView>
            </SafeAreaView>
        </SafeAreaProvider>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: COLORS.background },
    navHeader: { padding: 20, paddingTop: 10 },
    scrollContent: { paddingHorizontal: 24, paddingBottom: 40 },
    header: { marginBottom: 20 },
    badgeRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 4 },
    blueLine: { width: 24, height: 2, backgroundColor: COLORS.primaryDim, marginRight: 8 },
    badgeText: { fontSize: 10, fontWeight: '800', color: COLORS.primaryDim },
    title: { fontSize: 28, fontWeight: '900', color: COLORS.onSurface },
    section: { marginBottom: 25 },
    sectionTitle: { fontSize: 16, fontWeight: '700', color: COLORS.onSurface, marginBottom: 12 },
    grid: { flexDirection: 'row', gap: 12 },
    vitalCard: { flex: 1, backgroundColor: COLORS.white, padding: 16, borderRadius: 20, elevation: 2 },
    label: { fontSize: 10, fontWeight: '800', color: '#7F8C8D' },
    vitalInput: { fontSize: 28, fontWeight: '800', color: COLORS.onSurface },
    largeCard: { backgroundColor: COLORS.white, padding: 20, borderRadius: 24, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', elevation: 2 },
    largeInput: { fontSize: 36, fontWeight: '900', color: COLORS.onSurface, flex: 1 },
    saveButton: { backgroundColor: COLORS.primary, paddingVertical: 20, borderRadius: 20, alignItems: 'center', marginTop: 20, elevation: 4 },
    saveButtonText: { color: COLORS.white, fontSize: 18, fontWeight: '900' }
});