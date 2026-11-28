# Simulasi Kriptografi

Program edukasi pengenalan dasar kriptografi dengan simulasi keamanan pesan: Caesar, Vigenere (klasik) dan AES-GCM (modern), lengkap dengan perhitungan manual.

Penulis: Aditiya Nur Farid Saputra (UBSI Banyumas)

## Coba atau unduh

| Platform | Tautan |
|---|---|
| Web (laptop dan HP) | https://adit-z.github.io/simulasi-kriptografi/ |
| APK Android | [Releases](../../releases/latest) |
| Aplikasi Windows (.exe) | [Releases](../../releases/latest) |
| Python (Google Colab) | [![Colab](https://colab.research.google.com/assets/colab-badge.svg)](https://colab.research.google.com/github/Adit-z/simulasi-kriptografi/blob/main/python/project_Kriptografi.ipynb) |

## Isi repositori

- `docs/index.html` : kode web (tampil lewat GitHub Pages)
- `python/project_Kriptografi.ipynb` : versi Python
- `electron/` dan `package.json` : pembungkus aplikasi laptop
- `capacitor.config.json` : pembungkus APK Android
- `.github/workflows/build.yml` : membangun APK dan EXE otomatis

## Membangun sendiri

```
npm install
npm run desktop       # jalankan di laptop
npm run build:win     # hasilkan .exe
npx cap add android && npx cap sync android && npx cap open android   # APK lewat Android Studio
```

iPhone tidak bisa memasang APK; pakai versi web.
