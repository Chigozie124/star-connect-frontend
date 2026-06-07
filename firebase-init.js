(function () {
  const firebaseConfig = {
    apiKey: "AIzaSyAR2k-iMiskM37Z9PTTwdAkw7StgWnf8iQ",
    authDomain: "star-connect-com.firebaseapp.com",
    projectId: "star-connect-com",
    storageBucket: "star-connect-com.firebasestorage.app",
    messagingSenderId: "711105681601",
    appId: "1:711105681601:web:ad3bdb649b41974c165c40",
    measurementId: "G-PRK05H951C"
  };

  if (!firebase.apps.length) {
    firebase.initializeApp(firebaseConfig);
  }

  window.SC_FB = {
    auth: firebase.auth(),
    db: firebase.firestore()
  };
})();
