/*
 * email-sender.js
 * Exemple minimal d'envoi d'email avec nodemailer.
 * Usage: remplir les informations d'authentification ou utiliser des
 * variables d'environnement pour plus de sécurité.
 */

// Charge le module nodemailer pour envoyer des e-mails
let nodemailer = require('nodemailer');

// Crée un transporteur SMTP. Ici l'exemple utilise Gmail.
// NOTE: Ne laissez pas de mots de passe en clair dans le code. Préférez
// l'utilisation de variables d'environnement (process.env.EMAIL_USER, etc.).
let transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: 'youremail@gmail.com', // remplacer ou utiliser process.env
    pass: 'yourpassword'         // remplacer ou utiliser process.env
  }
});

// Options de l'e-mail à envoyer
let mailOptions = {
  from: 'youremail@gmail.com',
  to: 'myfriend@yahoo.com',
  subject: 'Sending Email using Node.js',
  text: 'That was easy!'
};

// Envoi de l'e-mail. La fonction de callback reçoit une erreur ou les infos
// de réponse du serveur SMTP. Ici on logge simplement le résultat.
transporter.sendMail(mailOptions, function(error, info){
  if (error) {
    console.log(error);
  } else {
    console.log('Email sent: ' + info.response);
  }
});