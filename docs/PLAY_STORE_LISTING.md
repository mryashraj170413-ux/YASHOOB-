# YASHOOB — Google Play Store Listing & Compliance Kit

## 1. Store Listing Metadata

- **App Title (7 / 30 characters):**
  `YASHOOB`

- **Short Description (74 / 80 characters):**
  `Discover daily facts, grounded trends & AI video scripts for creators.`

- **Full Description (1,642 / 4,000 characters):**
  YASHOOB — Discover More. Know More.

  YASHOOB is your all-in-one knowledge discovery and AI creator studio built for curious minds and YouTube or Instagram creators. Learn fascinating verified insights every day, explore real web-grounded topics, and transform any idea into ready-to-record content in seconds.

  DISCOVER & LEARN
  • Daily Knowledge: Bite-sized insights across Science, Technology, History, Space, Nature, Inventions, and World cultures.
  • Amazing Facts: Visually illustrated discoveries with one-tap Copy, Share, Bookmark, and instant "Create Video" handoff.
  • Grounded Trending Topics: Fetch real web-grounded topics powered by Google Search with clickable source citations—never fabricated lists.
  • Offline Starter Library: Browse curated facts and your personal Saved Vault even without an internet connection.

  AI CREATOR STUDIO (6 INTEGRATED TOOLS)
  • AI Video Idea Generator: Tailored concepts for YouTube Shorts, Instagram Reels, and long-form videos.
  • AI Script Writer: Structured scripts organized into Hook, Introduction, Main Content, Ending, and Call to Action.
  • Title Generator: High-CTR title variations calibrated for clarity and curiosity.
  • YouTube SEO Tool: Complete descriptions, keywords, hashtags, comma-ready tags, and title suggestions.
  • Thumbnail Idea Generator: Concept art direction, overlay text, visual elements, focal layout, and color palettes.
  • AI Video Prompt Generator: Detailed cinematic prompts formatted for modern AI video tools.

  DESIGNED FOR FOCUS
  • Clean dark-navy and electric-blue interface with Light Mode toggle in Settings.
  • Local-first privacy with zero mandatory sign-in and no third-party ad trackers.

- **Recommended Categories:**
  - Primary Category: **Education**
  - Secondary Tag / Category: **Productivity** or **Video Players & Editors**

---

## 2. Store Listing Graphic Assets Included

- **App Icon (512 × 512 PNG):** `/play-store-assets/app-icon-512x512.png`
- **Feature Graphic (1024 × 500 PNG):** `/play-store-assets/feature-graphic-1024x500.png`
- **Phone & Tablet Screenshots:** Capture 4–6 screenshots from the running app at `1080×1920` (9:16 portrait) covering:
  1. Home Dashboard (Daily Featured Knowledge + Greeting + Quick Search)
  2. Explore Hub (Amazing Facts with Category Filters)
  3. Trending Topics (Live Google Search Grounding + Sources)
  4. AI Creator Studio (AI Script Writer structured output)
  5. Saved Library & Dark/Light Mode Settings

---

## 3. Privacy Policy URL & App Access

- **Privacy Policy URL (live endpoint on deployed server):**
  `https://<YOUR_APP_DOMAIN>/privacy-policy`
  *(In AI Studio Cloud Run deployment: `https://ais-pre-hhc7w3lwanu4pftpfuo3f6-1021628647835.asia-east1.run.app/privacy-policy`)*
- **App Access Instructions (Play Console Declaration):**
  *All functionality is available without special access.* YASHOOB does not require user login, test accounts, or subscriptions to review Home, Explore, AI Tools, Saved Library, or Settings.

---

## 4. Content Rating Questionnaire Preparation

- **Category:** Reference, News, or Educational
- **Violence / Gore:** None
- **Sexual Content / Nudity:** None
- **Profanity / Crude Humor:** None
- **Alcohol / Tobacco / Drugs:** None
- **Gambling:** None
- **User-Generated Content Sharing:** No public social feed or unmoderated user chat; all AI outputs are private to the user's device.
- **Expected IARC Rating:** **Everyone** / **PEGI 3** (or **Parental Guidance** depending on regional AI-generated text questions—declare that AI text generation is user-prompted for educational/creative scripts).

---

## 5. Google Play Data Safety Form Preparation

- **Does your app collect or share any of the required user data types?**
  - **No personal identifiers (name, email, phone, location) are collected or transmitted to developer databases.**
  - Optional Display Name and Saved Library items remain strictly on-device (`localStorage` / WebView local storage).
  - **User-submitted AI prompts** (topic text sent to `/api/ai/generate` or `/api/discover/*`) are **ephemerally processed** over encrypted HTTPS via the server-side Gemini API proxy to return the requested response and are **not stored or used for advertising**.
- **Is all user data encrypted in transit?** **Yes** (`usesCleartextTraffic="false"`, HTTPS enforced).
- **Do you provide a way for users to request data deletion?** **Yes** — users can delete all local app data in **Profile > Privacy Policy > Delete Local Data** or by clearing app storage.
