# Vanta Architecture

## Overview
Vanta is a zero-backend, single-file web app (`index.html`) for peer-to-peer
gaming voice chat. There is no application server, database, or account system.

## Components
| Piece | Technology | Role |
|---|---|---|
| UI | HTML + Tailwind CDN + vanilla JS | Lobby, room, chat, device controls |
| Signaling | PeerJS (public cloud broker by default) | Room codes, connection setup only |
| Voice | WebRTC media channels (mesh) | Direct device-to-device audio |
| Chat/presence | WebRTC data channels | Messages, mute state, reactions |
| NAT traversal | Public STUN; optional TURN via `config.js` | Connectivity behind NAT/CGNAT |

## Connection flow
1. Host creates a PeerJS peer; its ID becomes the room code.
2. Guests connect to the host ID; the host introduces members to each other.
3. Every pair opens a WebRTC media + data connection (full mesh).
4. Audio processing (echo cancellation, noise suppression, gain) uses
   `getUserMedia` constraints; speaking detection uses WebAudio analysers.

## Scaling note
Full mesh is ideal for squads (roughly 2–6 people). Larger rooms would need
an SFU; that is on the roadmap as an optional mode, not a requirement.

## Privacy
No accounts, no tracking, no stored voice/chat. Display name is kept only in
the browser's `localStorage`. WebRTC media is encrypted in transit (DTLS-SRTP).

## Known platform limits
- Microphone requires HTTPS or localhost.
- iOS Safari restricts background microphone use; keep Vanta in the foreground
  or use split-screen/PiP where available.
- Strict CGNAT networks may need a TURN relay (see `config.example.js`).
