# TechGears Catalog UI 📦
Project praktikum Minggu 3 - Flexbox Mastery.

## 📸 Preview
![App Screen](teach_gears.jpeg)

## 🛠️ Features
- Responsive Grid Layout
- Absolute Positioned Sale Badge
- Modern Dark UI Theme
- Cart Context (Add to Cart, Update Qty)
- Bottom Tab Navigation dengan Ionicons

## 🔗 Live Preview
[Cek di Expo Snack](https://snack.expo.dev/@vnderbilts/techgears-catalog-ui)

---

## 🚀 Cara Running

### Prasyarat
Pastikan sudah terinstall di komputer kamu:
- [Node.js](https://nodejs.org/) versi 18 ke atas
- [Git](https://git-scm.com/)
- Aplikasi **Expo Go** di HP (tersedia di Play Store / App Store)

### Langkah-langkah

**1. Clone repository**
```bash
git clone https://github.com/Vnderbilts/techgears-catalog.git
cd techgears-catalog
```

**2. Install dependencies**
```bash
npm install
```

**3. Jalankan project**
```bash
npx expo start
```

**4. Buka di HP**
- Buka aplikasi **Expo Go** di HP Samsung/Android kamu
- Scan QR code yang muncul di terminal
- Aplikasi akan langsung terbuka 🎉

### Alternatif: Buka via Snack
Tidak perlu install apapun, langsung buka link Expo Snack di atas dan klik **Run**.

---

## 📁 Struktur Project

```
app/
├── (tabs)/
│   ├── _layout.tsx      # Konfigurasi tab navigasi
│   ├── index.tsx        # Halaman Catalog
│   ├── cart.tsx         # Halaman Cart
│   └── profile.tsx      # Halaman Profile
├── _layout.tsx          # Root layout & CartProvider
context/
└── CartContext.tsx      # Global state management cart
```

---

> Dibuat dengan ❤️ menggunakan React Native + Expo Router