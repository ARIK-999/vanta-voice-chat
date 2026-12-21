<div align="center">

![Vanta — Free gaming voice chat](docs/banner.png)

# 🎙️ Vanta

### Free gaming voice chat. No signup. No install. Just talk.

**Vanta is a free, open-source, peer-to-peer WebRTC voice chat built for gaming squads** — a lightweight **Discord alternative** that runs entirely in the browser. Create a room, share the code, and your whole squad is talking in seconds. No account, no app download, no server bill.

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
[![WebRTC](https://img.shields.io/badge/WebRTC-Peer--to--Peer-blue.svg)](https://webrtc.org)
[![PeerJS](https://img.shields.io/badge/Built%20with-PeerJS-orange.svg)](https://peerjs.com)
[![No Signup](https://img.shields.io/badge/Signup-None%20required-green.svg)](#quick-start)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](CONTRIBUTING.md)
[![GitHub stars](https://img.shields.io/github/stars/ARIK-999/vanta-voice-chat?style=social)](https://github.com/ARIK-999/vanta-voice-chat)

**[▶ Live Demo](https://vanta.piixen.com)** · [Report a Bug](https://github.com/ARIK-999/vanta-voice-chat/issues) · [Request a Feature](https://github.com/ARIK-999/vanta-voice-chat/issues)

<!-- TODO: add screenshot — docs/screenshot.png (lobby + active room, phone width) -->
<!-- ![Vanta screenshot](docs/screenshot.png) -->

</div>

---

## Why Vanta?

Discord is great — until you just want four friends in a voice room *right now*, on phones, mid-game, without accounts, servers, bots, and bloat. Vanta does exactly one thing, fast:

- ⚡ **Instant rooms** — create a room, get a code, share it. Done.
- 🔒 **Peer-to-peer** — voice goes directly between devices over WebRTC. No voice server in the middle.
- 🆓 **Completely free** — static hosting, zero backend cost.
- 📱 **Mobile-first** — designed for phone gaming squads (Android + iPhone browsers).
- 🚫 **No signup** — pick a display name and talk.

## Features

- 🎧 Live squad voice chat (WebRTC mesh via PeerJS)
- 💬 In-room text chat
- 🔇 Mute / unmute with speaking indicators and mic level meter
- 👥 Member list with per-member volume control
- 🎛️ Microphone / output device switching (TWS, Bluetooth, speaker where supported)
- 🔔 Join sounds and reactions
- 🔁 Auto-reconnect for signaling drops
- 🌙 Dark, distraction-free industrial UI (DM Sans + IBM Plex Mono)
- 📦 Single HTML file — no build step, no framework, no dependencies to install

## How It Works

```
┌─────────┐   PeerJS signaling   ┌─────────┐
│ Player A │◄────────────────────►│ Player B │
└────┬─────┘   (room code only)   └────┬─────┘
     │                                 │
     └────── WebRTC voice (P2P) ───────┘
              STUN for NAT traversal
```

1. The host creates a room and gets a short room code (their PeerJS ID).
2. Teammates join with the code; PeerJS handles signaling only.
3. Voice and chat flow **peer-to-peer** over WebRTC data/media channels.
4. Public STUN servers help devices find each other behind NAT. For strict networks (CGNAT), add your own TURN server — see [Configuration](#configuration).

Full details: [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md)

## Quick Start

No build. No install. Just serve the folder:

```bash
git clone https://github.com/ARIK-999/vanta-voice-chat.git
cd vanta-voice-chat
npx serve .        # or: python3 -m http.server 8000
```

Open `http://localhost:8000`, allow microphone access, create a room, share the code.

> ⚠️ Microphone access requires HTTPS (or `localhost`) — that's a browser rule, not a Vanta rule.

## Deploy Free (Cloudflare Pages)

1. Fork this repo.
2. [Cloudflare Pages](https://pages.cloudflare.com) → Create project → Connect your fork.
3. Build command: *(none)* · Output directory: `/`
4. Deploy. You get HTTPS + a free `*.pages.dev` URL instantly.

Also works on GitHub Pages, Netlify, Vercel, or any static host.

## Configuration

Vanta works out of the box with public STUN servers. To add your own **TURN relay** (recommended if teammates on mobile data can't connect) or a self-hosted PeerJS server:

```bash
cp config.example.js config.js   # then edit with YOUR values
```

Then uncomment the `config.js` script tag in `index.html`. **Never commit real credentials** — `config.js` is gitignored.

## Roadmap

- [ ] PWA install + service worker (background voice improvements)
- [ ] Screen sharing
- [ ] Push-to-talk mode
- [ ] Room passwords (client-side)
- [ ] Larger rooms via SFU mode (optional)
- [ ] Native Android wrapper

## Contributing

Issues and PRs are welcome — see [CONTRIBUTING.md](CONTRIBUTING.md). If Vanta helped your squad, a ⭐ star helps other gamers find it.

## License

[MIT](LICENSE) — free to use, fork, and ship.

## Author

Built by **[Ishraq Ahmed](https://ishraqahmedarik.com)** — founder of **[Piixen](https://piixen.com)** (custom jersey design studio).

- GitHub: [@ARIK-999](https://github.com/ARIK-999)
- Portfolio: [ishraqahmedarik.com](https://ishraqahmedarik.com)
- Piixen: [piixen.com](https://piixen.com)
- Support: [☕ Buy me a coffee](https://www.supportkori.com/ishraq)

---

<sub>Keywords: free Discord alternative · gaming voice chat · WebRTC voice chat · peer to peer voice chat · no signup voice chat · PeerJS · open source voice chat · squad voice · browser voice chat</sub>
