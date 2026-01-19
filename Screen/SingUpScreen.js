import React, { useContext, useState } from 'react';
import { View, TextInput, Text, StyleSheet, Pressable, ImageBackground } from 'react-native';
import { signUp } from '../API/sign';
import { UsernameContext, TokenContext } from '../Context/Context';

export default function SignUpScreen({ navigation }) {
  const [username, setUsername] = useContext(UsernameContext);
  const [token, setToken] = useContext(TokenContext);
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [erreur, setErreur] = useState('');

  const handleSignUp = () => {
    if (!password || !confirmPassword || !username) {
      setErreur("⚠️ Tous les champs doit être renseigné!");
      return;
    }
    else if (password !== confirmPassword) {
      setErreur('⚠️Les mots de passe ne correspondent pas');
      return;
    }

    signUp(username, password)
      .then((token) => {
        
        setUsername(username);
        setToken(token);
        //navigation.navigate('Home');
      })
      .catch((error) => {
        console.log('erreur', error)
        if (error.message && error.message.includes('already exists!')) {
          setErreur("Oups 🫣, Ce nom d'utilisateur est déjà pris. Veuillez en choisir un autre.");
        }
      });
  };

  return (
    <ImageBackground
      source={require('../assets/background1.avif')}
      style={styles.container}
      imageStyle={styles.imageBackground}
    >
      <View style={styles.card}>
        <Text style={styles.title}>👇Créez votre profil </Text>

        <TextInput
          placeholder="Nom d'utilisateur"
          value={username}
          onChangeText={setUsername}
          onSubmitEditing={handleSignUp}
          style={styles.input}
        />
        <TextInput
          placeholder="Mot de passe"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
          onSubmitEditing={handleSignUp}
          style={styles.input}
        />
        <TextInput
          placeholder="Confirmer le mot de passe"
          value={confirmPassword}
          onChangeText={setConfirmPassword}
          onSubmitEditing={handleSignUp}
          secureTextEntry
          style={styles.input}
        />

        {erreur ? (
          <Text style={styles.errorText}>{erreur}</Text>
        ) : null}

        <Pressable style={styles.buttonContainer} onPress={handleSignUp}>
          <Text style={styles.buttonText}>S'inscrire</Text>
        </Pressable>
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  imageBackground: {
    flex: 1,
    resizeMode: 'cover',
    justifyContent: 'center',
  },
  card: {
    backgroundColor: '#cbe9f3d3', // Updated background color with opacity
    padding: 30,
    borderRadius: 15,
    width: '85%',
    alignItems: 'center',
    shadowColor: '#000000ff', // Added strong shadow
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 5,
  },
  title: {
    fontSize: 32,
    fontWeight: '700',
    color: '#4e73df',
    marginBottom: 20,
    textAlign: 'center',
    letterSpacing: 1,
  },
  input: {
    borderWidth: 1,
    borderColor: '#bbdcf1d3',
    backgroundColor: 'rgba(255, 255, 255, 0)',
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 8,
    width: '100%',
    marginBottom: 15,
    fontSize: 16,
    shadowColor: '#3e4140ff',
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 2,
  },
  errorText: {
    color: 'red',
    marginBottom: 15,
    textAlign: 'center',
  },
  buttonContainer: {
    marginTop: 10,
    width: '80%',
    backgroundColor: '#4e73df',
    paddingVertical: 12,
    paddingHorizontal: 40,
    borderRadius: 8,
    elevation: 5,
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowRadius: 4,
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
  },
});
