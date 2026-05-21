// Importa funções do Firebase
import { initializeApp } from "firebase/app"

import { getFirestore } from "firebase/firestore"

import { getAuth } from "firebase/auth"

import { getStorage } from "firebase/storage"

// Config do Firebase
const firebaseConfig = {

  apiKey: "AIzaSyBFjtO1_ml-bzMaA-xQymK5haHfJbJ32wE",

  authDomain: "noov-59ea1.firebaseapp.com",

  projectId: "noov-59ea1",

  storageBucket: "noov-59ea1.firebasestorage.app",

  messagingSenderId: "23766594383",

  appId: "1:23766594383:web:487a77353cda5e2fef0b3a",

  measurementId: "G-FHQTFQVPK4"
}

// Inicializa app
const app = initializeApp(firebaseConfig)

// Exporta serviços
export const db = getFirestore(app)

export const auth = getAuth(app)

export const storage = getStorage(app)