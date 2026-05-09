import React, { useState, useContext } from 'react';
import {
    View, Text, TouchableOpacity, StyleSheet,
    SafeAreaView, ScrollView, Alert
} from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import CustomHeader from '../../components/CustomHeader';
import { UserContext } from '../../contexts/UserContext';

export default function HomePageIdoso({ navigation }) {
    const { name } = useContext(UserContext);
    const [medicineTaken, setMedicineTaken] = useState(false);
  
    return (
        <SafeAreaView style={styles.container}>

            <CustomHeader title="MediTime" />

            <ScrollView contentContainerStyle={styles.mainContent} showsVerticalScrollIndicator={false}>

                <View style={styles.welcomeSection}>
                    <Text style={styles.greetingTitle}>Bom dia,</Text>
                    <Text style={styles.greetingName}>{name || 'Sr. José'}</Text>
                </View>

                <View style={styles.medCard}>
                    <Text style={styles.medSubtitle}>PRÓXIMO REMÉDIO</Text>
                    <Text style={styles.medTitle}>Losartana 50mg</Text>

                    <View style={styles.medTimeWrapper}>
                        <MaterialIcons name="alarm" size={30} color="#475569" />
                        <Text style={styles.medTimeText}>Horário: 08:00</Text>
                    </View>
                </View>

                <TouchableOpacity
                    style={[styles.actionBtn, medicineTaken && { backgroundColor: '#16a34a' }]}
                    onPress={() => setMedicineTaken(!medicineTaken)}
                    activeOpacity={0.8}
                >
                    <MaterialIcons name="check-circle" size={48} color="white" />
                    <Text style={styles.actionBtnText}>
                        {medicineTaken ? 'Remédio Tomado' : 'Tomei meu remédio'}
                    </Text>
                </TouchableOpacity>

                <View style={styles.gridActions}>
                    <TouchableOpacity
                        style={styles.gridItem}
                        onPress={() => navigation.navigate('Consultas')}
                    >
                        <MaterialIcons name="calendar-month" size={36} color="#2e9cdc" />
                        <Text style={styles.gridItemText}>Consultas</Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                        style={styles.gridItem}
                        onPress={() => navigation.navigate('ConfigPanico')}
                    >
                        <MaterialIcons name="health-and-safety" size={36} color="#2e9cdc" />
                        <Text style={styles.gridItemText}>Ajustes</Text>
                    </TouchableOpacity>
                </View>

            </ScrollView>

            <TouchableOpacity
                style={styles.panicBtn}
                activeOpacity={0.7}
                onLongPress={() => Alert.alert('Emergência', 'Acionando rede de apoio...')}
            >
                <MaterialIcons name="emergency" size={36} color="white" />
                <Text style={styles.panicText}>BOTÃO DE{'\n'}PÂNICO</Text>
            </TouchableOpacity>

        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1, backgroundColor: '#f6f7f8'
    },
    welcomeSection: {
        marginBottom: 8
    },
    greetingTitle: {
        fontSize: 24, fontWeight: '600', color: '#475569'
    },
    greetingName: {
        fontSize: 36, fontWeight: '800', letterSpacing: -1, color: '#0f172a'
    },
    mainContent: {
        padding: 24, gap: 24, paddingBottom: 130
    },
    medCard: {
        backgroundColor: '#ffffff', borderRadius: 24, borderWidth: 4, borderColor: '#2e9cdc', padding: 32, alignItems: 'center', gap: 24, elevation: 5
    },
    medSubtitle: {
        color: '#2e9cdc', fontWeight: 'bold', fontSize: 20, letterSpacing: 2, textTransform: 'uppercase'
    },
    medTitle: {
        fontSize: 48, fontWeight: '900', color: '#0f172a', textAlign: 'center'
    },
    medTimeWrapper: {
        flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, marginTop: 16
    },
    medTimeText: {
        fontSize: 30, fontWeight: '600', color: '#475569'
    },
    actionBtn: {
        flexDirection: 'row', alignItems: 'center', justifyContent: 'center', backgroundColor: '#22c55e', paddingVertical: 32, paddingHorizontal: 24, borderRadius: 24, gap: 16, elevation: 6
    },
    actionBtnText: {
        color: 'white', fontSize: 30, fontWeight: 'bold'
    },
    gridActions: {
        flexDirection: 'row', gap: 16, marginTop: 8
    },
    gridItem: {
        flex: 1, backgroundColor: '#ffffff', padding: 24, borderRadius: 24, borderWidth: 1, borderColor: '#e2e8f0', alignItems: 'center', gap: 8
    },
    gridItemText: {
        fontSize: 18, fontWeight: 'bold', color: '#0f172a'
    },
    panicBtn: {
        position: 'absolute', bottom: 30, right: 24, width: 96, height: 96, borderRadius: 48, backgroundColor: '#ef4444', justifyContent: 'center', alignItems: 'center', borderWidth: 4, borderColor: '#ffffff', elevation: 12, zIndex: 50
    },
    panicText: {
        color: 'white', fontSize: 10, fontWeight: '900', textAlign: 'center', lineHeight: 12, marginTop: 4
    }
});