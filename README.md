# Light Wars AR · Pulse 3.5.0

An Android AR game for 2–10 players. Play Free for All or Teams on the same Wi-Fi network, or run the included Node.js server for remote games. The Android client layers a Three.js view over the phone camera. Camera frames stay on the device.

**[Download the signed Android preview](build/LW-Preview-3.5.0.apk)** · [Installation and builds](UPDATE.md) · [Gameplay and updates](PULSE.md) · [Verify APK checksums](SHA256SUMS)

![Two opponents counting down to respawn in a simulated Teams match](docs/screenshots/Pulse-Countdown.png)

## Start a local game

1. Install the signed LW Pulse preview on each Android phone running Android 8 or later. This preview uses a separate profile.
2. Join the same trusted Wi-Fi network or hotspot. Choose a mode, tap **Create Room** and share the four-character code.
3. Other players tap **Join With Code**. Once two or more players are in the lobby, the host can start the match. Keep the host phone active.

For the original Android package, sign the bundled unsigned APK with your existing signing key using [sign-update.sh](sign-update.sh). Keep the key and password private. No signing credentials are included.

## Run the web client and server

Use Node.js 22.13 or later. The compiled web client is included in the repository.

```sh
npm ci --prefix server --ignore-scripts
PORT=3000 node server/server.js
```

Open <http://localhost:3000> on the same computer. Use HTTPS for camera access on remote devices. The room code is for finding a game. Use a trusted network because the server has no account authentication.

## Project files

| Path | Contents |
| --- | --- |
| [app/src](app/src) | React screens, Three.js rendering, sound and shared multiplayer rules |
| [android](android) | Camera, sensors, LAN transport, updates and compiled web client |
| [server](server) | Node.js WebSocket server, leaderboard and update routes |
| [tests](tests) | Gameplay, browser, native transport and multiplayer checks |
| [tools](tools) | Audio and thumbnail generation |
| [build](build) | Signed Pulse preview and unsigned original package |

## Gameplay previews

| Shield active | Tagged recap | Gadget selection |
| --- | --- | --- |
| ![Shield blocking a hit](docs/screenshots/Pulse-Shield.png) | ![Tagged recap](docs/screenshots/Pulse-Tagged.png) | ![Gadgets](docs/screenshots/Pulse-Gadgets.png) |

The screenshots use a simulated camera background. See [Relay](RELAY.md) and [Horizon](HORIZON.md) for earlier changes and [third-party notices](THIRD_PARTY_NOTICES.txt) for library and font licenses.
