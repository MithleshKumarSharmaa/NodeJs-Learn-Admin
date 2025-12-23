const Firebase = require('firebase-admin');

const serviceAccount = require('../drive-7bdfe-firebase-adminsdk-fbsvc-43e817c7a3.json');

const firebase = Firebase.initializeApp({
    credential: Firebase.credential.cert(serviceAccount),
    storageBucket: '',


});

module.exports = Firebase;