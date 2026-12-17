# Jalur Penipuan — video explainer (Remotion)

Video 1080×1440 @30fps, dirender otomatis oleh GitHub Actions. Tidak perlu render lokal.

## UNTUK AGEN (hemat token, baca ini saja)
- **Hanya ubah** `scenes.json` dan isi `public/audio/`. Jangan baca atau ubah file lain. Jangan menulis kode.
- Audio: satu file per scene, nama persis `field "audio"` (default `s01.mp3` … `s09.mp3`).
- Setiap `git push` yang mengubah `scenes.json` / `public/audio/**` / `src/**` memicu workflow **render**.
- Hasil: Release `render-N` (file `video.mp4`) + artifact `video` (14 hari).
- Jika workflow gagal: tampilkan 30 baris terakhir log yang gagal, lalu **berhenti**. Jangan memperbaiki sendiri.

## Skema `scenes.json` (semua opsional kecuali id, audio, fallbackSec, bg)
| Field | Isi |
|---|---|
| `bg` | `phone` `board` `network` `flow` `night` `grid` |
| `camera` | `{zoom:[a,b], panX:[a,b], panY:[a,b]}` (px sumber 360×480), easing in-out cubic otomatis |
| `tag` | tag mono kiri atas |
| `credit` | label kanan atas ("Ilustrasi", "Foto: …") |
| `hero` | `{label, value, unit}` angka besar menghitung naik 1 detik |
| `caption` | `{kicker, text}`; bungkus kata penekanan dengan `[[…]]` |
| `cards` | `[{tag, value, tone:"dark"/"light"}]` kartu statistik |
| `list` | `[{tag, title}]` kartu bertingkat |
| `lower` | `{tag, title, sub, tone, bottom}` lower-third |
| `bar` | `{label, fill 0–1}` |
| `intro` | `{headline, sub, hl}` kartu putih (hook) |
| `source` | baris sumber kecil di bawah |
| `narasi` | teks narator (tidak ditampilkan; sumber untuk audio) |
| `tail` | detik hening di akhir scene (default 0,45) |

Durasi scene = durasi audio + 0,2 s awal + `tail`. Tanpa audio dipakai `fallbackSec`.

## Perintah
`npm run draft` (setengah resolusi, cepat) · `npm run render` (final + normalisasi −16 LUFS) · `npm run studio`

Gaya visual, warna, dan easing mengikuti `desain.md`. Lisensi Remotion: gratis untuk individu dan tim sampai 3 orang.
