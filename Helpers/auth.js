const API_URL = 'http://graphql.unicaen.fr:4000';

// Mutation pour se connecter (signIn)
const SIGN_IN = `
mutation SignIn($username: String!, $password: String!) {
  signIn(username: $username, password: $password)
}
`;

// Mutation pour s'inscrire (signUp)
const SIGN_UP = `
mutation SignUp($username: String!, $password: String!) {
  signUp(username: $username, password: $password)
}
`;

export function signIn(username, password) {
  return fetch(API_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      query: SIGN_IN,
      variables: {
        username: username,
        password: password,
      },
    }),
  })
    .then((response) => { return response.json()})
    .then((jsonResponse) => {
        //console.log("Réponse JSON de la mutation:", jsonResponse); // Log de la réponse JSON
      if (jsonResponse.errors != null) {
        throw jsonResponse.errors[0];
      }
      return jsonResponse.data.signIn; // Retourne le jeton
    })
    .catch((error) => {
      throw error; // Gère l'erreur
    });
}

export function signUp(username, password) {
  //console.log("Tentative d'inscription avec:", username, password); // Log pour vérifier les valeurs envoyées

  return fetch(API_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      query: SIGN_UP,
      variables: {
        username: username,
        password: password,
      },
    }),
  })
    .then((response) => {
      //console.log("Réponse brute du serveur:", response); // Log de la réponse brute du serveur
      return response.json(); // Traite la réponse en JSON
    })
    .then((jsonResponse) => {
      //console.log("Réponse JSON de la mutation:", jsonResponse); // Log de la réponse JSON
      if (jsonResponse.errors) {
        throw jsonResponse.errors[0]; // Si une erreur est renvoyée par l'API, on la lance
      }
      //console.log('Jeton reçu:', jsonResponse.data.signUp); // Affiche le jeton reçu
      return jsonResponse.data.signUp; // Retourne le jeton JWT
    })
    .catch((error) => {
      console.error("Erreur dans la fonction signUp:", error); // Log l'erreur
      throw error; // Propagation de l'erreur
    });
}
