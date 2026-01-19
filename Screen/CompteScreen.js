import React, { useContext, useState } from 'react';
import { View, Text, TextInput, StyleSheet, Pressable, Alert } from 'react-native';
import { TokenContext, UsernameContext } from '../Context/Context';
import { updateUsername, deleteAccount } from '../API/sign'; // Assurez-vous d'avoir cette fonction pour mettre à jour le nom d'utilisateur

export default function CompteScreen({ navigation }) {
  const [username, setUsername] = useContext(UsernameContext);
  const [token, setToken] = useContext(TokenContext);
  const [newUsername, setNewUsername] = useState(username);
  const [error, setError] = useState('');

  // Fonction pour mettre à jour le nom d'utilisateur
  const handleUpdateUsername = () => {
    if (!newUsername.trim()) {
      setError('Le nom d\'utilisateur ne peut pas être vide');
      return;
    }

    updateUsername(username, newUsername, token) // Vous devez définir cette fonction dans votre API
      .then(() => {
        setUsername(newUsername); // Met à jour le nom d'utilisateur dans le contexte
        navigation.navigate('Home')
      })
      .catch((err) => {
        setError('Une erreur est survenue. Veuillez réessayer.');
        console.error(err);
      });
  };

  const handleDeleteAccount = () => {
    // Appel de la fonction deleteAccount pour supprimer le compte
    deleteAccount(username, token)
      .then(response => {
        
        setToken(null);  // Déconnecte l'utilisateur après la suppression
        
      })
      .catch(error => {
        Alert.alert("Erreur", "Une erreur est survenue lors de la suppression de votre compte.");
      });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>🔑 Gestion de Compte</Text>

      {/* Champ pour modifier le nom d'utilisateur */}
      <TextInput
        style={styles.input}
        placeholder="Nouveau nom d'utilisateur"
        value={newUsername}
        onSubmitEditing={handleUpdateUsername}
        onChangeText={setNewUsername}
      />
      <Text style={styles.err}>{error}</Text>

      <Pressable style={styles.buttonContainer} onPress={handleUpdateUsername}>
        <Text style={styles.buttonText}>Mettre à jour le nom</Text>
      </Pressable>

      {/* Bouton pour supprimer le compte */}
      <Pressable style={styles.deleteButton} onPress={handleDeleteAccount}>
        <Text style={styles.buttonText}>Supprimer mon compte</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#A9D8E6',
    padding: 20,
  },
  title: {
    fontSize: 32,
    fontWeight: '700',
    color: '#4e73df',
    marginBottom: 20,
    textAlign: 'center',
  },
  input: {
    width: '80%',
    padding: 12,
    borderRadius: 8,
    backgroundColor: '#fff',
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#ccc',
    fontSize: 16,
  },
  errorText: {
    color: 'red',
    fontSize: 14,
    marginBottom: 20,
  },
  buttonContainer: {
    backgroundColor: '#4e73df',
    paddingVertical: 12,
    paddingHorizontal: 40,
    borderRadius: 8,
    width: '80%',
    marginBottom: 20,
  },
  deleteButton: {
    backgroundColor: '#ec1212ff', // Rouge pour le bouton de suppression
    paddingVertical: 12,
    paddingHorizontal: 40,
    borderRadius: 8,
    width: '80%',
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
  },
});
