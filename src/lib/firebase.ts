import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: 'AIzaSyAuJzrHPQY_ibaPn-W0X-z243D0OUs32EI',
  authDomain: 'blahblahblah-8f678.firebaseapp.com',
  projectId: 'blahblahblah-8f678',
  storageBucket: 'blahblahblah-8f678.firebasestorage.app',
  messagingSenderId: '496516054001',
  appId: '1:496516054001:web:24b6092f56b674b4406250',
  measurementId: 'G-BJR4K065CS',
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
