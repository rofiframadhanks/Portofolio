# DESIGN.md — Pixel Art × Dark Minimalist Portfolio

> **Status:** Design specification v1.0  
> **Dokumen:** Panduan visual, layout, interaksi, dan responsivitas untuk implementasi website portofolio personal.  
> **Referensi visual:** (1) poster hero pixel-art berwarna ungu dengan judul besar “PORTFOLIO”; (2) halaman portofolio dark-minimalist dengan navbar, About Me, Skills & Technologies, dan Experience timeline.

---

## 1. Ringkasan konsep

Website menggabungkan **hero yang ekspresif, playful, dan terinspirasi pixel-art retro** dengan **konten yang modern, minimalis, gelap, dan mudah dibaca**. Warna ungu adalah benang merah seluruh pengalaman.

**Creative direction:** `Retro Pixel Art × Modern Developer Portfolio`  
**Prinsip utama:** **Expressive Hero, Minimal Content.**

- **Hero (referensi gambar 1):** ungu cerah, pattern checkerboard/pixel grid, wordmark besar berlapis shadow, stiker dekoratif seperti `HELLO`, `OMG!`, `WELCOME`, dan ikon kursor bergaya retro.
- **Konten (referensi gambar 2):** latar hitam, heading dan body sans-serif, ruang kosong yang nyaman, aksen ungu, kartu gelap ber-border halus, dan timeline pengalaman vertikal.
- **Transisi:** hero menyatu ke section berikutnya dengan gradient ungu gelap menuju hitam, bukan perpindahan latar mendadak.
- **Kesan akhir:** kreatif dan berkarakter pada first impression, tetapi profesional ketika pengunjung membaca profil, kemampuan, proyek, dan pengalaman.

### 1.1 Tujuan desain

1. Memperkenalkan identitas pribadi melalui tampilan hero yang mudah diingat.
2. Mengomunikasikan keahlian, proyek, dan pengalaman secara cepat dan kredibel.
3. Memudahkan pengunjung menemukan repository, demo, CV, dan kontak.
4. Memberikan pengalaman yang konsisten di desktop, tablet, dan mobile.
5. Menjaga performa, aksesibilitas, dan keterbacaan meskipun hero kaya dekorasi.

### 1.2 Prioritas visual

| Prioritas | Fokus | Keputusan |
|---|---|---|
| P0 | Keterbacaan | Body text, tombol, navigasi, dan informasi proyek harus jelas. |
| P0 | Konsistensi | Gunakan satu sistem warna, ukuran, radius, spacing, dan state interaktif. |
| P0 | Responsivitas | Tidak ada scroll horizontal atau elemen yang terpotong secara tidak sengaja. |
| P1 | Keunikan | Hero menggunakan wordmark besar dan aksen pixel-art. |
| P1 | Motion | Animasi memberi karakter tanpa mengganggu fungsi. |
| P2 | Dekorasi | Stiker, kursor, dan ikon tambahan hanya jika tidak menghalangi isi. |

---

## 2. Analisis sumber referensi

### 2.1 Referensi A — Hero pixel-art

**Yang terlihat pada gambar:**

- Palet utama ungu terang–gelap, dengan grid kotak yang membentuk latar pixelated.
- Wordmark `PORTFOLIO` berukuran dominan, tersusun dua baris, huruf putih chunky/irregular dengan stroke atau extruded shadow ungu sangat gelap.
- Teks kecil/label di atas judul utama.
- Bubble atau sticker bertuliskan `HELLO`, `OMG!`, `WELCOME`, ditambah elemen kursor dan grafis kecil dengan rotasi bervariasi.
- Komposisi visual terpusat, padat di tengah, tetapi background tetap relatif sederhana.

**Terjemahan ke website:**

- Bangun **hero full-viewport** yang mempertahankan pusat perhatian pada judul, bukan sekadar menempelkan gambar poster.
- Gunakan pattern berbasis CSS/SVG yang scalable, efek glow lembut, dan dekorasi terpisah agar responsif.
- Buat wordmark `PORTFOLIO` dengan font display blocky atau lettering custom; visual harus tetap terbaca bila font custom gagal dimuat.
- Dekorasi boleh memiliki hover/floating, namun **bukan kontrol navigasi palsu**.

### 2.2 Referensi B — Konten dark-minimalist

**Yang terlihat pada gambar:**

- Header dengan logo bertuliskan script di kiri, menu navigasi horizontal di kanan.
- Section About terdiri dari teks di kiri dan karakter kucing pixel-art ungu di kanan.
- Heading putih besar, paragraf berwarna abu-abu, banyak negative space.
- Tiga card Skills dengan warna abu-abu gelap dan pills/tag outline ungu.
- Section Experience menggunakan garis timeline vertikal, lingkaran tahun ungu, serta card pengalaman pada kanan.

**Terjemahan ke website:**

- Jadikan komposisi, warna, dan ritme spacing sebagai sistem desain global untuk seluruh konten setelah hero.
- Buat ilustrasi pixel-art **orisinal** atau avatar milik pemilik portofolio; tidak wajib memakai kucing yang sama dengan referensi.
- Gunakan card layout seragam untuk skill, project, dan pengalaman, dengan variasi sesuai kebutuhan konten.
- Tampilan ringkas tidak berarti konten kosong: judul, role, kontribusi, tech stack, dan tautan harus informatif.

> **Catatan orisinalitas:** kedua gambar dipakai sebagai referensi gaya dan komposisi; jangan menyalin artwork, logo, atau bentuk lettering spesifik secara identik tanpa izin. Buat aset turunan yang memiliki identitas sendiri.

---

## 3. Identitas visual dan design tokens

### 3.1 Palet warna

| Token | Hex | Penggunaan |
|---|---|---|
| `--color-bg` | `#090909` | Latar utama semua content section |
| `--color-bg-deep` | `#000000` | Area gelap penuh/footer bila diperlukan |
| `--color-surface` | `#171717` | Card standar |
| `--color-surface-hover` | `#202020` | Card saat hover/focus |
| `--color-primary` | `#8B5CF6` | CTA, highlight, active state |
| `--color-primary-hover` | `#A78BFA` | Hover tombol/link |
| `--color-lavender` | `#B596FF` | Accent sekunder, metadata, glow |
| `--color-hero` | `#7C45DF` | Warna dasar hero |
| `--color-hero-light` | `#A579FF` | Spot/glow checkerboard hero |
| `--color-deep-purple` | `#2D145F` | Outline judul hero dan bayangan |
| `--color-text` | `#FFFFFF` | Judul dan teks penting |
| `--color-text-muted` | `#B3B3B3` | Body text sekunder |
| `--color-border` | `#35284C` | Outline card/tag |
| `--color-focus` | `#D9C7FF` | Indikator fokus keyboard |

**Aturan warna:**

- Latar konten dominan `--color-bg`, bukan gradasi ungu di setiap section.
- Ungu digunakan sebagai **aksen terarah**, bukan warna semua teks.
- Paragraf panjang memakai `--color-text-muted` dengan kontras yang memadai.
- Judul putih di area ungu harus memiliki outline/shadow gelap agar terbaca pada bagian background yang paling terang.
- Gradient boleh dipakai pada hero dan peralihan antararea; pada kartu, utamakan permukaan solid.

### 3.2 Tipografi

| Role | Pilihan font | Kegunaan |
|---|---|---|
| Display | `Pixelify Sans` Bold atau lettering pixel/blocky custom | Hero `PORTFOLIO`, sticker tertentu |
| UI & body | `Inter` | Heading konten, paragraf, navbar, cards, buttons |
| Brand signature (opsional) | Tulisan logo custom/script sederhana | Wordmark kecil di header |

**Skala ukuran awal (desktop):**

| Token | Ukuran | Line-height | Weight |
|---|---|---|---|
| `hero-display` | `clamp(4.5rem, 13vw, 11rem)` | `0.82–0.95` | `700–900`/custom |
| `h1-content` | `clamp(2.5rem, 4vw, 3.5rem)` | `1.1` | `700` |
| `h2` | `clamp(2rem, 3vw, 2.75rem)` | `1.15` | `700` |
| `h3` | `1.25rem` | `1.3` | `600–700` |
| `body` | `1rem` | `1.65–1.75` | `400` |
| `body-small` | `0.875rem` | `1.5` | `400` |
| `caption` | `0.75rem` | `1.4` | `500` |

- Jangan memakai font pixel untuk body paragraph, input, atau daftar skill.
- Judul section menggunakan Title Case; judul poster dapat menggunakan uppercase.
- Maksimalkan panjang paragraf sekitar `60–70ch` agar nyaman dibaca.
- Sediakan fallback font yang mendekati metrik asli untuk menghindari layout shift.

### 3.3 Spacing, radius, dan dimensi

**Spacing scale (berbasis 4px):** `4, 8, 12, 16, 24, 32, 48, 64, 96, 120`.

| Elemen | Desktop | Tablet | Mobile |
|---|---|---|---|
| Lebar container | `max-width: 1200px` | penuh dengan padding | penuh dengan padding |
| Padding horizontal | `32–48px` | `24–32px` | `20–24px` |
| Jarak antarsection | `96–120px` | `72–96px` | `64–80px` |
| Padding card | `24–28px` | `20–24px` | `20px` |
| Gap grid | `24–32px` | `20–24px` | `16–20px` |
| Radius card | `12px` | `12px` | `12px` |
| Radius chip/pill | `999px` | `999px` | `999px` |
| Tinggi tombol | `44–48px` | `44–48px` | minimal `44px` |

**Border & shadows:**

- Card: border `1px solid var(--color-border)`.
- Hover card: border lebih terang (`--color-primary` dengan opacity yang terkendali), ditambah translateY ringan.
- Shadows konten: sangat halus; jangan memakai glow neon pada seluruh card.
- Shadows hero: tebal, bergaya offset/pixelated; **hindari shadow blur sebagai satu-satunya outline**.

---

## 4. Struktur halaman dan urutan section

Website disusun sebagai **single-page portfolio** dengan anchor navigation. Halaman proyek terpisah dapat ditambahkan nanti bila diperlukan.

```text
App
├── SiteHeader / Navbar
├── main
│   ├── Hero                  #home
│   ├── About                 #about
│   ├── Skills & Technologies #skills
│   ├── Featured Projects     #projects
│   ├── Experience            #experience
│   └── Contact               #contact
└── Footer
```

**Navigasi utama:** `Home`, `About`, `Projects`, `Experience`, `Contact`.

- `Skills` boleh diakses melalui scroll dan tautan internal; tidak wajib menjadi item navbar jika ruang terbatas.
- `Blog` **opsional**, hanya muncul bila sudah tersedia artikel yang dapat dibaca.
- Semua tautan menu harus mengarah ke section nyata; jangan sisakan placeholder navigasi yang mati.

---

## 5. Spesifikasi tiap section

### 5.1 Header / Navbar

**Tujuan:** navigasi sederhana, terlihat menyatu dengan hero dan content.

**Desktop:**

- Posisi di bagian atas; sticky/fixed sesuai kemampuan stack, dengan `z-index` di atas dekorasi hero.
- Kiri: logo atau personal wordmark (maksimal dua kata, dapat memakai gaya script seperti referensi kedua).
- Kanan: kumpulan menu rata horizontal.
- Saat berada pada hero, navbar dapat transparan atau bernuansa ungu gelap tipis; setelah scrolling ke content, berubah menjadi `rgba(9,9,9,.85)` dengan `backdrop-filter: blur(12px)` dan border bawah sangat tipis.
- Active menu berwarna `--color-primary-hover` dengan underline/petunjuk halus.

**Mobile:**

- Logo di kiri, button menu di kanan.
- Menu terbuka menjadi panel/dropdown dark surface yang jelas, bukan overlay yang menutupi seluruh halaman tanpa tombol close.
- Dukung klik di luar panel, tombol Escape, dan penutupan sesudah memilih anchor.

**Perilaku:** smooth scrolling selama pengguna tidak meminta reduced motion; setiap section punya `scroll-margin-top` agar heading tidak tertutup sticky navbar.

### 5.2 Hero — `#home`

**Tujuan:** first impression paling kuat; adaptasi langsung dari referensi gambar 1.

**Komposisi:**

1. **Canvas:** `min-height: 100svh` dengan minimum praktis untuk konten; isi terpusat vertikal dan horizontal.
2. **Background:** gradien violet + checkerboard/pixel grid kotak besar transparan dengan variasi opacity. Tambahkan radial glow halus di sekitar pusat.
3. **Eyebrow:** label nama pemilik portofolio atau teks pendek seperti `CREATIVE DEVELOPER` di atas judul, bukan teks acak dari referensi.
4. **Display heading:** `PORT` dan `FOLIO` atau susunan dua baris `PORT` / `FOLIO` **hanya apabila keterbacaan kata “PORTFOLIO” tetap jelas**. Preferensi awal: dua baris `PORT` / `FOLIO`, lalu uji secara visual. Alternatif: `PORTFOLIO` dibagi di titik yang menjaga lebar layar.
5. **Wordmark:** putih dengan stroke ungu gelap 5–8px (disesuaikan skala) dan offset shadow bertingkat 8–16px untuk ilusi die-cut pixel art.
6. **Decorative stickers:** `HELLO!`, `OMG!`, `WELCOME`, panah/kursor, simbol sparkle. Sticker dapat sedikit diputar `-12°` hingga `12°`; jangan terlalu banyak.
7. **CTA:** tautan sekunder `Explore Projects` / `Scroll to Explore` yang tidak menyaingi wordmark; tersedia sebagai kontrol nyata.
8. **Scroll cue:** indikator panah kecil di bawah sebagai petunjuk melanjutkan.

**Batasan visual hero:**

- Teks utama mengisi kira-kira 65–80% lebar area aman desktop, namun tidak menabrak navigasi atau sticker.
- Maksimum 4–6 sticker yang terlihat sekaligus pada desktop, 1–3 pada mobile.
- Dekorasi memakai `pointer-events: none` jika tidak interaktif; hindari tab stop palsu.
- Pastikan poster tetap bisa dibaca saat semua animasi dimatikan.
- Gunakan `image-rendering: pixelated` hanya untuk gambar raster pixel-art beresolusi rendah; jangan menerapkannya ke semua teks, SVG, atau foto.

**Transisi ke content:** tambahkan gradasi dasar hero dari ungu ke `--color-bg` pada 10–20% tinggi paling bawah, opsional dengan bentuk pixel-step abstrak yang tetap halus.

### 5.3 About Me — `#about`

**Layout:** grid dua kolom pada desktop (`~55% teks / 45% ilustrasi`), gap `48–64px`.

**Konten kiri:**

- Heading `About Me`.
- Ringkasan profil sekitar 2–3 paragraf ringkas.
- Utamakan spesialisasi, minat teknis, pendekatan kerja, dan motivasi; bukan biodata yang terlalu panjang.
- Opsional: satu tautan `Download CV` bila file nyata tersedia.

**Konten kanan:**

- Pixel-art illustration/mascot orisinal bernuansa lavender, dengan 2–4 dekorasi geometris kecil.
- Ilustrasi tidak harus identik dengan kucing di gambar kedua; pilih visual yang mencerminkan identitas pemilik.
- Jika dekoratif, `alt=""` dan `aria-hidden`; bila menyampaikan informasi, beri alt yang relevan.

**Mobile:** ubah menjadi satu kolom. Prioritas teks dahulu, ilustrasi sesudahnya; ukuran ilustrasi dibatasi agar tidak menggeser konten penting terlalu jauh.

### 5.4 Skills & Technologies — `#skills`

**Layout:** heading + deskripsi singkat (opsional), diikuti 3 card kategori.

**Kategori usulan:**

- `Frontend`: framework, bahasa, styling/UI.
- `Backend & Data`: API, backend, basis data (sesuaikan kemampuan nyata).
- `Tools & Workflow`: version control, prototyping, testing, deployment (sesuaikan kemampuan nyata).

**Tampilan card:**

- Background `--color-surface`, border `--color-border`, radius `12px`, padding `24px`.
- Nama kategori bold, diikuti kumpulan technology pills.
- Pills: outline ungu 1px, teks `13–14px`, padding `6px 10px`, dan radius penuh.
- Gunakan nama teknologi asli, hindari tag `html` berulang sebagai placeholder.
- Tidak perlu progress bar persentase kemampuan kecuali ada metodologi penilaian yang jelas.

**Responsif:** 3 kolom desktop, 2 atau 1 kolom tablet sesuai lebar, 1 kolom mobile. Pill otomatis wrap.

### 5.5 Featured Projects — `#projects`

**Layout:** grid 2 kolom desktop (atau 3 hanya jika lebar dan konten memadai), 1 kolom mobile.

**Isi minimum setiap project card:**

1. Thumbnail rasio `16:10` atau `16:9`, menggunakan screenshot proyek asli atau visual cover orisinal.
2. Nama proyek.
3. Ringkasan masalah/solusi, idealnya 1–3 kalimat.
4. Tag stack utama, maksimal 3–5 terlihat sebelum wrap.
5. Link yang tersedia: `Live Demo`, `GitHub`, dan/atau `Case Study`.

**Card interaction:** hover `translateY(-4px)` secara halus, border accent, transisi `180–250ms`; tidak mengubah ukuran tata letak. Semua tautan harus bisa difokuskan dengan keyboard.

**Fallback:** jika belum ada demo, jangan tampilkan tombol `Live Demo`; tampilkan hanya link yang valid. Jika belum ada thumbnail, pakai visual placeholder yang konsisten dan tidak menyesatkan.

### 5.6 Experience — `#experience`

**Layout:** vertical timeline mengikuti referensi gambar kedua.

- Di kiri: lingkaran marker ungu menampilkan tahun atau rentang singkat.
- Di antara marker: garis vertikal `1–2px` bernuansa ungu.
- Di kanan: card berisi **posisi**, **nama organisasi/perusahaan**, **periode**, dan **deskripsi kontribusi**.
- Tahun pertama berada sejajar dengan bagian atas card pertama.
- Card menggunakan warna permukaan dan border yang sama dengan Skills.

**Konten:** riwayat pekerjaan, magang, atau organisasi yang relevan; prioritaskan dampak atau hal yang dikerjakan, bukan deskripsi generik.

**Mobile:** pertahankan garis timeline yang ringkas dengan marker kecil, atau beralih ke layout stacked bila lebar sangat sempit; jangan memaksa teks menjadi kolom terlalu tipis.

### 5.7 Contact — `#contact`

**Layout:** centered CTA sederhana dengan judul kuat, satu paragraf singkat, dan 1–2 tindakan utama.

- Heading contoh: `Let's Build Something Together`.
- CTA utama: `Contact Me` menuju `mailto:` atau kanal yang benar-benar dimiliki.
- CTA pendukung: GitHub, LinkedIn, atau platform profesional yang tersedia.
- Jangan tampilkan email/URL fiktif; gunakan konten yang akan disediakan pemilik proyek.
- Komposisi tidak perlu penuh sticker; cukup accent purple dan border/shape ringan.

### 5.8 Footer

- Logo/nama atau copyright ringkas.
- Tautan sosial yang valid.
- Warna latar gelap dengan border top tipis.
- Hindari banyak elemen sehingga footer mengganggu CTA Contact.

---

## 6. Responsive behavior

Breakpoints awal (boleh disesuaikan setelah pengujian nyata):

| Rentang | Layout utama | Hero | Navbar |
|---|---|---|---|
| `≥ 1200px` | Container `1200px`, grid penuh | Wordmark besar, sticker tersebar | Menu horizontal |
| `768–1199px` | Container fluid, grid adaptif | Font `clamp`, sticker lebih sedikit | Menu horizontal jika muat |
| `480–767px` | Section menjadi 1 kolom | Judul diperkecil, dekorasi dekat pusat | Mobile menu |
| `< 480px` | Padding `20px`, cards vertikal | Sticker minimal, judul tetap muat | Mobile menu |

**Aturan wajib:**

- Tidak ada overflow-x pada viewport `320px` sampai desktop.
- Semua CTA dan icon-button memiliki target sentuh minimal `44×44px`.
- Text tetap dapat diperbesar hingga `200%` tanpa kehilangan fungsi penting.
- Hero menghormati safe area perangkat dan menggunakan unit viewport yang tidak memotong bagian bawah pada browser mobile.
- Posisi dekorasi hero diatur ulang/disembunyikan secara selektif berdasarkan breakpoint, bukan sekadar `scale()` seluruh poster.
- Timeline, skill tags, dan project actions harus wrap dengan benar.

---

## 7. Animasi dan micro-interactions

| Elemen | Motion yang disarankan | Durasi awal |
|---|---|---|
| Hero heading | Fade-in + translateY kecil + efek reveal bertahap (opsional) | `500–800ms` |
| Hero stickers | Floating loop amplitude rendah, fase berbeda | `4–7s` per loop |
| Scroll cue | Gerakan vertikal halus | `1.5–2.5s` |
| Section on scroll | Fade/translateY `12–24px` sekali ketika masuk viewport | `400–600ms` |
| Card hover | TranslateY `-4px`, border accent | `180–250ms` |
| Links/buttons | Perubahan warna/border/opacity | `150–200ms` |
| Mobile menu | Fade + scale/slide pendek | `180–250ms` |

**Motion guidelines:**

1. Gunakan transform dan opacity untuk animasi performant; hindari animasi `width`, `height`, atau `top/left` terus-menerus.
2. Jangan membuat seluruh halaman bergoyang mengikuti pointer.
3. Hindari parallax agresif, glitch berkedip, dan efek yang menghalangi teks.
4. Hormati `prefers-reduced-motion: reduce`: hilangkan floating loop, paralaks, dan reveal yang tidak diperlukan; tampilkan konten langsung.
5. Jangan membuat konten penting hanya dapat terlihat setelah JavaScript animasi selesai.

---

## 8. Komponen UI dan konsistensi

**Komponen yang disarankan:**

```text
components/
├── layout/
│   ├── Navbar
│   ├── SectionContainer
│   └── Footer
├── hero/
│   ├── HeroWordmark
│   ├── PixelGridBackground
│   ├── PixelSticker
│   └── ScrollIndicator
├── common/
│   ├── SectionHeading
│   ├── Button
│   ├── TechBadge
│   ├── SocialLink
│   └── RevealOnScroll
├── about/
│   └── PixelIllustration
├── skills/
│   └── SkillCard
├── projects/
│   └── ProjectCard
└── experience/
    └── TimelineItem
```

Ini **pembagian konseptual**, bukan kewajiban struktur folder. Implementasikan sesuai arsitektur React/stack yang digunakan proyek.

**States yang perlu dirancang:** default, hover, focus-visible, active, disabled (jika relevan), loading (untuk fungsi asinkron), dan empty state (jika daftar proyek belum tersedia).

**Larangan konsistensi:** jangan mencampur 5 jenis radius, warna ungu berbeda tanpa aturan, animasi hover yang tidak seragam, atau ukuran heading yang meloncat-loncat.

---

## 9. Konten dan data

- Pisahkan konten personal dari presentasi visual, sehingga nama, bio, skill, proyek, pengalaman, dan tautan dapat diganti tanpa mengubah layout.
- Project: `title`, `summary`, `image`, `technologies[]`, `githubUrl?`, `demoUrl?`, `caseStudyUrl?`.
- Experience: `role`, `organization`, `startDate`, `endDate?`, `description`, `highlights[]?`.
- Skills: `category`, `items[]`.
- Social links: `label`, `url`, `icon`.
- Hindari konten lorem ipsum pada versi final.
- Selalu bedakan data contoh dalam proses development dan data final yang telah diverifikasi.

---

## 10. Aksesibilitas dan kualitas

### 10.1 Accessibility

- Gunakan heading semantic: hanya satu `h1` utama, lalu urutan `h2`/`h3` yang logis.
- Semua navigasi dapat digunakan dengan keyboard; focus ring memiliki warna dan ketebalan jelas.
- Kontras teks normal target minimal **4.5:1**, teks besar minimal **3:1**; periksa pada warna terterang hero dan permukaan cards.
- Sticker yang hanya dekoratif diberi `aria-hidden="true"`.
- Ikon link tanpa teks harus memiliki label aksesibel.
- Link dengan label `Live Demo`/`GitHub` harus jelas terkait proyek yang tepat bagi pembaca layar.
- Pastikan mobile menu memiliki `aria-expanded`, `aria-controls`, dan close behavior yang benar.
- Jangan menyampaikan status dengan warna saja.

### 10.2 Performance

- Optimalkan ilustrasi dan screenshot ke WebP/AVIF bila sesuai; batasi ukuran gambar sesuai tampilan.
- Tetapkan `width`/`height` atau aspect ratio untuk mencegah layout shift.
- Lazy-load gambar project di bawah fold; pertimbangkan preload hanya font/aset hero yang benar-benar kritis.
- Dekorasi sederhana sebaiknya memakai CSS/SVG, bukan video atau banyak GIF.
- Gunakan sejumlah font/weight yang terbatas.
- Efek shadow/blur besar dipakai selektif, khususnya pada mobile kelas menengah.

### 10.3 SEO dan metadata

- Judul halaman mengandung nama pemilik + fokus profesi.
- Meta description ringkas dan tidak generik.
- Open Graph image khusus portofolio yang mempertahankan tema ungu/pixel art.
- Favicon orisinal yang menyatu dengan brand.
- Tautan keluar yang membuka tab baru menggunakan atribut keamanan yang sesuai.

---

## 11. Acceptance criteria — definisi selesai

Desain dianggap terimplementasi dengan baik bila:

- [ ] Hero secara jelas memperlihatkan karakter **purple retro pixel-art** dari referensi pertama.
- [ ] Kata `PORTFOLIO` langsung terbaca, dominan, dan tidak terpotong di mobile maupun desktop.
- [ ] Stiker tidak menutupi judul, tombol, atau navbar.
- [ ] Peralihan dari hero ungu ke konten hitam terasa menyatu.
- [ ] Konten setelah hero mengikuti estetika **dark minimalism** dari referensi kedua.
- [ ] About memiliki layout teks dan ilustrasi yang rapi pada desktop dan menumpuk tepat pada mobile.
- [ ] Skill cards memiliki kategori dan pills yang konsisten.
- [ ] Project cards menampilkan informasi dan tautan yang valid.
- [ ] Experience menggunakan timeline yang tetap mudah dibaca pada layar sempit.
- [ ] Navbar berfungsi untuk semua anchor, menunjukkan state aktif, dan tidak menutupi section heading.
- [ ] Semua elemen interaktif memiliki hover/focus feedback yang konsisten.
- [ ] Reduced motion berfungsi dan seluruh konten tetap terlihat tanpa animasi.
- [ ] Tidak ada scroll horizontal pada lebar viewport 320px, 375px, 768px, 1024px, dan 1440px.
- [ ] Kontras, navigasi keyboard, dan target sentuh memenuhi pedoman yang tercantum.
- [ ] Tidak ada lorem ipsum, broken link, placeholder demo palsu, atau aset referensi yang disalin tanpa izin pada versi produksi.

---

## 12. Keputusan final vs. fleksibel

### Harus dipertahankan (design invariants)

- Hero dominan ungu, besar, ekspresif, dan pixel-art.
- Konten dominan hitam/abu-abu gelap dengan aksen ungu.
- Tipografi body sans-serif yang mudah dibaca.
- About dua kolom desktop, tiga kategori Skill Card, dan Experience timeline.
- Mobile-first behavior, aksesibilitas, dan penghormatan pada reduced motion.

### Dapat disesuaikan saat implementasi

- Exact font display atau lettering custom agar hasil lebih dekat ke referensi.
- Jenis maskot/ilustrasi pixel-art orisinal.
- Nama dan jumlah sticker, asalkan tidak menumpuk.
- Penempatan CTA hero dan pilihan kata microcopy.
- Apakah Blog ditambahkan setelah konten tersedia.
- Detail teknologi animasi dan struktur komponen sesuai framework.

---

## 13. Panduan singkat untuk developer / coding agent

> Bangun website portofolio personal single-page berdasarkan dua referensi visual: **hero poster retro pixel-art bernuansa ungu** dan **isi portofolio dark-minimalist dengan aksen ungu**. Prioritaskan wordmark `PORTFOLIO` yang besar, checkerboard background, sticker dekoratif, lalu transisi mulus menuju About, Skills, Projects, Experience timeline, Contact, dan Footer. Gunakan design tokens dalam dokumen ini, komponen reusable, responsive layout, interaction states yang jelas, dan reduced-motion support. Jangan mengubah seluruh website menjadi pixel art; pixel art harus menjadi identitas hero dan ilustrasi, sedangkan konten tetap profesional dan readable. Jangan mengarang link, data personal, atau konten proyek.

**Dokumen ini spesifikasi desain, bukan kode implementasi.**
