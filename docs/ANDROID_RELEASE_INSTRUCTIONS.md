# YASHOOB — Android Build, Signing & Play Store Release Guide

> **Environment Status Note:** This project was audited, hardened, and prepared inside a Node.js web sandbox where Java JDK and the Android SDK (`gradle` / `adb`) are not installed. Therefore, `.apk` and `.aab` binaries have **not** been compiled here and must be built on your local machine (or CI runner) with Android Studio / JDK 17 + Android SDK 35.

---

## 1. What Is Already Configured

- **Package ID:** `com.yashoob.app`
- **Version:** `versionName "1.0.0"`, `versionCode 1`
- **SDK Targets:** `compileSdk 35`, `targetSdk 35`, `minSdk 24`
- **Security:** `usesCleartextTraffic="false"`, `network_security_config.xml` enforcing HTTPS, `allowBackup="false"`, minimal permissions (`INTERNET`, `ACCESS_NETWORK_STATE`), and R8 shrinking (`minifyEnabled true`, `shrinkResources true`).
- **Signing Hygiene:** `android/app/build.gradle` reads credentials from `android/keystore.properties` (gitignored) or environment variables. No passwords or keys exist in source control.
- **Privacy Policy URL:** Served live at `/privacy-policy` on the Express backend (`server.ts`).
- **Digital Asset Links:** Served at `/.well-known/assetlinks.json` when `ANDROID_SHA256_FINGERPRINT` is set.

---

## 2. Prerequisites on Your Local Machine

1. **Java Development Kit (JDK 17)**
2. **Android Studio (Ladybug or newer)** with **Android SDK Platform 35** and **Android SDK Build-Tools 35.0.0**
3. **Production Backend URL:** Ensure your full-stack YASHOOB server (`server.ts` + built `dist/`) is deployed over HTTPS (e.g., Cloud Run) with `GEMINI_API_KEY` set in environment secrets.

---

## 3. Generate Your Upload Keystore (One-Time)

Run this in your terminal (keep the `.keystore` file backed up safely outside git):

```bash
keytool -genkey -v \
  -keystore android/yashoob-upload.keystore \
  -alias yashoob-release \
  -keyalg RSA \
  -keysize 2048 \
  -validity 10000
```

Create `android/keystore.properties` from the template (`android/keystore.properties.example`):

```properties
storeFile=../yashoob-upload.keystore
storePassword=YOUR_STORE_PASSWORD
keyAlias=yashoob-release
keyPassword=YOUR_KEY_PASSWORD
```

---

## 4. Build Debug APK & Signed Release AAB

### Option A: Android Studio
1. Open the `/android` folder in Android Studio.
2. Let Gradle sync complete.
3. For testing on your Android phone: **Build → Build Bundle(s) / APK(s) → Build APK(s)** (`android/app/build/outputs/apk/debug/app-debug.apk`).
4. For Google Play Store: **Build → Generate Signed Bundle / APK → Android App Bundle** (`android/app/build/outputs/bundle/release/app-release.aab`).

### Option B: Command Line (Gradle)
From `/android` (with `gradle` or Gradle wrapper installed):

```bash
# Set your live deployed HTTPS URL if different from default
export YASHOOB_APP_URL="https://ais-pre-hhc7w3lwanu4pftpfuo3f6-1021628647835.asia-east1.run.app"

# 1. Build Debug APK for physical Android testing
gradle assembleDebug

# Install on connected Android phone via USB debugging
adb install -r app/build/outputs/apk/debug/app-debug.apk

# 2. Build Signed Release Android App Bundle (.aab) for Google Play Console
gradle bundleRelease
```

The signed upload bundle will be generated at:
`android/app/build/outputs/bundle/release/app-release.aab`

---

## 5. Pre-Submission Device Verification Checklist

Before submitting `app-release.aab` to Google Play Console (Internal Testing → Production):
- [ ] Install `app-debug.apk` on a physical Android phone and verify splash screen launches cleanly into YASHOOB.
- [ ] Test all 5 tabs (`Home`, `Explore`, `AI Tools`, `Saved`, `Profile`).
- [ ] Test at least one generation in all 6 AI tools (`Video Ideas`, `Script Writer`, `Titles`, `YouTube SEO`, `Thumbnails`, `Video Prompts`) and `Discover Live Trends`.
- [ ] Test Airplane Mode to verify offline banner / retry screen works without crashing.
- [ ] Capture 4–6 clean portrait screenshots (`1080×1920`) for Google Play Store listing.
- [ ] Upload `app-icon-512x512.png`, `feature-graphic-1024x500.png`, screenshots, listing text (`/docs/PLAY_STORE_LISTING.md`), and live `/privacy-policy` URL in Google Play Console.
