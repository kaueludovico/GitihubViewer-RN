import React, {useState} from 'react';
import {
  ActivityIndicator,
  Alert,
  Button,
  SafeAreaView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';

export default function App() {
  const [username, setUsername] = useState('');
  const [loading, setLoading] = useState(false);

  const fetchRepos = async () => {
    const trimmed = username.trim();

    if (!trimmed) {
      Alert.alert('Atenção', 'Digite um nome de usuário.');
      return;
    }

    setLoading(true);

    try {
      const response = await fetch(
        `https://api.github.com/users/${trimmed}/repos?per_page=100&sort=updated`,
      );

      if (!response.ok) {
        if (response.status === 404) {
          Alert.alert('Erro', 'Usuário não encontrado.');
        } else {
          Alert.alert('Erro', `Erro na requisição: ${response.status}`);
        }
        return;
      }

      const repos = await response.json();

      console.log(`\n===== REPOS DE @${trimmed} (${repos.length} total) =====`);
      repos.forEach((repo: any, index: number) => {
        console.log(`${index + 1}. ${repo.full_name} ⭐ ${repo.stargazers_count}`);
      });
      console.log('================================================\n');

      Alert.alert(
        'Sucesso!',
        `${repos.length} repositórios encontrados para @${trimmed}.\nVeja o console para a lista completa!`,
      );
    } catch (error) {
      console.error('Erro ao buscar repos:', error);
      Alert.alert('Erro', 'Falha na conexão. Verifique sua internet.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>GitHub Viewer</Text>
      <Text style={styles.subtitle}>Busque repositórios públicos</Text>

      <View style={styles.form}>
        <TextInput
          style={styles.input}
          placeholder="Nome de usuário do GitHub"
          placeholderTextColor="#888"
          value={username}
          onChangeText={setUsername}
          autoCapitalize="none"
          autoCorrect={false}
          onSubmitEditing={fetchRepos}
          returnKeyType="search"
        />

        {loading ? (
          <ActivityIndicator size="large" color="#238636" style={styles.loader} />
        ) : (
          <Button title="Buscar Repositórios" onPress={fetchRepos} color="#238636" />
        )}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0d1117',
    paddingHorizontal: 24,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#e6edf3',
    marginTop: 60,
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#8b949e',
    marginBottom: 40,
  },
  form: {
    gap: 16,
  },
  input: {
    backgroundColor: '#161b22',
    borderWidth: 1,
    borderColor: '#30363d',
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 16,
    color: '#e6edf3',
  },
  loader: {
    marginTop: 8,
  },
});