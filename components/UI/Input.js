import React, { useState, useContext } from "react";
import { View, TextInput, StyleSheet, Text, Pressable } from "react-native";
import { TokenContext, UsernameContext } from '../../Context/Context';
import { createTodoList } from '../../API/todoList';

export default function Input(props) {
  const [token, setToken] = useContext(TokenContext);
  const [username, setUsername] = useContext(UsernameContext);
  const [title, setTitle] = useState('');
  const [error, setError] = useState('');

  const creerListe = () => {
    if (title.trim() === "") {
      setError("Allez, un petit effort ! Renseignez d'abord votre nom d'utilisateur 😉");
    } else {
      createTodoList(username, title, token)
        .then(todoList => {
          props.setTodoLists(prevLists => [todoList, ...prevLists]);
          setTitle(''); 
          setError(''); 
        })
        .catch(err => {
          console.error(err);
          setError("Une erreur est survenue, veuillez réessayer.");
        });
    }
  };

  return (
    <View style={styles.container}>
      <TextInput
        onChangeText={setTitle}
        placeholder="Saisir ici le titre de la todo liste"
        onSubmitEditing={creerListe}
        value={title}
        style={styles.input}
      />

      {error ? <Text style={styles.err}>{error}</Text> : null}

      <Pressable onPress={creerListe} style={styles.button}>
        <Text style={styles.buttonText}>Créer une Todo Liste</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 15,
    backgroundColor: '#cbe9f3d3', 
    alignItems: 'center',
    marginBottom: 20, 
    borderRadius: 10, 
    shadowColor: '#000000ff', 
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 5, 
    width: '100%', 
  },
  input: {
    height: 45, 
    borderColor: '#bbdcf1d3', 
    borderWidth: 1,
    borderRadius: 8,
    paddingLeft: 10,
    width: '100%', 
    marginBottom: 15, 
    fontSize: 16,
    backgroundColor: 'rgba(255, 255, 255, 0)', 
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
  button: {
    backgroundColor: '#4e73df', 
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 20,
    elevation: 5,
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowRadius: 4,
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
});
