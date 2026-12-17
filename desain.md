# desain.md — "Explainer Berita Gelap + Lower-Third Teal" (Remotion)

Spesifikasi gaya hasil bedah satu video referensi. Dipakai ulang sebagai acuan komposisi Remotion.
Isi video (nama, kasus) sengaja **tidak** dibawa. Yang diambil hanya gaya, ritme, dan mekanik animasinya.

## 0. Tingkat keyakinan

Video sumber sangat terkompresi (360×480, ±130 kbps), jadi tiap angka diberi label:

| Label | Arti |
|---|---|
| **[UKUR]** | Diukur dari frame/audio (frame-diff, optical flow, sampling piksel, EBU R128). Hex akurat ±8 per kanal. |
| **[VISUAL]** | Dinilai dengan melihat frame. Font adalah *kecocokan terdekat*, bukan metadata. |
| **[REKOMENDASI]** | Bukan hasil deteksi. Usulan saya untuk mengisi celah. |

---

## 1. Format

| Properti | Nilai | |
|---|---|---|
| Rasio | 3:4 portrait | [UKUR] |
| Resolusi sumber | 360×480 | [UKUR] |
| **Resolusi Remotion (disarankan)** | **1080×1440** (skala ×3 dari sumber) | [REKOMENDASI] |
| FPS | 30 | [UKUR] |
| Durasi | 102,0 s (3060 frame) | [UKUR] |
| Codec | H.264 + AAC 48 kHz stereo | [UKUR] |

Semua koordinat di bawah memakai **px sumber (360×480)**. Di Remotion kalikan dengan `S = 3`.

---

## 2. Palet warna

| Token | Hex | Pemakaian | |
|---|---|---|---|
| `teal` | `#2EE6D6` | Angka besar, label, border atas panel, bar progres, kata penekanan | [UKUR] (n=ratusan piksel) |
| `panel` | `#0E1626` | Latar lower-third gelap (opasitas ±90%) | [UKUR] |
| `card` | `#E4E8EC` | Lower-third terang / kartu kutipan (terukur `#E2E6EA`) | [UKUR] |
| `white` | `#FFFFFF` | Judul di panel gelap, kartu intro, handle IG | [UKUR] |
| `night` | `#02020E` → `#04040C` | Latar gelap, intro dan outro | [UKUR] |
| `ink` | `#0A1020` | Teks di atas kartu terang | [VISUAL] |
| `alert` | `#E5384B` | Aksen merah: label "BARAPIDANA", bracket sudut kartu terang, nama sorot di intro (terukur `#A62632`–`#E6364A`) | [UKUR] rentang, nilai tengah [VISUAL] |
| `poster-red` | `#BA021E` | Header poster merah di footage (bukan UI) | [UKUR] |
| `intro-blue` | `#1230B0` | Headline kartu intro (terukur `#021AA6`–`#1E328A`) | [UKUR] rentang |
| `stripe-a` → `stripe-b` | `#362AB6` → `#5622AA` | Garis gradien tipis di atas kartu intro (biru → ungu, ujung kanan memerah) | [UKUR] |
| `dot-blue` / `dot-yellow` | `#16269A` / `#F2AE02` | Tiga titik dekoratif kanan bawah kartu intro (biru, merah, kuning) | [UKUR] |
| `muted` | `#8C95A3` | Sub-teks di panel gelap | [VISUAL] |

**Grading footage:** gelap dan kontras tinggi dengan vignette hitam di bawah.
Gradien bawah: `linear-gradient(to top, rgba(2,2,14,.92) 0%, rgba(2,2,14,.55) 35%, transparent 70%)`.
Glow teal pada angka: `text-shadow: 0 0 12px rgba(46,230,214,.55)`.

```ts
export const C = {
  teal: '#2EE6D6', panel: '#0E1626', card: '#E4E8EC', white: '#FFFFFF',
  night: '#02020E', ink: '#0A1020', alert: '#E5384B', muted: '#8C95A3',
  introBlue: '#1230B0', stripeA: '#362AB6', stripeB: '#5622AA',
};
```

---

## 3. Tipografi [VISUAL]

| Peran | Font terdekat | Bobot | Catatan |
|---|---|---|---|
| Judul panel, angka besar, caption besar | **Barlow Condensed** | 700–800 | HURUF KAPITAL untuk judul. Angka (22, 92, 5) sangat tebal. |
| Intro headline & sub, kutipan, handle | **Plus Jakarta Sans** | 800 (headline), 500 (sub), 700 (handle) | Headline intro berwarna `introBlue`. |
| Tag kecil, label, kredit foto | **Space Mono** (alternatif: JetBrains Mono) | 700 | KAPITAL, letter-spacing ±0,08em, ukuran 5–6 px sumber. |

Skala ukuran (px sumber → ×3 di Remotion):

| Elemen | px sumber | px di 1080×1440 |
|---|---|---|
| Angka hero ("22", "92", "5") | 52–56 | 160–170 |
| Judul panel ("NAMA LENGKAP") | 17–19 | 52–57 |
| Caption besar ("JARINGAN INI…") | 22–24 | 66–72 |
| Sub-teks panel | 8–9 | 24–27 |
| Tag mono (label atas panel) | 5–6 | 15–18 |
| Handle bawah | 8 | 24 |

```ts
import {loadFont as barlow} from '@remotion/google-fonts/BarlowCondensed';
import {loadFont as jakarta} from '@remotion/google-fonts/PlusJakartaSans';
import {loadFont as mono} from '@remotion/google-fonts/SpaceMono';
barlow('normal', {weights: ['700', '800']});
jakarta('normal', {weights: ['500', '700', '800']});
mono('normal', {weights: ['700']});
```

---

## 4. Layout tetap (px sumber)

| Elemen | Posisi | |
|---|---|---|
| Logo kanal | kiri atas, x=10, y=12, ±52×26, kotak putih membulat | [UKUR] |
| Kredit foto/"Ilustrasi" | kanan atas, mono kecil, rata kanan, x≈350, y≈14 | [UKUR] |
| Lower-third | x=15 → 345, **y≈335–395**, border atas teal 1 px, bracket sudut kanan-bawah | [UKUR] |
| Tag kutipan ("DIKUTIP DARI …") | kiri atas, y≈45–80, kotak mono kecil dengan garis kiri teal | [VISUAL] |
| Handle IG | x=20, y≈462, ikon + teks putih bold | [UKUR] |
| Angka hero | x=20, y≈300–360, label mono kecil 15 px di atasnya | [UKUR] |
| Kartu statistik ganda | x≈160–335, kartu 1 y≈295, kartu 2 y≈350 | [UKUR] |

Dekorasi panel: teal untuk kartu gelap, merah untuk kartu terang. Dua bracket sudut kecil (kanan-bawah dan kiri-atas) memberi kesan HUD.

---

## 5. Ritme dan struktur

**20 scene, 19 hard cut.** Semua pergantian scene adalah **cut keras satu frame** (selisih frame 30–106, frame sebelum dan sesudahnya ≈0). Tidak ada crossfade, wipe, atau slide antar scene. [UKUR]

| Statistik | Nilai |
|---|---|
| Rata-rata durasi scene | 5,1 s (±153 frame) |
| Terpendek / terpanjang | 1,97 s / 7,63 s |
| Teks masuk setelah cut | +0,10 → +0,47 s, **rata-rata 0,29 s (±9 frame)** |
| Ritme isi | Satu ide per scene. Satu elemen teks utama, atau dua sampai tiga kartu bertingkat. |

```ts
// frame mulai tiap scene @30fps (dibulatkan)
export const CUTS = [0, 210, 269, 401, 597, 695, 822, 942, 1106, 1205,
                     1406, 1613, 1801, 1932, 2130, 2244, 2399, 2628, 2739, 2868, 3060];
```

| # | Waktu (s) | Jenis scene | Overlay | Zoom* | Pan (px sumber) |
|---|---|---|---|---|---|
| 0 | 0–7,0 | Establishing malam + kartu judul putih | Kartu intro | ×1,12 | −24, −8 |
| 1 | 7,0–9,0 | Papan poster, dorong cepat | – | ×1,52 | −109, −22 |
| 2 | 9,0–13,4 | Poster close | Lower-third gelap (nama) | ×1,40 | +4, −21 |
| 3 | 13,4–19,9 | Pan di papan | Lower-third terang + tag kutipan | ×1,05 | −84, −2 |
| 4 | 19,9–23,2 | Foto close | Angka hero + bar progres | ×1,16 | +2, −47 |
| 5 | 23,2–27,4 | Peta satelit + garis rute | Tag lokasi + panel jalur | ×1,01 | −2, −29 |
| 6 | 27,4–31,4 | Lorong, caption besar | Caption besar + bar label | ×1,22 | +1, −32 |
| 7 | 31,4–36,9 | Lorong | Counter + 2 kartu statistik | ×1,00 | +54, +1 |
| 8 | 36,9–40,2 | Sel, figur low-poly | Tag + lower-third | ×1,42 | +39, −12 |
| 9 | 40,2–46,9 | Peta + rute bergaris | Tag + panel tanggal | ×0,83 | +87, +4 |
| 10 | 46,9–53,8 | Tumpukan paket putih | Counter "kg" + kotak bulan | ×1,07 | −50, −12 |
| 11 | 53,8–60,0 | Foto jumpa pers | Kartu terang | ×1,04 | −1, −16 |
| 12 | 60,0–64,4 | Foto kerumunan, pan cepat | Foto inset + panel gelap | ×1,32 | −213, −157 |
| 13 | 64,4–71,0 | Poster + foto inset | Bar label + panel | ×1,40 | −8, −34 |
| 14 | 71,0–74,8 | Close dokumen | Panel angka | ×1,02 | −3, −11 |
| 15 | 74,8–80,0 | Potret + kartu inset | Kartu terang | ×1,00 | −39, +4 |
| 16 | 80,0–87,6 | Papan poster | 3 kartu bertumpuk | ×1,13 | +2, −14 |
| 17 | 87,6–91,3 | Close foto | Foto inset + caption besar | ×1,32 | +9, −25 |
| 18 | 91,3–95,6 | Ruang jumpa pers 3D | Tag + kotak status | ×0,97 | +51, +38 |
| 19 | 95,6–102 | Outro malam | Caption + sumber | ×0,96 | +6, 0 |

\* Estimasi total zoom/pan dari optical flow Farneback pada area atas frame, dengan konteks akurasi di bagian 6. [UKUR, noisy]

---

## 6. Gerakan kamera

Hampir semua scene punya **gerakan lambat sepanjang durasi scene** (dolly-in, atau pan horizontal/vertikal). Tidak ada handheld shake. Footage adalah render 3D stylized dan foto yang diberi gerak, jadi parallax membuat angka zoom hasil flow sedikit membengkak.

**Kurva kecepatan (inti gaya ini):** progres kumulatif zoom pada 10 / 25 / 50 / 75 / 90% waktu scene, rata-rata beberapa scene:

| Waktu scene | 10% | 25% | 50% | 75% | 90% |
|---|---|---|---|---|---|
| Progres terukur | 0,01 | 0,07 | 0,47 | 0,90 | 0,99 |
| `easeInOutCubic` teoretis | 0,004 | 0,063 | 0,50 | 0,94 | 0,996 |

→ Gerakan memakai **ease-in-out kubik penuh**: mulai nyaris diam, mengebut di tengah, mendarat halus. [UKUR]

| Preset | Zoom | Pan | Kapan |
|---|---|---|---|
| `push-soft` | 1,00 → 1,10 | ±10 px | Scene tenang (peta, intro, outro) |
| `push-hard` | 1,00 → 1,40 | −20…−110 px | Pembuka poster, close foto |
| `pan-wide` | 1,00 → 1,05 | ±50…90 px | Papan, lorong |
| `whip-pan` | 1,00 → 1,30 | −210, −155 px | Hanya sekali (scene 12) |

```ts
import {interpolate, Easing, useCurrentFrame, useVideoConfig} from 'remotion';

export const useCamera = (p: {zoom: [number, number]; panX: [number, number]; panY: [number, number]; dur: number}) => {
  const frame = useCurrentFrame();
  const ease = Easing.inOut(Easing.cubic); // ≈ bezier(0.65, 0, 0.35, 1)
  const t = (a: number, b: number) =>
    interpolate(frame, [0, p.dur], [a, b], {easing: ease, extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  return `translate(${t(...p.panX)}px, ${t(...p.panY)}px) scale(${t(...p.zoom)})`;
};
```

---

## 7. Easing dan animasi elemen

| Elemen | Durasi | Easing | Detail | |
|---|---|---|---|---|
| Kamera | seluruh scene | `Easing.inOut(Easing.cubic)` | Lihat bagian 6 | [UKUR] |
| Lower-third masuk | **6–8 frame (0,20–0,27 s)** | `Easing.out(Easing.cubic)` | Naik ±15 px sumber + fade-in. Frame pertama punya **glitch**: irisan horizontal bergeser dan blur ringan. | [UKUR]/[VISUAL] |
| Lower-third keluar | ±4 frame | `Easing.in(Easing.quad)` | Animasi keluar tidak sempat saya amati terpisah dari cut, jadi ini usulan: fade cepat bersamaan dengan cut | [REKOMENDASI] |
| Counter (0 → N) | **±1,0 s (30 frame)** | `Easing.out(Easing.cubic)` | Contoh terukur: 0 → 3 → 7 → 10 → 13 → 15 → 17 → 19 → 20 → 21 → 22, cepat lalu melambat | [UKUR] |
| Kartu kedua (stagger) | +3 frame dari kartu pertama | sama dengan panel | Kartu terang menyusul kartu gelap | [UKUR] |
| Bar progres | ±0,6 s | `Easing.out(Easing.quad)` | Bar teal mengisi kiri → kanan, kepala bar menyala | [UKUR] |
| Angka hero masuk | ±0,25 s | `Easing.out(Easing.cubic)` | Mulai blur dan transparan, lalu tajam. Label mono muncul duluan. | [VISUAL] |
| Garis rute di peta | ±2–3 s | linear lalu ease-out | Garis kuning bergaris-putus-putus tumbuh dari titik asal | [VISUAL] |

```ts
export const LowerThird: React.FC<{tag: string; title: string; sub?: string; tone?: 'dark' | 'light'}> = ({tag, title, sub, tone = 'dark'}) => {
  const frame = useCurrentFrame();
  const S = 3;
  const p = interpolate(frame, [0, 7], [0, 1], {easing: Easing.out(Easing.cubic), extrapolateRight: 'clamp'});
  const glitch = frame <= 2 ? (frame % 2 ? 6 : -6) * S : 0;
  const dark = tone === 'dark';
  return (
    <div style={{
      position: 'absolute', left: 15 * S, right: 15 * S, bottom: 85 * S,
      transform: `translate(${glitch}px, ${(1 - p) * 15 * S}px)`, opacity: p,
      background: dark ? 'rgba(14,22,38,.92)' : C.card, padding: `${8 * S}px ${12 * S}px`,
      borderTop: `${S}px solid ${dark ? C.teal : C.alert}`,
    }}>
      <div style={{font: `700 ${5.5 * S}px "Space Mono"`, letterSpacing: '.08em', color: dark ? C.teal : C.alert}}>{tag.toUpperCase()}</div>
      <div style={{font: `800 ${18 * S}px "Barlow Condensed"`, color: dark ? C.white : C.ink, textTransform: 'uppercase'}}>{title}</div>
      {sub && <div style={{font: `500 ${8 * S}px "Plus Jakarta Sans"`, color: dark ? C.muted : '#4A5568'}}>{sub}</div>}
    </div>
  );
};

export const Counter: React.FC<{to: number; unit?: string; label: string}> = ({to, unit, label}) => {
  const frame = useCurrentFrame();
  const S = 3;
  const v = Math.round(interpolate(frame, [0, 30], [0, to], {easing: Easing.out(Easing.cubic), extrapolateRight: 'clamp'}));
  return (
    <div style={{position: 'absolute', left: 20 * S, top: 285 * S}}>
      <div style={{font: `700 ${5.5 * S}px "Space Mono"`, letterSpacing: '.1em', color: C.white}}>{label.toUpperCase()}</div>
      <div style={{font: `800 ${54 * S}px "Barlow Condensed"`, color: C.teal, textShadow: '0 0 12px rgba(46,230,214,.55)'}}>
        {v}{unit && <span style={{fontSize: 22 * S}}> {unit}</span>}
      </div>
    </div>
  );
};
```

---

## 8. Transisi

| Jenis | Detail |
|---|---|
| Antar scene | **Hard cut** (1 frame). Tidak ada transisi bawaan Remotion yang perlu dipasang. |
| Teks setelah cut | Tertunda ~9 frame supaya footage "bernapas" dulu |
| Efek khusus | Glitch iris 2 frame pada kemunculan lower-third. Di scene 12 (≈62 s) ada perubahan frame terus-menerus selama ±1 s. Itu pan cepat (whip), bukan dissolve. Di ±68–70 s footage memudar dan memutih sebelum cut ke scene 14 (efek blur/fade di dalam scene, bukan transisi antar scene). |
| Frame beku | ±8% frame identik dengan frame sebelumnya, biasanya run 1–3 frame. Sebagian footage kemungkinan di-render pada fps lebih rendah, tetapi saya tidak bisa menentukan fps aslinya. |

```tsx
// Sequence sederhana: tanpa <TransitionSeries>
{CUTS.slice(0, -1).map((from, i) => (
  <Sequence key={i} from={from} durationInFrames={CUTS[i + 1] - from}>
    <Scene index={i} />
  </Sequence>
))}
```

---

## 9. Footage

| Kategori | Ciri | Perlakuan |
|---|---|---|
| Render 3D low-poly | Figur oranye polos, lorong, sel, kota malam. Diberi label **"Ilustrasi"** di kanan atas. | Kamera bergerak pelan, pencahayaan dramatis, vignette |
| Peta satelit | NASA Blue Marble, hijau gelap, dengan kredit "(domain publik)" | Rute kuning bergaris yang tumbuh, tag teal untuk lokasi |
| Foto berita asli | Dari rilis/agensi, kredit sumber ditulis kecil di kanan atas | Wajah diburamkan, pan/zoom lambat |
| Papan poster 3D | Gabus coklat + poster putih header merah | Dolly-in, garis laser merah tipis |
| Properti close-up | Kuitansi, tumpukan paket | Fokus dangkal, cahaya miring |

Aturan gaya: **selalu beri kredit/label sumber** (Ilustrasi, Foto: …). Foto orang diberi pip kecil bertepi teal dengan caption nama di dalam kotak mono. Wajah orang yang belum terbukti bersalah diburamkan.

---

## 10. Audio

### Terukur [UKUR]

| Properti | Nilai |
|---|---|
| Loudness terintegrasi | **−16,4 LUFS** |
| Loudness range | 2,5 LU |
| True peak | −2,6 dBTP |
| Sample rate / kanal | 48 kHz stereo, AAC ±48 kbps |
| Isi dominan | **Narasi (voice-over) hampir tanpa jeda**. Energi utama 100–500 Hz plus formant 500 Hz–3 kHz. |
| Bed musik | **Tidak ada bed musik yang jelas.** Frame paling sunyi turun ke −32 … −46 dB, jauh di bawah level bicara (≈ −21 dB). |
| Ekor | Senyap total setelah ±100,0 s |

### SFX: tidak terdeteksi

Saya uji statistik: puncak flux audio pada titik cut (0,93), pada kemunculan lower-third (0,97), dan pada waktu acak (0,94). Hasilnya sama, jadi **tidak ada SFX whoosh/hit yang tersinkron dengan cut atau animasi UI**. Mungkin ada SFX halus yang tertutup narasi, tetapi saya tidak bisa membuktikannya dari data ini, dan saya tidak mau mengarang.

### Usulan SFX [REKOMENDASI]

Kalau ingin terasa lebih "produksi" (buang jika ingin meniru referensi persis):

| Momen | Suara | Level relatif ke narasi |
|---|---|---|
| Lower-third masuk | Tick/glitch digital pendek 80–120 ms | −18 dB |
| Counter | Tick naik nada, tiap angka | −24 dB |
| Hard cut | Low thud lembut 150 ms | −20 dB |
| Peta, garis rute | Sweep noise naik 2 s | −22 dB |
| Bed | Drone sub rendah, loop | −30 dB |

Target master: **−16 LUFS, true peak ≤ −1 dBTP**.

---

## 11. Struktur proyek Remotion

```
src/
  Root.tsx          // <Composition id="Explainer" width={1080} height={1440} fps={30} durationInFrames={3060} />
  theme.ts          // palet C + font loader
  camera.ts         // useCamera + preset
  components/
    LowerThird.tsx  Counter.tsx  ProgressTag.tsx  PhotoPip.tsx  Footer.tsx  Logo.tsx
  scenes/           // satu file per scene, data di scenes.json
```

```tsx
export const Root: React.FC = () => (
  <Composition id="Explainer" component={Video} width={1080} height={1440} fps={30} durationInFrames={3060} />
);

const Footer: React.FC = () => (
  <>
    <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(2,2,14,.92) 0%, rgba(2,2,14,.55) 35%, transparent 70%)'}} />
    <div style={{position: 'absolute', left: 20 * 3, bottom: 12 * 3, font: `700 ${8 * 3}px "Plus Jakarta Sans"`, color: C.white}}>@namakanal</div>
  </>
);
```

---

## 12. Checklist cepat saat membuat video baru

1. Export 1080×1440 @ 30 fps. Warna dari token `C` saja.
2. **Hard cut saja**, 4–7 detik per scene. Satu pesan per scene.
3. Teks masuk ±9 frame setelah cut. Lower-third pakai `out(cubic)` 7 frame + glitch 2 frame.
4. Kamera selalu bergerak pelan dengan `inOut(cubic)` sepanjang scene.
5. Counter 1,0 s `out(cubic)`. Kartu kedua menyusul 3 frame.
6. Beri label "Ilustrasi" / kredit foto di setiap footage.
7. Mix narasi ke −16 LUFS. Tambahkan SFX opsional sesuai bagian 10.

*Dihasilkan dari analisis ffmpeg + OpenCV + NumPy atas file video yang diunggah. Kode di atas adalah kerangka. Belum saya render atau uji di proyek Remotion.*
