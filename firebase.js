const firebaseConfig = {
  apiKey: "AIzaSyDoA0ulYN-gzHFbNKDPmKwRbEDmrKoKya0",
  authDomain: "quiz-app-c4502.firebaseapp.com",
  projectId: "quiz-app-c4502",
  storageBucket: "quiz-app-c4502.firebasestorage.app",
  messagingSenderId: "851053379679",
  appId: "1:851053379679:web:f8428d65f422953c595bea",
  measurementId: "G-7SECY8Y73N"
};

// Initialize Firebase (using Firebase v8 global namespace loaded via CDN)
if (typeof firebase === "undefined") {
  console.error("Firebase SDK not found. Make sure Firebase scripts are included before this file.");
} else {
  firebase.initializeApp(firebaseConfig);
  if (firebase.analytics) {
    try { firebase.analytics(); } catch (e) { console.warn('Analytics init failed', e); }
  }
}

// Firestore reference
let db = null;
if (typeof firebase !== "undefined" && firebase.firestore) {
  db = firebase.firestore();
}

// Save quiz result to Firestore
function saveResult(topic, score) {
  if (!db) {
    return Promise.reject(new Error('Firestore not initialized'));
  }
  return db.collection('results').add({
    topic: topic,
    score: score,
    createdAt: firebase.firestore.FieldValue.serverTimestamp()
  });
}

// Expose helper globally for existing code
window.saveResult = saveResult;