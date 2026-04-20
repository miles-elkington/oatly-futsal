/* ============================================
   Firebase Configuration
   ============================================

   SETUP INSTRUCTIONS:
   1. Go to https://console.firebase.google.com
   2. Create a new project (e.g. "oatly-futsal")
   3. Go to Project Settings > General > Your apps > Add web app
   4. Copy the firebaseConfig object and paste it below
   5. Go to Realtime Database > Create Database > Start in TEST mode
   6. Your database URL will look like: https://your-project.firebaseio.com

   For test mode rules (open for 30 days):
   {
     "rules": {
       ".read": true,
       ".write": true
     }
   }
*/

const firebaseConfig = {
  apiKey: "AIzaSyDHArGPVLR8z3IatIdVW-qQZQAyFxsXya8",
  authDomain: "oatly-futsal.firebaseapp.com",
  databaseURL: "https://oatly-futsal-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "oatly-futsal",
  storageBucket: "oatly-futsal.firebasestorage.app",
  messagingSenderId: "280670610590",
  appId: "1:280670610590:web:9129805633040c5d26c78f"
};

// Initialize Firebase
firebase.initializeApp(firebaseConfig);
const db = firebase.database();

// Database references
const matchesRef = db.ref('matches');
const phaseRef = db.ref('phase');
