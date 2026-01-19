import React, { useContext, useState } from 'react';
import { View, Text, TextInput, StyleSheet, Pressable, ImageBackground } from 'react-native';
import { UsernameContext, TokenContext } from '../Context/Context';
import { signIn } from '../API/sign';

export default function SignInScreen({ navigation }) {
  const [inputUsername, setInputUsername] = useState("");
  const [inputPass, setInputPass] = useState("");
  const [username, setUsername] = useContext(UsernameContext);
  const [token, setToken] = useContext(TokenContext);
  const [erreur, setErreur] = useState('');

  const onSubmit = () => {
    if (!inputUsername ) {
    setErreur("⚠️Le nom d'utilisateur doit être renseigné!");
    return; 
  }
    signIn(inputUsername, inputPass)
      .then(token => {
        setToken(token);
        setUsername(inputUsername);
      })
      .catch(err => {
        console.log('erreur ', err)
        if (err.message && err.message.includes('Incorrect password for user with')) {
          setErreur('Oups 🫣, quelque chose n\'a pas fonctionné. Essayez un autre mot de passe!');
        }else if(err.message && err.message.includes('not found')){
          setErreur('Oups 🫣, Utilisateur introuvable');
        }
         else {
          setErreur(err.message || 'Une erreur inconnue est survenue');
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
        <Text style={styles.title}>🌟 Bienvenue ! Connectez-vous</Text>


        <TextInput
          placeholder="Entrez votre nom d’utilisateur"
          value={inputUsername}
          onChangeText={setInputUsername}
          onSubmitEditing={onSubmit}
          style={styles.input}
        />
        <TextInput
          placeholder="Entrez votre mot de passe"
          value={inputPass}
          onChangeText={setInputPass}
          onSubmitEditing={onSubmit}
          secureTextEntry={true}
          style={styles.input}
        />

        <Text style={styles.err}>{erreur}</Text>

        <Pressable style={styles.buttonContainer} onPress={onSubmit}>
          <Text style={styles.buttonText}>Se connecter</Text>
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
    backgroundColor: '#cbe9f3d3', 
    padding: 30,
    borderRadius: 15,
    width: '85%',
    alignItems: 'center',
    shadowColor: '#000000ff', 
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
  err: {
    color: 'red',
    marginBottom: 15,
    paddingHorizontal: 10,
    textAlign: 'center',
  },
  buttonContainer: {
    backgroundColor: '#4e73df',
    paddingVertical: 12,
    paddingHorizontal: 40,
    borderRadius: 8,
    marginTop: 20,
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
