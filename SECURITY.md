# Security Policy

## Reporting a vulnerability
Please do **not** open a public issue for security problems.
Contact the maintainer, **Ishraq Ahmed**, via [GitHub](https://github.com/ARIK-999) with details and steps to reproduce. You'll get a response as soon as possible.

## Notes
- Vanta has no backend and stores no user data; voice/chat are peer-to-peer over WebRTC (encrypted in transit by DTLS-SRTP).
- Never commit TURN credentials or API keys. Use `config.js` (gitignored) — see `config.example.js`.
- Room codes are the only access control in the open-source build; treat them like passwords and don't share them publicly.
