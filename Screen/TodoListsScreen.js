import React, { useState, useEffect, useContext } from "react";
import { View, Text, FlatList, StyleSheet, Pressable, ImageBackground, TextInput, Image } from 'react-native';
import Input from '../components/UI/Input';
import { TokenContext, UsernameContext } from '../Context/Context';
import { getTodoLists, deleteTodoList, updateTodoList } from '../API/todoList';


export default function TodoListsScreen({ navigation }) {
  const [token] = useContext(TokenContext);
  const [username] = useContext(UsernameContext);
  const [todoLists, setTodoLists] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showInput, setShowInput] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [editingId, setEditingId] = useState(null);

  const getLists = () => {
    setIsLoading(true);
    getTodoLists(username, token)
      .then(data => {
        setTodoLists(data);
        setIsLoading(false);
      })
      .catch(err => {
        setError(err.message || 'Une erreur inconnue est survenue');
        setIsLoading(false);
      });
  };

  useEffect(() => {
    getLists();
  }, []);

  const deleteTodoListIN_API = (todoListId) => {
    deleteTodoList(todoListId, token)
      .then(() => {
        setIsLoading(true)
      })
      .catch(console.error);
  };

  const handleCancelInput = () => {
    setShowInput(false);
  };

  const handleUpdateTitle = (todoListId) => {
    if (newTitle.trim()) {
      updateTodoList(todoListId, newTitle, token)
        .then(() => {
          setIsEditing(false);
          getLists();
        })
        .catch((err) => {
          console.error('Erreur lors de la mise à jour du titre', err);
          setError('Une erreur est survenue lors de la mise à jour');
        });
    } else {
      alert('Le titre ne peut pas être vide');
    }
  };

  return (
    <ImageBackground
      source={require('../assets/background1.avif')}
      style={styles.container}
      imageStyle={styles.imageBackground}
    >
      <Text style={styles.title}>💫 {username}, vous êtes au bon endroit !</Text>
      <Text style={styles.subtitle}>Aujourd'hui, vous allez accomplir des choses extraordinaires. On y va ! 💪</Text>

      {!showInput ? (
        <Pressable onPress={() => setShowInput(true)} style={styles.addButton}>
          <Text style={styles.addButtonText}>Créer une Todo Liste</Text>
        </Pressable>
      ) : (
        <View style={styles.inputContainer}>
          <Input setTodoLists={setTodoLists} setShowInput={setShowInput} />
          <Pressable onPress={handleCancelInput} style={styles.cancelButton}>
            <Text style={styles.cancelButtonText}>Réduire</Text>
          </Pressable>
        </View>
      )}

      {isLoading ? (
        <Text style={styles.loadingText}>Chargement...</Text>
      ) : (
        <>
          {error && <Text style={styles.error}>{error}</Text>}
          <FlatList
            data={todoLists}
            keyExtractor={(item) => item.id.toString()}
            renderItem={({ item }) => {
              return (
                <View style={styles.todoItem}>
                  <View style={styles.buttonContainer}>
                    {isEditing && editingId === item.id ? (
                      <View style={styles.content2}>
                        <TextInput
                          style={[styles.text_item, styles.input]}
                          value={newTitle}
                          onChangeText={setNewTitle}
                          onSubmitEditing={() => handleUpdateTitle(item.id)}  // Sauvegarde le titre
                          autoFocus
                        />
                        <Pressable onPress={() => handleUpdateTitle(item.id)} >
                          <Image source={require('../assets/fait.png')} style={styles.icon} />
                        </Pressable>
                      </View>
                    ) : (
                      <View style={styles.content2}>
                        <Text style={styles.todoTitle}>{item.title}</Text>
                        <Pressable onPress={() => { setIsEditing(true); setNewTitle(item.title); setEditingId(item.id); }} style={styles.editIcon}>
                          <Image source={require('../assets/modification.png')} style={styles.icon} />
                        </Pressable>
                      </View>
                    )}
                  </View>
                  <View style={styles.buttonContainer}>
                    <Pressable
                      onPress={() => navigation.navigate('Details', { id: item.id, title: item.title })}
                      style={[styles.button, styles.detailsButton]}
                    >
                      <Text style={styles.buttonText}>Détails</Text>
                    </Pressable>

                    <Pressable
                      onPress={() => deleteTodoListIN_API(item.id)}
                      style={[styles.button, styles.deleteButton]}
                    >
                      <Text style={styles.buttonText}>Supprimer</Text>
                    </Pressable>
                  </View>
                </View>
              );
            }}
          />
        </>
      )}
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    justifyContent: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.7)',
  },
  content2: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  text_item: {
    marginLeft: 10,
    flex: 1,
    fontSize: 16,
    color: '#03007A',
    fontWeight: "bold",
  },
  input: {
    fontSize: 16,
    height: 35,
    borderWidth: 1,
    borderColor: '#bbdcf1d3',
    backgroundColor: 'rgba(255, 255, 255, 0)',
    borderRadius: 8,
    width: '100%',
    fontSize: 16,
    shadowColor: '#3e4140ff',
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 2,
    marginBottom: 20,

  },
  icon: {
    height: 24,
    width: 24,
    marginBottom: 20,
  },
  imageBackground: {
    resizeMode: 'cover',
    flex: 1,
    justifyContent: 'center',
  },
  iconValide: {
    height: 35,
    width: 35,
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
  loadingText: {
    textAlign: 'center',
    fontSize: 18,
    color: '#666',
  },
  error: {
    color: 'red',
    textAlign: 'center',
    marginTop: 10,
  },
  todoItem: {
    marginBottom: 20,
    padding: 15,
    backgroundColor: '#cbe9f3d3',
    borderRadius: 10,
    shadowColor: '#000000ff',
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 5,
  },

  todoTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#03007A',
    marginBottom: 15,
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  button: {
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 10,
    elevation: 5,
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowRadius: 4,
  },
  detailsButton: {
    backgroundColor: '#4e73df',
    width: '45%',
  },
  deleteButton: {
    backgroundColor: '#FF6347',
    width: '45%',
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  addButton: {
    backgroundColor: '#4e73df',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 30,
  },
  addButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  inputContainer: {
    width: '100%',
    alignItems: 'center',
    marginBottom: 20,
  },
  cancelButton: {
    marginTop: 10,
    backgroundColor: '#FF6347',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 8,
    alignItems: 'center',
  },
  cancelButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  saveButton: {
    backgroundColor: '#4e73df',
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 8,
    marginLeft: 10,
  },
  saveButtonText: {
    color: '#fff',
    fontWeight: 'bold',
  },
});
