import { initializeApp } from 'firebase/app';

const firebaseConfig = {
  apiKey: 'AIzaSyBNyx5j2mPSOew6vnLq2MyNBgep0IYJb04',
  projectId: 'remindernotificationapp-62990',
  storageBucket: 'remindernotificationapp-62990.firebasestorage.app',
  messagingSenderId: '525021127574',
  appId: '1:525021127574:android:bd4d8537ec35a0a99973b7',
};

const app = initializeApp(firebaseConfig);

export default app;