const multer = require('multer');
const firebaseStorage = require('multer-firebase-storage');
const Firebase = require('./firebase.config');
const serviceAccount = require('../drive-7bdfe-firebase-adminsdk-fbsvc-43e817c7a3.json');

const storage = firebaseStorage({
    credential: Firebase.credential.cert(serviceAccount),
    bucketName: '',

});

const upload = multer({
    storage: storage,
    // limits: {
    //     fileSize: 1024 * 1024 * 5
    // }

});

module.exports = upload;


