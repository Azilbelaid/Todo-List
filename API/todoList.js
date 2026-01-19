import API_URL from "./apiUrl.js"

import fetch from "node-fetch"

const CREATE_TODOLIST = `
mutation createTodoLists($input: [TodoListCreateInput!]!) {
  createTodoLists(input: $input) {
    todoLists {
      id
      owner {
        username
      }
      title
    }
  }
}`

export function createTodoList(username, title, token) {
  return fetch(API_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'authorization': 'Bearer ' + token
    },
    body: JSON.stringify({
      query: CREATE_TODOLIST,
      variables: {
        "input": [
          {
            "owner": {
              "connect": {
                "where": {
                  "username": username
                }
              }
            },
            "title": title
          }
        ]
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
      return jsonResponse.data.createTodoLists.todoLists[0]
    })
    .catch(error => {
      console.log('error API', error.message)
      throw error
    })
}

const TODOLISTS = `
query TodoLists($where: TodoListWhere) {
  todoLists(where: $where) {
    id
    title
  }
}
`
export function getTodoLists(username, token) {
  return fetch(API_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'authorization': 'Bearer ' + token
    },
    body: JSON.stringify({
      query: TODOLISTS,
      variables: {
        "where": {
          "owner": {
            "username": username
          }
        }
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
      return jsonResponse.data.todoLists
    })
    .catch(error => {
        console.log('error API', error.message)
      throw error
    })
}

const DELETE_TODOLIST = `
mutation DeleteTodoLists($where: TodoListWhere) {
  deleteTodoLists(where: $where) {
    nodesDeleted
  }
}
`

export function deleteTodoList(id, token) {
  return fetch(API_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'authorization': 'Bearer ' + token
    },
    body: JSON.stringify({
      query: DELETE_TODOLIST,
      variables: {
        "where": {
          "id": id
        }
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
      return jsonResponse.data.deleteTodoLists.nodesDeleted
    })
    .catch(error => {
        console.log('error API', error.message)
      throw error
    })
}

const UPDATE_TODO_LIST = `
mutation UpdateTodoLists($where: TodoListWhere, $update: TodoListUpdateInput) {
  updateTodoLists(where: $where, update: $update) {
    todoLists {
      id
      title
    }
  }
}
`;

export function updateTodoList(todoListId, newTitle, token) {
  return fetch(API_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'authorization': 'Bearer ' + token // Utilisation du token pour l'authentification
    },
    body: JSON.stringify({
      query: UPDATE_TODO_LIST,
      variables: {
        where: {
          id: todoListId
        },
        update: {
          title: newTitle // Mise à jour du titre de la TodoList
        }
      }
    })
  })
    .then(response => response.json())  // Conversion de la réponse en JSON
    .then(jsonResponse => {
      if (jsonResponse.errors != null) {
        throw jsonResponse.errors[0]; // Gérer les erreurs si elles existent
      }
      return jsonResponse.data.updateTodoLists.todoLists[0]; // Retourner la TodoList mise à jour
    })
    .catch(error => {
      console.log('Error updating TodoList:', error.message); // Log l'erreur si elle survient
      throw error;
    });
}
