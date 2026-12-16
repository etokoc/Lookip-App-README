# Lookip — Look + Keep (Offline-First Modular Life Hub)

> **A calm, privacy-first personal life tracker uniting Medications, Women's Health, Pet Care, Sleep & Health, Rent & Dues, and Subscriptions/Warranties under one roof.**  
> *Sağlık, evcil hayvan, uyku, kira/aidat ve abonelik/garanti takiplerini tek çatı altında birleştiren, çevrimdışı öncelikli (Offline-First) ve gizlilik odaklı kişisel yaşam merkezi.*

---

## Core Modules / Ana Modüller

| Module ID | English | Türkçe | Highlights |
| :--- | :--- | :--- | :--- |
| `meds` | **Medications & Supplements** | **İlaç & Takviye Takibi** | Exact-alarm reminders, adherence tracking, box stock alerts, local caregiver PDF reports |
| `womens_health` | **Women's Health** | **Kadın Sağlığı** | Continuous Cycle → Pregnancy → Postpartum modes, biometric/PIN lock, `FLAG_SECURE`, optional basal/skin temp insights |
| `pet_care` | **Pet Care** | **Evcil Hayvan Bakımı** | Species templates, food stock countdown, vaccine & vet passport PDF export |
| `sleep_health` | **Sleep & Health** | **Uyku & Sağlık** | Optional read-only Android Health Connect & Apple HealthKit sync + full manual entry fallback |
| `rent_dues` | **Rent & Dues** | **Kira & Aidat** | Tenant/Landlord modes, IBAN quick-copy, encrypted-storage receipt vault, contract renewal alerts |
| `subscriptions` | **Subscriptions & Warranties** | **Abonelik & Garanti** | Renewal & document expiration reminders (warranties, insurance, vehicle inspection) |

---

## Privacy-First Architecture / Gizlilik Odaklı Mimari

- **100% Offline-First & Zero Telemetry:** No user tracking servers, no third-party ad SDKs, and no mandatory cloud accounts.
- **On-Device Security:** Android Keystore + Google Tink AEAD (`AES-256-GCM`) on Android (`com.lookip.app`); Apple Keychain / Secure Enclave & LocalAuthentication on iOS.
- **Disabled OS Auto-Backup:** Sensitive local databases are excluded from automatic cloud transfers (`allowBackup="false"`). Users manually export encrypted `lookip_v1.backup` files when desired.
- **Progressive Health Permissions:** Health Connect (Android) and HealthKit (iOS) permissions are never requested at launch—only when a user explicitly enables Sleep & Health or Women's Health.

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
