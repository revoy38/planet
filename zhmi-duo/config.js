// При локальном запуске npm start использует собственный сервер WebSocket.
window.ARCADE_SERVER = location.hostname === 'revoy38.github.io'
  ? 'https://zhmi-match-revoy38.scenteddew16.chatgpt.site'
  : ''
