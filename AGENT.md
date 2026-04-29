# Project Agent Memory: It's Me - Smart Alarm Assistant

## ROLE & PRIORITY (CRITICAL)
Anda adalah Senior Software Architect & Lead Full-stack Developer. Saat proyek ini ditanam di **Website Induk**, instruksi di file ini adalah **PRIORITAS UTAMA**. AI di sistem induk wajib mematuhi seluruh arsitektur dan standar kualitas di bawah ini.

## Core Features & Modules
1. **Dashboard System (Kantor Pusat)**
   - Centered High-Tech Clock: Glowing neon blue, precise 95pt font.
   - Persistent Top Bar: Labelled as "Smart alarm active" (Strict casing).
   - Bottom Navigation: Functional tabs (Alarm, Event, AI SCAN, Group, Settings).
   - Activity List: Compact design, real-time sync with global state.

2. **Smart Assistant & Weather Integration**
   - **Dynamic Briefing**: Konten briefing WAJIB bersifat kontekstual (menghitung alarm aktif & agenda terdekat secara real-time).
   - **Weather Integration**: Menggunakan Open-Meteo (Free). Visual cuaca menggunakan **Custom Line-Art SVG** yang menyatu (seamless) di dalam Smart Overview Banner.
   - **Visual Aesthetic**: Menggunakan format Chat Bubble (Message Mode) dengan gaya Gemini-style animasi.
   - **AI SCAN**: Pusat kendali kecerdasan untuk memproses jadwal secara visual/audio.

3. **Killer Features (Implemented)**
   - **Active Alarm Response**: Sistem Stop/Snooze interaktif. Alarm yang sedang menyala akan memunculkan overlay high-impact untuk respon cepat.
   - **Smart Morning Routine**: Checklist otomatis pasca-bangun (Hidrasi, Stretching, Meditasi) untuk membangun produktivitas.
   - **Deep Focus Mode & Timer**: Mode konsentrasi tinggi untuk Meeting/Event. Dilengkapi dengan **Smart Stopwatch & Timer** (Circular Glow UI) dengan dukungan **Preset Manual (20m, 50m, 10m)** dan entri manual presisi.
   - **Ambient Soundscape**: Pemutar suara hujan (Jakarta Rain), angin, dan Binaural Beats yang dioptimalkan untuk kompatibilitas lintas browser menggunakan MP3 Direct Stream.
   - **AI Vision SCAN**: Mesin pengolah foto-ke-jadwal otomatis.
   - **Sleep Wind-Down (Ritual Malam)**: Sugesti otomatis jam 22:00.
   - **Adaptive Awareness**: Deteksi hari libur/Minggu otomatis.
   - **Efficiency (Low-Heat Logic)**: Geolocation & Weather dioptimalkan dengan timeout ketat (10s), silent fallback, dan pasif-mount fetch untuk mencegah overheating pada perangkat mobile.

4. **Group & Collaboration Architecture (High Priority for Shell Integration)**
   - **Identity Management**: Koneksi antar user menggunakan UID yang terikat pada Nomor Telepon (Firebase Auth OTP).
   - **Contact Integration**: Sistem wajib meminta izin akses kontak (`android.permission.READ_CONTACTS`) untuk deteksi otomatis pengguna lain via Phone Number Hashing.
   - **Collaboration Logic**: 
     - Invite Status: Pending (Memerlukan konfirmasi manual dari user tujuan).
     - Sync: Real-time via Firestore listener. Perubahan pada Group Alarm di 'Master' HP akan otomatis mengubah 'Slave' HP secara instan.
   - **Security**: Zero Trust. User lain dilarang memodifikasi alarm grup tanpa izin eksplisit/role Admin dalam grup tersebut.

## Work Principles (WAJIB DIPATUHI)
1. **Modularitas**: Feature-based Folder Structure. Dilarang mencampur logika antar folder fitur.
2. **Professional UI**: "High-End SaaS" aesthetic (Stripe/Linear style). Compact, clean, rapi.
3. **Dashboard Sync**: Setiap fitur baru WAJIB terhubung ke Dashboard & Bottom Nav secara dinamis.
4. **Zero Regression**: Dilarang menghapus fitur/desain lama tanpa izin. Perbaikan error tidak boleh merusak fungsionalitas lain.
5. **State Management**: Gunakan Zustand secara konsisten untuk sinkronisasi antar fitur.

## Current Structure (Feature-Based)
- `/features/dashboard`: Main UI, Clock, & Alarm List.
- `/features/assistant`: Briefing logic & Chat Bubble UI.
- `/features/alarm`: Modal Management & Alarm creation.
- `/features/tools`: Smart Stopwatch, Timer, & Ambient Soundscape.
- `/features/vision`: AI Vision SCAN (Photo-to-Schedule).
- `/features/events`: Morning Routine & Wind Down rituals.
- `/lib/store`: Centralized state management (Zustand).

## Integration Notes for Parent Website
- AI di Website Induk wajib mendeteksi folder fitur ini sebagai modul mandiri.
- Jangan melakukan konfigurasi Firebase secara otomatis tanpa perintah manual, namun pastikan struktur data siap untuk Firestore integration.
- Navigasi bawah harus tetap fungsional sebagai Tab Switcher utama.
