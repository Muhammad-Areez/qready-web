// This file must be in the public folder!
importScripts("https://www.gstatic.com/firebasejs/9.0.0/firebase-app-compat.js");
importScripts("https://www.gstatic.com/firebasejs/9.0.0/firebase-messaging-compat.js");

firebase.initializeApp({
  apiKey: "AIzaSyCM6q-65q7_4_Ut1dSCp_rugAxW6hhhPcg",
  authDomain: "qready-1d602.firebaseapp.com",
  projectId: "qready-1d602",
  storageBucket: "qready-1d602.appspot.com",
  messagingSenderId: "102623995109",
  appId: "1:102623995109:web:dfa3e03c0bf0ce1127e00c",
  measurementId: "G-7GQYB26KT5"
});

const messaging = firebase.messaging();

messaging.onBackgroundMessage(function (payload) {
  console.log("Received background message: ", payload);

  const { title, body } = payload.notification;

  self.registration.showNotification(title, {
    body,
    icon: "/firebase-logo.png", // You can use your own icon here
  });
});
