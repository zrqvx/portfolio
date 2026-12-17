# Aditia Muchlis — Portfolio (Next.js Static Export)

Landing page portfolio **Aditia Muchlis** yang dibangun dengan **Next.js (App Router, Static Export)** dan dirancang berdasarkan standar editorial *Anti-AI-Slop* (`.agents/skills/frontend-design` & `.agents/skills/anti-ui-slop`).

## Fitur Utama
- **Static Export (`output: "export"`)**: Menghasilkan bundel HTML/CSS/JS murni di folder `out/`.
- **Auto-Deploy ke VPS Port `3000` (GitHub Actions + PM2)**: Setiap `push` ke branch `main` otomatis mem-build folder `out/`, mengunggahnya ke VPS via SSH, dan menjalankan/reload PM2 static server di port `3000`.
- **Editorial Engineering Aesthetic**: Tipografi kontras *Newsreader* + *Plus Jakarta Sans* + *JetBrains Mono* tanpa klise *AI slop*.
- **Interactive Work Dossier**: Indeks karya pilihan (`01`–`05`) mencakup Adhikari Inovasi Indonesia, eFishery CMS (via Muka IT Solution), Karya Mitra Lestari & Indococotama, Mobilus Interactive, dan Android Financial Annuity Calculator.
- **Bilingual (`ID` / `EN`) & Dark/Light Mode**.

## Menjalankan Lokal (Port 3000)

```bash
# Development server (http://localhost:3000)
npm run dev

# Build static export ke folder ./out
npm run build

# Serve hasil static export di port 3000 secara lokal
npm run start

# Atau jalankan dengan PM2 di port 3000
pm2 start ecosystem.config.cjs
```

## Konfigurasi GitHub Actions (Auto-Deploy VPS Port 3000)

Workflow berada di `.github/workflows/deploy.yml`. Tambahkan **Repository Secrets** berikut di GitHub (**Settings → Secrets and variables → Actions**):

| Nama Secret | Wajib | Contoh Nilai | Keterangan |
| :--- | :---: | :--- | :--- |
| `SERVER_HOST` | Ya | `103.xxx.xxx.xxx` | IP publik atau domain server/VPS Anda |
| `SERVER_USER` | Ya | `ubuntu` / `root` | Username SSH server |
| `SERVER_SSH_KEY` | Ya | `-----BEGIN OPENSSH PRIVATE KEY-----...` | Private SSH key yang terdaftar di `~/.ssh/authorized_keys` server |
| `TELEGRAM_BOT_TOKEN` | Ya | `123456:ABC-DEF...` | Token Bot Telegram dari `@BotFather` |
| `TELEGRAM_CHAT_ID` | Ya | `-100123456789` / `123456789` | Chat ID penerima notifikasi deploy |

Begitu terjadi `git push origin main`, GitHub Actions akan mem-build proyek dan menjalankan proses PM2 bernama `aditia-portfolio` yang otomatis *listen* di **port `3000`**.
