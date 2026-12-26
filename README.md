# Lookip — Look + Keep (Offline-First Modular Life Hub)

> **A calm, privacy-first personal life tracker for Android & iOS uniting 13 opt-in modules under one private roof.**  
> *Android ve iOS için 13 isteğe bağlı modülü tek çatı altında birleştiren, çevrimdışı öncelikli (Offline-First) ve gizlilik odaklı kişisel yaşam merkezi.*

---

## Core Modules / Ana Modüller (13)

| Module ID | English | Türkçe | Highlights |
| :--- | :--- | :--- | :--- |
| `meds` | **Medications & Supplements** | **İlaç & Takviye Takibi** | Exact-alarm reminders, dated schedules & dose history, box stock alerts, EXIF-stripped medicine photos, local PDF reports |
| `womens_health` | **Women's Health** | **Kadın Sağlığı** | Continuous Cycle → Pregnancy → Postpartum journeys, dated journal & attachments, biometric/PIN lock, `FLAG_SECURE`, optional basal temp insights |
| `pet_care` | **Pet Care** | **Evcil Hayvan Bakımı** | Species templates, dated feeding plans, food stock countdown, care & weight history, archived pets, private vet media & PDF passport |
| `sleep_health` | **Sleep & Health** | **Uyku & Sağlık** | Optional read-only Android Health Connect & Apple HealthKit sync + full manual entry fallback |
| `sports` | **Sports & PT Planner** | **Spor & PT Programı** | 16 sports + 51 illustrated PT exercises, warm-up/working sets, progress charts, Health Connect / HealthKit read-only watch metrics |
| `vitals` | **Vitals & Logs** | **Vital & Ölçümler** | Family-profile BP, glucose & weight history with `FLAG_SECURE` and local doctor PDF export |
| `hydration` | **Water & Caffeine** | **Su & Kafein** | Daily hydration target, individual drink/caffeine logs & sleep impact insight |
| `rent_dues` | **Rent & Dues** | **Kira & Aidat** | Tenant/Landlord modes, IBAN quick-copy, protected receipt vault, contract renewal alerts |
| `subscriptions` | **Bills, Subscriptions & Warranties** | **Faturalar, Abonelikler & Garanti** | Utility bills, digital subscriptions, warranty expirations & invoice attachments |
| `debts` | **Debts & IOUs** | **Borç & Alacak** | Personal receivables/payables, partial payments, IBAN reminder sharing, `FLAG_SECURE` |
| `vehicles` | **Vehicles** | **Araçlarım** | Odometer/service logs, inspection, insurance/kasko & MTV reminders |
| `plants` | **My Plants** | **Bitkilerim** | Room-based plant profiles, optional photos & seasonal watering schedules |
| `symptoms` | **Symptoms & Mood** | **Semptom & Ruh Hâli** | Personal diary of mood, energy, chosen symptoms, triggers & notes, kept on the device |

---

## Privacy-First Architecture / Gizlilik Odaklı Mimari

- **100% Offline-First & Zero Telemetry:** No user tracking servers, no third-party ad SDKs, no Android `INTERNET` permission, and no mandatory cloud accounts.
- **On-Device Security:** Android Keystore + Google Tink AEAD (`AES-256-GCM`) on Android (`com.lookip.app`); Apple Keychain (`ThisDeviceOnly`) `AES-256-GCM`, `FileProtectionType.complete`, `PrivacyInfo.xcprivacy`, and LocalAuthentication on iOS.
- **EXIF-Stripped Private Media & Full Backup:** Sensitive local databases are excluded from automatic cloud transfers (`allowBackup="false"`). Attached photos are re-encoded locally to strip EXIF/location metadata. Users manually export lossless encrypted backups (tables, preferences, and private attachments): on Android, portable passphrase-protected **`lookip_v2.backup`** archives (**Argon2id + AES-256-GCM + Zstd**, passphrase never transmitted; stored Keystore-encrypted only for the optional weekly automatic backup) with legacy `lookip_v1.backup` restore support; on iOS, Keychain-bound `lookip_v1.backup`.
- **Progressive Read-Only Health Permissions:** Health Connect (Android) and HealthKit (iOS) permissions are never requested at launch—only when a user explicitly enables Sleep & Health, Sports & Workouts, or Women's Health.

---

## Multi-Language & Multi-Scope Privacy Policies (GitHub Pages)

Enable **GitHub Pages** on `main` branch (`/(root)`) in repository settings to publish these live URLs:

| Scope / Kapsam | Relative Path | Live GitHub Pages URL |
| :--- | :--- | :--- |
| **Privacy & Legal Hub** | [`index.html`](./index.html) | `https://etokoc.github.io/Lookip-App-README/` |
| **General Policy (EN/TR Switcher)** | [`privacy-policy/index.html`](./privacy-policy/index.html) | `https://etokoc.github.io/Lookip-App-README/privacy-policy/` |
| **General Policy — English** | [`privacy-policy/en/index.html`](./privacy-policy/en/index.html) | `https://etokoc.github.io/Lookip-App-README/privacy-policy/en/` |
| **Genel Politika — Türkçe** | [`privacy-policy/tr/index.html`](./privacy-policy/tr/index.html) | `https://etokoc.github.io/Lookip-App-README/privacy-policy/tr/` |
| **Health Connect & Apple HealthKit** | [`privacy-policy/health-connect/index.html`](./privacy-policy/health-connect/index.html) | `https://etokoc.github.io/Lookip-App-README/privacy-policy/health-connect/` |
| **Android (Google Play)** | [`privacy-policy/android/index.html`](./privacy-policy/android/index.html) | `https://etokoc.github.io/Lookip-App-README/privacy-policy/android/` |
| **iOS (App Store)** | [`privacy-policy/ios/index.html`](./privacy-policy/ios/index.html) | `https://etokoc.github.io/Lookip-App-README/privacy-policy/ios/` |
| **Module-Specific Disclosures** | [`privacy-policy/modules/index.html`](./privacy-policy/modules/index.html) | `https://etokoc.github.io/Lookip-App-README/privacy-policy/modules/` |
| **Open Data Credits / Açık Veri Kaynakları** | [`credits/index.html`](./credits/index.html) | `https://etokoc.github.io/Lookip-App-README/credits/` |

### Scaling to Additional Languages / Yeni Dil Ekleme
1. Copy `privacy-policy/en/index.html` to `privacy-policy/<lang-code>/index.html` (e.g., `de/`, `fr/`, `es/`, `ar/`) and translate the content.
2. Add `<lang-code>` to the `SUPPORTED` array in [`assets/policy.js`](./assets/policy.js) and add a corresponding `[data-lang-block="<lang-code>"]` section where needed.
3. Add the language pill link in [`index.html`](./index.html) and this `README.md`.

---

## Publishers & Contact / Yayıncılar ve İletişim

- **Android Publisher (Google Play):** Pandafy — Ömer Seyfettin YAVUZYİĞİT (`com.lookip.app`)
- **iOS Publisher (App Store):** Ertuğrul KOÇ
- **Developers:** Ömer Seyfettin YAVUZYİĞİT (Android) & Ertuğrul KOÇ (iOS)
- **Privacy & Support Email:** `mobilappco@gmail.com`
