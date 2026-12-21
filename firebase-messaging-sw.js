importScripts("https://www.gstatic.com/firebasejs/10.12.5/firebase-app-compat.js");
importScripts("https://www.gstatic.com/firebasejs/10.12.5/firebase-messaging-compat.js");

firebase.initializeApp({
  apiKey: "AIzaSyB4MdM7d2ljxmcQEiXnMlZ7o4h_nuLqJNM",
  authDomain: "himapsikologi-dashboard.firebaseapp.com",
  projectId: "himapsikologi-dashboard",
  storageBucket: "himapsikologi-dashboard.firebasestorage.app",
  messagingSenderId: "1013444817614",
  appId: "1:1013444817614:web:9df0cfb144e64863ce969f"
});

const messaging = firebase.messaging();

messaging.onBackgroundMessage((payload) => {
  const data = payload.data || {};
  const notif = payload.notification || {};
  const title = notif.title || data.title || "HIMAPSI Chat";
  const body = notif.body || data.body || "Ada pesan koordinasi baru.";
  self.registration.showNotification(title, {
    body,
    icon: "/icon-192.png",
    badge: "/icon-192.png",
    tag: data.channelId ? `himapsi-${data.channelId}` : "himapsi-chat",
    renotify: true,
    data: { url: data.url || "/" }
  });
});

self.addEventListener("notificationclick", (event) => {
  event.notification.close();
  const targetUrl = (event.notification.data && event.notification.data.url) || "/";
  event.waitUntil(
    clients.matchAll({ type: "window", includeUncontrolled: true }).then((windowClients) => {
      for (const client of windowClients) {
        if ("focus" in client) {
          return client.focus();
        }
      }
      if (clients.openWindow) return clients.openWindow(targetUrl);
    })
  );
});
