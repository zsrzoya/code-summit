// Google sign-in settings from the Code Summit Firebase project.
// These values are meant to be public. The rules in firestore.rules keep each player's data private.
// Set this to null to switch sign-in off. The game then works as normal without the button.
window.FIREBASE_CONFIG = {
  apiKey: "AIzaSyBkLsqYmu843z0ilX_f_c_c_i5W5a7Stow",
  authDomain: "code-summit-88adb.firebaseapp.com",
  projectId: "code-summit-88adb",
  storageBucket: "code-summit-88adb.firebasestorage.app",
  messagingSenderId: "426575538425",
  appId: "1:426575538425:web:9b14497d655756f6341a28"
};

// Lets people use any email and a password as well as Google.
// Turn this on only after enabling Email/Password in Firebase, under Authentication, Sign-in method.
window.EMAIL_LOGIN = false;
