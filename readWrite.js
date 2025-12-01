/*
 * readWrite.js
 * Exemple simple d'écriture d'un fichier en utilisant le module 'fs'.
 * Le code écrit "Hello World" dans `welcome.txt` de manière asynchrone.
 */

const fs = require('fs')

// writeFile est asynchrone : la callback reçoit une erreur si l'écriture échoue.
fs.writeFile("welcome.txt", "Hello World", (err)=>{
    err? console.log(err):console.log("created file")
})