import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyBhhEbEJBplxZ9gVZqAQIs4Y0egizk-JKU",
  authDomain: "movie-review-platform.firebaseapp.com",
  projectId: "movie-review-platform",
  storageBucket: "movie-review-platform.appspot.com",
  messagingSenderId: "123456789012",
  appId: "1:123456789012:web:abcdef123456"
};

const firebaseApp = initializeApp(firebaseConfig);
const db = getFirestore(firebaseApp);
const auth = getAuth(firebaseApp);

export { db, auth };
