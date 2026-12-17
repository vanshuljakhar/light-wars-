#!/usr/bin/env bash
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "$0")" && pwd)"
ANDROID_DIR="$ROOT_DIR/android"
BUILD_DIR="$ROOT_DIR/build"
JAVA_BIN="/data/user/0/com.agy/files/usr/lib/jvm/java-21-openjdk/bin"
export PATH="$JAVA_BIN:$PATH"
ANDROID_JAR="$ANDROID_DIR/android.jar"
export LW_KEYSTORE="${LW_KEYSTORE:-$BUILD_DIR/lightwars-release.jks}"

mkdir -p "$BUILD_DIR"/{res_compiled,gen,classes,dex}

echo "[1/7] Verifying bundled web engine in android/assets/www..."
if [ ! -f "$ANDROID_DIR/assets/www/index.html" ]; then
    echo "ERROR: android/assets/www/index.html missing. Build app/ first!"
    exit 1
fi

echo "[2/7] Generating multi-density launcher icons..."
ICON_SRC="$ANDROID_DIR/res/mipmap-xxxhdpi/ic_launcher.png"
for d in mipmap-xxhdpi mipmap-xhdpi mipmap-hdpi mipmap-mdpi; do
    cp -f "$ICON_SRC" "$ANDROID_DIR/res/$d/ic_launcher.png"
done

echo "[3/7] Compiling Android resources with aapt2..."
rm -rf "$BUILD_DIR/res_compiled" "$BUILD_DIR/gen" "$BUILD_DIR/classes" "$BUILD_DIR/dex"
mkdir -p "$BUILD_DIR"/{res_compiled,gen,classes,dex}
aapt2 compile --dir "$ANDROID_DIR/res" -o "$BUILD_DIR/res_compiled/res.zip"

echo "[4/7] Linking resources, manifest, and assets..."
aapt2 link \
    -o "$BUILD_DIR/unsigned.apk" \
    -I "$ANDROID_JAR" \
    --manifest "$ANDROID_DIR/AndroidManifest.xml" \
    --java "$BUILD_DIR/gen" \
    -A "$ANDROID_DIR/assets" \
    "$BUILD_DIR/res_compiled/res.zip"

echo "[5/7] Compiling Java sources with javac (Java 11 bytecode target)..."
JAVA_SOURCES=$(find "$ANDROID_DIR/src" "$BUILD_DIR/gen" -name "*.java")
"$JAVA_BIN/javac" \
    --release 11 \
    -classpath "$ANDROID_JAR" \
    -d "$BUILD_DIR/classes" \
    $JAVA_SOURCES

echo "[6/7] Converting bytecode to Dalvik DEX with d8..."
CLASS_FILES=$(find "$BUILD_DIR/classes" -name "*.class")
d8 \
    --min-api 26 \
    --lib "$ANDROID_JAR" \
    --output "$BUILD_DIR/dex" \
    $CLASS_FILES

echo "[7/7] Packaging, aligning, and signing LightWarsAR.apk..."
cp -f "$BUILD_DIR/unsigned.apk" "$BUILD_DIR/unaligned.apk"
python3 -c "
import zipfile
with zipfile.ZipFile('$BUILD_DIR/unaligned.apk', 'a', compression=zipfile.ZIP_DEFLATED) as zf:
    zf.write('$BUILD_DIR/dex/classes.dex', 'classes.dex')
"
zipalign -f -p 4 "$BUILD_DIR/unaligned.apk" "$BUILD_DIR/aligned.apk"

bash "$ROOT_DIR/sign-update.sh" "$BUILD_DIR/aligned.apk"
