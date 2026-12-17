# LW Relay 3.4.0

Multiplayer fixes for the Horizon Android and browser clients, the phone host and the optional Node server.

## Play together

Use this version on every participating device for all of the fixes. For local play, connect to the same Wi-Fi or hotspot. One phone creates a room. Everyone else enters its four-character code. Use 2–10 players including the host. Teams needs at least one player on each side. The host phone needs to stay in the game.

For remote play, use the same updated server on each device. See [UPDATE.md](UPDATE.md) for setup and the original-package signing process. No public server is included or deployed. The signed Relay APK has a separate profile and application ID, com.lasertag.lightwars.relay.

## What changed

| Area | Behavior |
|---|---|
| Joining | Cancel a search and retry immediately. A late response from a previous connection cannot take over a newer one. Browser players get copy confirmation or a manual sharing prompt. |
| Local discovery | Search only while joining. Release the multicast lock when the search stops. The host sends Wi-Fi interface broadcasts as well as the general broadcast. |
| Short disconnects | During a running match the host reserves a seat for 10 seconds after it detects a dropped link. The client retries for up to 9 seconds using a private session key. LAN guests reuse the host address while lobby discovery is off. |
| Recovery | The server restores the existing seat, team, score, health, respawn state and remaining round time. An intentional departure frees the slot. Closing the host app ends phone-hosted play. A Node-hosted room can transfer ownership. |
| Match state | Events received while the view loads are queued. Round, life and sequence numbers protect new clients from stale and duplicate actions. The host applies game stats, cooldowns, gadget charges and respawns. |
| Timing | The host checks expiry before accepting play. A delayed tick cannot award an extra tag. Respawn checks run every 50 ms instead of once a second. Flash duration uses elapsed time. |
| Results | Rewards use the final standings, including events just before the deadline. Tied placements use the same logic in the live menu and final results. The next round waits for players to come back from results. |
| Rendering | The 77 model and finish combinations for player cards ship as WebP images. The live 3D view can adjust resolution under sustained load. The camera and HUD retain their resolution. A menu or elimination card lowers background 3D rendering to at most 10 FPS. |
| Throughput | The host batches heading updates and skips stale telemetry on busy sockets. Stationary phones send less often. The Android bridge drains up to 64 messages per call. Unchanged HUD state avoids repeated React updates. |
| Server | Silent WebSocket connections are checked, failed connections are cleaned up and leaderboard file writes are grouped and committed by atomic rename. |

## Measured network traffic

The test replayed 30 seconds of staggered samples from ten simulated players against the saved 3.3.0 room engine and the 3.4.0 engine. Each player received heading updates for every other player.

| Players moving | Earlier messages | Relay messages | Reduction | Earlier payload bytes | Relay payload bytes |
|---|---:|---:|---:|---:|---:|
| 0 of 10 | 10,800 | 2,311 | 78.6% | 793,800 | 154,923 |
| 5 of 10 | 10,800 | 4,959 | 54.1% | 797,571 | 331,945 |
| 10 of 10 | 10,800 | 5,999 | 44.5% | 796,212 | 410,765 |

This counts outgoing heading messages and JSON bytes only. It excludes framing, incoming updates, match events and clock traffic. It measures the room engine under a controlled workload. It does not predict end-to-end latency, battery use or frame rates on a phone. Batching trades up to one nominal 50 ms scheduling interval for fewer deliveries. Damage, scores and eliminations bypass that queue.

## Verification and limits

Automated checks cover ten live local WebSocket clients, an eleventh join, retries, cancellation, reconnects, roster and HP restoration, grace expiry, rematches, score deadlines, duplicate events, two Chromium players, a simulated Android bridge, Java loopback sockets and 1,200 ordered native messages across 16 connections. The source archive includes the tests. Run node tests/traffic.mjs from the project root for the Relay figures. Supply the earlier RoomServer.mjs path as an argument to replay the comparison.

Use a trusted network. LAN play has no account authentication or transport encryption. Older clients use compatibility rules. Do not use this as a competitive anti-cheat service. Recovery needs the existing game process, a reachable host and a working route within the grace period. It cannot recover a killed app or a terminated phone host. Client isolation can block LAN discovery. Physical Wi-Fi, Android camera, gyro, audio, haptics, sustained performance and cross-device behavior still require real-device testing.
