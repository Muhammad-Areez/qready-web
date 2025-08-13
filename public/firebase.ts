// // firebase.ts
// import { initializeApp } from "firebase/app";
// import { getAnalytics } from "firebase/analytics";
// import { getMessaging } from "firebase/messaging";

// // Firebase config
// const firebaseConfig = {
//   apiKey: "AIzaSyCM6q-65q7_4_Ut1dSCp_rugAxW6hhhPcg",
//   authDomain: "qready-1d602.firebaseapp.com",
//   projectId: "qready-1d602",
//   storageBucket: "qready-1d602.appspot.com", // ✅ fixed here
//   messagingSenderId: "102623995109",
//   appId: "1:102623995109:web:dfa3e03c0bf0ce1127e00c",
//   measurementId: "G-7GQYB26KT5"
// }; 

// // Initialize Firebase
// const app = initializeApp(firebaseConfig);
// const analytics = getAnalytics(app);

// // ✅ Initialize Firebase Messaging
// const messaging = getMessaging(app);

// export { messaging };

import { initializeApp } from "firebase/app";

// Firebase SDKs should only be used in the browser.
let analytics: any = null;
let messaging: any = null;

const firebaseConfig = {
  apiKey: "AIzaSyCM6q-65q7_4_Ut1dSCp_rugAxW6hhhPcg",
  authDomain: "qready-1d602.firebaseapp.com",
  projectId: "qready-1d602",
  storageBucket: "qready-1d602.appspot.com",
  messagingSenderId: "102623995109",
  appId: "1:102623995109:web:dfa3e03c0bf0ce1127e00c",
  measurementId: "G-7GQYB26KT5",
};

const app = initializeApp(firebaseConfig);

if (typeof window !== "undefined") {
  // Firebase Analytics
  import("firebase/analytics").then(async ({ getAnalytics, isSupported }) => {
    const supported = await isSupported();
    if (supported) {
      analytics = getAnalytics(app);
    }
  });

  // Firebase Messaging
  import("firebase/messaging").then(({ getMessaging }) => {
    messaging = getMessaging(app);
  });
}

export { app, analytics, messaging };