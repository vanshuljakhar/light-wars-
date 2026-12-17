# Pulse 3.5.0 • Android 8 and up

Use the same version on all phones and on any separate game server. For a quick local game, install the signed preview on each device, join the same Wi-Fi or hotspot, create a room and share the four-character code. Two to ten people can play. [UPDATE.md](UPDATE.md) covers the original package, web play and setup.

## Playing a match

- Look below the ammo counter for Opponents Out. It lists each opponent's remaining seconds during the four-second knockout. If the host is slow to confirm a return, an ellipsis replaces the time until the confirmation arrives.
- When tagged, the new recap shows who tagged you, their rank, the source, your score and the countdown to rejoin.
- Hold the shield control for up to three seconds. The host blocks incoming hits, stops attacks from the shielded player and cancels their pending gadget. Releasing starts a six-second recharge. Physical cover and hand gestures do not trigger the shield.
- Choose Flashbang or Nova Bomb under Locker → Gadgets. Both require an eligible opponent. A flash affects only that opponent for 2.4 seconds, with a short period of protection from repeat flashes. Select Settings → Display → Reduce flashes for a dim effect. Nova deals 145 of the standard 170 HP, once per life. A shield can block either effect.
- The host checks team, protection and life state. Target selection still relies on the playing device. Camera alignment, lighting, similar clothing and stale sensor readings can affect accuracy.

## Returning groups

After a completed Teams game, Leaderboard → Players shows previous teammates and opponents. The host can choose Restore Sides in a familiar lobby. The game balances the sides even when some people are missing. Players can still change sides in the lobby.

The app stores up to 60 recent players locally by their random play IDs, names, last side, time and match counts. Teams room members can see the shared IDs. These IDs do not authenticate a person. Settings → System → Remember players turns off future recording and sharing of your play ID. Forget All clears your local list and replaces your ID. Other phones keep their own records.

## Updates

The current release must be installed once. For future updates, run the bundled Node server or use a trusted server running the same code. Settings → Updates → Save & Check accepts an HTTPS origin or a private Wi-Fi IPv4 address with an HTTP port. Leave it empty to use the configured remote game server. Local code-only play has no default update service.

With automatic checks enabled, the app checks when you reach Home and periodically while Home is visible. It downloads a newer build automatically on unmetered networks. On a metered connection, choose Download. Android asks you to confirm installation. If Android opens a permission screen, allow installs from this app only if you trust the source, then return and tap Install again.

The app checks byte count, SHA-256, version code, package ID and signing certificate. The installer receives read access to the verified APK. The updater accepts files up to 128 MiB. It only works within one package and signing identity. Use the original package for releases that you sign yourself.

For each release, increment android/AndroidManifest.xml versionCode and versionName and match the version in server/package.json. Rebuild and sign with the same key. Copy the signed original to build/LightWarsAR.apk or the signed Pulse preview to build/LW-Preview-<version>.apk. Restart the server with matching metadata and files. The update routes are GET /api/update/<packageId> and GET /api/update/<packageId>/apk. Missing channels return 404. No external update service is deployed.

## Verification

The tests cover ten simulated players, host and guest reconnects, repeated events, team balancing, shield cooldowns, flash targeting, Nova damage, memory, knockout timers and respawn. The update test checks the real release endpoint and uses a simulated Android bridge in Chromium. The preview has v2 and v3 signatures and passes zipalign. Camera, sensor alignment, Wi-Fi discovery across physical phones, haptics and the Android installer still need testing on hardware.
