if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker
      .register("/sw.js")
      .then((registration) => {
        console.log("Service Worker registered:", registration);
      })
      .catch((err) => {
        console.error("Service Worker registration failed:", err);
      });
  });
}
function requestNotificationPermission() {
  if ("Notification" in window) {
    Notification.requestPermission().then((permission) => {
      if (permission === "granted") {
        sendNotification();
      }
    });
  }
}

function sendNotification() {
  navigator.serviceWorker.ready.then((reg) => {
    reg.showNotification("Hello dari PWA!", {
      body: "Push Notification sederhana berhasil 🎉",
      icon: "icon-192.png",
    });
  });
}
