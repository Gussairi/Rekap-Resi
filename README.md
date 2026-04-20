# Rekap Resi

Landing page sederhana untuk proyek Rekap Resi. Halaman ini dibuat dengan HTML, CSS Tailwind, dan JavaScript murni tanpa framework frontend.

## Fitur

- Hero section dengan tampilan utama yang kuat
- Section fitur, cara kerja, marketplace, testimoni, CTA, dan footer
- Navigasi responsif untuk desktop dan mobile
- Styling menggunakan Tailwind CSS v4

## Teknologi

- HTML
- Tailwind CSS
- JavaScript
- Font Awesome untuk ikon
- Google Fonts: Instrument Sans

## Cara Menjalankan

1. Buka file `index.html` di browser.
2. Jika ada perubahan pada file CSS Tailwind, jalankan build berikut dari folder project:

```bash
npx @tailwindcss/cli -i ./src/style/style.css -o ./src/output.css
```

3. Refresh browser untuk melihat perubahan.

## Struktur Folder

- `index.html` - halaman utama landing page
- `src/Script/script.js` - logika interaksi menu mobile
- `src/style/style.css` - file input Tailwind
- `src/output.css` - hasil build Tailwind

## Catatan

- Proyek ini tidak memakai framework frontend seperti React atau Vue.
- File `src/output.css` harus di-build ulang setiap kali style Tailwind berubah.

