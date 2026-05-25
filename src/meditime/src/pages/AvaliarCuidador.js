import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Alert, ActivityIndicator } from 'react-native';
import { useUser } from '../contexts/UserContext';

export default function AvaliarCuidador() {
  const { user: usuarioLogado, setUser } = useUser();
  const [nota, setNota] = useState(0);
  const [carregandoNota, setCarregandoNota] = useState(true);
  const [enviando, setEnviando] = useState(false);

  // Salva a nota que o usuario logado deu ao cuidador
  useEffect(() => {
    if (usuarioLogado) {
      if (usuarioLogado.notaCuidador) {
        setNota(parseInt(usuarioLogado.notaCuidador));
      }
      setCarregandoNota(false);
    }
  }, [usuarioLogado]);

  if (!usuarioLogado || !usuarioLogado.cuidador) {
    return (
      <View style={styles.container}>
        <Text style={styles.aviso}>Você ainda não possui um cuidador vinculado para avaliar.</Text>
      </View>
    );
  }

  if (carregandoNota) {
    return (
      <View style={styles.container}>
        <ActivityIndicator size="large" color="#33A1DD" />
      </View>
    );
  }

  const enviarAvaliacao = async () => {
    if (nota === 0) {
      Alert.alert('Atenção', 'Por favor, selecione uma nota de 1 a 5 estrelas.');
      return;
    }

    try {
      setEnviando(true);

      // PASSO 1: BUSCAR O CUIDADOR PARA CALCULAR A NOVA MÉDIA
      const responseGeral = await fetch('https://meditime-api.onrender.com/users');
      const usuarios = await responseGeral.json();

      const cuidadorEncontrado = usuarios.find(
        (u) => u.perfil === 'cuidador' && u.nome === usuarioLogado.cuidador
      );

      if (!cuidadorEncontrado) {
        Alert.alert('Erro', 'Cuidador não encontrado no sistema.');
        return;
      }

      // Calcula a media de nota do cuidador, considerando a nova avaliação do idoso e dos outros idosos
      const notaAtualCuidador = parseFloat(cuidadorEncontrado.avaliacao || 5.0);
      const novaMediaCuidador = ((notaAtualCuidador + nota) / 2).toFixed(1);

      // PASSO 2: ATUALIZAR O PERFIL DO CUIDADOR COM A NOVA MÉDIA
      await fetch(`https://meditime-api.onrender.com/users/${cuidadorEncontrado.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          avaliacao: novaMediaCuidador.toString(),
        }),
      });

      // PASSO 3: ATUALIZAR O PERFIL DO IDOSO LOGADO
      const responseIdoso = await fetch(`https://meditime-api.onrender.com/users/${usuarioLogado.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          notaCuidador: nota
        }),
      });

      if (responseIdoso.ok) {
        const usuarioLogadoAtualizado = await responseIdoso.json();
        
        if (setUser) {
          setUser(usuarioLogadoAtualizado);
        }

        Alert.alert(
          'Sucesso!', 
          `Sua nota de ${nota}★ foi salva! A média de ${usuarioLogado.cuidador} agora é ${novaMediaCuidador}★.`
        );
      } else {
        Alert.alert('Erro', 'Não foi possível salvar a sua avaliação.');
      }

    } catch (error) {
      console.error("Erro ao processar avaliação:", error);
      Alert.alert('Erro', 'Ocorreu um problema ao conectar com o servidor.');
    } finally {
      setEnviando(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Avalie o seu cuidador</Text>
      <Text style={styles.subtitle}>Sua avaliação para: **{usuarioLogado.cuidador}**</Text>

      {/* Container das Estrelas */}
      <View style={styles.starsContainer}>
        {[1, 2, 3, 4, 5].map((estrela) => (
          <TouchableOpacity
            key={estrela}
            onPress={() => setNota(estrela)}
            activeOpacity={0.7}
          >
            <Text style={[styles.star, estrela <= nota ? styles.starSelected : styles.starUnselected]}>
              ★
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {{nota} > 0 && (
        <Text style={styles.notaTexto}>Sua nota atual: {nota} {nota === 1 ? 'estrela' : 'estrelas'}</Text>
      )}

      <TouchableOpacity 
        style={[styles.button, enviando && styles.buttonDisabled]} 
        onPress={enviarAvaliacao}
        disabled={enviando}
      >
        {enviando ? (
          <ActivityIndicator color="#fff" />
        ) : (
          <Text style={styles.buttonText}>Salvar e Enviar Avaliação</Text>
        )}
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
    marginBottom: 30,
  },
  starsContainer: {
    flexDirection: 'row',
    marginBottom: 20,
  },
  star: {
    fontSize: 50,
    marginHorizontal: 5,
  },
  starSelected: {
    color: '#FFD700', 
  },
  starUnselected: {
    color: '#E0E0E0', 
  },
  notaTexto: {
    fontSize: 16,
    color: '#33A1DD',
    fontWeight: 'bold',
    marginBottom: 30,
  },
  button: {
    backgroundColor: '#33A1DD',
    paddingVertical: 14,
    paddingHorizontal: 40,
    borderRadius: 10,
    width: '100%',
    alignItems: 'center',
  },
  buttonDisabled: {
    backgroundColor: '#A0D1EC',
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  aviso: {
    fontSize: 16,
    color: '#999',
    textAlign: 'center',
    paddingHorizontal: 20,
  },
});