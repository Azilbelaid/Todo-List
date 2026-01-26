📋 Application de Gestion de Tâches (Todo App)

Une application mobile développée avec React Native permettant aux utilisateurs de gérer efficacement leurs listes de tâches.
Elle offre une interface simple, moderne et intuitive avec authentification, gestion complète des tâches et suivi de la progression.

🚀 Fonctionnalités
🔐 Authentification

Inscription (SignUp)

Connexion (SignIn)

Déconnexion

Suppression du compte utilisateur

🗂️ Gestion des Todo Lists

Création de listes de tâches

Modification du titre d’une liste

Suppression d’une liste

✅ Gestion des Tâches

Ajout, modification et suppression de tâches

Marquer une tâche comme terminée / non terminée

Filtres : toutes / en cours / terminées

Tout cocher / tout décocher

📊 Suivi de la progression (Bonus)

Barre de progression dynamique

Pourcentage de tâches complétées

Compteur de tâches terminées

⚠️ Gestion des erreurs (Bonus)

Gestion des erreurs API (connexion, création, suppression, etc.)

Messages d’erreur clairs pour l’utilisateur

🧩 Technologies utilisées

React Native

React Navigation

GraphQL

Node Fetch

Context API (gestion de l’état global)

API GraphQL UNICAEN

🏗️ Architecture du projet
📦 project
 ┣ 📂 API
 ┃ ┣ sign.js
 ┃ ┣ todo.js
 ┃ ┣ todoList.js
 ┃ ┗ apiUrl.js
 ┣ 📂 Context
 ┃ ┗ Context.js
 ┣ 📂 Screen
 ┃ ┣ SignInScreen.js
 ┃ ┣ SignUpScreen.js
 ┃ ┣ HomeScreen.js
 ┃ ┣ TodoListsScreen.js
 ┃ ┣ TodoListsDetailsScreen.js
 ┃ ┗ SignOutScreen.js
 ┣ 📂 components
 ┃ ┣ TodoItem.js
 ┃ ┣ TodoList.js
 ┃ ┗ UI/Input.js
 ┣ Navigation.js
 ┣ App.js
 ┗ README.md

▶️ Installation & Lancement
1️⃣ Cloner le projet
git clone https://github.com/ton-username/todo-app-react-native.git
cd todo-app-react-native

2️⃣ Installer les dépendances
npm install

3️⃣ Lancer l’application
npm start


Ou avec Expo si tu l’utilises :

expo start

🔑 API GraphQL

L’API GraphQL utilisée dans ce projet :

http://graphql.unicaen.fr:4000


➡️ appartient à la faculté et est fournie uniquement dans un cadre académique.

🔹 L’accès à cette API est restreint
🔹 Elle nécessite des droits internes
🔹 Il n’est pas possible de l’utiliser librement en dehors du contexte universitaire

👉 Par conséquent, le projet ne pourra pas être exécuté entièrement sans une API équivalente.

🛠️ Comment adapter le projet

Pour réutiliser ce projet, vous pouvez :

Créer votre propre API GraphQL (Node.js + Apollo Server)

Adapter les requêtes GraphQL existantes

Modifier le fichier :

apiUrl.js


pour pointer vers votre propre serveur


Les opérations implémentées :

Authentification (signIn / signUp)

CRUD TodoLists

CRUD Todos

Suppression de compte utilisateur

📈 Améliorations possibles

Ajout d’images aux tâches

Export des listes de tâches (PDF / CSV)

Mode sombre 🌙

Notifications de rappel ⏰

👨‍💻 Auteur

Nom : AZIL Belaid

Formation : Informatique

Projet académique – React Native & GraphQL

📄 Licence

Ce projet est réalisé dans un cadre pédagogique.
Libre d’utilisation à des fins éducatives.
