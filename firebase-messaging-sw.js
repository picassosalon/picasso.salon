importScripts("https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js");
importScripts("https://www.gstatic.com/firebasejs/10.12.2/firebase-messaging-compat.js");

firebase.initializeApp({
  apiKey: "AIzaSyAPhKwKFVw_6ds1W_unCCrrZ1DHUiXdmhY",
  authDomain: "picasso-barber.firebaseapp.com",
  projectId: "picasso-barber",
  storageBucket: "picasso-barber.firebasestorage.app",
  messagingSenderId: "555057160819",
  appId: "1:555057160819:web:53c06606d2cd0e82880006"
});

const messaging = firebase.messaging();

messaging.onBackgroundMessage((payload) => {
  const title = payload?.notification?.title || "Picasso — تذكير بموعدك ✂️";
  const body = payload?.notification?.body || "موعدك بعد 15 دقيقة تقريباً، بانتظارك!";

  self.registration.showNotification(title, {
    body,
    icon: "./icon-192.png",
    dir: "rtl",
    lang: "ar"
  });
});

self.addEventListener("notificationclick", (event) => {
  event.notification.close();
  event.waitUntil(
    clients.matchAll({ type: "window", includeUncontrolled: true }).then((clientList) => {
      for (const client of clientList) {
        if ("focus" in client) return client.focus();
      }
      if (clients.openWindow) return clients.openWindow("./");
    })
  );
});
