#!/usr/bin/env bash
# Sign the existing aligned update with the original key on the phone.
set -euo pipefail
cd "$(dirname "$0")"
export PATH="/data/user/0/com.agy/files/usr/lib/jvm/java-21-openjdk/bin:$PATH"
key="${LW_KEYSTORE:-/data/user/0/com.agy/files/.gemini/antigravity-app/scratch/light-wars-ar/build/lightwars-release.jks}"
if [[ ! -f "$key" ]]; then
  echo "Set LW_KEYSTORE to your original signing keystore. No replacement key will be generated." >&2
  exit 1
fi
if [[ -z "${LW_KEYSTORE_PASS:-}" ]]; then
  read -rsp 'Original keystore password: ' LW_KEYSTORE_PASS
  echo
fi
export LW_KEYSTORE_PASS
out=build/LightWarsAR.apk
input="${1:-build/LightWarsAR-unsigned.apk}"
zipalign -c -p 4 "$input"
apksigner sign --ks "$key" --ks-key-alias lightwars --ks-pass env:LW_KEYSTORE_PASS \
  --key-pass env:LW_KEYSTORE_PASS --out "$out" "$input"
unset LW_KEYSTORE_PASS
apksigner verify --verbose "$out"
if [[ -d /storage/emulated/0/Download ]]; then
  cp "$out" /storage/emulated/0/Download/LightWarsAR-3.5.0.apk
fi
echo "Verified $out"
