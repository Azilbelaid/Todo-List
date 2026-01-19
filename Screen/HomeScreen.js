import React, { useContext } from 'react';
import { View, Text, StyleSheet, ImageBackground, Pressable } from 'react-native';
import { UsernameContext} from '../Context/Context';

export default function HomeScreen({ navigation }) {


  return (
    <UsernameContext.Consumer>
      {([username]) => {
        return (
          <ImageBackground
            source={require('../assets/background1.avif')}
            style={styles.container}
          >
            <View style={styles.card}>
              <Text style={styles.title}>🌟 Salut {username}, heureux de vous voir !</Text>
              <Text style={styles.subtitle}>
                Prêt à accomplir de grandes choses aujourd'hui ? Vous êtes sur la bonne voie ! 💪
              </Text>

              <Pressable 
                style={styles.buttonContainer} 
                onPress={() => navigation.navigate('TodoLists')}
              >
                <Text style={styles.buttonText}>Accéder à mes TodoLists</Text>
              </Pressable>
            </View>
          </ImageBackground>
        );
      }}
    </UsernameContext.Consumer>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#A9D8E6', 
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
  },
  subtitle: {
    fontSize: 20,
    color: '#333',
    marginBottom: 40,
    textAlign: 'center',
    fontStyle: 'italic',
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
