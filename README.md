# node-check

Petit projet Node.js avec plusieurs scripts utilitaires.

## Description
Ce dépôt contient des scripts Node.js simples : envoi d'e-mails, génération de mots de passe, manipulation de fichiers, et un serveur d'exemple. Le but principal est éducatif / utilitaire local.

## Structure du projet
- `email-sender.js`  - script d'exemple pour envoyer des emails (vérifier configuration avant usage).
- `hello-word.js`    - script de démonstration affichant "Hello World" (orthographe originale du fichier conservée).
- `password-generator.js` - génère un mot de passe aléatoire.
- `readWrite.js`     - lecture / écriture de fichiers d'exemple.
- `server.js`        - serveur HTTP simple.
- `welcome.txt`      - fichier texte exemple.
- `package.json`     - métadonnées du projet (s'il contient des dépendances ou des scripts npm).

## Prérequis
- Node.js 14+ installé (ou version LTS recommandée).

## Installation
Aucune dépendance externe n'est requise pour les scripts simples, sauf si `package.json` liste des modules. Pour être sûr, installez les dépendances (si présentes) :

```bash
cd c:/Users/Administrateur/Desktop/node-check
npm install
```

## Exécution des scripts
Exemples d'exécution :

```bash
node hello-word.js
node password-generator.js
node readWrite.js
node server.js
node email-sender.js   # nécessite configuration (auth, hôte, etc.)
```

## Vérification de la syntaxe
Pour vérifier rapidement qu'un fichier JS n'a pas d'erreurs de syntaxe, utilisez :

```bash
node --check hello-word.js
node --check password-generator.js
node --check readWrite.js
node --check server.js
node --check email-sender.js
```

(Remplacez les noms de fichiers selon vos besoins.)

## Contribuer
- Ajouter des tests simples pour chaque script.
- Ajouter des instructions de configuration pour `email-sender.js` (variables d'environnement, fichier de config).

## Auteur
Fichier ajouté pour clarifier le projet — contenu généré à la demande.

## Licence
Aucune licence spécifiée. Ajoutez-en une si vous comptez partager ce projet publiquement.
