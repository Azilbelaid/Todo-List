import React, { useContext } from 'react';
import { View, Text, StyleSheet, ImageBackground, Pressable } from 'react-native';
import { TokenContext, UsernameContext } from '../Context/Context';


export default function SignOutScreen() {
  const [token, setToken] = useContext(TokenContext);
  const [username] = useContext(UsernameContext);

  const signOut = () => {
    setToken(null);
    // navigation.navigate('SignIn');
  };



  return (
    <ImageBackground
      source={require('../assets/background1.avif')}
      style={styles.container}
      imageStyle={styles.imageBackground}
    >
      <View style={styles.card}>
        <Text style={styles.title}>🔒 Déconnexion</Text>
        <Text style={styles.subtitle}>Êtes-vous sûr de vouloir vous déconnecter ?</Text>

        <Pressable style={styles.buttonContainer} onPress={signOut}>
          <Text style={styles.buttonText}>Se déconnecter</Text>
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
    backgroundColor: '#A9D8E6', // Same pastel blue as other screens
  },
  imageBackground: {
    flex: 1,
    resizeMode: 'cover',
    justifyContent: 'center',
  },
  card: {
    backgroundColor: '#cbe9f3d3', // Light card background
    padding: 30,
    borderRadius: 15,
    width: '85%',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 5,
  },
  title: {
    fontSize: 32,
    fontWeight: '700',
    color: '#4e73df', // Blue title color
    marginBottom: 20,
    textAlign: 'center',
    letterSpacing: 1,
  },
  subtitle: {
    fontSize: 18,
    color: '#555',
    textAlign: 'center',
    marginBottom: 30,
  },
  buttonContainer: {
    width: '80%',
    backgroundColor: '#ec1212ff', // Blue button color
    paddingVertical: 12,
    paddingHorizontal: 40,
    borderRadius: 8,
    elevation: 5,
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowRadius: 4,
    marginBottom: 20,
  },
  buttonContainerDelete: {
    width: '80%',
    backgroundColor: '#FF6347', // Red button for deleting account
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
