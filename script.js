

import { doc, setDoc,getFirestore,getDoc,deleteDoc,updateDoc } from "https://www.gstatic.com/firebasejs/12.8.0/firebase-firestore.js";
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.8.0/firebase-app.js";

const firebaseConfig = {
  apiKey: "AIzaSyCynS0fBEQNjZ51eRJS4GPHqBUJaZ8j2EA",
  authDomain: "ecommerce-217d0.firebaseapp.com",
  projectId: "ecommerce-217d0",
  storageBucket: "ecommerce-217d0.firebasestorage.app",
  messagingSenderId: "1063978456472",
  appId: "1:1063978456472:web:95e50d9f7a8b32e42a07ed"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

window.product = async () => {
  const title= document.getElementById("title").value;
  const brand= document.getElementById("brand").value;
  const quantity= document.getElementById("quantity").value;
  const quality= document.getElementById("quality").value;
  const price= document.getElementById("price").value;
  console.log("successful");
await setDoc(doc(db, "product", "macbook"), {
  name: title,
  brand: brand,
  quantity: quantity,
  quality: quality,
  price: price,
});

}
window.product1 = async () => {

const docRef = doc(db, "product", "macbook");
const docSnap = await getDoc(docRef);

if (docSnap.exists()) {
  console.log("Document data:", docSnap.data());
} else {
  // docSnap.data() will be undefined in this case
  console.log("No such document!");
}
}
window.cancel = async () => {
await deleteDoc(doc(db, "product", "macbook"));
}
window.edit = async () => {
const docRef = doc(db, "product", "macbook");
await updateDoc(docRef, {
    capital: true,
    population: 600000 
});

}