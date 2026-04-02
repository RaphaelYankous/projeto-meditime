import React, { useState } from 'react';
import {
    StyleSheet,
    View,
    Text,
    TextInput,
    TouchableOpacity,
    ScrollView,
    StatusBar,
    Platform
} from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons } from '@expo/vector-icons';
import DateTimePicker from '@react-native-community/datetimepicker';

const COLORS = {
    background: '#f8fdff',
    primary: '#006880',
    primaryDim: '#00c0ea',
    secondary: '#006b51',
    surfaceContainer: '#f0f1f3',
    outlineVariant: '#dee3e6',
    onSurface: '#191c1e',
    onSurfaceVariant: '#41484d',
    white: '#ffffff',
};

export default function SinaisVitais() {

    const [date, setDate] = useState(new Date());
    const [showDatePicker, setShowDatePicker] = useState(false);
    const [showTimePicker, setShowTimePicker] = useState(false);

    const onDateChange = (event, selectedDate) => {
        setShowDatePicker(false);
        if (selectedDate) setDate(selectedDate);
    };

    const onTimeChange = (event, selectedTime) => {
        setShowTimePicker(false);
        if (selectedTime) setDate(selectedTime);
    };

    
    const formatDate = (d) => {
        return d.toLocaleDateString('pt-BR', { day: '2-digit', month: 'short', year: 'numeric' });
    };

    const formatTime = (d) => {
        return d.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit', hour12: true }).toUpperCase();
    };

    return (
        <SafeAreaProvider>
            <SafeAreaView style={styles.container} edges={['top', 'left', 'right']}>
                <StatusBar barStyle="dark-content" />

                <ScrollView
                    contentContainerStyle={styles.scrollContent}
                    showsVerticalScrollIndicator={false}
                >
                    
                    <View style={styles.header}>
                        <View style={styles.badgeRow}>
                            <View style={styles.blueLine} />
                            <Text style={styles.badgeText}>NOVO REGISTRO</Text>
                        </View>
                        <Text style={styles.title}>Registrar Sinais Vitais</Text>
                    </View>

                    
                    <View style={styles.dateTimeRow}>
                        <TouchableOpacity
                            style={styles.inputCardSmall}
                            onPress={() => setShowDatePicker(true)}
                            activeOpacity={0.7}
                        >
                            <Text style={styles.label}>DATA</Text>
                            <View style={styles.inputRow}>
                                <MaterialIcons name="calendar-today" size={16} color={COLORS.primaryDim} />
                                <Text style={styles.inputText}>{formatDate(date)}</Text>
                            </View>
                        </TouchableOpacity>

                        <TouchableOpacity
                            style={styles.inputCardSmall}
                            onPress={() => setShowTimePicker(true)}
                            activeOpacity={0.7}
                        >
                            <Text style={styles.label}>HORA</Text>
                            <View style={styles.inputRow}>
                                <MaterialIcons name="access-time" size={16} color={COLORS.primaryDim} />
                                <Text style={styles.inputText}>{formatTime(date)}</Text>
                            </View>
                        </TouchableOpacity>
                    </View>

                    
                    {showDatePicker && (
                        <DateTimePicker
                            value={date}
                            mode="date"
                            display={Platform.OS === 'ios' ? 'spinner' : 'default'}
                            onChange={onDateChange}
                        />
                    )}
                    {showTimePicker && (
                        <DateTimePicker
                            value={date}
                            mode="time"
                            is24Hour={false}
                            display={Platform.OS === 'ios' ? 'spinner' : 'default'}
                            onChange={onTimeChange}
                        />
                    )}

                    
                    <View style={styles.section}>
                        <View style={styles.sectionHeader}>
                            <View style={styles.sectionTitleRow}>
                                <Text style={styles.sectionTitle}>Pressão Arterial</Text>
                                <View style={styles.statusBadge}>
                                    <Text style={styles.statusBadgeText}>NORMAL</Text>
                                </View>
                            </View>
                            <Text style={styles.unitText}>mmHg</Text>
                        </View>

                        <View style={styles.grid}>
                            <View style={styles.vitalCard}>
                                <MaterialIcons name="north" size={14} color={COLORS.primaryDim} style={styles.cardIcon} />
                                <Text style={styles.label}>SISTÓLICA</Text>
                                <TextInput style={styles.vitalInput} placeholder="120" keyboardType="numeric" placeholderTextColor="#C0C8CC" />
                                <View style={styles.progressBarBg}>
                                    <View style={[styles.progressBarFill, { width: '70%' }]} />
                                </View>
                            </View>

                            <View style={styles.vitalCard}>
                                <MaterialIcons name="south" size={14} color={COLORS.primaryDim} style={styles.cardIcon} />
                                <Text style={styles.label}>DIASTÓLICA</Text>
                                <TextInput style={styles.vitalInput} placeholder="80" keyboardType="numeric" placeholderTextColor="#C0C8CC" />
                                <View style={styles.progressBarBg}>
                                    <View style={[styles.progressBarFill, { width: '50%' }]} />
                                </View>
                            </View>
                        </View>
                    </View>

                    
                    <View style={styles.section}>
                        <View style={styles.sectionHeader}>
                            <View style={styles.sectionTitleRow}>
                                <Text style={styles.sectionTitle}>Frequência Cardíaca</Text>
                                <View style={styles.statusBadge}>
                                    <Text style={styles.statusBadgeText}>NORMAL</Text>
                                </View>
                            </View>
                            <Text style={styles.unitText}>BPM</Text>
                        </View>
                        <View style={styles.largeCard}>
                            <View>
                                <Text style={styles.label}>BPM ATUAL</Text>
                                <View style={styles.inputWithUnit}>
                                    <TextInput style={styles.largeInput} placeholder="72" keyboardType="numeric" placeholderTextColor="#C0C8CC" />
                                    <Text style={styles.unitLabel}>BPM</Text>
                                </View>
                            </View>
                            <View style={styles.iconCircle}>
                                <MaterialIcons name="favorite" size={22} color={COLORS.primaryDim} />
                            </View>
                        </View>
                    </View>

                    
                    <View style={styles.section}>
                        <View style={styles.sectionHeader}>
                            <View style={styles.sectionTitleRow}>
                                <Text style={styles.sectionTitle}>Glicose</Text>
                                <View style={styles.statusBadge}>
                                    <Text style={styles.statusBadgeText}>NORMAL</Text>
                                </View>
                            </View>
                            <Text style={styles.unitText}>mg/dL</Text>
                        </View>
                        <View style={styles.largeCard}>
                            <View>
                                <Text style={styles.label}>NÍVEL ATUAL</Text>
                                <View style={styles.inputWithUnit}>
                                    <TextInput style={styles.largeInput} placeholder="94" keyboardType="numeric" placeholderTextColor="#C0C8CC" />
                                    <Text style={styles.unitLabel}>mg/dL</Text>
                                </View>
                            </View>
                            <View style={[styles.iconCircle, { borderColor: COLORS.secondary + '20' }]}>
                                <MaterialIcons name="opacity" size={22} color={COLORS.secondary} />
                            </View>
                        </View>
                    </View>

                    
                    <TouchableOpacity activeOpacity={0.9} style={styles.saveButton}>
                        <Text style={styles.saveButtonText}>Salvar Registro</Text>
                    </TouchableOpacity>

                </ScrollView>

                
                <View style={styles.bottomNav}>
                    <NavItem iconName="home" label="Início" />
                    <NavItem iconName="description" label="Registros" active />
                    <NavItem iconName="insights" label="Estatísticas" />
                    <NavItem iconName="person" label="Perfil" />
                </View>
            </SafeAreaView>
        </SafeAreaProvider>
    );
}

function NavItem({ iconName, label, active }) {
    return (
        <View style={[styles.navItem, active && styles.navItemActive]}>
            <MaterialIcons
                name={iconName}
                size={24}
                color={active ? COLORS.primaryDim : COLORS.onSurfaceVariant}
                style={{ opacity: active ? 1 : 0.5 }}
            />
            <Text style={[styles.navLabel, active && styles.navLabelActive]}>{label}</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: COLORS.background },
    scrollContent: { paddingHorizontal: 24, paddingBottom: 130, paddingTop: 10 },
    header: { marginBottom: 20 },
    badgeRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 4 },
    blueLine: { width: 24, height: 2, backgroundColor: COLORS.primaryDim, marginRight: 8 },
    badgeText: { fontSize: 10, fontWeight: '800', color: COLORS.primaryDim, letterSpacing: 1 },
    title: { fontSize: 28, fontWeight: '900', color: COLORS.onSurface, letterSpacing: -0.5 },
    dateTimeRow: { flexDirection: 'row', gap: 12, marginBottom: 24 },
    inputCardSmall: { flex: 1, backgroundColor: COLORS.surfaceContainer, padding: 12, borderRadius: 16 },
    label: { fontSize: 8, fontWeight: '800', color: COLORS.onSurfaceVariant, letterSpacing: 1, marginBottom: 4 },
    inputRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
    inputText: { fontSize: 14, fontWeight: '700', color: COLORS.onSurface },
    section: { marginBottom: 20 },
    sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 },
    sectionTitleRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
    sectionTitle: { fontSize: 15, fontWeight: '700', color: COLORS.onSurface },
    statusBadge: { backgroundColor: COLORS.secondary + '15', paddingHorizontal: 6, paddingVertical: 2, borderRadius: 4 },
    statusBadgeText: { fontSize: 8, fontWeight: '800', color: COLORS.secondary },
    unitText: { fontSize: 10, color: COLORS.onSurfaceVariant },
    grid: { flexDirection: 'row', gap: 12 },
    vitalCard: { flex: 1, backgroundColor: COLORS.white, padding: 12, borderRadius: 16, borderWidth: 1, borderColor: COLORS.outlineVariant + '40', elevation: 2 },
    cardIcon: { position: 'absolute', top: 12, right: 12 },
    vitalInput: { fontSize: 26, fontWeight: '800', color: COLORS.onSurface, paddingVertical: 4 },
    progressBarBg: { height: 4, backgroundColor: COLORS.outlineVariant + '40', borderRadius: 2, marginTop: 4 },
    progressBarFill: { height: '100%', backgroundColor: COLORS.primaryDim, borderRadius: 2 },
    largeCard: { backgroundColor: COLORS.white, padding: 16, borderRadius: 20, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', borderWidth: 1, borderColor: COLORS.outlineVariant + '40' },
    inputWithUnit: { flexDirection: 'row', alignItems: 'baseline', gap: 4 },
    largeInput: { fontSize: 34, fontWeight: '900', color: COLORS.onSurface, width: 85 },
    unitLabel: { fontSize: 12, fontWeight: '700', color: COLORS.onSurfaceVariant },
    iconCircle: { width: 46, height: 46, borderRadius: 23, borderWidth: 2, borderColor: COLORS.primaryDim + '20', alignItems: 'center', justifyContent: 'center' },
    saveButton: { backgroundColor: COLORS.primary, paddingVertical: 18, borderRadius: 16, alignItems: 'center', justifyContent: 'center', marginTop: 10, elevation: 5 },
    saveButtonText: { color: COLORS.white, fontSize: 16, fontWeight: '900' },
    bottomNav: { position: 'absolute', bottom: 0, left: 0, right: 0, height: 90, backgroundColor: COLORS.white, flexDirection: 'row', justifyContent: 'space-around', alignItems: 'center', borderTopLeftRadius: 32, borderTopRightRadius: 32, paddingBottom: 20, borderTopWidth: 1, borderColor: COLORS.outlineVariant + '20', elevation: 10 }
});