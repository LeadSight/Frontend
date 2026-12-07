# LeadSight — Frontend Documentation

Panduan profesional untuk pengembangan frontend LeadSight, mencakup struktur proyek, konvensi UI, integrasi API/ML, dan checklist kualitas kode.

---

## 1. Ringkasan Proyek

* **Project:** LeadSight (Frontend)
* **Entry Point:** `src/index.jsx` / `src/main.jsx`
* **Stack:** React, Vite, TailwindCSS, Recharts, shadcn-style components
* **Tujuan:** Panduan kontribusi, pengujian lokal, integrasi chart, backend, dan model ML.

---

## 2. Inisialisasi & Struktur Awal

* **Setup:** Vite (React) untuk development cepat
* **Folder utama:** `src/` berisi komponen, hooks, context, halaman, style, utilitas
* **Server dev lokal:** backend minimal di `server/`, FE panggil API via `src/api/api.js`

---

## 3. Tools & Library

* **Bundler/Dev server:** Vite
* **UI & Styling:** TailwindCSS (`tailwind.config.js`)
* **Routing:** React Router (`index.jsx`, `App.jsx`)
* **Charts:** Recharts, wrapper di `src/components/ui/chart.jsx`
* **Komponen UI:** shadcn-style (composable, utility-first)
* **State management:** React Context (`contexts/`), custom hooks (`hooks/`)
* **Lint & Formatting:** ESLint, PostCSS

---

## 4. Konvensi UI

* Komponen kecil, reusable, pisahkan logic dan presentasi
* `components/ui/`: button, card, chart wrapper, badge, dsb
* Layout global: `components/layout/` (Navbar, Sidebar)
* Shared components: `components/common/` (table, searchbar, pagination)

---

## 5. Chart & shadcn-style

* Gunakan `ChartContainer` & `ChartTooltipContent` untuk konsistensi
* Pisahkan data processing (`useMemo`, hooks) dari presentasi
* Responsif, theme-aware via CSS variable (`--color-priority`)
* Extending: tambah token warna, chart baru update di `src/components/ui/chart.jsx`

**Contoh:**

```jsx
const config = { priority: { label: 'Priority', color: '#fbbf24' } };
<ChartContainer config={config} className="w-[140px] h-[140px]">
  <PieChart>{/* ... */}</PieChart>
</ChartContainer>
```

---

## 6. Struktur Folder

```
src/
├── api/                    # API client & endpoints
│   └── api.js
├── components/
│   ├── ui/                 # Reusable UI
│   ├── dashboard/          # Dashboard widgets & charts
│   ├── common/             # Shared components (table, searchbar)
│   └── layout/             # Navbar, Sidebar
├── contexts/               # React Context providers
├── hooks/                  # Custom hooks
├── pages/                  # Page components
├── lib/                    # Utils
├── styles/                 # Global CSS
├── App.jsx
└── main.jsx
```

---

## 7. Integrasi Backend & ML

* **API:** `src/api/api.js` (base path is configured with `VITE_API_BASE_URL` in `.env`)
* **Railway backend:** set `BASE_URL` to the public HTTPS domain without `:5000`. Vite proxies `/api/backend` locally, and `api/backend/[...path].js` proxies it in Vercel production. Set `BASE_URL` as a Vercel environment variable for production; the backend host is not hardcoded in deployment configuration.
* **Local server CORS:** configure allowed origins as a comma-separated `CORS_ORIGINS` environment variable. The deployed Railway backend needs the same setting in its own project/runtime; this frontend repository cannot change that deployment's CORS policy.
* **Pattern:** gunakan hook (`useCustomers`) atau util (`lib/utils.js`)
* **Auth:** token di `AuthContext.jsx`, hindari localStorage untuk data sensitif
* **ML endpoint:** `/ml/predict`
* **Flow:** kumpulkan fitur → POST → tampilkan hasil (chart/table)
* **Best practice:** loading state, caching, validasi input

---

## 8. Hasil Tabel Customer — Label & Probabilitas

| Nama Customer | Label Priority | Skor Probabilitas |
| ------------- | -------------- | ----------------- |
| John Doe      | Priority       | 0.92              |
| Jane Smith    | Non-Priority   | 0.34              |

* **Label:** Priority / Non-Priority dari model ML
* **Skor probabilitas:** tingkat keyakinan model
* **Tampilan:** badge warna berbeda, bisa disertai progress bar
* **Komponen terkait:** `CustomerTableContainer.jsx`, `ProbabilityScore.jsx`, backend/ML logic

**Manfaat:** identifikasi customer bernilai tinggi, segmentasi, strategi promosi

---

## 9. Setup & Menjalankan Lokal

```bash
npm install
npm run dev        # Dev server
npm run build      # Build produksi
npm run lint -- --fix
```

> Jika Vite gagal start, hapus `node_modules` & `dist`, lalu install ulang

---

## 10. Kualitas Kode & Testing

**Code Quality Checklist:**

* [ ] ESLint clean
* [ ] Tidak ada unused imports/variables
* [ ] PropTypes terdefinisi
* [ ] Console.log dihapus
* [ ] Tidak ada credential hardcoded

**Manual Testing:**

* **Functionality:** tombol, form, API, loading
* **Responsiveness:** mobile, tablet, desktop, table scroll
* **Accessibility:** keyboard, focus, ARIA labels
* **Performance:** pagination, virtualized list, chart render efisien

---

## 11. Contributing

* PR ke `master` / default branch
* Sertakan screenshot/demo UI
* Checklist PR: lint pass, build pass, tidak ada credential sensitif

---

## 12. Troubleshooting

* Backend tidak reachable → cek dev server & baseURL
* Chart tidak muncul → cek data shape, payload, warna/key config

---

## 13. License

Project ini dikembangkan atas projek dalam program Asah led by Dicoding in association with Accenture.   
