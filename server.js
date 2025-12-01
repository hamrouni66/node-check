/*
 * server.js
 * Serveur HTTP minimal en Node.js qui répond "Hello World".
 * Utiliser `node server.js` puis ouvrir http://localhost:3000 dans un navigateur.
 */

const http = require('http')

// Crée un serveur qui répond à toutes les requêtes avec un simple HTML
http.createServer((req, res) => {
  // Écrire le corps de la réponse et terminer la requête
  res.end("<h1>Hello World</h1>\n")
}).listen(3000); // Écoute sur le port 3000