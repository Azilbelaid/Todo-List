import React, { useState, useEffect, useContext } from "react";
import { View, Text, FlatList, StyleSheet, Pressable, TextInput } from 'react-native';
import TodoItem from './TodoItem';
import { TokenContext } from '../Context/Context';
import { createTodo, getTodos, updateTodo, deleteTodo } from '../API/todo';

export default function TodoList(props) {
  const [token] = useContext(TokenContext);
  const [todos, setTodos] = useState([]);
  const [count, setCount] = useState(0);
  const [filter, setFilter] = useState("tout");
  const [content, setContent] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    setIsLoading(true);
    getTodos(props.todoListId, token)
      .then(items => {
        setTodos(items);
        setIsLoading(false);
      })
      .catch(err => {
        console.error("Erreur lors de la récupération des todos", err);
        setIsLoading(false);
      });
  }, [props.todoListId, token, isLoading]);

  useEffect(() => {
    setCount(todos.filter(item => item.done).length);
  }, [todos]);

  const toggleDone = (todoId, done) => {
    updateTodo(todoId, done, token)
      .then(
        setIsLoading(true)
      )
      .catch(err => {
        console.error('Erreur lors de la mise à jour du todo : ', err);
      });
  };

  const handDelete = (todoId) => {
    deleteTodo(todoId, token)
      .then(
        setIsLoading(true))
      .catch(console.error);
  };

  const creerTodo = () => {
    if (!content.trim()) {
      setError('Le contenu ne peut pas être vide');
      return;
    }
    createTodo(content, props.todoListId, token)
      .then(() => {
       setIsLoading(true)
        setContent('');
        setError('');
      })
      .catch((err) => {
        setError('Une erreur est survenue lors de la création de la todo');
        console.error('Erreur:', err);
      });
  };

  const filterTodos = () => {
    switch (filter) {
      case "enCours":
        return todos.filter(item => !item.done);
      case "fini":
        return todos.filter(item => item.done);
      default:
        return todos;
    }
  };

  const checkAll = () => {
    const updatedTodos = todos.map(todo => ({ ...todo, done: true }));
    setTodos(updatedTodos);
    updatedTodos.forEach(todo => toggleDone(todo.id, true));
  };

  const uncheckAll = () => {
    const updatedTodos = todos.map(todo => ({ ...todo, done: false }));
    setTodos(updatedTodos);
    updatedTodos.forEach(todo => toggleDone(todo.id, false));
  };

  // Calculer la progression
  const calculateProgress = () => {
    const completedTasks = todos.filter(item => item.done).length;
    const totalTasks = todos.length;
    return totalTasks > 0 ? (completedTasks / totalTasks) * 100 : 0;
  };

  return (
    <View style={styles.container}>
      <View style={styles.inputbox}>
        <TextInput
          onChangeText={setContent}
          placeholder="Ajoutez une nouvelle tâche"
          onSubmitEditing={creerTodo}
          value={content}
          style={styles.input}
        />
        <Pressable onPress={creerTodo} style={styles.button}>
          <Text style={styles.buttonInputText}>+</Text>
        </Pressable>
      </View>
      {error ? <Text style={styles.errorText}>{error}</Text> : null}

      <View style={styles.filterContainer}>
        {["tout", "enCours", "fini"].map(filterType => (
          <Pressable
            key={filterType}
            onPress={() => setFilter(filterType)}
            style={styles.button}
          >
            <Text style={styles.buttonText}>
              {filterType === "tout" ? "Tout" : filterType === "enCours" ? "En Cours" : "Terminé"}
            </Text>
          </Pressable>
        ))}
      </View>

      <View style={styles.filterContainer}>
        <Pressable onPress={checkAll} style={styles.button}>
          <Text style={styles.buttonText}>Tout cocher</Text>
        </Pressable>
        <Pressable onPress={uncheckAll} style={styles.button}>
          <Text style={styles.buttonText}>Tout décocher</Text>
        </Pressable>
      </View>


      <View style={styles.progressBarContainer}>
        <View
          style={[
            styles.progressBar,
            { width: `${calculateProgress()}%` },
          ]}
        />
      </View>
      <Text style={styles.progressText}>
        {Math.round(calculateProgress())}% Complété
      </Text>

      <FlatList
        data={filterTodos()}
        renderItem={({ item }) => (
          <TodoItem
            item={item}
            toggleDone={toggleDone}
            handDelete={handDelete}
            setIsLoading={setIsLoading}
          />
        )}
        contentContainerStyle={styles.flatListContainer}
      />

      <Text style={styles.counter}>
        Tâches terminées : {count} / {todos.length}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#cbe9f381',
    borderTopLeftRadius: 30,
    borderTopRightRadius: 10,
    shadowColor: '#000000ff',
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 5,
  },
  filterContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    borderRadius: 15,
    backgroundColor: '#cbe9f3d3',
    paddingHorizontal: 15,
    paddingVertical: 10,
    shadowColor: '#000000ff',
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 5,
  },
  inputbox: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    borderRadius: 15,
    backgroundColor: '#cbe9f3d3',
    paddingHorizontal: 15,
    paddingVertical: 10,
    shadowColor: '#000000ff',
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 5,
  },
  input: {
    fontSize: 16,
    height: 43,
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
  },
  buttonInput: {
    flex: 0.15,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 12,
    backgroundColor: "#007BFF",
    borderRadius: 8,
    height: 40,
  },
  buttonInputText: {
    color: "#fff",
    fontSize: 24,
    fontWeight: 'bold',
  },
  errorText: {
    color: 'red',
    fontSize: 14,
    marginVertical: 8,
  },
  button: {
    backgroundColor: '#4e73df',
    paddingVertical: 8,
    paddingHorizontal: 15,
    borderRadius: 8,
    alignItems: 'center',
    marginHorizontal: 5,
    elevation: 5,
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowRadius: 4,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  counter: {
    marginVertical: 10,
    fontWeight: "bold",
    fontSize: 16,
    color: "#333",
    textAlign: "center",
  },
  flatListContainer: {
    marginVertical: 10,
  },
  progressBarContainer: {
    width: "100%",
    height: 10,
    backgroundColor: "#e0e0e0",
    borderRadius: 5,
    marginBottom: 10,
    marginTop: 18,
  },
  progressBar: {
    height: "100%",
    backgroundColor: "#4caf50",
    borderRadius: 5,
  },
  progressText: {
    fontSize: 14,
    color: "#333",
    textAlign: "center",
  },
});
