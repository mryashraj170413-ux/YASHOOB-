# Privacy Policy — YASHOOB

**Effective Date:** November 28, 2026  
**Application:** YASHOOB (*Discover More. Know More.*)  
**Package ID:** `com.yashoob.app`  
**Contact:** `yashrajyewale1713@gmail.com`

YASHOOB is built with a privacy-first architecture. We do not sell personal data, require mandatory account registration, or embed third-party advertising or behavioral analytics SDKs.

## 1. Data Stored Locally on Your Device
- Saved knowledge cards, facts, trending topics, generated video ideas, scripts, titles, SEO metadata, thumbnail concepts, and video prompts.
- Recently viewed history, theme preference (Dark/Light), optional display name, creator niche preference, and local feedback notes.
- This data resides locally on your device and is never uploaded to a third-party tracking server. You can erase all local data at any time via **Profile → Privacy Policy → Delete Local Data** or Android **App Info → Clear Storage**.

## 2. AI Processing & Google Search Grounding
- When you actively submit a prompt in AI Tools or trigger live trend/knowledge discovery, your topic text is sent over encrypted HTTPS to YASHOOB's backend server and forwarded securely to the Google Gemini API (using server-managed credentials).
- Prompts are processed transiently solely to generate and return your requested content.

## 3. Android Permissions
YASHOOB requests only the minimum network permissions required to function:
- `android.permission.INTERNET` — to communicate securely over HTTPS with YASHOOB's AI and grounded search endpoints.
- `android.permission.ACCESS_NETWORK_STATE` — to detect offline connectivity cleanly and display cached/curated content without errors.

YASHOOB does **not** request access to Camera, Microphone, Location, Contacts, Storage, or Phone State.

## 4. Children's Privacy
YASHOOB is intended for general audiences and creators aged 13 and older. We do not knowingly collect personal information from children.

## 5. Public Privacy Policy Endpoint
The live web version of this Privacy Policy is served at `/privacy-policy` on your deployed YASHOOB server for direct linking in Google Play Console.
