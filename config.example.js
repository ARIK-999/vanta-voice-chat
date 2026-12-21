// Vanta optional configuration — copy to config.js and fill in YOUR values.
// config.js is gitignored: never commit real credentials.
window.VANTA_CONFIG = {
  // Extra ICE servers, e.g. your own TURN relay for strict NAT / CGNAT.
  // Get TURN from Cloudflare Realtime, Twilio, coturn (self-hosted), etc.
  iceServers: [
    // { urls: "turn:your-turn-server.example.com:3478", username: "YOUR_USERNAME", credential: "YOUR_CREDENTIAL" },
    // { urls: "turns:your-turn-server.example.com:5349", username: "YOUR_USERNAME", credential: "YOUR_CREDENTIAL" }
  ]
};
