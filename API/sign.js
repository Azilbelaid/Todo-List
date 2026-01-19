import fetch from "node-fetch"

import API_URL from "./apiUrl.js"

const SIGN_IN = `
mutation SignIn($username: String!, $password: String!) {
  signIn(username: $username, password: $password)
}
`

const SIGN_UP = `
mutation SignUp($username: String!, $password: String!) {
  signUp(username: $username, password: $password)
}`


export function signIn(username, password) {
  return fetch(API_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      query: SIGN_IN,
      variables: {
        username: username,
        password: password
      }
    })
  })
    .then(response => {
      return response.json()
    })
    .then(jsonResponse => {
      if (jsonResponse.errors != null) {
        throw jsonResponse.errors[0]
      }
      return jsonResponse.data.signIn
    })
    .catch(error => {
      throw error
    })
}

export function signUp(username, password) {
  return fetch(API_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      query: SIGN_UP,
      variables: {
        username: username,
        password: password
      }
    })
  })
    .then(response => {
      return response.json()
    })
    .then(jsonResponse => {
      if (jsonResponse.errors != null) {
        throw jsonResponse.errors[0]
      }
      return jsonResponse.data.signUp
    })
    .catch(error => {
      throw error
    })
}

const DELETE_ACCOUNT = `
  mutation DeleteAccount($username: String!) {
    deleteUsers(where: { username: $username }) {
      nodesDeleted
      relationshipsDeleted
    }
  }
`;

export function deleteAccount(username, token) {
  return fetch(API_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`,  // Ajouter le token d'authentification
    },
    body: JSON.stringify({
      query: DELETE_ACCOUNT,
      variables: { username },
    }),
  })
    .then(response => response.json())
    .then(jsonResponse => {
      if (jsonResponse.errors) {
        throw jsonResponse.errors[0]; // Gestion des erreurs
      }
      return jsonResponse.data.deleteUsers; // Retourner la réponse avec le nombre de nœuds supprimés
    })
    .catch(error => {
      console.error('Erreur de suppression de compte:', error);
      throw error;
    });
}

const UPDATE_USERNAME = `
mutation UpdateUsername($where: UserWhere!, $update: UserUpdateInput!) {
  updateUsers(where: $where, update: $update) {
    users {
      id
      username
    }
  }
}
`;

export function updateUsername(currentUsername, newUsername, token) {
  return fetch(API_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`,  // Inclure le token d'authentification
    },
    body: JSON.stringify({
      query: UPDATE_USERNAME,
      variables: {
        where: { username: currentUsername }, // Ancien nom d'utilisateur
        update: { username: newUsername },    // Nouveau nom d'utilisateur
      },
    }),
  })
    .then(response => response.json())
    .then(jsonResponse => {
      if (jsonResponse.errors) {
        throw jsonResponse.errors[0];  // Gérer l'erreur si la mise à jour échoue
      }
      return jsonResponse.data.updateUsers.users[0]; // Retourner l'utilisateur mis à jour
    })
    .catch(error => {
      console.error('Erreur lors de la mise à jour du nom d\'utilisateur :', error);
      throw error;  // Propager l'erreur pour une gestion appropriée
    });
}





