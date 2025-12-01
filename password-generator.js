/*
 * password-generator.js
 * Exemple d'utilisation du module 'generate-password' pour créer un mot de passe
 * aléatoire. Peut être utilisé pour générer des mots de passe temporaires.
 */

// Charge le générateur de mot de passe
var generator = require('generate-password');

// Génère un mot de passe de longueur 10 incluant des chiffres
var password = generator.generate({
	length: 10,
	numbers: true
});

// Exemple de sortie possible: 'uEyMTw32v9'
console.log(password);