// No caches, no auth tokens, no background microphone. Notifications never contain chat content.
self.addEventListener("push", (e) =>
  e.waitUntil(
    self.registration.showNotification("Между нами", {
      body: "В вашей переписке новое сообщение.",
      tag: "two-planets-chat",
      icon: new URL("./mark.svg", self.location.href).href,
    }),
  ),
);
self.addEventListener("notificationclick", (e) => {
  e.notification.close();
  e.waitUntil(
    (async () => {
      const url = new URL("./panel.html", self.location.href).href;
      for (const c of await clients.matchAll({
        type: "window",
        includeUncontrolled: true,
      }))
        if (c.url === url) return c.focus();
      return clients.openWindow(url);
    })(),
  );
});
