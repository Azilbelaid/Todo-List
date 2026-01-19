import React, { useContext } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import TodoListsScreen from '../Screen/TodoListsScreen';
import HomeScreen from '../Screen/HomeScreen';
import TodoListsDetailsScreen from '../Screen/TodoListsDetailsScreen';
import SignInScreen from '../Screen/SignInScreen';
import SignOutScreen from '../Screen/SignOutScreen';
import { TokenContext } from '../Context/Context';
import SignUpScreen from '../Screen/SingUpScreen';
import CompteScreen from '../Screen/CompteScreen';

import { createNativeStackNavigator } from '@react-navigation/native-stack';
const Stack = createNativeStackNavigator();

function NavigationTodo() {
  return (
    <Stack.Navigator initialRouteName="List">
      <Stack.Screen name="List" component={TodoListsScreen} />
      <Stack.Screen name="Details" component={TodoListsDetailsScreen} />
    </Stack.Navigator>
  );
}

const Tab = createBottomTabNavigator();

export default function Navigation() {
  const [token, setToken] = useContext(TokenContext);

  return (
    <NavigationContainer>
      {token == null ? (
        <Tab.Navigator
          screenOptions={{
            headerShown: false, // Masque l'en-tête si tu ne veux pas de barre de titre
            tabBarStyle: { backgroundColor: 'rgb(137, 221, 221)' }, // Applique la couleur de fond ici
          }}
        >
          <Tab.Screen name="SignIn" component={SignInScreen} />
          <Tab.Screen name="SignUp" component={SignUpScreen} />
        </Tab.Navigator>
      ) : (
        <Tab.Navigator
          screenOptions={{
            headerShown: false, // Masque l'en-tête si tu ne veux pas de barre de titre
            tabBarStyle: { backgroundColor: 'rgb(137, 221, 221)' }, // Applique la couleur de fond ici
          }}
        >
          <Tab.Screen name="Home" component={HomeScreen} />
          <Tab.Screen name="TodoLists" component={NavigationTodo} />
          <Tab.Screen name="SignOut" component={SignOutScreen} />
          <Tab.Screen name="Compte" component={CompteScreen} />
        </Tab.Navigator>
      )}
    </NavigationContainer>
  );
}
