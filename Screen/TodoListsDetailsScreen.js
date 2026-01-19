import React, {useContext } from "react";
import { View, Text,  StyleSheet,  ImageBackground } from 'react-native';
import {  UsernameContext } from '../Context/Context';
import TodoList from '../components/TodoList';

export default function TodoListsDetailsScreen({ route }) {
  const [username] = useContext(UsernameContext);
  const todoListId = route.params.id;


  return (
    <ImageBackground
      source={require('../assets/background1.avif')}
      style={styles.container}
    >
      <View style={styles.header}>
        <Text style={styles.title}>
          Allez {username}, tu es au bon endroit ! 
          Ta liste {route.params.title}! 
        </Text>
      </View>

      <TodoList todoListId={todoListId} />
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    justifyContent: 'center',
  },
  header: {
    flexDirection: 'column',
    justifyContent: 'center',
    marginBottom: 20,
  },
  title: {
    fontSize: 32,
    fontWeight: '700',
    color: '#4e73df',
    marginBottom: 20,
    textAlign: 'center',
  },
});
