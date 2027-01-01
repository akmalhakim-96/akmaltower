// Office Akmal Tower: luar bangunan (model Irsyad, papan tanda Akmal Tower) + aras dalaman (reka bentuk arkitek setiap aras)
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { CSS2DRenderer, CSS2DObject } from 'three/addons/renderers/CSS2DRenderer.js';

{
const $ = (i) => document.getElementById(i);
const simpan = { get(k, d) { try { const v = localStorage.getItem('st_' + k); return v == null ? d : JSON.parse(v); } catch { return d; } },
  set(k, v) { try { localStorage.setItem('st_' + k, JSON.stringify(v)); } catch {} } };
const tenang = matchMedia('(prefers-reduced-motion: reduce)').matches;
const kecil = () => innerWidth < 760;

// ---------------------------------------------------------------- tetapan
let NAMA = simpan.get('nama', 'Akmal Tower');
if (NAMA === 'Sekolah Tinta') { NAMA = 'Akmal Tower'; simpan.set('nama', NAMA); }
const ARAS_INFO = [
  { kod: 'G', id: 'G', tajuk: 'Level G · Administration', ket: 'Manager Syahmi · reka bentuk Arkitek Elina', fail: 'level-g.glb', y: 1.2 },
  { kod: 'M', id: 'M', tajuk: 'Aras M · Claude Utama', ket: 'Manager Amirul · reka bentuk Arkitek Firdaus', fail: 'aras-m.glb', y: 5.6 },
  { kod: '1', id: 'L1', tajuk: 'Aras 1 · Sport Tinta', ket: 'Manager Hafiz · reka bentuk Arkitek Qistina', fail: 'aras-1.glb', y: 9.6 },
  { kod: '2', id: 'L2', tajuk: 'Aras 2 · Pengakap', ket: 'Manager Rasfan · reka bentuk Arkitek Adam', fail: 'aras-2.glb', y: 13.7 },
  { kod: '3', id: 'L3', tajuk: 'Aras 3 · Duty & Relief', ket: 'Manager Harris · reka bentuk Arkitek Balqis', fail: 'aras-3.glb', y: 17.9 },
  { kod: 'S', id: 'LS', tajuk: 'Aras Storm Hockey · Storm Hockey Academy', ket: 'Coach Fathi · reka bentuk Arkitek Zafran', fail: 'aras-storm.glb', y: 19.2 },
  { kod: 'K', id: 'LK', tajuk: 'Aras Koko · Kokurikulum', ket: 'Danial, Sofea, Haikal, Izzati · reka bentuk Arkitek Zafran', fail: 'aras-koko.glb', y: 20.5 },
  { kod: '4', id: 'L4', tajuk: 'Aras 4 · Pejabat Board', ket: 'Board of Director Akmal · CEO Naquib · reka bentuk Arkitek Zafran', fail: 'aras-4.glb', y: 21.8 },
];
const namaAras = (A) => A.kod === 'G' ? 'Level G' : A.kod === 'K' ? 'Aras Koko' : A.kod === 'S' ? 'Aras Storm' : 'Aras ' + A.kod;
const PASUKAN = {
  G: [
    { id: 'Syahmi', nama: 'Syahmi', pangkat: 'Manager', tugas: 'Ketua Administration', warna: '#26456e', cakap: ['Laporan harian aras G dah naik ke TV', 'Meja baru untuk Hanis dah sedia?', 'Esok kita semak susun atur lobi'] },
    { id: 'Aisyah', nama: 'Aisyah', tugas: 'Penyambut tetamu', warna: '#2f7fd1', cakap: ['Selamat datang! Sila daftar ya', 'Tetamu untuk Sir, saya maklumkan', 'Kad pelawat ada di kaunter'] },
    { id: 'Zara', nama: 'Zara', tugas: 'Peti surat', warna: '#7d5ba6', cakap: ['Tiga surat baru masuk pagi ni', 'Bungkusan Aras 1 dah sampai', 'Surat rasmi saya imbas dulu'] },
    { id: 'Nurul', nama: 'Nurul', tugas: 'Pereka dalaman', warna: '#c98a12', cakap: ['Meja Hanis siap esok?', 'Lobi perlu tambah pokok sikit', 'Warna kusyen biru Tinta ok?'] },
    { id: 'Khairul', nama: 'Khairul', tugas: 'Fasiliti', warna: '#1b4f8a', cakap: ['Boleh, kerusi sampai pagi ni', 'Lampu pantri saya tukar petang', 'Lif dah diservis minggu ni'] },
    { id: 'Irsyad', nama: 'Irsyad', tugas: 'Pereka 3D · Drone layout 3D', warna: '#0a3f74', cakap: ['Model bangunan dah siap', 'Render malam nampak cantik', 'Nak tambah pokok keliling pagar'] },
    { id: 'Arkitek_Zafran', nama: 'Arkitek Zafran', tugas: 'Ketua arkitek · meja sementara', warna: '#4a4f57', cakap: ['Aras M seterusnya', 'Tema setiap aras mesti jelas', 'Semua aras ikut pelan sebenar'] },
    { id: 'Hanis', nama: 'Hanis', pangkat: 'Admin General', tugas: 'Data rasmi guru & senarai nama murid 2027', warna: '#0a6fb4', cakap: ['Senarai nama murid 2027 dah sedia untuk semua web', 'Semua web rujuk CLASS LIST 2027 yang saya pegang', 'Data guru rasmi: tunggu link Sir'] },
    { id: 'Mat_Logo', nama: 'Mat Logo', tugas: 'Logo rasmi Kokurikulum Sekolah Tinta', warna: '#c2410c', cakap: ['Logo rasmi untuk web baru, saya sediakan', 'Perkataan co-curriculum saya tukar ikut nama yang Sir beri', 'Semua Claude rujuk saya untuk logo rasmi'] },
  ],
  M: [
    { id: 'Amirul', nama: 'Amirul', pangkat: 'Manager', tugas: 'Pantau semua web Aras M', warna: '#3d2d8a', cakap: ['Semua web Aras M hijau hari ni', 'Laporan Aras M saya bawa ke meeting Board', 'Siapa perlukan bantuan, cakap ya'] },
    { id: 'Aiman', nama: 'Aiman', tugas: 'Dismissal', warna: '#6a4fd6', cakap: ['Senarai plat kereta dah dikemas kini', 'Group WhatsApp dismissal ok', 'Waktu puncak pukul 4.30'] },
    { id: 'Hana', nama: 'Hana', tugas: 'Dismissal', warna: '#8b70f0', cakap: ['Saya semak padanan nama murid', 'Tablet dismissal dah dicas', 'Ada plat baru perlu didaftar'] },
    { id: 'Fikri', nama: 'Fikri', tugas: 'PAJSK', warna: '#6a4fd6', cakap: ['Markah PAJSK hampir lengkap', 'Sijil perlu disemak semula', 'Borang Google dah ditutup'] },
    { id: 'Nadia', nama: 'Nadia', tugas: 'PAJSK', warna: '#8b70f0', cakap: ['Markah PAJSK koko dah masuk?', 'Surat pengesahan saya susun', 'Kehadiran koko saya padankan'] },
    { id: 'Syafiq', nama: 'Syafiq', tugas: 'Sistem Koko', warna: '#6a4fd6', cakap: ['Dah, saya hantar dari Sistem Koko', 'Kehadiran Jumaat dah masuk', 'Data kelab saya kemas kini'] },
    { id: 'Liyana', nama: 'Liyana', tugas: 'One Stop Center', warna: '#7a5ee0', cakap: ['Permohonan baru masuk di One Stop Center', 'Borang ibu bapa saya semak', 'Status tiket semua selesai'] },
    { id: 'Mira', nama: 'Mira', tugas: 'School Meal', warna: '#7a5ee0', cakap: ['Menu minggu depan dah siap', 'Tempahan makanan ditutup pukul 10', 'Bilangan murid makan saya kira'] },
    { id: 'Rizal', nama: 'Rizal', tugas: 'Lab Komputer', warna: '#6a4fd6', cakap: ['Semua PC lab dah dikunci', 'Jadual lab minggu ni penuh', 'Kawalan lab berjalan baik'] },
    { id: 'Danish', nama: 'Danish', tugas: 'Glass TV', warna: '#7a5ee0', cakap: ['Paparan semua TV dah dikemas kini', 'Slaid pengumuman baru masuk', 'Glass TV lobi ok'] },
    { id: 'Tuah', nama: 'Tuah', tugas: 'Game Sejarah', warna: '#6a4fd6', cakap: ['Game Sejarah boleh tayang di Glass TV?', 'Misi Hang Tuah dah siap', 'Sijil PDF pemain dah jalan'] },
  ],
  L1: [
    { id: 'Hafiz', nama: 'Hafiz', pangkat: 'Manager', tugas: 'Admin Sport Tinta', warna: '#2f3640', cakap: ['Laporan harian siap untuk CEO Naquib', 'Hari Sukan 2027 kita mesti lancar', 'Siapa perlukan bantuan, cakap ya'] },
    { id: 'Ketua_Rumah_Merah', nama: 'Merah', pangkat: 'Ketua Rumah', tugas: 'Urus ahli dan mata Rumah Merah', warna: '#c62828', cakap: ['Rumah Merah dah sedia!', 'Senarai ahli Merah lengkap', 'Latihan rumah petang ni'] },
    { id: 'Ketua_Rumah_Biru', nama: 'Biru', pangkat: 'Ketua Rumah', tugas: 'Urus ahli dan mata Rumah Biru', warna: '#1e5bbf', cakap: ['Biru tetap juara!', 'Ahli baru Biru saya daftar', 'Baju rumah dah sampai'] },
    { id: 'Ketua_Rumah_Kuning', nama: 'Kuning', pangkat: 'Ketua Rumah', tugas: 'Urus ahli dan mata Rumah Kuning', warna: '#d9a400', cakap: ['Kuning semangat tinggi', 'Sorakan rumah dah siap', 'Mata Kuning saya semak'] },
    { id: 'Ketua_Rumah_Hijau', nama: 'Hijau', pangkat: 'Ketua Rumah', tugas: 'Urus ahli dan mata Rumah Hijau', warna: '#2e8b47', cakap: ['Hijau sedia bertanding', 'Atlet Hijau dah dipilih', 'Bendera rumah dah siap'] },
    { id: 'Gani', nama: 'Gani', tugas: 'Guru & rumah sukan', warna: '#6b6f78', cakap: ['Senarai ahli rumah dah lengkap?', 'Guru rumah semua dah dimaklumkan', 'Mesyuarat rumah Jumaat ni'] },
    { id: 'Paan', nama: 'Paan', tugas: 'Pengadil', warna: '#c8372d', cakap: ['Wisel dan kad dah sedia', 'Peraturan pengadil saya ulang kaji', 'Siapa pengadil final?'] },
    { id: 'Faris', nama: 'Faris', tugas: 'Perlawanan & keputusan', warna: '#a82e25', cakap: ['Keputusan pagi dah masuk', 'Jadual perlawanan saya kemas kini', 'Mata rumah naik di TV'] },
    { id: 'Hakim', nama: 'Hakim', tugas: 'Olahragawan', warna: '#c8372d', cakap: ['Lepas latihan, jom kopi dulu!', 'Larian 100m saya cuba bawah 13 saat', 'Kasut baru selesa'] },
    { id: 'Ubaidah', nama: 'Ubaidah', tugas: 'Tugas umum', warna: '#b33a2f', cakap: ['Kon dan pita dah saya susun', 'Air untuk atlet dah sedia', 'Saya tolong angkat khemah'] },
    { id: 'Wan', nama: 'Wan', tugas: 'Kalendar & atur cara', warna: '#c8372d', cakap: ['Ok, saya anjak kalendar ke depan', 'Atur cara pra-sukan siap', 'Tarikh raptai dah ditetapkan'] },
    { id: 'Daniel', nama: 'Daniel', tugas: 'Data & jadual', warna: '#9e2b23', cakap: ['Saya semak masa tak bertindih', 'Jadual acara dah dikemas kini', 'Data atlet lengkap'] },
    { id: 'Irfan', nama: 'Irfan', tugas: 'Peraturan', warna: '#d0463a', cakap: ['Bos nak bola jaring 4-1-4', 'Peraturan baru saya tulis', 'Semua acara ikut buku peraturan'] },
    { id: 'Haziq', nama: 'Haziq', tugas: 'Komiti & manual', warna: '#b53428', cakap: ['Manual komiti dah siap draf', 'Senarai komiti saya kemas kini', 'Taklimat komiti minggu depan'] },
  ],
  L2: [
    { id: 'Rasfan', nama: 'Rasfan', pangkat: 'Manager', tugas: 'Website pengakap', warna: '#2e7d4f', cakap: ['Saya report pada CEO petang ni', 'Website pengakap dah dikemas kini', 'Kem tahunan kita mesti tersusun'] },
    { id: 'Syamil', nama: 'Syamil', tugas: 'Pendaftaran ahli', warna: '#b39a63', cakap: ['Ok, borang daftar saya ubah', 'Ahli baru minggu ni: 12', 'Senarai ahli saya semak semula'] },
    { id: 'Azli', nama: 'Azli', tugas: 'Aktiviti', warna: '#6c7a45', cakap: ['Tarikh kem anjak ke 13 Mac', 'Gear khemah dah cukup', 'Papan aktiviti saya kemas kini'] },
    { id: 'Wan', nama: 'Wan', tugas: 'Laporan aktiviti', warna: '#b39a63', cakap: ['Laporan kem saya sync dengan Azli', 'Gambar aktiviti dah dimuat naik', 'Laporan bulan ni hampir siap'] },
    { id: 'Jinggo', nama: 'Jinggo', tugas: 'Sijil pengakap', warna: '#6c7a45', cakap: ['Sijil ikut tarikh kem baru', 'Sijil menunggu tandatangan', 'Templat sijil dah dikemas kini'] },
  ],
  L3: [
    { id: 'Harris', nama: 'Harris', pangkat: 'Manager', tugas: 'Jadual duty', warna: '#2f3a4a', cakap: ['Jadual minggu depan siap?', 'Saya report jadual duty pada CEO', 'Relief esok dah cukup guru?'] },
    { id: 'Farah', nama: 'Farah', tugas: 'App relief', warna: '#d9822b', cakap: ['App relief dah sync ke TV', 'Relief esok saya kemas kini', 'Papan relief live berjalan elok'] },
    { id: 'Iman', nama: 'Iman', tugas: 'Video panduan', warna: '#c0701f', cakap: ['Video panduan relief dah siap', 'Saya rakam di studio petang ni', 'Panduan duty versi baru sedang edit'] },
    { id: 'Nayla', nama: 'Nayla', tugas: 'Web papan relief TV', warna: '#3f7fb8', cakap: ['Papan relief TV dah kemas kini', 'Relief hari ni saya naikkan ke semua TV', 'Saya lapor papan relief pada Manager Harris'] },
    { id: 'Sofia', nama: 'Sofia', tugas: 'Duty Jumaat', warna: '#e39a4a', cakap: ['Duty Jumaat dah lengkap', 'Saya semak giliran pintu pagar', 'Senarai duty saya hantar pada Harris'] },
  ],
  LS: [
    { id: 'Fathi', nama: 'Fathi', pangkat: 'Coach', tugas: 'Ketua Storm Hockey Academy', warna: '#1A202C', cakap: ['One Team. One Storm.', 'Disiplin, Semangat, Prestasi', 'Kerja media minggu ni saya semak petang ni'] },
    { id: 'Aina', nama: 'Aina', tugas: 'Pelan kandungan TikTok sebulan', warna: '#FC6E04', cakap: ['Pelan TikTok sebulan dah atas skrin', 'Minggu ni kita post skill dan drill', 'Jadual posting saya kemas kini'] },
    { id: 'Fikri', nama: 'Fikri', tugas: 'Templat video highlight perlawanan', warna: '#1D2124', cakap: ['Templat highlight ikut warna Storm', 'Intro video oren dan hitam dah siap', 'Highlight perlawanan saya susun ikut babak'] },
    { id: 'Nadia', nama: 'Nadia', tugas: 'Foto perlawanan & suntingan gambar', warna: '#1D2124', cakap: ['Foto perlawanan dah saya pilih', 'Suntingan gambar ikut gaya Storm', 'Gambar terbaik saya hantar pada Aina'] },
    { id: 'Iman', nama: 'Iman', tugas: 'Slaid pembentangan idea', warna: '#FC6E04', cakap: ['Slaid idea media sedang saya susun', 'Slaid ikut gaya Storm, oren dan hitam', 'Slaid siap untuk Coach Fathi semak'] },
  ],
  LK: [
    { id: 'Danial', nama: 'Danial', tugas: 'Infografik Koko', warna: '#12836b', cakap: ['Infografik koko minggu ni saya susun', 'Dinding infografik dah dikemas kini', 'Warna infografik ikut tema Koko'] },
    { id: 'Sofea', nama: 'Sofea', tugas: 'Markah PAJSK', warna: '#0f6e5a', cakap: ['Markah PAJSK saya kira ikut 110 markah', 'Papan markah PAJSK dah dikemas kini', 'Kehadiran koko saya padankan dengan markah'] },
    { id: 'Haikal', nama: 'Haikal', tugas: 'Senarai nama pendaftaran koko', warna: '#1a9479', cakap: ['Senarai pendaftaran koko saya kemas kini', 'Nama murid ikut senarai rasmi Hanis', 'Pendaftaran kelab baru masuk pagi ni'] },
    { id: 'Izzati', nama: 'Izzati', tugas: 'Kos pendaftaran unit uniform', warna: '#b98a00', cakap: ['Kos unit uniform saya semak', 'Stor unit beruniform dah tersusun', 'Senarai bayaran uniform saya kemas kini'] },
    { id: 'Kokurikulum_Sekolah_Tinta', nama: 'Kokurikulum Sekolah Tinta', tugas: 'Sesi Claude Code · web Kokurikulum', warna: '#1d3b5a', cakap: ['Web Kokurikulum sedia untuk kemas kini', 'Data pasukan Koko saya masukkan ke web', 'Sir nak tambah apa dalam web Kokurikulum?'] },
  ],
  L4: [
    { id: 'Akmal', nama: 'Akmal', pangkat: 'Board of Director', tugas: 'Boss, pejabat utama', warna: '#c9a227', cakap: ['Bagus. Teruskan kerja', 'Laporan harian sebelum 4.30 ya', 'Saya nak semua aras kemas'] },
    { id: 'Naquib', nama: 'Naquib', pangkat: 'CEO', tugas: 'PA Sir, kawal semua Manager', warna: '#8a6d12', cakap: ['Sir, Aras 1 dah siap jadual 4-1-4', 'Saya catat dalam Komputer Utama', 'Semua Manager dah hantar laporan'] },
    { id: 'Syahmi', nama: 'Syahmi', pangkat: 'Manager', tugas: 'Level G · Administration', warna: '#0b63b4', cakap: ['Meja hire baru Level G hampir siap', 'Data guru dah dikemas kini', 'Admin sedia untuk mesyuarat'] },
    { id: 'Amirul', nama: 'Amirul', pangkat: 'Manager', tugas: 'Aras M · pantau semua web', warna: '#6a4fd6', cakap: ['Semua web Aras M hijau hari ini', 'Dismissal dan PAJSK berjalan elok', 'Laporan web saya hantar pada CEO'] },
    { id: 'Hafiz', nama: 'Hafiz', pangkat: 'Manager', tugas: 'Aras 1 · Sport Tinta', warna: '#c8372d', cakap: ['Irfan dah ubah peraturan bola jaring', 'Jadual 4-1-4 dah siap', 'Rumah sukan semua bersedia'] },
    { id: 'Rasfan', nama: 'Rasfan', pangkat: 'Manager', tugas: 'Aras 2 · Pengakap', warna: '#2e7d4f', cakap: ['Bagus, Wan anjak kalendar', 'Kem pengakap 13 Mac', 'Website pengakap dah dikemas kini'] },
    { id: 'Harris', nama: 'Harris', pangkat: 'Manager', tugas: 'Aras 3 · Duty & Relief', warna: '#d7802a', cakap: ['Saya bawa laporan relief', 'Jadual duty minggu depan siap', 'Relief esok dah cukup guru'] },
  ],
};
// laluan berjalan (koordinat lantai Blender x,y → three x,-y)
const TAMBAH_ORANG = { G: { Mat_Logo: { dari: 'Arkitek_Zafran', pos: [19.15, 0, 3.18], rz: -Math.PI, warna: { 'sh#': '#c2410c' } } }, L3: { Nayla: { dari: 'Farah', pos: [15.42, 0, 5.32], rz: -Math.PI, warna: { shirt_: '#3f7fb8', hj_: '#c9b8d8' } } } };
const PERLU = { G: { Hanis: 'Perlukan link data guru rasmi daripada Sir' } };
const B = (x, y) => new THREE.Vector3(x, 0, -y);
const LALUAN = {
  G: {
    jalan: { Khairul: [B(11, 21), B(15.5, 17.5), B(18.5, 12.8), B(21, 8.2), B(15, 13.8), B(11, 21)], Nurul: [B(8.7, 21.2), B(9.5, 16.5), B(13.5, 9.5), B(18.2, 1.5), B(17.8, -3.8), B(18.2, 1.5), B(12.6, 10.2), B(8.7, 21.2)] },
    meeting: { ketua: 'Syahmi', lorong: [6.2, 18, -4.4, 3.8], agenda: [['Syahmi', 'Agenda: semak tugasan minggu ni'], ['Hanis', 'Senarai nama murid 2027 dah sedia untuk semua web. Data guru tunggu link Sir'], ['Nurul', 'Meja pekerja baru siap esok'], ['Mat_Logo', 'Logo rasmi untuk web baru, saya sediakan bila Sir minta']], pintu: [B(6.2, 4.4), B(3.0, 4.4)], kerusi: [[0.45, 3.0, -1], [2.35, 3.0, 1], [0.45, 3.8, -1], [2.35, 3.8, 1], [0.45, 4.6, -1], [2.35, 4.6, 1], [0.45, 5.4, -1], [2.35, 5.4, 1], [1.4, 6.75, 0, Math.PI]], tambahKerusi: [[1.4, 6.75, Math.PI]], warnaKerusi: '#3a4f6b' },
    kamera: { Gambaran: null, Kaunter: [14, 5.5], 'Meja Mat Logo': [19.15, -3.6], Pantri: [10, 19.5], 'Studio 3D': [25, 17.5], 'Pod Admin': [20.4, -6.3], 'Bilik Manager': [26, -8.5], 'Bilik meeting': [1.6, 4.4] },
    pusat: [13.2, 6.0], saiz: 46, sambut: 'Aisyah',
  },
  M: {
    jalan: { Hana: [B(5.2, 22.6), B(6.8, 15.8), B(13.2, 15.8), B(13.2, 7.3), B(16.5, 7.3), B(16.5, 4.6), B(16.5, 7.3), B(13.2, 7.3), B(13.2, 15.8), B(6.8, 15.8)], Danish: [B(9.4, 3.6), B(11.8, 4.0), B(13.2, 7.3), B(21.2, 7.3), B(21.2, 15.8), B(25.4, 15.8), B(25.4, 16.6), B(25.4, 15.8), B(21.2, 15.8), B(21.2, 7.3), B(13.2, 7.3), B(11.8, 4.0)] },
    graf: { nod: { c1: [3, 15.8], pA: [6.8, 15.8], c2: [13.2, 15.8], c3: [17.95, 15.8], c4: [21.2, 15.8], pC: [25.4, 15.8], c5: [30, 15.8], f1: [3, 7.3], f0: [7, 7.3], f2: [13.2, 7.3], fp: [16.5, 7.3], f3: [21.2, 7.3], m1: [27.0, 6.9] },
      sisi: [['c1', 'pA'], ['pA', 'c2'], ['c2', 'c3'], ['c3', 'c4'], ['c4', 'pC'], ['pC', 'c5'], ['f1', 'f0'], ['f0', 'f2'], ['f2', 'fp'], ['fp', 'f3'], ['f3', 'm1'], ['c2', 'f2'], ['c4', 'f3'], ['c1', 'f1']],
      masuk: { Amirul: 'm1' }, tuju: 'c3' },
    meeting: { ketua: 'Amirul', pintu: [B(17.95, 17.4)], kerusi: [...Array(10)].map((_, k) => { const a = k * 2 * Math.PI / 10; return [17.95 + 2.75 * Math.cos(a), 21.4 + 1.55 * Math.sin(a), 0, Math.atan2(Math.cos(a), -Math.sin(a))]; }).concat([[17.95, 19.8, 0, 0]]), tambahKerusi: [[17.95, 19.8, 0]], warnaKerusi: '#5d63c9',
      agenda: [['Amirul', 'Agenda: status setiap web Aras M'], ['Aiman', 'Dismissal lancar, tiada isu'], ['Fikri', 'PAJSK tinggal semakan sijil'], ['Amirul', 'Bagus. Saya bawa laporan ke CEO Naquib']] },
    kamera: { Gambaran: null, 'Pod Dismissal': [6.8, 21], 'Pod Web': [8.2, 11.2], 'AI Utama': [17.3, 11.4], 'Pod Teknologi': [26, 21], Pantri: [16.5, 3.5], 'Ruang Santai': [8, 3.5], 'Bilik Manager': [28.7, 11], 'Bilik meeting': [17.95, 21.4] },
    pusat: [13.6, 12.8], saiz: 42,
  },  L1: {
    jalan: { Gani: [B(7.0, -5.9), B(7.0, -8.5), B(12, -8.5), B(12, -12.0), B(13.4, -12.0), B(12, -12.0), B(12, -8.5), B(7.0, -8.5)], Ubaidah: [B(26.8, -10.3), B(24.3, -10.0), B(22.5, -10.0), B(22.5, -20.5), B(17.2, -20.6), B(17.2, -21.2), B(17.2, -20.6), B(22.5, -20.5), B(22.5, -10.0), B(24.3, -10.0)] },
    graf: { nod: { a1: [1.5, -8.5], a2: [7, -8.5], a3: [12, -8.5], a4: [17.5, -8.5], a5: [22.5, -8.5], a6: [22.5, -10.0], k1: [24.3, -10.0], md: [22.9, -6.1], m1: [25.2, -6.1], b1: [2.5, -20.5], b2: [7, -20.5], b3: [12, -20.5], b4: [16.1, -20.5], b5: [22.5, -20.5] },
      sisi: [['a1', 'a2'], ['a2', 'a3'], ['a3', 'a4'], ['a4', 'a5'], ['a5', 'a6'], ['a6', 'b5'], ['a6', 'k1'], ['a5', 'md'], ['md', 'm1'], ['b1', 'b2'], ['b2', 'b3'], ['b3', 'b4'], ['b4', 'b5'], ['a3', 'b3']],
      masuk: { Hafiz: 'm1', Hakim: 'k1', Ubaidah: 'k1' }, tuju: 'b4' },
    meeting: { ketua: 'Hafiz', pintu: [B(16.1, -23.6), B(16.1, -24.95)],
      tambahKerusi: [[16.2, -25.7, Math.PI / 2], [16.2, -26.5, Math.PI / 2], [9.85, -25.7, -Math.PI / 2], [9.85, -26.5, -Math.PI / 2], [9.7, -27.35, -Math.PI / 2], [16.55, -27.35, Math.PI / 2]], warnaKerusi: '#c9584c',
      kerusi: [[11.3, -25.0, 0, Math.PI], [12.45, -25.0, 0, Math.PI], [13.6, -25.0, 0, Math.PI], [14.75, -25.0, 0, Math.PI], [11.3, -27.25, 0, 0, [16.3, -27.1]], [12.45, -27.25, 0, 0, [16.3, -27.1]], [13.6, -27.25, 0, 0, [16.3, -27.1]], [14.75, -27.25, 0, 0, [16.3, -27.1]],
        [16.2, -25.7, 0, Math.PI / 2], [16.2, -26.5, 0, Math.PI / 2], [9.85, -25.7, 0, -Math.PI / 2, [10.0, -24.8]], [9.85, -26.5, 0, -Math.PI / 2, [10.0, -24.8]], [9.7, -27.35, 0, -Math.PI / 2, [10.0, -24.8]], [16.55, -27.35, 0, Math.PI / 2]],
      agenda: [['Hafiz', 'Agenda: persediaan Hari Sukan 2027'], ['Wan', 'Kalendar pra-sukan saya dah anjak ke depan'], ['Ketua_Rumah_Merah', 'Senarai ahli Rumah Merah lengkap'], ['Irfan', 'Bola jaring 4-1-4 dah masuk peraturan'], ['Hafiz', 'Bagus. Saya bawa laporan ke CEO Naquib']] },
    kamera: { Gambaran: null, 'Pod Ketua Rumah': [3.6, -4.6], 'Pod Acara': [13.85, -4.5], 'Galeri Trofi': [20.5, -1.5], 'Bilik Manager': [27, -3.5], 'Kafe Juara': [27, -11], 'Ruang Rehat': [26.6, -17], Pentas: [2.8, -14.6], 'Arena Rumput': [8, -15], 'Pod Data': [16.5, -13.2], 'Rehat Atlet': [4.5, -25], Kaunter: [18.85, -22], 'Bilik meeting': [13.1, -26.1] },
    pusat: [12.75, -14], saiz: 40, sambut: 'Hafiz',
  },  L2: {
    jalan: { Azli: [B(7.82, -6.5), B(8.6, -8.6), B(17.6, -8.6), B(21.6, -8.5), B(23.5, -8.5), B(26, -6.0), B(23.5, -8.5), B(21.6, -8.5), B(17.6, -8.6), B(8.6, -8.6)] },
    graf: { nod: { s0: [5.2, -4.1], s4: [5.2, -8.6], s1: [8.6, -8.6], s2: [13.6, -8.6], s3: [17.6, -8.6], d1: [13.6, -11.2], c0: [2.5, -13.4], c1: [13.6, -13.4], c2: [22.3, -13.4], g1: [22.3, -21.5], f1: [22.25, -27.1], f2: [16.2, -27.1], f3: [11, -27.1], f4: [2.6, -27.2], t1: [5.0, -25.0], m1: [16.2, -25.5], m2: [20.7, -25.0], m3: [20.7, -16.8], m4: [18.4, -16.85] },
      sisi: [['s0', 's4'], ['s4', 's1'], ['s1', 's2'], ['s2', 's3'], ['s2', 'd1'], ['d1', 'c1'], ['c0', 'c1'], ['c1', 'c2'], ['c2', 'g1'], ['g1', 'f1'], ['f1', 'f2'], ['f2', 'f3'], ['f3', 'f4'], ['f4', 't1'], ['f2', 'm1'], ['m1', 'm2'], ['m2', 'm3'], ['m3', 'm4']],
      masuk: { Rasfan: 'm4', Wan: 't1', Jinggo: 't1', Syamil: 's0' }, tuju: 'f3' },
    meeting: { ketua: 'Rasfan', pintu: [B(11, -26.0), B(11, -24.0)],
      tambahKerusi: [[13.75, -21.25, Math.PI / 2]], warnaKerusi: '#3f5a3a',
      kerusi: [[10.425, -22.35, 0, 0], [11.575, -22.35, 0, 0], [9.275, -22.35, 0, 0], [12.725, -22.35, 0, 0], [13.75, -21.25, 0, Math.PI / 2], [11.575, -20.15, 0, Math.PI, [[14.1, -23.0], [14.1, -19.6]]], [10.425, -20.15, 0, Math.PI, [[14.1, -23.0], [14.1, -19.6]]]],
      agenda: [['Rasfan', 'Agenda: kem pengakap 13 Mac'], ['Syamil', 'Pendaftaran ahli dibuka minggu ini'], ['Jinggo', 'Sijil ikut tarikh kem baru'], ['Rasfan', 'Bagus. Saya report pada CEO Naquib']] },
    kamera: { Gambaran: null, 'Pod Pengakap': [8.6, -5.3], 'Meja hire baru': [17.6, -5.3], 'Sudut Lencana': [1.9, -5], 'Sudut Gear': [26.3, -5.5], 'Denai Kayu': [12, -13.4], 'Tapak Perkhemahan': [2.4, -21.5], 'Bilik Manager': [18.4, -21], 'Dapur Kem': [27.8, -15.5], 'Bilik meeting': [11, -21.25] },
    pusat: [14, -13.5], saiz: 40, sambut: 'Rasfan',
  },  L3: {
    jalan: { Sofia: [B(-2.15, -20.7), B(-1.0, -18.0), B(1.8, -18.0), B(19.0, -18.0), B(19.0, -9.25), B(20.5, -6.0), B(25.5, -5.2), B(20.5, -6.0), B(19.0, -9.25), B(19.0, -18.0), B(1.8, -18.0), B(-1.0, -18.0)] },
    graf: { nod: { f2: [8.42, -4.0], f1: [12.75, -4.0], f3: [15.5, -4.0], f0: [12.75, -9.25], c0: [1.8, -9.25], c1: [19.0, -9.25], st0: [1.8, -13.2], st1: [-1.5, -13.2], l0: [1.8, -18.0], l1: [19.0, -18.0], p1: [-1.0, -18.0], p2: [-3.45, -19.3], j1: [24.0, -18.95], h1: [26.4, -18.95], h2: [26.4, -17.0], h3: [27.6, -14.5], h4: [27.6, -11.1], r1: [19.0, -22.3], r2: [15.8, -22.3], lo: [22.5, -22.3] },
      sisi: [['f2', 'f1'], ['f1', 'f3'], ['f1', 'f0'], ['c0', 'f0'], ['f0', 'c1'], ['c0', 'st0'], ['st0', 'st1'], ['st0', 'l0'], ['l0', 'l1'], ['c1', 'l1'], ['l0', 'p1'], ['p1', 'p2'], ['l1', 'j1'], ['j1', 'h1'], ['h1', 'h2'], ['h2', 'h3'], ['h3', 'h4'], ['l1', 'r1'], ['r1', 'r2'], ['r1', 'lo']],
      masuk: { Harris: 'h4', Farah: 'f2', Nayla: 'f3', Iman: 'p2', Sofia: 'p2' }, tuju: 'r2' },
    meeting: { ketua: 'Harris', pintu: [B(15.8, -23.4), B(15.8, -25.3)],
      kerusi: [[16.1, -26.15, 0, Math.PI], [14.94, -26.15, 0, Math.PI], [17.26, -26.15, 0, Math.PI], [16.1, -28.25, 0, 0, [[12.5, -25.3], [12.5, -28.75], [16.1, -28.75]]], [13.78, -26.15, 0, Math.PI], [18.42, -26.15, 0, Math.PI], [14.94, -28.25, 0, 0, [[12.5, -25.3], [12.5, -28.75], [14.94, -28.75]]], [17.26, -28.25, 0, 0, [[19.6, -25.3], [19.6, -28.75], [17.26, -28.75]]]],
      agenda: [['Harris', 'Agenda: jadual duty & relief minggu depan'], ['Farah', 'App relief dah sync ke semua TV'], ['Nayla', 'Papan relief TV dah naik untuk esok'], ['Sofia', 'Duty Jumaat lengkap, tiada kosong'], ['Iman', 'Video panduan relief siap untuk guru'], ['Harris', 'Bagus. Saya report pada CEO Naquib']] },
    kamera: { Gambaran: null, 'Papan Jadual Duty': [12, -1.6], 'Pod Jadual & Relief': [9.2, -6.6], 'Meja Nayla': [16.3, -6.6], 'Papan Relief Live': [25.9, -2.5], 'Studio Video': [-3.6, -11.7], Pantri: [-3.5, -20.5], 'Ruang Santai': [6, -21.5], 'Bilik Fokus': [15.2, -14.2], 'Sudut Bincang': [22.6, -15], 'Bilik Manager': [28.4, -13.5], 'Bilik meeting': [16.1, -27.2] },
    pusat: [12, -15.4], saiz: 42, sambut: 'Harris',
  },  LS: {
    jalan: {},
    graf: { nod: { a0: [8.5, -6.6], ai: [11.22, -6.6], fk: [12.78, -6.6], a1: [15.0, -6.6], k1: [15.0, -10.6], nd: [11.22, -12.4], im: [12.78, -12.4], b0: [9.2, -12.4], b1: [14.4, -12.4], fc: [23.6, -6.6], fb: [25.6, -6.5], fa: [25.6, -3.25] },
      sisi: [['a0', 'ai'], ['ai', 'fk'], ['fk', 'a1'], ['a1', 'k1'], ['nd', 'im'], ['nd', 'b0'], ['b0', 'a0'], ['im', 'b1'], ['b1', 'k1'], ['a1', 'fc'], ['fc', 'fb'], ['fb', 'fa']],
      masuk: { Aina: 'ai', Fikri: 'fk', Nadia: 'nd', Iman: 'im', Fathi: 'fa' }, tuju: 'a0' },
    meeting: { ketua: 'Fathi', pintu: [B(8.5, -4.6)],
      kerusi: [[9.8, -3.75, 0, 0, [[9.8, -4.6]]], [8.36, -3.75, 0, 0, [[8.36, -4.6]]], [11.24, -3.75, 0, 0, [[11.24, -4.6]]], [6.92, -3.75, 0, 0, [[6.92, -4.6]]], [12.68, -3.75, 0, 0, [[12.68, -4.6]]]],
      agenda: [['Fathi', 'Agenda: kerja media Storm Hockey minggu ni'], ['Aina', 'Pelan kandungan TikTok sebulan dah siap draf'], ['Fikri', 'Templat video highlight perlawanan ikut warna Storm'], ['Nadia', 'Foto perlawanan dah saya sunting'], ['Iman', 'Slaid pembentangan idea hampir siap'], ['Fathi', 'Bagus. One Team. One Storm.']] },
    kamera: { Gambaran: null, 'Dinding Logo Storm': [19, -1.6], 'Pod Storm Media': [12, -9.6], 'Skrin Pelan TikTok': [18.7, -7.6], 'Skrin Templat Highlight': [6.4, -8.4], 'Bilik Coach Fathi': [27.5, -4.6], 'Studio Slaid & Foto': [27.2, -11.6], 'Bilik Kit & Foto': [-3.8, -12], 'Padang Latihan Mini': [-2.5, -20], Pantri: [6.9, -20], 'Bilik Trofi': [13.2, -20], 'Laman Storm': [15.8, -27.6], 'Bilik meeting': [9.8, -2.75] },
    pusat: [11.5, -15.1], saiz: 42, sambut: 'Fathi',
  },  LK: {
    jalan: {},
    graf: { nod: { a0: [8.5, -6.6], dn: [11.22, -6.6], sf: [12.78, -6.6], a1: [15.0, -6.6], k1: [15.0, -10.6], kk: [19.0, -10.6], hk: [11.22, -12.4], iz: [12.78, -12.4], b0: [9.2, -12.4], b1: [14.4, -12.4] },
      sisi: [['a0', 'dn'], ['dn', 'sf'], ['sf', 'a1'], ['a1', 'k1'], ['k1', 'kk'], ['hk', 'iz'], ['hk', 'b0'], ['b0', 'a0'], ['iz', 'b1'], ['b1', 'k1']],
      masuk: { Danial: 'dn', Sofea: 'sf', Haikal: 'hk', Izzati: 'iz', Kokurikulum_Sekolah_Tinta: 'kk' }, tuju: 'a0' },
    meeting: { ketua: 'Kokurikulum_Sekolah_Tinta', pintu: [B(8.5, -4.6)],
      kerusi: [[9.8, -3.75, 0, 0, [[9.8, -4.6]]], [8.36, -3.75, 0, 0, [[8.36, -4.6]]], [11.24, -3.75, 0, 0, [[11.24, -4.6]]], [6.92, -3.75, 0, 0, [[6.92, -4.6]]], [12.68, -3.75, 0, 0, [[12.68, -4.6]]], [9.8, -1.75, 0, Math.PI, [[5.4, -4.6], [5.4, -1.1], [9.8, -1.1]]], [8.36, -1.75, 0, Math.PI, [[5.4, -4.6], [5.4, -1.1], [8.36, -1.1]]]],
      agenda: [['Kokurikulum_Sekolah_Tinta', 'Agenda: kemas kini kerja Koko minggu ni'], ['Danial', 'Infografik Koko sedang saya susun'], ['Sofea', 'Markah PAJSK sedang dikira'], ['Haikal', 'Senarai nama pendaftaran koko dikemas kini'], ['Izzati', 'Kos pendaftaran unit uniform saya semak'], ['Kokurikulum_Sekolah_Tinta', 'Baik, saya masukkan semua ke web Kokurikulum']] },
    kamera: { Gambaran: null, 'Pod Kokurikulum': [12, -9.6], 'Meja Web Kokurikulum': [19, -9.4], 'Dinding Infografik': [19, -1.6], 'Papan Markah PAJSK': [6.4, -8.4], 'Kaunter Pendaftaran': [27.5, -4.8], 'Stor Unit Beruniform': [27.2, -11.6], 'Galeri Kelab': [-3.8, -12], 'Sudut Sukan': [-2.5, -20], Pantri: [6.9, -20], 'Bilik Trofi': [13.2, -20], 'Laman Aktiviti': [15.8, -27.6], 'Bilik meeting': [9.8, -2.75] },
    pusat: [11.5, -15.1], saiz: 42, sambut: 'Kokurikulum_Sekolah_Tinta',
  },  L4: {
    jalan: { Harris: [B(26.0, -13.2), B(25.8, -14.2), B(25.8, -16.0), B(22.3, -16.0), B(22.3, -14.5), B(19.0, -14.5), B(19.0, -12.2), B(19.0, -14.5), B(22.3, -14.5), B(22.3, -16.0), B(25.8, -16.0), B(25.8, -14.2)] },
    graf: { nod: { o1: [19.0, -14.5], o2: [19.0, -12.2], o3: [16.0, -10.6], o4: [16.0, -7.0], o5: [12.4, -7.0], n1: [17.8, -10.2], w1: [2.2, -14.5], l1: [1.2, -13.9], l2: [-0.5, -13.9], l3: [-3.0, -10.8], e1: [22.3, -14.5], e2: [22.3, -2.8], mi: [19.2, -2.8], e3: [22.3, -16.0], p0: [25.8, -16.0], p1: [25.8, -14.2], lo: [22.3, -18.6] },
      sisi: [['o1', 'o2'], ['o2', 'o3'], ['o3', 'o4'], ['o4', 'o5'], ['o3', 'n1'], ['w1', 'o1'], ['o1', 'e1'], ['e1', 'e2'], ['e2', 'mi'], ['e1', 'e3'], ['e3', 'p0'], ['p0', 'p1'], ['e3', 'lo'], ['w1', 'l1'], ['l1', 'l2'], ['l2', 'l3']],
      masuk: { Akmal: 'o5', Naquib: 'n1', Hafiz: 'l2', Rasfan: 'l3', Harris: 'p1' }, tuju: 'mi' },
    meeting: { ketua: 'Naquib', pintu: [],
      kerusiNama: { Akmal: [18.5, -2.75, 0, Math.PI / 2] },
      // manager tidak duduk di Aras 4: mereka naik lif dari aras masing-masing bila CEO panggil meeting
      dariLif: ['Syahmi', 'Amirul', 'Hafiz', 'Rasfan', 'Harris'], lifJalan: [[25.75, -23.55], [24.38, -23.48], [23.88, -23.98], [21.62, -23.98], [21.38, -24.23], [20.38, -24.23], [20.12, -23.98], [20.12, -18.98], [20.38, -18.73], [22.3, -18.73]],
      kerusi: [[6.3, -2.75, 0, -Math.PI / 2, [[19.2, -4.6], [5.9, -4.6], [5.9, -2.75]]], [15.49, -3.75, 0, 0, [[19.2, -4.6], [15.49, -4.6]]], [13.94, -3.75, 0, 0, [[19.2, -4.6], [13.94, -4.6]]], [12.4, -3.75, 0, 0, [[19.2, -4.6], [12.4, -4.6]]], [10.86, -3.75, 0, 0, [[19.2, -4.6], [10.86, -4.6]]], [17.03, -3.75, 0, 0, [[19.2, -4.6], [17.03, -4.6]]]],
      agenda: [['Naquib', 'Agenda: laporan semua aras hari ini'], ['Syahmi', 'Level G: meja hire baru hampir siap'], ['Amirul', 'Aras M: semua web hijau'], ['Hafiz', 'Aras 1: jadual bola jaring 4-1-4 siap'], ['Rasfan', 'Aras 2: kem pengakap 13 Mac'], ['Harris', 'Aras 3: jadual duty minggu depan siap'], ['Akmal', 'Bagus semua. Teruskan'], ['Naquib', 'Saya catat semua dalam Komputer Utama']] },
    kamera: { Gambaran: null, 'Pejabat Board': [12.1, -9.4], 'Komputer Utama': [5.5, -8.5], 'Meja CEO': [17.8, -8.0], 'Lounge Eksekutif': [-3.8, -12], Perpustakaan: [-2.5, -20], 'Bilik Tetamu VIP': [6.9, -20], 'Galeri Anugerah': [13.2, -20], 'Teres Taman': [15.8, -27.6], 'Bilik Server': [27.5, -4.4], 'Pantri VIP': [27.5, -11], 'Bilik meeting': [12.4, -2.75] },
    pusat: [11.5, -15.1], saiz: 42, sambut: 'Naquib',
  },




};

// ---------------------------------------------------------------- bunyi (WebAudio, dijana)
const Bunyi = {
  ctx: null, on: simpan.get('bunyi', true), hujan: null,
  mula() { if (!this.ctx) { try { this.ctx = new (window.AudioContext || window.webkitAudioContext)(); } catch {} } if (this.ctx && this.ctx.state === 'suspended') this.ctx.resume(); },
  nada(f, d = 0.12, jenis = 'sine', v = 0.08, f2) {
    if (!this.on || !this.ctx) return; const c = this.ctx, o = c.createOscillator(), g = c.createGain(), t = c.currentTime;
    o.type = jenis; o.frequency.setValueAtTime(f, t); if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + d);
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + 0.012); g.gain.exponentialRampToValueAtTime(0.0001, t + d);
    o.connect(g).connect(c.destination); o.start(t); o.stop(t + d + 0.02);
  },
  pop() { this.nada(620, 0.09, 'sine', 0.07, 980); },
  klik() { this.nada(1400, 0.04, 'triangle', 0.04); },
  loceng() { this.nada(880, 0.5, 'sine', 0.05); setTimeout(() => this.nada(1320, 0.6, 'sine', 0.04), 110); },
  bisik() { this.nada(500, 0.07, 'triangle', 0.025, 700); },
  whoosh() {
    if (!this.on || !this.ctx) return; const c = this.ctx, n = c.sampleRate * 0.9, b = c.createBuffer(1, n, c.sampleRate), d = b.getChannelData(0);
    for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * Math.sin(Math.PI * i / n);
    const s = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain(); s.buffer = b; f.type = 'bandpass'; f.Q.value = 0.8;
    f.frequency.setValueAtTime(300, c.currentTime); f.frequency.exponentialRampToValueAtTime(2600, c.currentTime + 0.8); g.gain.value = 0.12;
    s.connect(f).connect(g).connect(c.destination); s.start();
  },
  setHujan(on) {
    if (!this.ctx) return;
    if (on && this.on && !this.hujan) {
      const c = this.ctx, n = c.sampleRate * 2, b = c.createBuffer(1, n, c.sampleRate), d = b.getChannelData(0);
      for (let i = 0; i < n; i++) d[i] = Math.random() * 2 - 1;
      const s = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain(); s.buffer = b; s.loop = true; f.type = 'lowpass'; f.frequency.value = 1100; g.gain.value = 0.0;
      s.connect(f).connect(g).connect(c.destination); s.start(); g.gain.linearRampToValueAtTime(0.05, c.currentTime + 2); this.hujan = { s, g };
    } else if ((!on || !this.on) && this.hujan) { const h = this.hujan; h.g.gain.linearRampToValueAtTime(0, this.ctx.currentTime + 1); setTimeout(() => h.s.stop(), 1200); this.hujan = null; }
  },
};
addEventListener('pointerdown', () => Bunyi.mula(), { once: true });

const toast = (t) => { const e = $('toast'); e.textContent = t; e.classList.add('on'); clearTimeout(toast.k); toast.k = setTimeout(() => e.classList.remove('on'), 2600); };

// ---------------------------------------------------------------- renderer
const stage = $('stage');
const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
renderer.setPixelRatio(Math.min(devicePixelRatio, kecil() ? 1.5 : 2));
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
stage.appendChild(renderer.domElement);
const sembunyiLabel = (sc) => sc.traverse((o) => { if (o.isCSS2DObject && o.element) o.element.style.display = 'none'; });
const lr = new CSS2DRenderer(); lr.domElement.style.position = 'absolute'; lr.domElement.style.inset = '0'; $('labels').appendChild(lr.domElement);
const cam = new THREE.PerspectiveCamera(40, 1, 0.3, 1500);
const ctl = new OrbitControls(cam, renderer.domElement);
Object.assign(ctl, { enableDamping: true, dampingFactor: 0.08, maxPolarAngle: 1.45, minDistance: 14, maxDistance: 220, autoRotateSpeed: 0.35 });
const saiz = () => { const w = innerWidth, h = innerHeight; renderer.setSize(w, h, false); lr.setSize(w, h); cam.aspect = w / h; cam.updateProjectionMatrix(); };
addEventListener('resize', saiz); saiz();
const loader = new GLTFLoader(); loader.setMeshoptDecoder(MeshoptDecoder);
const muatProgres = (f, cb) => loader.loadAsync(f, (e) => cb && e.total && cb(e.loaded / e.total));

// ---------------------------------------------------------------- suasana: masa & cuaca
const jamMY = () => { const p = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Kuala_Lumpur', hour: '2-digit', minute: '2-digit', hour12: false }).formatToParts(new Date()); const h = +p.find((x) => x.type === 'hour').value, m = +p.find((x) => x.type === 'minute').value; return { h, m, t: h + m / 60 }; };
const S = { masa: simpan.get('masa', 'auto'), cuaca: simpan.get('cuaca', 'auto'), hujanLive: false, ketLive: '', suhu: null, malam: false, hujan: false };
const kiraSuasana = () => {
  const j = jamMY(); S.malam = S.masa === 'auto' ? (j.t < 7.25 || j.t >= 19.4) : S.masa === 'malam';
  S.hujan = S.cuaca === 'auto' ? S.hujanLive : S.cuaca === 'hujan';
  $('t-masa').textContent = String(j.h).padStart(2, '0') + ':' + String(j.m).padStart(2, '0') + (S.malam ? ' · malam' : ' · siang');
  const c = $('c-cuaca'); c.classList.toggle('hujan', S.hujan);
  $('t-cuaca').textContent = 'Shah Alam' + (S.suhu != null ? ' · ' + Math.round(S.suhu) + '°C' : '') + (S.cuaca === 'auto' ? (S.ketLive ? ' · ' + S.ketLive : '') : S.hujan ? ' · Hujan' : ' · Cerah');
};

// hujan
const hujanGeo = new THREE.BufferGeometry(); const NH = kecil() ? 1800 : 3500; const hp = new Float32Array(NH * 6);
const hujanMat = new THREE.LineBasicMaterial({ color: 0xaecdff, transparent: true, opacity: 0.45 });
const hujanObj = new THREE.LineSegments(hujanGeo, hujanMat); hujanObj.frustumCulled = false; hujanObj.visible = false;
let hujanKotak = { x: 160, y: 80, z: 160, cx: 0, cz: 0 };
const isiHujan = (k) => { hujanKotak = k; for (let i = 0; i < NH; i++) { const x = k.cx + (Math.random() - 0.5) * k.x, y = Math.random() * k.y, z = k.cz + (Math.random() - 0.5) * k.z; hp.set([x, y, z, x - 0.12, y - 1.4, z + 0.05], i * 6); } hujanGeo.setAttribute('position', new THREE.BufferAttribute(hp, 3)); };
isiHujan({ x: 200, y: 80, z: 200, cx: 0, cz: 0 });
const geraHujan = (dt) => { if (!hujanObj.visible) return; const a = hujanGeo.attributes.position.array; for (let i = 0; i < NH; i++) { const o = i * 6; let y = a[o + 1] - dt * 38; if (y < 0) y += hujanKotak.y; a[o + 1] = y; a[o + 4] = y - 1.4; } hujanGeo.attributes.position.needsUpdate = true; };

// ---------------------------------------------------------------- LUAR
const luar = { scene: new THREE.Scene(), siap: false };
{
  const sc = luar.scene;
  luar.langit = new THREE.HemisphereLight(0xcfe6ff, 0x5c6b3c, 1.5);
  luar.matahari = new THREE.DirectionalLight(0xfff0d8, 3.4); luar.matahari.position.set(-55, 85, 75); luar.matahari.castShadow = true;
  luar.matahari.shadow.mapSize.set(kecil() ? 1024 : 2048, kecil() ? 1024 : 2048); luar.matahari.shadow.bias = -0.0004; luar.matahari.shadow.normalBias = 0.06;
  Object.assign(luar.matahari.shadow.camera, { left: -75, right: 75, top: 75, bottom: -75, near: 10, far: 260 });
  sc.add(luar.langit, luar.matahari, hujanObj);
}
async function muatLuar(prog) {
  const sc = luar.scene;
  let a = 0, b = 0; const kemas = () => prog((a * 0.75 + b * 0.25));
  const [g1, g2] = await Promise.all([muatProgres('sekolah_tinta.glb', (p) => { a = p; kemas(); }), muatProgres('sekitar.glb', (p) => { b = p; kemas(); })]);
  luar.bangunan = g1.scene; luar.sekitar = g2.scene;
  luar.kaca = []; luar.lampu = []; luar.papan = []; luar.jiran = []; luar.jalan = []; luar.pintu = [];
  // papan tanda & logo Akmal Tower ganti tekstur asal
  const TUKAR = { st_logo: 'akmal-logo-fasad.png', st_banner: 'akmal-banner.jpg', st_sign1: 'akmal-papan.jpg', st_sign2: 'akmal-papan.jpg' };
  const tl = new THREE.TextureLoader(), tkC = {}, tukarM = [];
  const tk = (f) => tkC[f] || (tkC[f] = Object.assign(tl.load(f, () => { for (const m of tukarM) m.needsUpdate = true; }), { flipY: false, colorSpace: THREE.SRGBColorSpace, anisotropy: 8 }));
  for (const k of [luar.bangunan, luar.sekitar]) {
    k.traverse((o) => {
      if (!o.isMesh) return; const n = o.material.name;
      if (TUKAR[n]) { o.material.map = tk(TUKAR[n]); if (n === 'st_logo') { o.material.metalness = 0.35; o.material.roughness = 0.35; } o.material.needsUpdate = true; tukarM.push(o.material); }
      o.castShadow = !/rumput|jalan|kaca_jernih/.test(n); o.receiveShadow = true;
      if (/^st_glass/.test(n)) luar.kaca.push(o.material);
      if (/^st_lamp/.test(n)) luar.lampu.push(o.material);
      if (/^st_(banner|logo)/.test(n)) luar.papan.push(o.material);
      if (n === 'st_kaca_jernih') { o.material.transparent = true; o.material.depthWrite = false; }
      if (/st_(jiran|bumbung_jiran)/.test(n)) luar.jiran.push(o);
      if (n === 'st_jalan') luar.jalan.push(o.material);
      if (o.material.map) o.material.map.anisotropy = 8;
    });
    sc.add(k);
  }
  luar.bangunan.traverse((o) => { if (/^pintu_(kiri|kanan)/.test(o.name)) luar.pintu.push([o, o.name.includes('kiri') ? -1 : 1, o.position.x]); });
  // garis neon bandar (malam), simpan warna asal
  luar.neon = new THREE.Group(); sc.add(luar.neon);
  const lineM = new THREE.LineBasicMaterial({ color: 0x46b8ff, transparent: true, opacity: 0.85 });
  for (const o of luar.jiran) {
    o.userData.asal = { c: o.material.color.clone() };
    const e = new THREE.LineSegments(new THREE.EdgesGeometry(o.geometry, 25), lineM); o.updateWorldMatrix(true, false); e.applyMatrix4(o.matrixWorld); luar.neon.add(e);
  }
  // kotak bangunan
  const bx = new THREE.Box3(new THREE.Vector3(-17.3, 0, -18.7), new THREE.Vector3(16.8, 27, 19.6)); luar.kotak = bx; const sz = bx.getSize(new THREE.Vector3()), cn = bx.getCenter(new THREE.Vector3());
  // jalan kuning bercahaya ke pintu & alur cahaya
  const pagar = new THREE.Vector3(2, 0.06, 43), tangga = new THREE.Vector3(-7.6, 0.06, 24);
  const jl = new THREE.Mesh(new THREE.PlaneGeometry(3.2, pagar.distanceTo(tangga) + 6), new THREE.MeshBasicMaterial({ color: 0xffc531, transparent: true, opacity: 0.0 }));
  jl.rotation.x = -Math.PI / 2; jl.position.copy(pagar.clone().add(tangga).multiplyScalar(0.5)); jl.position.y = 0.07; jl.rotation.z = Math.atan2(tangga.x - pagar.x, tangga.z - pagar.z) * -1; jl.material.depthWrite = false;
  sc.add(jl); luar.jalanKuning = jl;
  luar.alur = new THREE.Group();
  const alurM = new THREE.MeshBasicMaterial({ color: 0xffd36b, transparent: true, opacity: 0.16, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide });
  for (const [x, z, r] of [[bx.min.x + 2, bx.max.z - 1, 1.8], [bx.max.x - 2, bx.max.z - 1, 1.8], [cn.x, bx.min.z + 2, 2.4]]) {
    const c = new THREE.Mesh(new THREE.CylinderGeometry(r * 0.25, r, 70, 24, 1, true), alurM); c.position.set(x, 35, z); luar.alur.add(c);
  }
  sc.add(luar.alur);
  // papak aras (pandangan aras)
  luar.papak = new THREE.Group(); luar.papak.visible = false; sc.add(luar.papak);
  for (const A of ARAS_INFO) {
    const m = new THREE.MeshBasicMaterial({ color: 0x4fb3ff, transparent: true, opacity: 0.18, depthWrite: false, side: THREE.DoubleSide });
    const p = new THREE.Mesh(new THREE.BoxGeometry(sz.x + 1.2, 0.35, sz.z + 1.2), m); p.position.set(cn.x, A.y, cn.z);
    const e = new THREE.LineSegments(new THREE.EdgesGeometry(p.geometry), new THREE.LineBasicMaterial({ color: 0x7fd0ff, transparent: true, opacity: 0.8 })); p.add(e);
    const div = document.createElement('div'); div.className = 'lbl-aras'; div.textContent = namaAras(A); const L = new CSS2DObject(div); L.position.set(sz.x / 2 + 1, 0.4, sz.z / 2 + 1); div.style.opacity = 0; p.add(L);
    p.userData = { A, m, e, div }; luar.papak.add(p);
  }
  luar.pusat = cn; luar.saiz = sz; luar.siap = true;
}
function luarSuasana() {
  if (!luar.siap) return; const sc = luar.scene, M = S.malam, H = S.hujan;
  const langit = M ? 0x0b1633 : H ? 0x8e9aab : 0xb9dcf5;
  sc.background = new THREE.Color(langit); sc.fog = new THREE.Fog(langit, M ? 90 : 110, M ? 300 : 330);
  luar.langit.intensity = M ? 0.9 : H ? 1.2 : 1.5; luar.langit.color.set(M ? 0x5f7fd0 : 0xcfe6ff);
  luar.matahari.intensity = M ? 0.6 : H ? 1.4 : 3.4; luar.matahari.color.set(M ? 0x8fb0ff : 0xfff0d8); luar.matahari.castShadow = !H || !M;
  renderer.toneMappingExposure = M ? 1.15 : H ? 0.9 : 0.95;
  for (const m of luar.kaca) { if (m.emissiveMap) { m.emissive = new THREE.Color(0xffe6c0); m.emissiveIntensity = M ? 1.5 : 0; } else { m.emissive = new THREE.Color(0xffc777); m.emissiveIntensity = M ? 0.6 : 0; } }
  for (const m of luar.papan) { m.emissive = new THREE.Color(0xffffff); m.emissiveMap = m.map; m.emissiveIntensity = M ? 0.6 : 0; m.needsUpdate = true; }
  for (const m of luar.lampu) m.emissiveIntensity = M ? 6 : 2;
  for (const o of luar.jiran) { if (M) { o.material.color.set(0x13254d); o.material.emissive = new THREE.Color(0x0a3d8a); o.material.emissiveIntensity = 0.35; } else { o.material.color.copy(o.userData.asal.c); o.material.emissiveIntensity = 0; } }
  for (const m of luar.jalan) { m.emissive = new THREE.Color(0x1d3f80); m.emissiveIntensity = M ? 0.25 : 0; }
  luar.neon.visible = M; luar.alur.visible = M; luar.jalanKuning.material.opacity = M ? 0.55 : 0.0;
  hujanObj.visible = H; hujanMat.opacity = M ? 0.35 : 0.5;
  Bunyi.setHujan(H);
}

// ---------------------------------------------------------------- DALAM (aras)
const dalam = { scene: new THREE.Scene(), aras: null, orang: {}, pejalan: [], siap: {} };
{
  const sc = dalam.scene;
  dalam.hemi = new THREE.HemisphereLight(0xeaf3ff, 0x8a7d6a, 1.25);
  dalam.sun = new THREE.DirectionalLight(0xfff2df, 2.6); dalam.sun.castShadow = true; dalam.sun.shadow.mapSize.set(kecil() ? 1024 : 2048, kecil() ? 1024 : 2048);
  dalam.sun.shadow.bias = -0.0003; dalam.sun.shadow.normalBias = 0.04; Object.assign(dalam.sun.shadow.camera, { left: -36, right: 36, top: 36, bottom: -36, near: 5, far: 160 });
  sc.add(dalam.hemi, dalam.sun, dalam.sun.target);
}
// tekstur lantai dijana (kanvas) untuk bahan prosedur Blender
const kanvas = (w, h, f) => { const c = document.createElement('canvas'); c.width = w; c.height = h; f(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; };
const rnd = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const TEKS = {
  terrazzo: { s: 3, t: () => kanvas(512, 512, (g, w, h) => { g.fillStyle = '#e9e5dd'; g.fillRect(0, 0, w, h); const r = rnd(7); const cs = ['#c9c2b6', '#b3aa9c', '#8fa3b8', '#d8d0c3', '#a89b8a', '#ffffff']; for (let i = 0; i < 2600; i++) { g.fillStyle = cs[(r() * cs.length) | 0]; g.globalAlpha = 0.5 + r() * 0.5; g.beginPath(); g.ellipse(r() * w, r() * h, 1 + r() * 3.2, 1 + r() * 2.4, r() * 3, 0, 7); g.fill(); } }) },
  wood: { s: 2.4, t: () => kanvas(512, 512, (g, w, h) => { const r = rnd(3); for (let i = 0; i < 8; i++) { const y = i * h / 8; const sh = 180 + r() * 22; g.fillStyle = `rgb(${sh + 22},${sh - 22},${sh - 75})`; g.fillRect(0, y, w, h / 8); g.globalAlpha = 0.18; for (let k = 0; k < 30; k++) { g.strokeStyle = r() > 0.5 ? '#7b5236' : '#f0c896'; g.beginPath(); const yy = y + r() * h / 8; g.moveTo(0, yy); g.bezierCurveTo(w * 0.3, yy + 3, w * 0.6, yy - 3, w, yy + 1); g.stroke(); } g.globalAlpha = 1; g.fillStyle = '#6e4a30'; g.fillRect(0, y, w, 2); const x = r() * w; g.fillRect(x, y, 2, h / 8); } }) },
  woodd: { s: 2.4, t: () => kanvas(512, 512, (g, w, h) => { const r = rnd(9); for (let i = 0; i < 8; i++) { const y = i * h / 8; const sh = 120 + r() * 18; g.fillStyle = `rgb(${sh + 15},${sh - 25},${sh - 60})`; g.fillRect(0, y, w, h / 8); g.fillStyle = '#3e2818'; g.fillRect(0, y, w, 2); g.fillRect(r() * w, y, 2, h / 8); } }) },
  tiles: { s: 2.0, t: () => kanvas(256, 256, (g, w, h) => { g.fillStyle = '#f1ece3'; g.fillRect(0, 0, w, h); g.fillStyle = '#dbe6f2'; g.fillRect(0, 0, w / 2, h / 2); g.fillRect(w / 2, h / 2, w / 2, h / 2); g.strokeStyle = 'rgba(120,130,140,.25)'; g.lineWidth = 2; g.strokeRect(0, 0, w, h); g.beginPath(); g.moveTo(w / 2, 0); g.lineTo(w / 2, h); g.moveTo(0, h / 2); g.lineTo(w, h / 2); g.stroke(); }) },
  ttile: { s: 1.4, t: () => kanvas(256, 256, (g, w, h) => { g.fillStyle = '#e4ecf4'; g.fillRect(0, 0, w, h); g.fillStyle = '#cfdcea'; g.fillRect(0, 0, w / 2, h / 2); g.fillRect(w / 2, h / 2, w / 2, h / 2); }) },
  carpetB: { s: 1.5, t: () => kanvas(256, 256, (g, w, h) => { const r = rnd(5); g.fillStyle = '#3d5878'; g.fillRect(0, 0, w, h); for (let i = 0; i < 9000; i++) { g.fillStyle = r() > 0.5 ? 'rgba(80,110,145,.5)' : 'rgba(35,52,75,.5)'; g.fillRect(r() * w, r() * h, 1.5, 1.5); } }) },
  carpetL: { s: 1.5, t: () => kanvas(256, 256, (g, w, h) => { const r = rnd(6); g.fillStyle = '#c4d2e2'; g.fillRect(0, 0, w, h); for (let i = 0; i < 9000; i++) { g.fillStyle = r() > 0.5 ? 'rgba(220,230,242,.6)' : 'rgba(160,178,200,.5)'; g.fillRect(r() * w, r() * h, 1.5, 1.5); } }) },
  rug: { s: 1.2, t: () => kanvas(256, 256, (g, w, h) => { const r = rnd(8); g.fillStyle = '#e6cfac'; g.fillRect(0, 0, w, h); for (let i = 0; i < 7000; i++) { g.fillStyle = r() > 0.5 ? 'rgba(245,228,200,.6)' : 'rgba(200,170,130,.4)'; g.fillRect(r() * w, r() * h, 1.5, 1.5); } }) },
};
const cacheT = {};
function uvDunia(mesh, s) {
  const g = mesh.geometry.clone(); mesh.updateWorldMatrix(true, false);
  const p = g.attributes.position, n = g.attributes.normal, uv = new Float32Array(p.count * 2), v = new THREE.Vector3(), nn = new THREE.Vector3(), nm = new THREE.Matrix3().getNormalMatrix(mesh.matrixWorld);
  for (let i = 0; i < p.count; i++) {
    v.fromBufferAttribute(p, i).applyMatrix4(mesh.matrixWorld); nn.fromBufferAttribute(n, i).applyMatrix3(nm).normalize();
    if (Math.abs(nn.y) > 0.6) { uv[i * 2] = v.x / s; uv[i * 2 + 1] = v.z / s; } else if (Math.abs(nn.x) > Math.abs(nn.z)) { uv[i * 2] = v.z / s; uv[i * 2 + 1] = v.y / s; } else { uv[i * 2] = v.x / s; uv[i * 2 + 1] = v.y / s; }
  }
  g.setAttribute('uv', new THREE.BufferAttribute(uv, 2)); mesh.geometry = g;
}

// ---------------------------------------------------------------- WATAK BERSENDI (jalan & duduk macam biasa)
// Model orang dari Blender kaku (satu bentuk). Kita baca warna & saiznya, sembunyikan, ganti dengan badan bersendi.
const RIG_GEO = {}; const rgeo = (k, f) => RIG_GEO[k] || (RIG_GEO[k] = f());
const kap = (r, l) => rgeo('k' + r + '_' + l, () => { const g = new THREE.CapsuleGeometry(r, l, 4, 10); g.translate(0, -l / 2 - r * 0.4, 0); return g; });
const RIG_M = {}; const rmat = (c) => { const k = c.getHexString(); return RIG_M[k] || (RIG_M[k] = new THREE.MeshStandardMaterial({ color: c, roughness: 0.72 })); };
const L1 = 0.42, L2 = 0.42, KAKI = 0.06;
function bacaWarna(node, h, top) {
  const inv = new THREE.Matrix4().copy(h.matrixWorld).invert(); const bx = new THREE.Box3(); const out = [];
  node.traverse((m) => {
    if (!m.isMesh || !m.material?.color) return; m.updateWorldMatrix(true, false);
    if (!m.geometry.boundingBox) m.geometry.computeBoundingBox(); bx.copy(m.geometry.boundingBox).applyMatrix4(m.matrixWorld).applyMatrix4(inv);
    const s = bx.getSize(new THREE.Vector3()); out.push({ c: m.material.color.clone(), y0: bx.min.y, y1: bx.max.y, cy: (bx.min.y + bx.max.y) / 2, v: s.x * s.y * s.z + 1e-6 });
  });
  const srgb = (c) => c.clone().convertLinearToSRGB(); const kulit = (c) => { const s = srgb(c); return s.r > 0.42 && s.r > s.g && s.g > s.b && s.r - s.b > 0.18 && s.r - s.b < 0.55; };
  const sk = out.filter((o) => kulit(o.c) && o.cy > top * 0.55).sort((a, b) => b.v - a.v)[0];
  const atas = out.filter((o) => o !== sk).sort((a, b) => b.y1 - a.y1)[0];
  const bj = out.filter((o) => o !== sk && o !== atas && o.cy > top * 0.32 && o.cy < top * 0.85).sort((a, b) => b.v - a.v)[0];
  const sl = out.filter((o) => o !== sk && o !== atas && o !== bj && o.cy < top * 0.45 && o.v > 0.002).sort((a, b) => b.v - a.v)[0];
  const tudung = atas && atas.y1 - atas.y0 > top * 0.2 && (() => { const s = srgb(atas.c); return Math.max(s.r, s.g, s.b) > 0.12; })();
  return { kulit: sk?.c, rambut: atas?.c, baju: bj?.c, seluar: sl?.c, tudung };
}
function binaRig(node, h, warna, tetap) {
  let top, C;
  if (tetap) { top = tetap.top; C = tetap.C; }
  else { const inv = new THREE.Matrix4().copy(h.matrixWorld).invert(); const bx = new THREE.Box3().setFromObject(node).applyMatrix4(inv); top = Math.max(0.9, bx.max.y); C = bacaWarna(node, h, top); }
  const duduk = top < 1.5;
  const W = (x, d) => x || new THREE.Color(d);
  const mK = rmat(W(C.kulit, 0xb3683c)), mB = rmat(W(C.baju, warna)), mS = rmat(W(C.seluar, 0x15171c)), mR = rmat(W(C.rambut, 0x0c0907)), mKs = rmat(new THREE.Color(0x0a0a0c)), mMata = rmat(new THREE.Color(0x050505));
  const tinggi = duduk ? top * (1.74 / 1.33) : top; const sk = THREE.MathUtils.clamp(tinggi / 1.74, 0.85, 1.12);
  const msh = (g, m, p) => { const x = new THREE.Mesh(g, m); x.castShadow = true; p.add(x); return x; };
  const R = new THREE.Group(); R.scale.setScalar(sk);
  const pel = new THREE.Group(); R.add(pel);
  msh(rgeo('pinggul', () => new THREE.BoxGeometry(0.34, 0.16, 0.2)), mS, pel);
  const tor = new THREE.Group(); tor.position.y = 0.06; pel.add(tor);
  const badan = msh(rgeo('badan', () => { const g = new THREE.CapsuleGeometry(0.17, 0.32, 4, 12); g.translate(0, 0.3, 0); g.scale(1.1, 1, 0.72); return g; }), mB, tor);
  msh(rgeo('leher', () => { const g = new THREE.CylinderGeometry(0.05, 0.055, 0.1, 8); g.translate(0, 0.6, 0); return g; }), mK, tor);
  const kep = new THREE.Group(); kep.position.y = 0.74; tor.add(kep);
  msh(rgeo('kepala', () => { const g = new THREE.SphereGeometry(0.12, 16, 12); g.scale(0.92, 1.08, 1); return g; }), mK, kep);
  if (C.tudung) { msh(rgeo('tudung', () => { const g = new THREE.SphereGeometry(0.138, 16, 12, 0, Math.PI * 2, 0, Math.PI * 0.62); g.scale(0.95, 1.1, 1.05); g.translate(0, 0.005, 0.012); return g; }), mR, kep);
    msh(rgeo('tudung2', () => { const g = new THREE.ConeGeometry(0.19, 0.24, 14, 1, true); g.translate(0, -0.15, 0.01); return g; }), mR, kep); }
  else msh(rgeo('rambut', () => { const g = new THREE.SphereGeometry(0.128, 16, 10, 0, Math.PI * 2, 0, Math.PI * 0.45); g.scale(0.95, 1.1, 1.04); g.translate(0, 0.012, 0.012); return g; }), mR, kep);
  for (const sx of [-0.042, 0.042]) { const e = msh(rgeo('mata', () => new THREE.SphereGeometry(0.016, 8, 6)), mMata, kep); e.position.set(sx, 0.015, -0.112); }
  const tangan = [], kakiL = [];
  for (const sx of [-1, 1]) {
    const bahu = new THREE.Group(); bahu.position.set(sx * 0.225, 0.5, 0); tor.add(bahu);
    msh(kap(0.058, 0.22), mB, bahu);
    const siku = new THREE.Group(); siku.position.y = -0.29; bahu.add(siku);
    msh(kap(0.046, 0.2), mK, siku);
    tangan.push({ bahu, siku });
    const pg = new THREE.Group(); pg.position.set(sx * 0.1, -0.02, 0); pel.add(pg);
    msh(kap(0.075, L1 - 0.1), mS, pg);
    const lutut = new THREE.Group(); lutut.position.y = -L1; pg.add(lutut);
    msh(kap(0.062, L2 - 0.1), mS, lutut);
    const kk = msh(rgeo('kasut', () => { const g = new THREE.BoxGeometry(0.1, 0.07, 0.23); g.translate(0, -0.035, -0.05); return g; }), mKs, lutut); kk.position.y = -L2;
    kakiL.push({ pg, lutut, kk });
  }
  h.add(R); if (node) node.visible = false;
  return { R, pel, tor, kep, tangan, kaki: kakiL, sk, duduk0: duduk, s: duduk ? 1 : 0, w: 0, fasa: Math.random() * 6, top0: top };
}
// s: 0 berdiri, 1 duduk; w: 0 diam, 1 jalan penuh
function poseRig(r, dt, t, o) {
  const s = r.s, w = r.w, f = r.fasa, sw = Math.sin(f), cw = Math.cos(f), L = THREE.MathUtils.lerp;
  const bob = Math.abs(cw) * 0.035 * w, nafas = Math.sin(t * 1.7) * 0.006;
  r.pel.position.set(0, L(L1 + L2 + KAKI - 0.02, L2 + KAKI + 0.02, s) + bob * (1 - s) - (1 - w) * 0.005, L(0, 0.04, s));
  r.pel.rotation.set(0, sw * 0.09 * w, 0);
  r.tor.rotation.set(L(0.04 * w, -0.06, s) + nafas, -sw * 0.12 * w, Math.sin(t * 0.5 + f) * 0.012 * (1 - w));
  r.kep.rotation.set(L(-0.02, 0.05, s), (o.pandang || 0) - r.tor.rotation.y * 0.5, 0);
  for (let i = 0; i < 2; i++) {
    const sg = i ? -1 : 1, k = r.kaki[i], ph = sg * sw;
    const hayun = ph * 0.48 * w, bengkok = Math.max(0, -Math.sin(f + (i ? Math.PI : 0) + 0.6)) * 0.95 * w;
    k.pg.rotation.set(L(hayun, Math.PI / 2 - 0.05, s), 0, L(0, sg * 0.04, s));
    k.lutut.rotation.x = L(-bengkok - 0.04 * w, -Math.PI / 2 + 0.1, s);
    k.kk.rotation.x = L(bengkok * 0.4, 0.05, s);
    const a = r.tangan[i];
    let ub = -ph * 0.42 * w, sk = 0.18 + 0.25 * w;
    let us = o.taip ? 0.62 : 0.32, ss = o.taip ? 0.95 + Math.sin(t * 13 + i * 2) * 0.06 : 0.85;
    let bx = L(-sg * 0.05, -sg * 0.12, s);
    if (o.cakap && i === 1) { us += 0.35 + Math.sin(t * 3) * 0.2; ss += 0.2; }
    a.bahu.rotation.set(L(ub, us, s), 0, bx);
    a.siku.rotation.x = L(sk, ss, s);
    if (o.lambai && i === 1) { a.bahu.rotation.set(0.2, 0, -2.6 + Math.sin(t * 9) * 0.25); a.siku.rotation.x = 0.4; }
  }
}

// kerusi tambahan untuk bilik meeting yang kurang kerusi (badan menghadap -z bila r = 0, sandar di belakang)
function kerusiBaru(x, y, r, warna) {
  const g = new THREE.Group(); g.position.set(x, 0, -y); g.rotation.y = r; g.name = 'kerusi_tambah';
  const mK = new THREE.MeshStandardMaterial({ color: warna || '#4a5568', roughness: 0.7 }), mH = new THREE.MeshStandardMaterial({ color: '#1d2127', roughness: 0.5, metalness: 0.4 });
  const kot = (w, h, d, px, py, pz, m) => { const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); b.position.set(px, py, pz); b.castShadow = b.receiveShadow = true; g.add(b); return b; };
  kot(0.5, 0.07, 0.48, 0, 0.465, 0, mK); kot(0.48, 0.46, 0.06, 0, 0.77, 0.24, mK).rotation.x = -0.1;
  const tiang = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.36, 8), mH); tiang.position.y = 0.25; g.add(tiang);
  for (let k = 0; k < 5; k++) { const kk = kot(0.05, 0.04, 0.3, 0, 0.06, 0, mH); kk.rotation.y = k * 2 * Math.PI / 5; kk.position.set(Math.sin(k * 2 * Math.PI / 5) * 0.15, 0.06, Math.cos(k * 2 * Math.PI / 5) * 0.15); }
  return g;
}
let ARAS_AKTIF = null;
async function muatAras(A, prog) {
  if (dalam.siap[A.id]) return dalam.siap[A.id];
  const [g, lbl, ppl] = await Promise.all([muatProgres(A.fail, prog), fetch(A.fail + '.json').then((r) => r.json()).catch(() => []), fetch(A.fail + '.people.json').then((r) => r.json()).catch(() => [])]);
  const root = g.scene; const orang = {};
  const pakai = [];
  root.traverse((o) => {
    if (o.name && o.name.startsWith('P_')) { o.name = o.name.replace(/\.?\d{3}$/, ''); orang[o.name.slice(2)] = o; }
    if (!o.isMesh) return;
    o.castShadow = true; o.receiveShadow = true;
    const mats = Array.isArray(o.material) ? o.material : [o.material];
    for (const m of mats) {
      const T = TEKS[m.name];
      if (T) { if (!cacheT[m.name]) cacheT[m.name] = T.t(); pakai.push([o, T.s]); m.map = cacheT[m.name]; m.color.set(0xffffff); m.roughness = /wood/.test(m.name) ? 0.45 : 0.8; m.needsUpdate = true; }
      if (m.transparent || /glass|kaca/i.test(m.name)) { o.castShadow = false; m.depthWrite = false; m.transparent = true; m.opacity = Math.min(m.opacity, 0.35); }
      if (m.map && m.map !== cacheT[m.name]) m.map.anisotropy = 8;
    }
  });
  for (const [o, s] of pakai) uvDunia(o, s);
  // bungkus setiap orang dalam kumpulan di kaki, supaya boleh berjalan dan berpusing
  root.updateMatrixWorld(true);
  // pekerja baru tanpa model sendiri: salin badan rakan sepasukan, letak di meja baru
  for (const [id, t] of Object.entries(TAMBAH_ORANG[A.id] || {})) {
    const asal = orang[t.dari], pa = ppl.find((x) => x.name.replace(/\.?\d{3}$/, '') === 'P_' + t.dari);
    if (orang[id] || !asal || !pa) continue;
    const c = asal.clone(); c.name = 'P_' + id; asal.parent.add(c);
    if (t.warna) c.traverse((m) => { if (!m.isMesh) return; const k = Object.keys(t.warna).find((k) => m.material.name.startsWith(k)); if (k) { m.material = m.material.clone(); m.material.color.set(t.warna[k]); } });
    const w = asal.getWorldPosition(new THREE.Vector3()).add(new THREE.Vector3(t.pos[0] - pa.pos[0], 0, t.pos[2] - pa.pos[2]));
    c.position.copy(asal.parent.worldToLocal(w)); c.updateMatrixWorld(true);
    orang[id] = c; ppl.push({ name: 'P_' + id, pos: t.pos, rz: t.rz });
  }
  for (const [id, node] of Object.entries(orang)) {
    const p = ppl.find((x) => x.name.replace(/\.?\d{3}$/, '') === 'P_' + id); const h = new THREE.Group(); h.name = 'P_' + id;
    if (p) { h.position.set(...p.pos); h.rotation.y = p.rz; } else node.getWorldPosition(h.position);
    root.add(h); h.updateMatrixWorld(true); h.attach(node); node.name = 'm_' + id; orang[id] = h;
    const inf = (PASUKAN[A.id] || []).find((x) => x.id === id); h.userData.rig = binaRig(node, h, inf?.warna || '#5a7a99');
  }
  const MK = LALUAN[A.id]?.meeting; for (const [x, y, r] of MK?.tambahKerusi || []) root.add(kerusiBaru(x, y, r, MK.warnaKerusi));
  const D = { root, orang, lbl, A };
  dalam.siap[A.id] = D; return D;
}

function labelOrang(info, obj) {
  const wrap = document.createElement('div'); wrap.className = 'lb';
  wrap.innerHTML = '<div class="bb"></div><div class="np"><span class="nm"></span><span class="rk"></span><span class="st"></span></div>';
  const bb = wrap.querySelector('.bb'), np = wrap.querySelector('.np');
  wrap.querySelector('.nm').textContent = info.nama;
  const rk = wrap.querySelector('.rk'); const pg = simpan.get('pangkat_' + info.id, info.pangkat || ''); rk.textContent = pg; rk.style.display = pg ? '' : 'none';
  np.addEventListener('click', (e) => { e.stopPropagation(); bukaChat(info.id); });
  const L = new CSS2DObject(wrap); L.center.set(0.5, 1);
  return { L, wrap, bb, np, rk };
}

function bina(D) {
  const sc = dalam.scene; if (CHAT.id) tutupChat(); MEET = false; MEET_DUDUK = false; MEET_BALIK = false; MEET_TAMAT = null; MEET_ID++;
  for (const a of Object.values(dalam.orang)) { if (a.o.parent !== a.asal.parent) a.asal.parent.attach(a.o); a.o.position.copy(a.asal.p); a.o.rotation.set(0, a.asal.r, 0); a.laluan = a.simpan?.lal ?? a.laluan; a.berhenti = false; a.diKerusi = false; a.diRumah = true; }
  if (dalam.aras) { const buang = []; dalam.aras.root.traverse((o) => { if (o.isCSS2DObject) buang.push(o); }); for (const o of buang) { o.element?.remove(); o.removeFromParent(); } sc.remove(dalam.aras.root); }
  for (const c of [...sc.children]) if (c.userData.label) sc.remove(c);
  sc.add(D.root); dalam.aras = D; dalam.orang = {}; dalam.pejalan = [];
  const pasukan = PASUKAN[D.A.id] || [];
  // tinggi kepala dari label JSON
  for (const info of pasukan) {
    const o = D.orang[info.id]; if (!o) continue;
    const lj = D.lbl.find((l) => l.kind === 'person' && l.text.replace(/ /g, '_') === info.id);
    const top = lj ? lj.pos[1] - o.getWorldPosition(new THREE.Vector3()).y : 1.75;
    const lab = labelOrang(info, o); lab.L.position.set(0, top + 0.15, 0); o.add(lab.L);
    const asal = { p: o.position.clone(), r: o.rotation.y, parent: o.parent };
    dalam.orang[info.id] = { info, o, lab, asal, mood: 'biasa', laluan: null, t: Math.random() * 10, bubbleUntil: 0, kerja: 'duduk', top, rig: o.userData.rig, diRumah: true };
    if (o.userData.rig) { o.userData.rig.s = o.userData.rig.duduk0 ? 1 : 0; o.userData.rig.w = 0; }
    const pl = (PERLU[D.A.id] || {})[info.id]; if (pl) { lab.np.classList.add('perlu'); dalam.orang[info.id].perlu = pl; }
  }
  // zon
  for (const l of D.lbl.filter((l) => l.kind === 'zone')) {
    const d = document.createElement('div'); d.className = 'zn'; d.textContent = l.text; const L = new CSS2DObject(d); L.position.set(...l.pos); L.userData.label = 1; sc.add(L);
  }
  // pejalan kaki
  const lal = LALUAN[D.A.id];
  for (const [id, pts] of Object.entries(lal.jalan)) { const a = dalam.orang[id]; if (!a) continue; a.laluan = { pts, i: 0, d: 0, laju: 1.05 + Math.random() * 0.2, tunggu: 0 }; a.kerja = 'jalan'; a.o.position.copy(pts[0]); }
  for (const id of lal.meeting.dariLif || []) { const a = dalam.orang[id]; if (!a) continue; a.ghaib = true; a.o.visible = false; a.lab.L.visible = false; a.laluan = null; }
  // senarai pasukan
  $('pk-tajuk').textContent = D.A.tajuk; $('pk-bil').textContent = pasukan.length + ' orang';
  $('pk-senarai').innerHTML = pasukan.map((p) => `<button class="ag" data-id="${p.id}"><span class="av" style="background:${p.warna}"></span><span><b></b><small></small></span><span class="sd"></span></button>`).join('');
  [...$('pk-senarai').children].forEach((b, i) => { const p = pasukan[i]; b.querySelector('.av').textContent = inisial(p.nama); b.querySelector('b').textContent = (simpan.get('pangkat_' + p.id, p.pangkat || '') ? simpan.get('pangkat_' + p.id, p.pangkat || '') + ' ' : '') + p.nama; b.querySelector('small').textContent = p.tugas; b.onclick = () => { fokus(p.id); bukaChat(p.id); }; if ((PERLU[D.A.id] || {})[p.id]) b.querySelector('.sd').classList.add('perlu'); });
  // alat
  const k = Object.keys(lal.kamera);
  $('alat').innerHTML = `<button class="aras-btn" data-k="__aras">${IK_ARAS}<span>Tukar aras</span></button>` + k.map((n) => `<button data-k="${n}">${ikon(n)}<span>${n}</span></button>`).join('') + `<button class="jalan" data-k="__jalan">${ikon('jalan')}<span>Jalan sendiri</span></button><button class="meeting" data-k="__meet">${ikon('meet')}<span>Panggil meeting</span></button><button data-k="__luar">${ikon('luar')}<span>Luar bangunan</span></button>`;
  [...$('alat').children].forEach((b) => b.onclick = () => { Bunyi.klik(); const n = b.dataset.k; if (n === '__meet') return MEET ? (MEET_DUDUK ? bukaMeetChat() : toast('Semua sedang ke bilik meeting')) : meeting(); if (n === '__luar') return keLuar(); if (n === '__jalan') return mulaJalan(); if (n === '__aras') return togolMenuAras(); pergiZon(n); [...$('alat').children].forEach((x) => x.classList.toggle('aktif', x === b)); });
  // hujan di luar tingkap
  const pz = lal.pusat; isiHujan({ x: lal.saiz + 30, y: 30, z: lal.saiz + 30, cx: pz[0], cz: -pz[1] }); sc.add(hujanObj);
  dalamSuasana();
}
const inisial = (n) => n.split(' ').map((x) => x[0]).slice(-2).join('').toUpperCase();
const IK = { jalan: '<circle cx="13" cy="4.5" r="2"/><path d="M9 21l2.5-7 2.5 2.5V21M8 12l2-4 4 1 2 3 3 1M11.5 14l-1-5"/>', Gambaran: '<path d="M3 10l9-6 9 6v9a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1z"/>', Kaunter: '<path d="M3 14h18v6H3zM6 14V9h12v5"/><circle cx="12" cy="6" r="2"/>', Pantri: '<path d="M5 8h11v6a5 5 0 0 1-5 5h-1a5 5 0 0 1-5-5zM16 10h2a2 2 0 0 1 0 4h-2M8 3v3M11 3v3"/>', 'Studio 3D': '<path d="M12 3l8 4.5v9L12 21l-8-4.5v-9z"/><path d="M12 12l8-4.5M12 12v9M12 12L4 7.5"/>', 'Pod Admin': '<rect x="3" y="5" width="8" height="6" rx="1"/><rect x="13" y="5" width="8" height="6" rx="1"/><path d="M3 15h18M7 15v5M17 15v5"/>', 'Bilik Manager': '<path d="M4 21V5a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v16M9 21v-5h6v5M9 8h.01M15 8h.01"/>', 'Bilik meeting': '<rect x="3" y="8" width="18" height="8" rx="2"/><path d="M7 8V5M17 8V5M7 16v3M17 16v3"/>', meet: '<circle cx="12" cy="7" r="3"/><path d="M5 20c1-4 4-6 7-6s6 2 7 6M3 11l2 2M21 11l-2 2"/>', luar: '<path d="M9 21V9l6-5 6 5v12M3 21h18M3 21V13l6-4"/>' };
const IK_ARAS = '<svg viewBox="0 0 24 24"><rect x="5" y="3" width="14" height="18" rx="2.5"/><path d="M9.5 9.5L12 7l2.5 2.5M9.5 14.5L12 17l2.5-2.5"/></svg>';
const ikon = (n) => `<svg viewBox="0 0 24 24">${IK[n] || IK.Gambaran}</svg>`;

function dalamSuasana() {
  const sc = dalam.scene, M = S.malam, H = S.hujan;
  sc.background = new THREE.Color(M ? 0x0b1633 : H ? 0x9aa6b6 : 0xcfe0f2); sc.fog = null;
  dalam.hemi.intensity = M ? 0.75 : H ? 1.05 : 1.25; dalam.hemi.color.set(M ? 0xb8c8ff : 0xeaf3ff);
  dalam.sun.intensity = M ? 0.7 : H ? 1.3 : 2.6; dalam.sun.color.set(M ? 0xffd9a8 : 0xfff2df);
  const lal = dalam.aras && LALUAN[dalam.aras.A.id]; const c = lal ? lal.pusat : [13, 6];
  dalam.sun.position.set(c[0] - 26, 48, -c[1] + 34); dalam.sun.target.position.set(c[0], 0, -c[1]);
  renderer.toneMappingExposure = M ? 1.25 : 1.0;
  if (dalam.aras) dalam.aras.root.traverse((o) => { if (!o.isMesh) return; const ms = Array.isArray(o.material) ? o.material : [o.material]; for (const m of ms) if (m.emissiveMap || (m.emissiveIntensity > 0 && m.userData.e0 == null)) { if (m.userData.e0 == null) m.userData.e0 = m.emissiveIntensity; m.emissiveIntensity = m.userData.e0 * (M ? 1.6 : 1); } });
  hujanObj.visible = H; hujanMat.opacity = 0.35; Bunyi.setHujan(H);
}

// ---------------------------------------------------------------- kamera terbang
let terbang = null;
function terbangKe(pos, sasar, masa = 1.6, siap) {
  if (JALAN.on) { siap && siap(); return; }
  terbang = { p0: cam.position.clone(), t0: ctl.target.clone(), p1: pos.clone(), t1: sasar.clone(), u: 0, masa: tenang ? 0.01 : masa, siap };
}
const lembut = (x) => x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
function pandangDalam(c, jarak, el = 47, az = 24) {
  const e = THREE.MathUtils.degToRad(el), a = THREE.MathUtils.degToRad(az);
  const j = jarak * Math.max(1, 1.25 / cam.aspect);
  return [new THREE.Vector3(c.x + Math.sin(a) * Math.cos(e) * j, c.y + Math.sin(e) * j, c.z + Math.cos(a) * Math.cos(e) * j), c];
}
function pergiZon(n) {
  const lal = LALUAN[dalam.aras.A.id]; const z = lal.kamera[n];
  if (!z) { const [p, t] = pandangDalam(new THREE.Vector3(lal.pusat[0], 0, -lal.pusat[1]), lal.saiz); return terbangKe(p, t, 1.4); }
  const [p, t] = pandangDalam(new THREE.Vector3(z[0], 0.8, -z[1]), 15, 42, 24); terbangKe(p, t, 1.4);
}
function fokus(id) { const a = dalam.orang[id]; if (!a) return; const w = a.o.getWorldPosition(new THREE.Vector3()); const [p, t] = pandangDalam(w.setY(1), 11, 38, 20); terbangKe(p, t, 1.2); }

// ---------------------------------------------------------------- mod & navigasi
let MOD = 'luar', ARAS_PILIH = null;
function binaPil() {
  $('aras').innerHTML = ARAS_INFO.map((A) => `<button class="pil${A.fail ? '' : ' bina'}" data-k="${A.kod}"><i>${A.kod}</i><span>${namaAras(A)}<small></small></span></button>`).join('');
  [...$('aras').children].forEach((b, i) => { const A = ARAS_INFO[i]; b.querySelector('small').textContent = A.tajuk.split('·')[1].trim(); b.onclick = () => pilihAras(A); });
}
function pilihAras(A) {
  if (PECAH.on) return pilihPecah(A);
  Bunyi.pop(); ARAS_PILIH = A;
  [...$('aras').children].forEach((b) => b.classList.toggle('aktif', b.dataset.k === A.kod));
  luar.papak.visible = true;
  for (const p of luar.papak.children) { const on = p.userData.A === A; p.userData.m.color.set(on ? 0xffc531 : 0x4fb3ff); p.userData.m.opacity = on ? 0.42 : 0.1; p.userData.e.material.color.set(on ? 0xffe08a : 0x7fd0ff); p.userData.div.style.opacity = on ? 1 : 0; }
  hantu(true);
  const c = luar.pusat.clone(); c.y = A.y + 1; const d = kecil() ? 92 : 70;
  terbangKe(new THREE.Vector3(c.x - d * 0.42, A.y + d * 0.55, c.z + d * 0.78), c, 1.3);
  kadAras(A);
}
function kadAras(A) {
  const k = $('kad-aras'); k.hidden = false; k.style.animation = 'none'; void k.offsetWidth; k.style.animation = '';
  $('ka-kod').textContent = A.kod; $('ka-tajuk').textContent = A.tajuk; $('ka-ket').textContent = A.ket;
  const ps = PASUKAN[A.id];
  $('ka-senarai').innerHTML = ps ? ps.map(() => '<li></li>').join('') : '<li></li>';
  if (ps) [...$('ka-senarai').children].forEach((li, i) => { const p = ps[i]; const pg = simpan.get('pangkat_' + p.id, p.pangkat || ''); li.innerHTML = pg ? '<b></b> ' : ''; if (pg) li.querySelector('b').textContent = pg; li.append(p.nama); });
  else $('ka-senarai').firstChild.textContent = 'Arkitek sedang membina aras ini. Akan dibuka dalam versi seterusnya.';
  $('ka-masuk').disabled = !A.fail; $('ka-masuk').textContent = A.fail ? 'Masuk ke dalam' : 'Sedang dibina'; $('ka-jalan').hidden = !A.fail; $('b-jalan').classList.add('hilang');
  $('petunjuk').classList.add('hilang');
}
function hantu(on) {
  luar.bangunan.traverse((o) => { if (!o.isMesh) return; const m = o.material; if (m.userData.op0 == null) { m.userData.op0 = m.opacity; m.userData.tr0 = m.transparent; } m.transparent = on ? true : m.userData.tr0; m.opacity = on ? Math.min(m.userData.op0, 0.28) : m.userData.op0; m.depthWrite = !on && m.name !== 'st_kaca_jernih'; m.needsUpdate = true; });
}
function tutupPilih() { ARAS_PILIH = null; $('kad-aras').hidden = true; if (PECAH.on) { for (const it of PECAH.item) it.div.classList.remove('on'); return; } if (MOD === 'luar') $('b-jalan').classList.remove('hilang'); luar.papak.visible = false; hantu(false); [...$('aras').children].forEach((b) => b.classList.remove('aktif')); }
function pandangLuar(masa = 2) { const d = kecil() ? 1.5 : 1; terbangKe(new THREE.Vector3(-34 * d, 30 * d, 78 * d), new THREE.Vector3(0, 10, 0), masa); }

async function masuk(A) {
  if (!A.fail) return;
  Bunyi.whoosh();
  const c = luar.pusat.clone(); c.y = A.y + 1; const itP = PECAH.on && PECAH.item.find((x) => x.A === A);
  if (itP) { const t = itP.g.position.clone(); terbangKe(t.clone().addScaledVector(PECAH.arah, PECAH.W * 0.5).add(new THREE.Vector3(0, -PECAH.W * 0.12, 0)), t, 1.1); }
  else terbangKe(new THREE.Vector3(c.x - 6, A.y + 4, luar.kotak.max.z + 6), c, 1.1);
  $('tirai').classList.add('on');
  const tunggu = new Promise((r) => setTimeout(r, tenang ? 50 : 1050));
  $('m-teks').textContent = 'Memuatkan ' + A.tajuk + '…';
  let D; try { D = await muatAras(A, (p) => $('m-isi').style.width = (5 + p * 95) + '%'); } catch (e) { $('tirai').classList.remove('on'); toast('Aras ini tidak dapat dimuatkan. Cuba lagi.'); console.error(e); return; }
  await tunggu;
  if (PECAH.on) tutupPecah(true); MOD = 'dalam'; tutupPilih(); sembunyiLabel(luar.scene); bina(D); $('b-jalan').classList.add('hilang');
  $('aras').classList.add('sembunyi'); $('petunjuk').classList.add('hilang');
  $('alat').hidden = false; $('pasukan').hidden = false; $('b-pasukan').hidden = false;
  $('sub').textContent = A.tajuk;
  const lal = LALUAN[A.id]; const t = new THREE.Vector3(lal.pusat[0], 0, -lal.pusat[1]);
  const [p1] = pandangDalam(t, lal.saiz);
  cam.position.copy(p1.clone().add(new THREE.Vector3(0, 26, 10))); ctl.target.copy(t); ctl.minDistance = 6; ctl.maxDistance = 120; ctl.autoRotate = false;
  terbangKe(p1, t, 2.2);
  setTimeout(() => $('tirai').classList.remove('on'), 60);
  location.hash = 'aras-' + A.kod.toLowerCase();
  setTimeout(() => { const L = LALUAN[A.id]; const a = dalam.orang[L.sambut || L.meeting.ketua]; if (a) cakap(a, 'Selamat datang, Sir! Tekan nama sesiapa untuk berbual', 5000); Bunyi.loceng(); }, 1800);
}
function keLuar() {
  if (MOD === 'luar') return; if (JALAN.on) hentiJalan(true); tutupChat(); Bunyi.whoosh();
  $('tirai').classList.add('on');
  setTimeout(() => {
    MOD = 'luar'; MEET = false; MEET_ID++; sembunyiLabel(dalam.scene); dalam.scene.remove(hujanObj); luar.scene.add(hujanObj); isiHujan({ x: 200, y: 80, z: 200, cx: 0, cz: 0 });
    $('aras').classList.remove('sembunyi'); $('alat').hidden = true; $('pasukan').hidden = true; $('b-pasukan').hidden = true; $('pasukan').classList.remove('buka');
    $('sub').textContent = 'Office AI agent'; ctl.minDistance = 14; ctl.maxDistance = 220; luarSuasana();
    cam.position.set(-8, 14, 60); ctl.target.set(0, 8, 0); pandangLuar(2.2); $('tirai').classList.remove('on'); $('petunjuk').classList.remove('hilang'); $('b-jalan').classList.remove('hilang');
    history.replaceState(null, '', location.pathname + location.search);
  }, tenang ? 30 : 650);
}

// ---------------------------------------------------------------- layout semua aras (tekan bangunan: semua aras keluar)
const PECAH = { on: false, siap: false, kump: null, item: [], W: 30, ver: 0 };
const tween = (ms, f, siap) => { const t0 = performance.now(); const step = () => { const u = Math.min(1, (performance.now() - t0) / (tenang ? 1 : ms)); f(lembut(u)); if (u < 1) requestAnimationFrame(step); else siap && siap(); }; requestAnimationFrame(step); };
function salinPelan(D) {
  const c = D.root.clone(true); const buang = [];
  c.traverse((o) => { if ((o.name || '').startsWith('P_') || o.isCSS2DObject || o.isSkinnedMesh || o.isLight || o.isSprite) buang.push(o); else if (o.isMesh) { o.castShadow = false; o.receiveShadow = false; } });
  for (const o of buang) o.parent?.remove(o);
  const bx = new THREE.Box3().setFromObject(c); const cn = bx.getCenter(new THREE.Vector3()); c.position.sub(new THREE.Vector3(cn.x, bx.min.y, cn.z));
  return { c, lebar: Math.max(bx.max.x - bx.min.x, bx.max.z - bx.min.z) };
}
async function pecahAras() {
  if (PECAH.on || !luar.siap || MOD !== 'luar') return; const ver = ++PECAH.ver;
  PECAH.on = true; PECAH.siap = false; ARAS_PILIH = null; $('kad-aras').hidden = true; luar.papak.visible = false;
  Bunyi.whoosh(); $('petunjuk').classList.add('hilang'); $('b-jalan').classList.add('hilang'); $('b-pecah-tutup').hidden = false; $('aras').classList.add('pecah');
  if (!PECAH.kump) { PECAH.kump = new THREE.Group(); luar.scene.add(PECAH.kump); }
  PECAH.kump.visible = true; ctl.autoRotate = false; ctl.maxDistance = 600; for (const o of [luar.sekitar, luar.jalanKuning, luar.alur]) if (o) o.visible = false;
  // telefon tegak: aras bertingkat lurus ke atas; skrin lebar: aras bertingkat menyerong seperti tangga
  const n = ARAS_INFO.length, lebarSkrin = cam.aspect > 1.05, EL = THREE.MathUtils.degToRad(32);
  const W = PECAH.W = Math.max(luar.saiz.x, luar.saiz.z) * 1.05, gap = W * (lebarSkrin ? 0.46 : 0.5), stag = lebarSkrin ? 0.62 : 0, cn = luar.pusat, y0 = 3;
  const hv = new THREE.Vector2(-0.465, 0.885), sisi = new THREE.Vector3(hv.y, 0, -hv.x);
  PECAH.arah = new THREE.Vector3(hv.x * Math.cos(EL), Math.sin(EL), hv.y * Math.cos(EL));
  const tengah = new THREE.Vector3(cn.x, y0 + gap * (n - 1) / 2, cn.z);
  const fov = THREE.MathUtils.degToRad(cam.fov), tinggi = gap * (n - 1) * Math.cos(EL) + W * (0.4 + 0.6 * Math.sin(EL)), lebar = W * 1.25 + stag * W * (n - 1);
  const dist = Math.max(tinggi / (2 * Math.tan(fov / 2)), lebar / (2 * Math.tan(fov / 2) * cam.aspect)) * 1.2;
  terbangKe(tengah.clone().addScaledVector(PECAH.arah, dist), tengah, 1.6); const fg = luar.scene.fog; if (fg) { fg.near = dist * 0.9; fg.far = dist * 2.6; }
  // bangunan pudar dan turun, kemudian aras keluar satu demi satu
  hantu(true); tween(700, (u) => { luar.bangunan.traverse((o) => { if (o.isMesh) o.material.opacity = Math.min(o.material.userData.op0 ?? 1, 0.28) * (1 - u); }); }, () => { if (PECAH.on && ver === PECAH.ver) luar.bangunan.visible = false; });
  toast('Menyusun layout semua aras…');
  if (!PECAH.item.length) for (const A of ARAS_INFO) {
    const g = new THREE.Group(); g.userData.pecahA = A; g.visible = false; PECAH.kump.add(g);
    const div = document.createElement('div'); div.className = 'lbl-pecah'; div.textContent = namaAras(A); const sm = document.createElement('small'); sm.textContent = A.tajuk.split('·')[1]?.trim() || ''; div.append(sm);
    div.addEventListener('pointerdown', (e) => e.stopPropagation()); div.onclick = (e) => { e.stopPropagation(); if (!PECAH.siap) return; ARAS_PILIH === A ? masuk(A) : pilihPecah(A); };
    const L = new CSS2DObject(div); L.visible = false; g.add(L); PECAH.item.push({ A, g, div, L, siap: false });
  }
  PECAH.item.forEach((it, i) => { it.y = y0 + gap * i; it.mula = new THREE.Vector3(cn.x, it.A.y, cn.z); it.akhir = new THREE.Vector3(cn.x, it.y, cn.z).addScaledVector(sisi, (i - (n - 1) / 2) * stag * W); });
  // muat aras ikut giliran supaya telefon tak berat
  for (const [i, it] of PECAH.item.entries()) {
    if (!it.siap) { let D = null; try { D = await muatAras(it.A); } catch (e) { console.error(e); } if (ver !== PECAH.ver) return; if (D) { const { c, lebar } = salinPelan(D); const s = W / lebar; c.scale.setScalar(1); it.isi = new THREE.Group(); it.isi.add(c); it.isi.scale.setScalar(s); it.g.add(it.isi); it.L.position.set(W * 0.52, 0.6, W * 0.52); } it.siap = true; }
    if (ver !== PECAH.ver) return;
    it.g.visible = true; it.L.visible = true; it.g.position.copy(it.mula); it.g.scale.setScalar(0.35); Bunyi.pop();
    tween(650, (u) => { it.g.position.lerpVectors(it.mula, it.akhir, u); it.g.scale.setScalar(0.35 + 0.65 * u); });
    await tidur(tenang ? 0 : 160);
  }
  await tidur(tenang ? 0 : 500); if (ver !== PECAH.ver) return; PECAH.siap = true;
  toast('Tekan layout aras yang Sir mahu');
}
function pilihPecah(A) {
  if (!PECAH.on) return; Bunyi.pop(); ARAS_PILIH = A;
  [...$('aras').children].forEach((b) => b.classList.toggle('aktif', b.dataset.k === A.kod));
  for (const it of PECAH.item) { const on = it.A === A; it.div.classList.toggle('on', on); const dy = on ? PECAH.W * 0.08 : 0; const p0 = it.g.position.clone(), p1 = it.akhir.clone(); p1.y += dy; if (p0.distanceTo(p1) > 0.01) tween(350, (u) => it.g.position.lerpVectors(p0, p1, u)); }
  const it = PECAH.item.find((x) => x.A === A); if (it) { const t = it.akhir.clone(); t.y += PECAH.W * 0.08; terbangKe(t.clone().addScaledVector(PECAH.arah, PECAH.W * 1.75), t, 1.1); }
  kadAras(A); $('ka-masuk').textContent = 'Masuk ke ' + namaAras(A);
}
function tutupPecah(cepat) {
  if (!PECAH.on) return; const ver = ++PECAH.ver; PECAH.on = false; PECAH.siap = false; ARAS_PILIH = null; $('kad-aras').hidden = true; $('b-pecah-tutup').hidden = true; $('aras').classList.remove('pecah');
  [...$('aras').children].forEach((b) => b.classList.remove('aktif'));
  const siap = () => { if (ver !== PECAH.ver) return; PECAH.kump.visible = false; for (const it of PECAH.item) { it.div.classList.remove('on'); it.g.visible = false; it.L.visible = false; } luar.bangunan.visible = true; for (const o of [luar.sekitar, luar.jalanKuning, luar.alur]) if (o) o.visible = true; hantu(false); ctl.maxDistance = 220; luarSuasana(); if (MOD === 'luar') { $('petunjuk').classList.remove('hilang'); $('b-jalan').classList.remove('hilang'); } };
  if (cepat) return siap();
  Bunyi.whoosh(); pandangLuar(1.6);
  for (const it of PECAH.item) { if (!it.g.visible) continue; const p0 = it.g.position.clone(); tween(600, (u) => { it.g.position.lerpVectors(p0, it.mula, u); it.g.scale.setScalar(1 - 0.65 * u); }); }
  luar.bangunan.visible = true; tween(650, (u) => { luar.bangunan.traverse((o) => { if (o.isMesh) o.material.opacity = Math.min(o.material.userData.op0 ?? 1, 0.28) * u; }); }, siap);
}
$('b-pecah-tutup').onclick = () => { Bunyi.klik(); tutupPecah(); };

// ---------------------------------------------------------------- belon & gerak
function cakap(a, teks, ms = 4200, fikir = false) {
  const bb = a.lab.bb; bb.textContent = teks; bb.classList.toggle('fikir', fikir); bb.classList.add('on'); a.bubbleUntil = performance.now() + ms; Bunyi.bisik();
}
let tBual = 0, giliran = 0;
const PERBUALAN = { LS: [['Aina', 'Nadia, foto perlawanan semalam boleh masuk TikTok?', 'Nadia', 'Boleh, saya hantar yang dah disunting'], ['Fikri', 'Templat highlight dah siap, Coach', 'Fathi', 'Bagus, pastikan ikut warna Storm'], ['Iman', 'Slaid idea saya ambil pelan TikTok Aina', 'Aina', 'Ok, saya kongsi jadual posting']], LK: [['Haikal', 'Senarai pendaftaran koko saya hantar pada Sofea', 'Sofea', 'Baik, saya padankan dengan markah PAJSK'], ['Izzati', 'Kos uniform pengakap dah saya semak', 'Danial', 'Saya masukkan dalam infografik']], L4: [['Hafiz', 'Irfan dah ubah peraturan bola jaring', 'Rasfan', 'Bagus, Wan anjak kalendar'], ['Naquib', 'Sir, Aras 1 dah siap jadual 4-1-4', 'Akmal', 'Bagus. Aras 2 macam mana?'], ['Harris', 'Saya bawa laporan relief', 'Naquib', 'Letak atas meja, saya catat dalam Komputer Utama'], ['Syahmi', 'Meja hire baru Level G hampir siap', 'Amirul', 'Semua web Aras M hijau hari ini']], L3: [['Farah', 'Relief esok ada tiga kelas kosong', 'Sofia', 'Saya semak siapa free waktu itu'], ['Iman', 'Video panduan relief dah siap', 'Farah', 'Bagus, saya letak dalam app'], ['Harris', 'Jadual minggu depan siap?', 'Sofia', 'Hampir siap Manager, tinggal Jumaat'], ['Sofia', 'Duty pintu pagar cukup orang?', 'Harris', 'Cukup, saya dah sahkan pagi tadi']], L2: [['Azli', 'Tarikh kem anjak ke 13 Mac', 'Syamil', 'Ok, borang daftar saya ubah'], ['Wan', 'Laporan kem saya sync dengan Azli', 'Jinggo', 'Sijil ikut tarikh kem baru'], ['Rasfan', 'Website pengakap dah dikemas kini?', 'Syamil', 'Dah Manager, senarai ahli baru naik'], ['Jinggo', 'Sijil perlu tandatangan siapa?', 'Rasfan', 'Saya semak, lepas tu hantar untuk kelulusan']], L1: [['Irfan', 'Bos nak bola jaring 4-1-4', 'Wan', 'Ok, saya anjak kalendar ke depan'], ['Hakim', 'Lepas latihan, jom kopi dulu!', 'Ubaidah', 'Jom, saya pun penat angkat kon'], ['Gani', 'Senarai ahli rumah dah lengkap?', 'Ketua_Rumah_Merah', 'Rumah Merah dah lengkap, cikgu'], ['Paan', 'Siapa pengadil final bola sepak?', 'Faris', 'Saya letak nama dalam jadual keputusan'], ['Hafiz', 'Laporan harian sebelum 4.30 ya', 'Daniel', 'Baik Manager, jadual dah dikemas kini'], ['Haziq', 'Manual komiti dah siap draf', 'Ketua_Rumah_Biru', 'Nanti saya kongsi dengan ahli Biru']], M: [['Nadia', 'Markah PAJSK koko dah masuk?', 'Syafiq', 'Dah, saya hantar dari Sistem Koko'], ['Tuah', 'Game Sejarah boleh tayang di Glass TV?', 'Danish', 'Boleh, saya letak slot rehat'], ['Amirul', 'Semua web hijau? Laporan sebelum 4.30', 'Rizal', 'Lab Komputer ok, Manager'], ['Liyana', 'Ibu bapa tanya menu esok', 'Mira', 'Menu dah naik di School Meal'], ['Aiman', 'Plat baru masuk pagi ni', 'Hana', 'Saya daftar sekarang']], G: [['Nurul', 'Meja Hanis siap esok?', 'Khairul', 'Boleh, kerusi sampai pagi ni'], ['Syahmi', 'Semua, laporan harian sebelum 4.30 ya', 'Hanis', 'Baik Manager, data guru hampir siap'], ['Irsyad', 'Model luar bangunan dah dikemas kini', 'Arkitek_Zafran', 'Bagus, aras M kita sambung'], ['Zara', 'Bungkusan untuk Aras 1 sampai', 'Aisyah', 'Saya maklumkan Manager Hafiz'], ['Khairul', 'Lampu pantri dah ok', 'Nurul', 'Terima kasih, nampak lebih ceria'], ['Hanis', 'Web baru perlukan logo rasmi', 'Mat_Logo', 'Baik, saya tukar nama pada logo Kokurikulum']] };
let tPerlu = 0;
function lambaiPerlu(now) {
  if (MOD !== 'dalam' || now < tPerlu) return; tPerlu = now + 22000;
  for (const a of Object.values(dalam.orang)) if (a.perlu && CHAT.id !== a.info.id) { cakap(a, a.perlu, 5000); a.lambai = { r: a.rBase ?? a.asal.r }; setTimeout(() => a.lambai = null, 2600); }
}
function bualRawak(now) {
  if (MOD !== 'dalam' || now < tBual || CHAT.id) return;
  const list = PERBUALAN[dalam.aras.A.id] || []; if (!list.length) return;
  const [a1, t1, a2, t2] = list[giliran++ % list.length]; const A1 = dalam.orang[a1], A2 = dalam.orang[a2];
  if (A1) cakap(A1, t1, 3800); if (A2) setTimeout(() => !CHAT.id && cakap(A2, t2, 3800), 2100);
  tBual = now + 9000 + Math.random() * 4000;
}
const vT = new THREE.Vector3(), eY = new THREE.Euler();
// selepas attach(), Euler XYZ boleh jadi (pi, y, pi) untuk pusingan > 90 darjah; tukar kepada pusingan y sahaja supaya badan kekal tegak
const tegak = (o) => { eY.setFromQuaternion(o.quaternion, 'YXZ'); o.rotation.set(0, eY.y, 0); };
function geraOrang(dt, now) {
  for (const a of Object.values(dalam.orang)) {
    a.t += dt; const o = a.o, r = a.rig;
    if (o.rotation.x || o.rotation.z) tegak(o);
    if (a.bubbleUntil && now > a.bubbleUntil) { a.lab.bb.classList.remove('on'); a.bubbleUntil = 0; }
    let gerak = false, sasarS = 0;
    if (a.laluan && !a.berhenti) {
      const L = a.laluan;
      if (r && r.s > 0.03) { r.s = Math.max(0, r.s - dt * 1.7); }          // bangun dulu dari kerusi
      else if (L.tunggu > 0) { L.tunggu -= dt; }
      else {
        const p0 = L.pts[L.i], p1 = L.pts[(L.i + 1) % L.pts.length]; const d = p0.distanceTo(p1) || 1;
        const laju = L.laju * (r ? Math.min(1, 0.35 + r.w) : 1); L.d += dt * laju;
        if (L.d >= d) { L.d = 0; L.i = (L.i + 1) % L.pts.length; if (L.i === 0 || L.henti?.includes(L.i)) L.tunggu = 2.5 + Math.random() * 3; if (L.sekali && L.i === L.pts.length - 1) { a.laluan = null; L.siap && L.siap(); } }
        else {
          vT.lerpVectors(p0, p1, L.d / d); o.position.x = vT.x; o.position.z = vT.z; o.position.y = L.y ?? 0; gerak = true;
          if (r) r.fasa += dt * laju * 5.4;
          const want = Math.atan2(-(p1.x - p0.x), -(p1.z - p0.z)); let dr = want - o.rotation.y; dr = Math.atan2(Math.sin(dr), Math.cos(dr)); o.rotation.y += dr * Math.min(1, dt * 6);
        }
      }
      o.rotation.z = 0; sasarS = 0;
    } else {
      o.rotation.z = 0;
      sasarS = a.diKerusi || (a.diRumah && r?.duduk0) ? 1 : 0;
      if (!a.lambai && a.rBase != null) { let dr = a.rBase - o.rotation.y; dr = Math.atan2(Math.sin(dr), Math.cos(dr)); o.rotation.y += dr * Math.min(1, dt * 5); }
      if (a.mood === 'gembira' && !r) o.position.y = (a.yAsal ?? o.position.y) + Math.max(0, Math.sin(a.t * 9)) * 0.06;
    }
    if (!r) continue;
    r.w += ((gerak ? 1 : 0) - r.w) * Math.min(1, dt * 7);
    if (!a.laluan || a.berhenti) { if (r.s < sasarS) r.s = Math.min(sasarS, r.s + dt * 1.5); else if (r.s > sasarS) r.s = Math.max(sasarS, r.s - dt * 1.7); }
    const sm = r.s * r.s * (3 - 2 * r.s); const s0 = r.s; r.s = sm;
    const cakapNow = a.bubbleUntil > now;
    poseRig(r, dt, a.t, { taip: a.diRumah && r.duduk0 && !cakapNow && !CHAT.id, cakap: cakapNow || CHAT.id === a.info.id, lambai: !!a.lambai, pandang: (a.diKerusi || !gerak) ? Math.sin(a.t * 0.35) * 0.25 : 0 });
    r.s = s0;
    if (a.mood === 'gembira') r.pel.position.y += Math.max(0, Math.sin(a.t * 9)) * 0.04 * (1 - r.s);
    a.lab.L.position.y = a.top + 0.15 + (r.duduk0 ? (1 - r.s) : -r.s) * 0.42 * r.sk;
  }
}

// mesyuarat: semua jalan ke bilik meeting, duduk, kemudian balik
let MEET = false, MEET_ID = 0, MEET_DUDUK = false, MEET_BALIK = false, MEET_TAMAT = null;
const setButangMeet = () => { const b = $('alat').querySelector('[data-k="__meet"] span'); if (b) b.textContent = MEET && MEET_DUDUK && !MEET_BALIK ? 'Buka meeting' : 'Panggil meeting'; $('ch-tamat').hidden = !(CHAT.id === '__meet'); };
// cari laluan ikut graf lorong (nod terdekat -> nod tuju), atau ikut lorong segi empat lama
function laluanLorong(lal, dari, id, ke) {
  const G = lal.graf;
  if (!G) { const r = lal.meeting.lorong || [-1e9, 1e9, -1e9, 1e9]; return [new THREE.Vector3(Math.min(r[1], Math.max(r[0], dari.x)), 0, Math.max(r[2], Math.min(dari.z, r[3])))]; }
  const P = (n) => B(...G.nod[n]); const dekat = (v) => Object.keys(G.nod).reduce((m, n) => (P(n).distanceTo(v) < P(m).distanceTo(v) ? n : m), Object.keys(G.nod)[0]);
  const mula = (G.masuk || {})[id] || dekat(dari); const akhir = ke || G.tuju;
  const jarak = { [mula]: 0 }, dulu = {}, q = new Set(Object.keys(G.nod));
  while (q.size) { let u = null; for (const n of q) if (jarak[n] != null && (u == null || jarak[n] < jarak[u])) u = n; if (u == null || u === akhir) break; q.delete(u);
    for (const [x, y] of G.sisi) { const v = x === u ? y : y === u ? x : null; if (!v || !q.has(v)) continue; const d = jarak[u] + P(u).distanceTo(P(v)); if (jarak[v] == null || d < jarak[v]) { jarak[v] = d; dulu[v] = u; } } }
  const jalan = [akhir]; while (jalan[0] !== mula && dulu[jalan[0]]) jalan.unshift(dulu[jalan[0]]);
  return jalan.map(P);
}
const wpt = (w) => !w ? [] : Array.isArray(w[0]) ? w.map((q) => B(...q)) : [B(...w)];
function meeting() {
  if (MEET) return toast('Meeting sedang berjalan'); MEET = true; Bunyi.loceng(); const my = ++MEET_ID; const T = (f, ms) => setTimeout(() => { if (my === MEET_ID) f(); }, ms);
  const L0 = LALUAN[dalam.aras.A.id]; const lal = L0.meeting; const ids = Object.keys(dalam.orang);
  const kt = dalam.orang[lal.ketua]; const ktNama = kt ? ((simpan.get('pangkat_' + lal.ketua, kt.info.pangkat || '') + ' ' + kt.info.nama).trim()) : 'Manager';
  toast(ktNama + ' panggil semua ke bilik meeting');
  if (kt) cakap(kt, 'Semua, jom meeting sekejap di bilik meeting', 4200);
  if (!JALAN.on) T(() => pergiZon('Bilik meeting'), 900);
  const lifP = (lal.lifJalan || []).map((q) => B(...q)), dariLif = new Set(lal.dariLif || []);
  if (dariLif.size) toast(ktNama + ' panggil semua manager naik ke Aras 4');
  // ketua duduk kerusi pertama
  const susun = kt ? [lal.ketua, ...ids.filter((x) => x !== lal.ketua)] : ids;
  let j = 0;
  susun.forEach((id, i) => {
    const a = dalam.orang[id]; const o = a.o; const k = (lal.kerusiNama || {})[id] || lal.kerusi[j++ % lal.kerusi.length];
    dalam.scene.attach(o); tegak(o); a.simpan = { lal: a.laluan }; if (CHAT.id === id) tutupChat?.();
    const naik = dariLif.has(id) && lifP.length; let mula = o.position.clone(); mula.y = 0;
    if (naik) { mula = lifP[0].clone(); o.position.copy(mula); }
    const kerusi = B(k[0], k[1]); a.kerusiM = k;
    const pts = naik ? [...lifP, ...laluanLorong(L0, lifP[lifP.length - 1], '__lif'), ...lal.pintu, ...wpt(k[4]), kerusi] : k[5] === 'tetap' ? [mula, kerusi] : [mula, ...laluanLorong(L0, mula, id), ...lal.pintu, ...wpt(k[4]), kerusi];
    T(() => {
      if (naik) { o.position.copy(lifP[0]); o.visible = true; a.lab.L.visible = true; Bunyi.pop(); }
      a.berhenti = false; a.kerja = 'jalan'; a.diRumah = false;
      a.laluan = { pts, i: 0, d: 0, laju: 1.35, tunggu: 0, sekali: true, y: 0, siap: () => { o.position.copy(kerusi); a.rBase = k[3] != null ? k[3] : k[2] > 0 ? Math.PI / 2 : -Math.PI / 2; a.kerja = 'duduk'; a.diKerusi = true; } };
    }, naik ? 2600 + i * 1100 : i * 380);
  });
  const ag = lal.agenda || []; let t = 9000;
  for (const [id, teks] of ag) { T(() => { const x = dalam.orang[id]; if (x && MEET) cakap(x, teks, 3800); }, t); t += 3600; }
  const mulaT = performance.now(); const semak = () => { if (my !== MEET_ID || MEET_BALIK) return; const semua = ids.every((id) => dalam.orang[id].diKerusi); if (!semua && performance.now() - mulaT < 75000) return T(semak, 500);
    MEET_DUDUK = true; if (kt) cakap(kt, 'Sir, semua dah hadir. Silakan Sir.', 4200); bukaMeetChat(); setButangMeet(); };
  T(semak, 4000);
  MEET_TAMAT = () => {
    if (!MEET || MEET_BALIK) return; MEET_BALIK = true; if (CHAT.id) tutupChat(); Bunyi.loceng();
    if (kt) cakap(kt, 'Ok, terima kasih semua. Sambung kerja!', 3800); toast('Meeting tamat. Semua balik ke meja');
    T(() => {
    for (const id of ids) {
      const a = dalam.orang[id]; const o = a.o;
      const naik = a.ghaib && lifP.length; const back = naik ? lifP[0].clone() : a.asal.parent.localToWorld(a.asal.p.clone()); back.y = 0;
      const lor = naik ? [...laluanLorong(L0, lifP[lifP.length - 1], '__lif').reverse(), ...lifP.slice(1).reverse()] : laluanLorong(L0, back, id).reverse();
      const wk = wpt(a.kerusiM && a.kerusiM[4]).reverse(); const pts = a.kerusiM && a.kerusiM[5] === 'tetap' ? [o.position.clone().setY(0), back] : [o.position.clone().setY(0), ...wk, ...[...lal.pintu].reverse(), ...lor, back];
      a.kerja = 'jalan'; a.diKerusi = false;
      a.laluan = { pts, i: 0, d: 0, laju: 1.35, tunggu: 0, sekali: true, y: 0, siap: () => { a.asal.parent.attach(o); tegak(o); o.position.copy(a.asal.p); a.rBase = a.asal.r; a.diRumah = true; if (naik) { o.visible = false; a.lab.L.visible = false; Bunyi.pop(); } a.laluan = a.simpan.lal ? { ...a.simpan.lal, i: 0, d: 0, tunggu: 1 } : null; a.kerja = a.laluan ? 'jalan' : 'duduk'; } };
    }
    T(() => { MEET = false; MEET_DUDUK = false; MEET_BALIK = false; setButangMeet(); }, 9000);
    }, 1600);
  };
}

// ---------------------------------------------------------------- CHAT
const CHAT = { id: null, sejarah: simpan.get('chat', {}), ctl: null };
const MUKA = (warna, mood) => {
  const mulut = { biasa: 'M22 41 Q32 46 42 41', gembira: 'M20 39 Q32 52 44 39', fikir: 'M25 43 Q32 41 39 43', risau: 'M23 45 Q32 39 41 45' }[mood];
  const mata = mood === 'fikir' ? '<circle cx="24" cy="27" r="3"/><circle cx="40" cy="27" r="3"/>' : mood === 'gembira' ? '<path d="M20 28 q4 -5 8 0" stroke="#1b2333" stroke-width="2.6" fill="none" stroke-linecap="round"/><path d="M36 28 q4 -5 8 0" stroke="#1b2333" stroke-width="2.6" fill="none" stroke-linecap="round"/>' : '<circle cx="24" cy="29" r="3.2"/><circle cx="40" cy="29" r="3.2"/>';
  const kening = mood === 'risau' ? '<path d="M19 21 l9 3 M45 21 l-9 3" stroke="#1b2333" stroke-width="2.2" stroke-linecap="round"/>' : mood === 'fikir' ? '<path d="M19 21 q5 -3 9 0 M36 19 q5 -2 9 1" stroke="#1b2333" stroke-width="2.2" fill="none" stroke-linecap="round"/>' : '';
  return `<svg viewBox="0 0 64 64"><circle cx="32" cy="32" r="31" fill="${warna}"/><circle cx="32" cy="34" r="22" fill="#f1c9a5"/><path d="M10 30 Q12 8 32 8 Q52 8 54 30 Q46 18 32 18 Q18 18 10 30" fill="#2b2420"/><g fill="#1b2333" class="mt">${mata}</g>${kening}<path class="mu" d="${mulut}" stroke="#7a3b30" stroke-width="2.6" fill="${mood === 'gembira' ? '#fff' : 'none'}" stroke-linecap="round"/>${mood === 'gembira' ? '<circle cx="17" cy="38" r="3.5" fill="#ff9d8a" opacity=".55"/><circle cx="47" cy="38" r="3.5" fill="#ff9d8a" opacity=".55"/>' : ''}</svg>`;
};
const setMood = (a, m) => { a.mood = m; $('ch-muka').innerHTML = MUKA(a.info.warna, m); if (m === 'gembira') { a.yAsal = a.o.position.y; setTimeout(() => { if (a.mood === 'gembira') { a.mood = 'biasa'; a.o.position.y = a.yAsal; if (CHAT.id === a.info.id) $('ch-muka').innerHTML = MUKA(a.info.warna, 'biasa'); } }, 2600); } };
const PAUTAN = {"aras": {"G": {"tempat": "channel office-ai-agent", "url": "https://claude.ai/messages/chan_019JTpABk3VbxRxvL2kzgxGq"}, "M": {"tempat": "chat utama Claude", "url": "https://claude.ai/messages"}, "L1": {"tempat": "projek SPORT TINTA", "url": "https://claude.ai/code/project/chan_01H6K3tTLsK7VcXya2fkVz3F"}, "L2": {"tempat": "projek PENGAKAP", "url": "https://claude.ai/code/project/chan_015AXyPCdAnfKUMCaPxZbejp"}, "L3": {"tempat": "projek DUTY SISTEM", "url": "https://claude.ai/code/project/chan_01Qzp4UaRMFEVuiGvXr2JqtZ"}, "L4": {"tempat": "channel office-ai-agent", "url": "https://claude.ai/messages/chan_019JTpABk3VbxRxvL2kzgxGq"}, "LK": {"tempat": "channel koko", "url": "https://claude.ai/messages/chan_013iMXWcTxVx9Zv1TyJ7RhA1"}}, "orang": {"Abdul": {"tempat": "channel video-harian", "url": "https://claude.ai/messages/chan_01CTBk5VtXmjhd5hg5b1zxBR"}, "Kokurikulum_Sekolah_Tinta": {"tempat": "sesi Claude Code KOKURIKULUM SEKOLAH TINTA", "url": "https://claude.ai/code/session_01UFgztbfp9s3qaVGPAK7115"}}};
function pautanClaude(a, ke) { if (window.claude?.use) return; const A = dalam.aras.A; const p = PAUTAN.orang[a?.info?.id] || PAUTAN.aras[A.id] || PAUTAN.aras.G;
  const d = document.createElement('div'); d.className = 'ms dia'; d.append('Beri arahan kepada ' + (a ? a.info.nama : 'pasukan') + ' terus di ' + p.tempat + ' dalam Claude: ');
  const l = document.createElement('a'); l.href = p.url; l.target = '_blank'; l.rel = 'noopener'; l.textContent = 'Buka di Claude'; l.style.cssText = 'color:#ffc531;font-weight:700'; d.append(l); (ke || $('ch-log')).append(d); $('ch-log').scrollTop = 1e9; }
function bukaChat(id) {
  const a = dalam.orang[id]; if (!a) return;
  Bunyi.whoosh(); CHAT.id = id; a.berhenti = true;
  // pusing ke arah kamera
  const w = a.o.getWorldPosition(new THREE.Vector3()); a.lambai = null;
  $('ch-nama').textContent = a.info.nama; $('ch-tugas').textContent = a.info.tugas + ' · ' + dalam.aras.A.tajuk.split('·')[0].trim();
  $('ch-pangkat').textContent = simpan.get('pangkat_' + id, a.info.pangkat || '');
  $('ch-muka').innerHTML = MUKA(a.info.warna, 'biasa');
  const log = $('ch-log'); log.innerHTML = '';
  const h = CHAT.sejarah[id] || [];
  if (!h.length) tambah('dia', salam(a)); pautanClaude(a);
  for (const m of h.slice(-30)) tambah(m.role === 'user' ? 'sir' : 'dia', m.content);
  $('ch-tamat').hidden = true; $('chat').classList.add('buka'); $('chat').setAttribute('aria-hidden', 'false'); isiKerja(a);
  [...$('pk-senarai').children].forEach((b) => b.classList.toggle('pilih', b.dataset.id === id));
  fokus(id); setTimeout(() => !kecil() && $('ch-input').focus(), 450);
  cakap(a, 'Ya Sir?', 2500); setMood(a, 'gembira');
}
// panel kanan: kerja yang pekerja sedang buat, dan status dia sekarang (ikut apa dia buat dalam office)
function statusKerja(a) {
  if (a.diKerusi) return ['meet', 'Dalam meeting'];
  if (MEET && !a.diRumah && a.kerja === 'jalan') return ['meet', MEET_BALIK ? 'Balik ke meja' : 'Ke bilik meeting'];
  if (a.kerja === 'jalan' && a.laluan) return ['jalan', 'Sedang bergerak'];
  if (a.diRumah && a.rig?.duduk0) return ['', 'Di meja, sedang buat kerja'];
  return ['', 'Di tempat kerja'];
}
function isiKerja(a) {
  const el = $('ch-kerja'); el.hidden = false; el.style.animation = 'none'; void el.offsetWidth; el.style.animation = '';
  $('ck-kini').textContent = a.perlu ? 'Menunggu: ' + a.perlu : a.info.tugas;
  const ul = $('ck-senarai'); ul.innerHTML = '';
  (a.info.cakap || []).forEach((t, i) => { const li = document.createElement('li'); li.textContent = t; li.style.animationDelay = (120 + i * 90) + 'ms'; ul.append(li); });
  kemasStatus(a);
}
function kemasStatus(a) { const [k, t] = statusKerja(a); const s = $('ck-status'); s.className = 'ck-status' + (k ? ' ' + k : ''); s.lastChild.textContent = t; }
setInterval(() => { if (CHAT.id && CHAT.id !== '__meet' && dalam.orang[CHAT.id]) kemasStatus(dalam.orang[CHAT.id]); }, 800);
const salam = (a) => a.perlu ? `Sir! ${a.perlu}. Bila Sir sedia, hantar link itu dalam thread kerja saya ya.` : `Assalamualaikum Sir. Saya ${a.info.nama}, ${a.info.tugas.toLowerCase()} di ${dalam.aras.A.tajuk}. Ada apa-apa yang Sir nak tanya?`;
function tutupChat() {
  if (!CHAT.id) return; const a = CHAT.id === '__meet' ? null : dalam.orang[CHAT.id]; if (a) { a.berhenti = false; a.mood = 'biasa'; } $('ch-tamat').hidden = true;
  CHAT.ctl?.abort(); CHAT.id = null; $('chat').classList.remove('buka'); $('chat').setAttribute('aria-hidden', 'true'); Bunyi.klik();
  [...$('pk-senarai').children].forEach((b) => b.classList.remove('pilih'));
}
function tambah(kelas, teks) { const d = document.createElement('div'); d.className = 'ms ' + kelas; d.textContent = teks; $('ch-log').append(d); $('ch-log').scrollTop = 1e9; return d; }
$('ch-tutup').onclick = tutupChat;
addEventListener('keydown', (e) => { if (e.key === 'Escape') { if (CHAT.id) tutupChat(); else if (MOD === 'luar' && ARAS_PILIH) tutupPilih(); else if (PECAH.on) tutupPecah(); } });
$('ch-pangkat').onclick = () => {
  const id = CHAT.id; if (!id) return; const el = $('ch-pangkat'); const inp = document.createElement('input'); inp.value = el.textContent; inp.maxLength = 30; inp.style.cssText = 'font-size:16px;width:150px;border-radius:8px;border:1px solid #ffc531;background:#10213f;color:#fff;padding:3px 8px';
  el.replaceWith(inp); inp.focus();
  const siap = () => { const v = inp.value.trim(); simpan.set('pangkat_' + id, v); inp.replaceWith(el); el.textContent = v; const a = dalam.orang[id]; a.lab.rk.textContent = v; a.lab.rk.style.display = v ? '' : 'none'; bina.kemasSenarai?.(); const b = $('pk-senarai').querySelector(`[data-id="${id}"] b`); if (b) b.textContent = (v ? v + ' ' : '') + a.info.nama; toast(v ? 'Pangkat ditukar: ' + v : 'Pangkat dibuang'); };
  inp.onkeydown = (e) => { if (e.key === 'Enter') { e.preventDefault(); inp.blur(); } }; inp.onblur = siap;
};
let sampleP = null; const dapatSample = () => sampleP || (sampleP = (window.claude?.use ? window.claude.use('sample') : Promise.resolve(null)).catch(() => null));
$('ch-borang').addEventListener('submit', async (e) => {
  e.preventDefault(); const id = CHAT.id; const teks = $('ch-input').value.trim(); if (!id || !teks) return;
  if (id === '__meet') return hantarMeet(teks);
  const a = dalam.orang[id]; $('ch-input').value = ''; tambah('sir', teks); Bunyi.pop();
  const h = (CHAT.sejarah[id] = CHAT.sejarah[id] || []); h.push({ role: 'user', content: teks });
  setMood(a, 'fikir'); cakap(a, 'Sekejap, Sir', 60000, true);
  const sample = await dapatSample(); const out = tambah('dia', '…');
  if (!sample) { out.remove(); pautanClaude(a); setMood(a, 'risau'); a.lab.bb.classList.remove('on'); return; }
  const pg = simpan.get('pangkat_' + id, a.info.pangkat || '');
  const arahan = `Anda watak "${pg ? pg + ' ' : ''}${a.info.nama}", ${a.info.tugas}, di ${dalam.aras.A.tajuk} dalam office maya 3D ${NAMA}. Orang yang bercakap dengan anda ialah Sir Akmal, Board of Director (bos). CEO ialah Naquib. Rakan searas: ${(PASUKAN[dalam.aras.A.id] || []).map((p) => p.nama + ' (' + p.tugas + ')').join(', ')}.
Peraturan: jawab dalam Bahasa Melayu santai dan sopan, panggil dia "Sir", 1 hingga 3 ayat pendek. Ini office maya: anda tidak boleh buat kerja sebenar, hantar emel, ubah sistem atau janji sesuatu siap. Jika Sir minta kerja sebenar, cadangkan Sir buka thread kerja itu dalam Claude. Jangan reka data guru, nombor IC atau maklumat sebenar. Di akhir jawapan tulis satu tag emosi dalam kurungan siku: [gembira], [biasa], [fikir] atau [risau].`;
  const msgs = [{ role: 'user', content: arahan + '\n\nFaham? Balas "Baik Sir."' }, { role: 'assistant', content: 'Baik Sir. [biasa]' }, ...h.slice(-12)];
  CHAT.ctl = new AbortController();
  try {
    const r = await sample(msgs, { signal: CHAT.ctl.signal, cache: false, onText: ({ text }) => { out.textContent = text.replace(/\[(gembira|biasa|fikir|risau)\]\s*$/i, '').trim() || '…'; $('ch-log').scrollTop = 1e9; } });
    const m = (r.text.match(/\[(gembira|biasa|fikir|risau)\]/i) || [, 'biasa'])[1].toLowerCase();
    const bersih = r.text.replace(/\[(gembira|biasa|fikir|risau)\]/gi, '').trim(); out.textContent = bersih; h.push({ role: 'assistant', content: bersih });
    if (h.length > 40) h.splice(0, h.length - 40); simpan.set('chat', CHAT.sejarah);
    setMood(a, m); cakap(a, bersih.length > 70 ? bersih.slice(0, 68) + '…' : bersih, 5200); Bunyi.pop();
  } catch (err) {
    a.lab.bb.classList.remove('on'); setMood(a, 'risau');
    out.textContent = err?.code === 'rate_limited' ? 'Ramai sangat bertanya, Sir. Cuba sekejap lagi.' : err?.code === 'not_granted' ? 'Saya perlukan kebenaran untuk guna Claude. Tekan Benarkan bila diminta.' : err?.name === 'AbortError' ? 'Dibatalkan.' : 'Maaf Sir, ada masalah sambungan. Cuba lagi.';
    h.pop();
  }
});


// ---------------------------------------------------------------- chat meeting (Sir bercakap dengan semua yang hadir)
const MUKA_MEET = `<svg viewBox="0 0 64 64"><circle cx="32" cy="32" r="31" fill="#1d2a44"/><circle cx="21" cy="27" r="7" fill="#f1c9a5"/><circle cx="43" cy="27" r="7" fill="#f1c9a5"/><circle cx="32" cy="23" r="8" fill="#f1c9a5"/><path d="M8 50 q13 -16 26 0 M30 50 q13 -16 26 0" fill="#c9a36b"/><path d="M18 52 q14 -20 28 0" fill="#e0bd84"/></svg>`;
const hadirMeet = () => Object.values(dalam.orang).filter((a) => a.diKerusi);
function bukaMeetChat() {
  if (!MEET) return; if (CHAT.id && CHAT.id !== '__meet') tutupChat();
  Bunyi.whoosh(); CHAT.id = '__meet'; $('ch-kerja').hidden = true; const A = dalam.aras.A; const L0 = LALUAN[A.id].meeting;
  const hadir = hadirMeet(); const nama = (a) => ((simpan.get('pangkat_' + a.info.id, a.info.pangkat || '') + ' ' + a.info.nama).trim());
  $('ch-nama').textContent = 'Meeting · ' + A.tajuk.split('·')[0].trim(); $('ch-pangkat').textContent = '';
  $('ch-tugas').textContent = 'Hadir: ' + (hadir.length ? hadir.map((a) => a.info.nama).join(', ') : 'sedang masuk');
  $('ch-muka').innerHTML = MUKA_MEET; $('ch-tamat').hidden = false;
  const log = $('ch-log'); log.innerHTML = ''; const k = 'meet_' + A.id; const h = CHAT.sejarah[k] || [];
  const kt = dalam.orang[L0.ketua];
  if (!h.length) tambah('dia', (kt ? nama(kt) + ': ' : '') + 'Semua dah hadir, Sir. Apa yang Sir nak bincang hari ni?');
  for (const m of h.slice(-30)) tambah(m.role === 'user' ? 'sir' : 'dia', m.content);
  $('chat').classList.add('buka'); $('chat').setAttribute('aria-hidden', 'false'); setButangMeet();
  setTimeout(() => !kecil() && $('ch-input').focus(), 450);
}
$('ch-tamat').onclick = () => { Bunyi.klik(); MEET_TAMAT?.(); };
async function hantarMeet(teks) {
  const A = dalam.aras.A; const k = 'meet_' + A.id; const h = (CHAT.sejarah[k] = CHAT.sejarah[k] || []);
  $('ch-input').value = ''; tambah('sir', teks); Bunyi.pop(); h.push({ role: 'user', content: 'Sir: ' + teks });
  const hadir = hadirMeet(); const kt = dalam.orang[LALUAN[A.id].meeting.ketua] || hadir[0];
  const pg = (a) => simpan.get('pangkat_' + a.info.id, a.info.pangkat || '');
  for (const a of hadir) setMoodSahaja(a, 'fikir'); if (kt) cakap(kt, 'Hmm…', 60000, true);
  const sample = await dapatSample(); const tunggu = tambah('dia', '…');
  if (!sample) { tunggu.remove(); pautanClaude(null); return; }
  const senarai = hadir.map((a) => `${a.info.id} = ${pg(a) ? pg(a) + ' ' : ''}${a.info.nama} (${a.info.tugas})`).join('\n');
  const arahan = `Ini mesyuarat dalam office maya 3D ${NAMA}, di ${A.tajuk}. Sir Akmal ialah Board of Director (bos) dan sedang bercakap dengan semua yang hadir. CEO ialah Naquib. Yang hadir (ID = nama):\n${senarai}
Untuk setiap mesej Sir, pilih 1 hingga 3 peserta yang paling berkaitan untuk menjawab (ketua dulu jika sesuai). Tulis satu baris bagi setiap penjawab dalam format tepat: ID|jawapan|emosi
Emosi salah satu: gembira, biasa, fikir, risau. Jawapan Bahasa Melayu santai dan sopan, panggil "Sir", 1 hingga 2 ayat pendek. Ini office maya: mereka tidak boleh buat kerja sebenar, hantar emel, ubah sistem atau janji sesuatu siap. Jika Sir minta kerja sebenar, cadangkan Sir buka thread kerja itu dalam Claude. Jangan reka data guru, nombor IC atau maklumat sebenar. Tiada teks lain selain baris-baris itu.`;
  const msgs = [{ role: 'user', content: arahan + '\n\nFaham? Balas satu baris contoh.' }, { role: 'assistant', content: `${kt ? kt.info.id : 'X'}|Baik Sir, kami sedia mendengar.|biasa` }, ...h.slice(-14).map((m) => ({ role: m.role, content: m.content }))];
  CHAT.ctl = new AbortController();
  try {
    const r = await sample(msgs, { signal: CHAT.ctl.signal, cache: false });
    let baris = r.text.split('\n').map((x) => x.split('|').map((y) => y.trim())).filter((x) => x.length >= 2 && dalam.orang[x[0]] && x[1]);
    if (!baris.length && kt) baris = [[kt.info.id, r.text.replace(/\[(gembira|biasa|fikir|risau)\]/gi, '').trim(), (r.text.match(/\[(gembira|biasa|fikir|risau)\]/i) || [, 'biasa'])[1]]];
    tunggu.remove(); if (kt) kt.lab.bb.classList.remove('on');
    const simpanTeks = [];
    baris.slice(0, 3).forEach(([id, jaw, em], n) => setTimeout(() => {
      if (CHAT.id !== '__meet') return; const a = dalam.orang[id]; const nm = (pg(a) ? pg(a) + ' ' : '') + a.info.nama;
      tambah('dia', nm + ': ' + jaw); cakap(a, jaw.length > 70 ? jaw.slice(0, 68) + '…' : jaw, 5200); setMoodSahaja(a, /gembira|fikir|risau/.test(em) ? em.toLowerCase() : 'biasa'); Bunyi.pop();
    }, n * 1500));
    for (const [id, jaw] of baris.slice(0, 3)) simpanTeks.push(dalam.orang[id].info.nama + ': ' + jaw);
    h.push({ role: 'assistant', content: simpanTeks.join('\n') || '…' }); if (h.length > 40) h.splice(0, h.length - 40); simpan.set('chat', CHAT.sejarah);
    for (const a of hadir) if (!baris.some((b) => b[0] === a.info.id)) a.mood = 'biasa';
  } catch (err) {
    if (kt) kt.lab.bb.classList.remove('on');
    tunggu.textContent = err?.code === 'rate_limited' ? 'Ramai sangat bertanya, Sir. Cuba sekejap lagi.' : err?.code === 'not_granted' ? 'Perlu kebenaran untuk guna Claude. Tekan Benarkan bila diminta.' : err?.name === 'AbortError' ? 'Dibatalkan.' : 'Maaf Sir, ada masalah sambungan. Cuba lagi.';
    h.pop();
  }
}
const setMoodSahaja = (a, m) => { a.mood = m; if (m === 'gembira') setTimeout(() => { if (a.mood === 'gembira') a.mood = 'biasa'; }, 2600); };

// ---------------------------------------------------------------- cuaca Shah Alam (Claude + carian web)
async function semakCuaca(paksa) {
  const cache = simpan.get('cuacaLive', null);
  if (!paksa && cache && Date.now() - cache.t < 40 * 60 * 1000) { Object.assign(S, { hujanLive: cache.hujan, ketLive: cache.ket, suhu: cache.suhu }); return kemasSuasana(); }
  const sample = await dapatSample(); if (!sample) { if (paksa) toast('Cuaca langsung hanya dalam Claude'); return; }
  try {
    const lim = await sample.limits?.().catch(() => ({})) || {};
    $('t-cuaca').textContent = 'Shah Alam · semak cuaca…';
    const v = await sample.json(`Apakah cuaca semasa di Shah Alam, Selangor, Malaysia sekarang (${new Date().toISOString()})? Balas JSON sahaja: {"hujan": true atau false (hujan sedang turun sekarang atau ribut), "ket": "keadaan dalam 1-2 perkataan Bahasa Melayu, contoh Cerah, Berawan, Hujan renyai, Ribut petir", "suhu": nombor darjah Celsius atau null}`, { webSearch: !!lim.webSearch, modelTier: 'quick' });
    if (v && typeof v.hujan === 'boolean') { S.hujanLive = v.hujan; S.ketLive = String(v.ket || '').slice(0, 18); S.suhu = typeof v.suhu === 'number' ? v.suhu : null; simpan.set('cuacaLive', { t: Date.now(), hujan: S.hujanLive, ket: S.ketLive, suhu: S.suhu }); }
  } catch (e) { if (paksa) toast('Cuaca tidak dapat disemak sekarang'); }
  kemasSuasana();
}
function kemasSuasana() { kiraSuasana(); if (MOD === 'luar') luarSuasana(); else dalamSuasana(); }

// ---------------------------------------------------------------- UI atas
$('c-bunyi').setAttribute('aria-pressed', Bunyi.on);
$('c-bunyi').onclick = () => { Bunyi.mula(); Bunyi.on = !Bunyi.on; simpan.set('bunyi', Bunyi.on); $('c-bunyi').setAttribute('aria-pressed', Bunyi.on); Bunyi.setHujan(S.hujan); if (Bunyi.on) Bunyi.pop(); toast(Bunyi.on ? 'Bunyi hidup' : 'Bunyi senyap'); };
const tt = $('tetapan');
$('c-tetapan').onclick = $('c-cuaca').onclick = $('c-masa').onclick = () => { tt.hidden = !tt.hidden; Bunyi.klik(); };
$('s-masa').value = S.masa; $('s-cuaca').value = S.cuaca; $('s-nama').value = NAMA;
$('s-masa').onchange = (e) => { S.masa = e.target.value; simpan.set('masa', S.masa); kemasSuasana(); };
$('s-cuaca').onchange = (e) => { S.cuaca = e.target.value; simpan.set('cuaca', S.cuaca); kemasSuasana(); };
$('s-nama').oninput = (e) => { NAMA = e.target.value.trim() || 'Akmal Tower'; simpan.set('nama', NAMA); $('nama').textContent = NAMA; document.title = 'Office ' + NAMA; };
$('s-semak').onclick = () => { Bunyi.klik(); semakCuaca(true); };
document.addEventListener('pointerdown', (e) => { if (!tt.hidden && !tt.contains(e.target) && !e.target.closest('.chips')) tt.hidden = true; });
$('nama').textContent = NAMA; document.title = 'Office ' + NAMA;
$('ka-masuk').onclick = () => ARAS_PILIH && masuk(ARAS_PILIH);
$('ka-jalan').onclick = async () => { const A = ARAS_PILIH; if (!A?.fail) return; await masuk(A); mulaJalan(A.id === 'G' ? 'pintu' : 'lif'); };
$('b-jalan').onclick = async () => { Bunyi.klik(); const A = ARAS_INFO[0]; await masuk(A); mulaJalan('pintu'); };
$('b-pasukan').onclick = () => { $('pasukan').classList.toggle('buka'); Bunyi.klik(); };

// klik pada bangunan (luar) → pilih aras ikut ketinggian
const ray = new THREE.Raycaster(), ptr = new THREE.Vector2(); let tekan = null;
renderer.domElement.addEventListener('pointerdown', (e) => { tekan = [e.clientX, e.clientY]; ctl.autoRotate = false; });
renderer.domElement.addEventListener('pointerup', (e) => {
  if (!tekan || Math.hypot(e.clientX - tekan[0], e.clientY - tekan[1]) > 6) return; tekan = null;
  ptr.set(e.clientX / innerWidth * 2 - 1, -e.clientY / innerHeight * 2 + 1); ray.setFromCamera(ptr, cam);
  if (MOD === 'luar' && luar.siap) {
    if (PECAH.on) { if (!PECAH.siap) return; const h = ray.intersectObjects(PECAH.item.map((x) => x.g), true)[0]; if (!h) return tutupPilih(); let o = h.object; while (o && !o.userData.pecahA) o = o.parent; if (!o) return; const A = o.userData.pecahA; return ARAS_PILIH === A ? masuk(A) : pilihPecah(A); }
    const h = ray.intersectObject(luar.bangunan, true)[0]; if (!h) return tutupPilih();
    pecahAras();
  } else if (MOD === 'dalam') {
    const objs = Object.values(dalam.orang).filter((a) => a.o.visible).map((a) => a.o); const h = ray.intersectObjects(objs, true)[0];
    if (h) { let o = h.object; while (o && !(o.name || '').startsWith('P_')) o = o.parent; if (o) bukaChat(o.name.slice(2)); }
  }
});

// ---------------------------------------------------------------- MOD JALAN SENDIRI (orang ketiga, kamera di belakang Sir)
const JALAN = { on: false, sir: null, rig: null, yaw: 0, pitch: 0.3, jarak: 4.2, dEff: 4.2, kekunci: {}, js: { x: 0, y: 0, m: 0, id: null }, grid: null, tukar: false, lif: null, penanda: null, t: 0, seret: null, dekatLif: false, kam: { yaw: 0, pitch: 0, zum: 0 }, ikut: true, seretT: 0, sentuh: new Map(), cubit: null };
const SEL = 0.25, JEJARI = 0.24;
// grid lantai: tanda sel yang ada lantai, dan sel yang ada halangan pada paras pinggang (dinding, meja, kerusi)
function binaGrid(D) {
  if (D.grid) return D.grid;
  const L = LALUAN[D.A.id]; const half = L.saiz / 2 + 8; const cx = L.pusat[0], cz = -L.pusat[1];
  const x0 = cx - half, z0 = cz - half, n = Math.ceil(half * 2 / SEL);
  const halang = new Uint8Array(n * n), lantai = new Uint8Array(n * n), tinggi = new Float32Array(n * n);
  const tris = [];
  D.root.updateMatrixWorld(true);
  D.root.traverse((o) => {
    if (!o.isMesh || !o.geometry?.attributes?.position) return;
    for (let q = o; q; q = q.parent) if (/^(P_|m_)/.test(q.name || '')) return;
    const p = o.geometry.attributes.position, ix = o.geometry.index, w = new Float32Array(p.count * 3), v = new THREE.Vector3();
    for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i).applyMatrix4(o.matrixWorld); w[i * 3] = v.x; w[i * 3 + 1] = v.y; w[i * 3 + 2] = v.z; }
    tris.push([w, ix ? ix.array : null, ix ? ix.count : p.count]);
  });
  // paras lantai utama: ketinggian yang paling banyak permukaan mendatar dekat y=0
  const hist = new Float32Array(80);
  for (const [w, ix, c] of tris) for (let t = 0; t < c; t += 3) {
    const a = (ix ? ix[t] : t) * 3, b = (ix ? ix[t + 1] : t + 1) * 3, d = (ix ? ix[t + 2] : t + 2) * 3;
    const ya = w[a + 1], yb = w[b + 1], yd = w[d + 1]; if (Math.abs(ya - yb) > 0.01 || Math.abs(ya - yd) > 0.01 || ya < -0.15 || ya > 0.3) continue;
    const ny = (w[b + 2] - w[a + 2]) * (w[d] - w[a]) - (w[b] - w[a]) * (w[d + 2] - w[a + 2]); if (ny <= 0) continue;   // hanya permukaan menghadap atas
    hist[Math.round((ya + 0.4) * 100)] += ny / 2;
  }
  let y0 = 0, best = -1; for (let i = 0; i < 80; i++) if (hist[i] > best) { best = hist[i]; y0 = i / 100 - 0.4; }
  const yL0 = y0 - 0.15, yL1 = y0 + 0.16, yH1 = y0 + 1.85, yT1 = y0 + 3.8;
  const tanda = (x, y, z) => {
    const i = Math.floor((x - x0) / SEL), j = Math.floor((z - z0) / SEL); if (i < 0 || j < 0 || i >= n || j >= n) return; const k = j * n + i;
    if (y >= yL0 && y < yL1) lantai[k] = 1; else if (y >= yL1 && y < yH1) halang[k] = 1;
    if (y >= yL1 && y < yT1 && y > tinggi[k]) tinggi[k] = y;
  };
  for (const [w, ix, c] of tris) for (let t = 0; t < c; t += 3) {
    const a = (ix ? ix[t] : t) * 3, b = (ix ? ix[t + 1] : t + 1) * 3, d = (ix ? ix[t + 2] : t + 2) * 3;
    const ymin = Math.min(w[a + 1], w[b + 1], w[d + 1]), ymax = Math.max(w[a + 1], w[b + 1], w[d + 1]); if (ymax < yL0 || ymin > yT1) continue;
    const e = Math.max(Math.hypot(w[b] - w[a], w[b + 1] - w[a + 1], w[b + 2] - w[a + 2]), Math.hypot(w[d] - w[a], w[d + 1] - w[a + 1], w[d + 2] - w[a + 2]), Math.hypot(w[d] - w[b], w[d + 1] - w[b + 1], w[d + 2] - w[b + 2]));
    const m = Math.min(400, Math.max(1, Math.ceil(e / (SEL * 0.5))));
    for (let u = 0; u <= m; u++) for (let s = 0; s <= m - u; s++) { const ku = u / m, ks = s / m, kr = 1 - ku - ks; tanda(w[a] * kr + w[b] * ku + w[d] * ks, w[a + 1] * kr + w[b + 1] * ku + w[d + 1] * ks, w[a + 2] * kr + w[b + 2] * ku + w[d + 2] * ks); }
  }
  // laluan pekerja sentiasa boleh dilalui (pintu yang tertutup dalam model)
  const korek = (p, q) => { const d = Math.hypot(q.x - p.x, q.z - p.z), st = Math.max(1, Math.ceil(d / (SEL * 0.5))); for (let s = 0; s <= st; s++) { const x = p.x + (q.x - p.x) * s / st, z = p.z + (q.z - p.z) * s / st; const i = Math.floor((x - x0) / SEL), j = Math.floor((z - z0) / SEL); for (let dj = -1; dj <= 1; dj++) for (let di = -1; di <= 1; di++) { const ii = i + di, jj = j + dj; if (ii < 0 || jj < 0 || ii >= n || jj >= n) continue; const k = jj * n + ii; halang[k] = 0; lantai[k] = 1; } } };
  if (L.graf) for (const [a, b] of L.graf.sisi) korek(B(...L.graf.nod[a]), B(...L.graf.nod[b]));
  for (const pts of Object.values(L.jalan || {})) for (let i = 0; i < pts.length - 1; i++) korek(pts[i], pts[i + 1]);
  const pn = L.meeting?.pintu || []; for (let i = 0; i < pn.length - 1; i++) korek(pn[i], pn[i + 1]);
  // laluan ke setiap kerusi meeting (sama dengan laluan pekerja), supaya Sir boleh masuk bilik meeting
  const M = L.meeting; if (M) {
    const tj = L.graf ? B(...L.graf.nod[L.graf.tuju]) : null; const p0 = pn.length ? pn[pn.length - 1] : tj;
    if (tj && pn.length) korek(tj, pn[0]);
    for (const k of [...(M.kerusi || []), ...Object.values(M.kerusiNama || {})]) { if (k[5] === 'tetap') continue; const w = [p0, ...wpt(k[4]), B(k[0], k[1])].filter(Boolean); for (let i = 0; i < w.length - 1; i++) korek(w[i], w[i + 1]); }
    const lf = (M.lifJalan || []).map((q) => B(...q)); for (let i = 0; i < lf.length - 1; i++) korek(lf[i], lf[i + 1]);
  }
  // bilik yang terputus (pintu tertutup atau perabot di pintu): sambung ke kawasan utama ikut laluan paling murah
  {
    const N = n * n, f1 = (i, j) => i >= 0 && j >= 0 && i < n && j < n && lantai[j * n + i] && !halang[j * n + i];
    const ok = new Uint8Array(N); for (let j = 1; j < n - 1; j++) for (let i = 1; i < n - 1; i++) ok[j * n + i] = f1(i, j) && f1(i + 1, j) && f1(i - 1, j) && f1(i, j + 1) && f1(i, j - 1) ? 1 : 0;
    const comp = new Int32Array(N).fill(-1), saiz = [];
    for (let s0 = 0; s0 < N; s0++) { if (!ok[s0] || comp[s0] >= 0) continue; const c = saiz.length; let m = 0; const q = [s0]; comp[s0] = c;
      while (q.length) { const u = q.pop(); m++; const i = u % n, j = (u / n) | 0; for (const v of [i > 0 ? u - 1 : -1, i < n - 1 ? u + 1 : -1, j > 0 ? u - n : -1, j < n - 1 ? u + n : -1]) if (v >= 0 && ok[v] && comp[v] < 0) { comp[v] = c; q.push(v); } }
      saiz.push(m); }
    const utama = saiz.indexOf(Math.max(...saiz));
    const kos = (k) => ok[k] ? 1 : (lantai[k] && !halang[k]) ? 2 : halang[k] ? (tinggi[k] < y0 + 1.2 ? 9 : 30) : 60;
    const dist = new Float32Array(N), dari = new Int32Array(N);
    for (let c = 0; c < saiz.length; c++) {
      if (c === utama || saiz[c] < 30) continue;
      dist.fill(Infinity); dari.fill(-1); const h = []; const tolak = (k, d) => { h.push([d, k]); let i = h.length - 1; while (i) { const p = (i - 1) >> 1; if (h[p][0] <= h[i][0]) break; [h[p], h[i]] = [h[i], h[p]]; i = p; } };
      const ambil = () => { const t = h[0], e = h.pop(); if (h.length) { h[0] = e; let i = 0; for (;;) { const a = 2 * i + 1, b = a + 1; let m = i; if (a < h.length && h[a][0] < h[m][0]) m = a; if (b < h.length && h[b][0] < h[m][0]) m = b; if (m === i) break; [h[m], h[i]] = [h[i], h[m]]; i = m; } } return t; };
      for (let k = 0; k < N; k++) if (comp[k] === c) { dist[k] = 0; tolak(k, 0); }
      let akhir = -1;
      while (h.length) { const [d, u] = ambil(); if (d > dist[u]) continue; if (comp[u] === utama) { akhir = u; break; } if (d > 400) break;
        const i = u % n, j = (u / n) | 0; for (const v of [i > 0 ? u - 1 : -1, i < n - 1 ? u + 1 : -1, j > 0 ? u - n : -1, j < n - 1 ? u + n : -1]) { if (v < 0) continue; const nd = d + kos(v); if (nd < dist[v]) { dist[v] = nd; dari[v] = u; tolak(v, nd); } } }
      for (let u = akhir; u >= 0 && comp[u] !== c; u = dari[u]) { const i = u % n, j = (u / n) | 0; for (let dj = -1; dj <= 1; dj++) for (let di = -1; di <= 1; di++) { const ii = i + di, jj = j + dj; if (ii < 0 || jj < 0 || ii >= n || jj >= n) continue; const k = jj * n + ii; halang[k] = 0; lantai[k] = 1; } }
    }
  }
  const G = { x0, z0, n, halang, lantai, tinggi, y0 };
  G.sel = (x, z) => { const i = Math.floor((x - x0) / SEL), j = Math.floor((z - z0) / SEL); return i < 0 || j < 0 || i >= n || j >= n ? -1 : j * n + i; };
  G.bebas1 = (x, z) => { const k = G.sel(x, z); return k >= 0 && lantai[k] && !halang[k]; };
  G.bebas = (x, z) => G.bebas1(x, z) && G.bebas1(x + JEJARI, z) && G.bebas1(x - JEJARI, z) && G.bebas1(x, z + JEJARI) && G.bebas1(x, z - JEJARI);
  G.dekat = (x, z) => { // sel bebas paling dekat (BFS)
    let k0 = G.sel(x, z); if (k0 < 0) return null; const seen = new Uint8Array(n * n), Q = [k0]; seen[k0] = 1;
    for (let h = 0; h < Q.length && h < 60000; h++) { const k = Q[h], i = k % n, j = (k - i) / n; const px = x0 + (i + 0.5) * SEL, pz = z0 + (j + 0.5) * SEL; if (G.bebas(px, pz)) return new THREE.Vector3(px, 0, pz);
      for (const [di, dj] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const ii = i + di, jj = j + dj; if (ii < 0 || jj < 0 || ii >= n || jj >= n) continue; const kk = jj * n + ii; if (!seen[kk]) { seen[kk] = 1; Q.push(kk); } } }
    return null;
  };
  // setiap bilik & lif mesti boleh dimasuki: sambung ke kawasan utama (laluan pekerja) jika terputus
  const ctr = (k) => [x0 + (k % n + 0.5) * SEL, z0 + (Math.floor(k / n) + 0.5) * SEL];
  const kawasan = () => { const u = new Uint8Array(n * n), Q = [];
    const benih = [...(L.graf ? Object.values(L.graf.nod).map((q) => B(...q)) : []), ...Object.values(L.jalan || {}).flat()];
    for (const p of benih) { const k = G.sel(p.x, p.z); if (k >= 0 && !u[k] && G.bebas(p.x, p.z)) { u[k] = 1; Q.push(k); } }
    for (let h = 0; h < Q.length; h++) { const k = Q[h], i = k % n, j = (k - i) / n; for (const [di, dj] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const ii = i + di, jj = j + dj; if (ii < 0 || jj < 0 || ii >= n || jj >= n) continue; const kk = jj * n + ii; if (u[kk]) continue; const [x, z] = ctr(kk); if (G.bebas(x, z)) { u[kk] = 1; Q.push(kk); } } }
    return { u, Q }; };
  let K = kawasan();
  if (K.Q.length) for (const l of D.lbl.filter((l) => l.kind === 'zone')) {
    const p = G.dekat(l.pos[0], l.pos[2]); if (!p) continue; const k = G.sel(p.x, p.z); if (K.u[k]) continue;
    let bk = -1, bd = 1e9; for (const q of K.Q) { const [x, z] = ctr(q); const dd = (x - p.x) ** 2 + (z - p.z) ** 2; if (dd < bd) { bd = dd; bk = q; } }
    if (bk < 0 || bd > 15 * 15) continue; const [x, z] = ctr(bk); korek(p, new THREE.Vector3(x, 0, z)); K = kawasan();
  }
  D.grid = G; return G;
}
function zonAras(D, re) { const z = D.lbl.find((l) => l.kind === 'zone' && re.test(l.text)); return z ? new THREE.Vector3(z.pos[0], 0, z.pos[2]) : null; }
function binaSir() {
  const h = new THREE.Group(); h.name = 'SIR';
  const C = { kulit: new THREE.Color(0xa86a45), rambut: new THREE.Color(0x0b0807), baju: new THREE.Color(0x1d2c47), seluar: new THREE.Color(0x141a26), tudung: false };
  const r = binaRig(null, h, '#1d2c47', { top: 1.76, C });
  const kemeja = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.2, 0.02), rmat(new THREE.Color(0xf2efe8))); kemeja.position.set(0, 0.5, -0.118); r.tor.add(kemeja);
  const tali = new THREE.Mesh(new THREE.BoxGeometry(0.045, 0.2, 0.012), new THREE.MeshStandardMaterial({ color: 0xd9a531, metalness: 0.5, roughness: 0.35 })); tali.position.set(0, 0.46, -0.13); r.tor.add(tali);
  const d = document.createElement('div'); d.className = 'np sir'; d.innerHTML = '<span class="nm">Sir Akmal</span><span class="rk">Board of Director</span>';
  const lab = new CSS2DObject(d); lab.center.set(0.5, 1); lab.position.set(0, 1.98, 0); h.add(lab);
  r.s = 0; JALAN.rig = r; return h;
}
function penandaLif(p) {
  const g = new THREE.Group(); g.position.copy(p); g.position.y = (JALAN.grid?.y0 || 0) + 0.03; g.userData.label = 1;
  const m = new THREE.MeshBasicMaterial({ color: 0xffc531, transparent: true, opacity: 0.6, depthWrite: false, side: THREE.DoubleSide });
  const c = new THREE.Mesh(new THREE.RingGeometry(0.7, 0.92, 48), m); c.rotation.x = -Math.PI / 2; g.add(c);
  const c2 = new THREE.Mesh(new THREE.RingGeometry(0.3, 0.38, 32), m); c2.rotation.x = -Math.PI / 2; g.add(c2);
  const d = document.createElement('div'); d.innerHTML = '<span class="zn lif-tag">Lif ▲▼</span>'; const L = new CSS2DObject(d); L.position.y = 2.3; g.add(L);
  g.userData.m = m; dalam.scene.add(g); return g;
}
// letak Sir di aras semasa; dari = 'pintu' (pintu masuk) atau 'lif'
function letakSir(dari) {
  const D = dalam.aras, G = binaGrid(D), L = LALUAN[D.A.id]; JALAN.grid = G;
  if (!JALAN.sir) JALAN.sir = binaSir();
  dalam.scene.add(JALAN.sir);
  const lif = zonAras(D, /^lif/i) || B(...L.pusat); JALAN.lif = lif;
  const tuju = new THREE.Vector3(L.pusat[0], 0, -L.pusat[1]);
  let asal = dari === 'pintu' ? (zonAras(D, /pintu masuk/i) || lif) : lif;
  // keluar dari lif ke arah tengah aras
  const ke = tuju.clone().sub(asal).setY(0); if (ke.lengthSq() > 0.01) ke.normalize();
  const cuba = asal.clone().addScaledVector(ke, dari === 'pintu' ? 0.5 : 2.0);
  const p = G.dekat(cuba.x, cuba.z) || G.dekat(asal.x, asal.z) || asal; p.y = G.y0;
  JALAN.sir.position.copy(p);
  const f = tuju.clone().sub(p).setY(0); const yaw = f.lengthSq() > 0.01 ? Math.atan2(-f.x, -f.z) : 0;
  JALAN.sir.rotation.y = yaw; JALAN.yaw = yaw; JALAN.pitch = 0.3; JALAN.dEff = JALAN.jarak;
  if (JALAN.penanda) JALAN.penanda.removeFromParent(); JALAN.penanda = penandaLif(lif);
  const ak = dalam.orang.Akmal; if (ak) ak.o.visible = false;   // Sir sendiri sedang berjalan
  JALAN.dekatLif = false; $('lif').hidden = true;
}
function mulaJalan(dari) {
  if (MOD !== 'dalam' || !dalam.aras || JALAN.on) return;
  terbang = null; JALAN.on = true; ctl.enabled = false; tutupChat();
  letakSir(dari || (dalam.aras.A.id === 'G' ? 'pintu' : 'lif'));
  $('alat').hidden = true; $('jalan-ui').hidden = false; $('pasukan').classList.remove('buka'); document.body.classList.add('mod-jalan');
  JALAN.ikut = simpan.get('kamIkut', true); $('jk-ikut').setAttribute('aria-pressed', String(JALAN.ikut)); JALAN.kam = { yaw: 0, pitch: 0, zum: 0 }; JALAN.sentuh.clear(); JALAN.cubit = null;
  $('j-petua').classList.remove('hilang'); clearTimeout(mulaJalan.k); mulaJalan.k = setTimeout(() => $('j-petua').classList.add('hilang'), 7000);
  Bunyi.whoosh(); toast(dalam.aras.A.id === 'G' ? 'Selamat datang ke Akmal Tower, Sir. Ikut tanda emas ke lif' : 'Sir di ' + dalam.aras.A.tajuk);
}
function hentiJalan(senyap) {
  if (!JALAN.on) return; JALAN.on = false; ctl.enabled = true; JALAN.kekunci = {}; JALAN.js.x = JALAN.js.y = JALAN.js.m = 0; jsTengah();
  const p = JALAN.sir ? JALAN.sir.position.clone() : null;
  JALAN.sir?.removeFromParent(); JALAN.penanda?.removeFromParent(); JALAN.penanda = null;
  const ak = dalam.orang.Akmal; if (ak) ak.o.visible = true;
  $('jalan-ui').hidden = true; $('lif').hidden = true; $('alat').hidden = MOD !== 'dalam'; document.body.classList.remove('mod-jalan');
  if (!senyap && p && dalam.aras) { const lal = LALUAN[dalam.aras.A.id]; ctl.target.copy(p); const [p1] = pandangDalam(p, lal.saiz * 0.7); terbangKe(p1, new THREE.Vector3(lal.pusat[0], 0, -lal.pusat[1]), 1.6); }
}
const vJ = new THREE.Vector3(), vJ2 = new THREE.Vector3();
function geraJalan(dt) {
  const S0 = JALAN.sir, r = JALAN.rig, G = JALAN.grid; if (!S0 || !G) return;
  JALAN.t += dt; const k = JALAN.kekunci;
  let ix = (k.d || k.arrowright ? 1 : 0) - (k.a || k.arrowleft ? 1 : 0) + JALAN.js.x, iy = (k.w || k.arrowup ? 1 : 0) - (k.s || k.arrowdown ? 1 : 0) + JALAN.js.y;
  if (CHAT.id || JALAN.tukar) ix = iy = 0;
  let m = Math.hypot(ix, iy); if (m > 1) { ix /= m; iy /= m; m = 1; }
  const lari = (k.shift || JALAN.js.m > 0.95) && m > 0.5; const laju = (lari ? 3.3 : 1.65) * m;
  const fx = -Math.sin(JALAN.yaw), fz = -Math.cos(JALAN.yaw), rx = Math.cos(JALAN.yaw), rz = -Math.sin(JALAN.yaw);
  const vx = (fx * iy + rx * ix) * laju, vz = (fz * iy + rz * ix) * laju;
  let gerak = false;
  if (m > 0.05) {
    const p = S0.position, nx = p.x + vx * dt, nz = p.z + vz * dt;
    if (G.bebas(nx, nz)) { p.x = nx; p.z = nz; gerak = true; }
    else {   // gelongsor: cuba arah serong sedikit supaya mudah masuk pintu dan celah
      for (const a of [0.35, -0.35, 0.7, -0.7, 1.05, -1.05]) { const c = Math.cos(a), sn = Math.sin(a), k = c * 0.9; const ux = (vx * c - vz * sn) * k * dt, uz = (vx * sn + vz * c) * k * dt; if (G.bebas(p.x + ux, p.z + uz)) { p.x += ux; p.z += uz; gerak = true; break; } }
      if (!gerak && G.bebas(nx, p.z)) { p.x = nx; gerak = true; }
      else if (!gerak && G.bebas(p.x, nz)) { p.z = nz; gerak = true; }
    }
    const want = Math.atan2(-vx, -vz); let dr = want - S0.rotation.y; dr = Math.atan2(Math.sin(dr), Math.cos(dr)); S0.rotation.y += dr * Math.min(1, dt * 10);
    if (gerak) r.fasa += dt * (lari ? 13 : 8.8) * m;
  }
  r.w += ((gerak ? (lari ? 1.25 : 1) * m : 0) - r.w) * Math.min(1, dt * 8); r.s = 0;
  poseRig(r, dt, JALAN.t, { pandang: 0 });
  // dekat lif?
  const dl = JALAN.lif ? Math.hypot(S0.position.x - JALAN.lif.x, S0.position.z - JALAN.lif.z) : 99;
  const dekat = dl < 2.6 && !JALAN.tukar; if (dekat !== JALAN.dekatLif) { JALAN.dekatLif = dekat; $('lif').hidden = !dekat; if (dekat) { binaPanelLif(); Bunyi.pop(); } }
  if (JALAN.penanda) { const s = 1 + Math.sin(JALAN.t * 3) * 0.06; JALAN.penanda.scale.set(s, 1, s); JALAN.penanda.userData.m.opacity = dekat ? 0.9 : 0.45 + Math.sin(JALAN.t * 3) * 0.15; }
  // butang kamera dan kamera ikut belakang Sir (gaya GTA) bila berjalan ke depan
  const kk = JALAN.kam; if (kk.yaw) JALAN.yaw += kk.yaw * 1.6 * dt; if (kk.pitch) JALAN.pitch = THREE.MathUtils.clamp(JALAN.pitch + kk.pitch * 0.9 * dt, -0.05, 1.15); if (kk.zum) JALAN.jarak = THREE.MathUtils.clamp(JALAN.jarak * (1 + kk.zum * 0.9 * dt), 1.6, 9);
  if (JALAN.ikut && gerak && iy > 0.3 && !JALAN.seret && !JALAN.cubit && !kk.yaw && performance.now() - JALAN.seretT > 1800) { let dr = S0.rotation.y - JALAN.yaw; dr = Math.atan2(Math.sin(dr), Math.cos(dr)); JALAN.yaw += dr * Math.min(1, dt * 1.4); }
  // kamera di belakang Sir, elak tembus dinding
  const tg = vJ.copy(S0.position); tg.y += 1.5;
  const hz = Math.cos(JALAN.pitch), hy = Math.sin(JALAN.pitch); const sx = Math.sin(JALAN.yaw) * hz, sz = Math.cos(JALAN.yaw) * hz;
  let dm = JALAN.jarak;
  for (let s = 0.4; s <= JALAN.jarak; s += SEL * 0.6) { const kk = G.sel(tg.x + sx * s, tg.z + sz * s); if (kk < 0) continue; if (G.halang[kk] && G.tinggi[kk] > tg.y + hy * s - 0.25) { dm = Math.max(0.9, s - 0.35); break; } }
  JALAN.dEff += (dm - JALAN.dEff) * Math.min(1, dt * (dm < JALAN.dEff ? 14 : 3));
  const d = JALAN.dEff; cam.position.set(tg.x + sx * d, tg.y + hy * d + 0.1, tg.z + sz * d);
  vJ2.copy(tg); vJ2.y -= 0.15; cam.lookAt(vJ2); ctl.target.copy(tg);
}
// menu tukar aras dalam bangunan (pandangan 3D biasa)
function togolMenuAras(paksa) {
  const m = $('menu-aras'); const buka = paksa ?? m.hidden; m.hidden = !buka; $('alat').querySelector('[data-k="__aras"]')?.classList.toggle('aktif', buka);
  if (!buka) return; tutupChat(); Bunyi.pop();
  const kini = dalam.aras?.A.id;
  $('ma-senarai').innerHTML = ARAS_INFO.map((A, i) => `<button data-id="${A.id}" class="${A.id === kini ? 'kini' : ''}" style="animation-delay:${i * 45}ms"><b>${A.kod}</b><span></span></button>`).join('');
  [...$('ma-senarai').children].forEach((b) => { const A = ARAS_INFO.find((x) => x.id === b.dataset.id); const sp = b.querySelector('span'); sp.textContent = namaAras(A); const sm = document.createElement('small'); sm.textContent = A.id === kini ? 'Sir di sini' : A.tajuk.split('·')[1]?.trim() || ''; sp.append(sm); b.onclick = () => { Bunyi.klik(); if (A.id === kini) return togolMenuAras(false); togolMenuAras(false); naikLif(A); }; });
}
addEventListener('pointerdown', (e) => { const m = $('menu-aras'); if (!m.hidden && !m.contains(e.target) && !e.target.closest?.('[data-k="__aras"]')) togolMenuAras(false); }, true);
function kameraDalam(A) {
  const lal = LALUAN[A.id]; const t = new THREE.Vector3(lal.pusat[0], 0, -lal.pusat[1]);
  const [p1] = pandangDalam(t, lal.saiz); cam.position.copy(p1.clone().add(new THREE.Vector3(0, 10, 6))); ctl.target.copy(t); ctl.minDistance = 6; ctl.maxDistance = 120; ctl.autoRotate = false; terbangKe(p1, t, 1.6);
}
// panel lif: butang setiap aras
function binaPanelLif() {
  const kini = dalam.aras.A.id;
  $('lif-skrin').textContent = ARAS_INFO.find((x) => x.id === kini).kod;
  $('lif-butang').innerHTML = ARAS_INFO.slice().reverse().map((A) => `<button data-id="${A.id}" class="${A.id === kini ? 'kini' : ''}" ${A.fail ? '' : 'disabled'}><b>${A.kod}</b><small></small></button>`).join('');
  [...$('lif-butang').children].forEach((b) => { const A = ARAS_INFO.find((x) => x.id === b.dataset.id); b.querySelector('small').textContent = A.tajuk.split('·')[1]?.trim() || A.tajuk; b.onclick = () => { Bunyi.klik(); naikLif(A); }; });
}
async function naikLif(A) {
  if (JALAN.tukar || !dalam.aras) return; const A0 = dalam.aras.A; if (A.id === A0.id) return toast('Sir dah berada di ' + A.tajuk);
  JALAN.tukar = true; $('lif').hidden = true; tutupChat();
  const t = $('lif-tirai'), i0 = ARAS_INFO.indexOf(A0), i1 = ARAS_INFO.indexOf(A), naik = i1 > i0;
  $('lt-arah').textContent = naik ? '▲' : '▼'; $('lt-nombor').textContent = A0.kod; $('lt-ket').textContent = 'Ke ' + A.tajuk;
  t.classList.add('on'); Bunyi.loceng(); await tidur(tenang ? 20 : 900);
  const muat = muatAras(A).catch((e) => { console.error(e); return null; });
  const step = naik ? 1 : -1;
  for (let i = i0 + step; naik ? i <= i1 : i >= i1; i += step) { await tidur(tenang ? 10 : 700); $('lt-nombor').textContent = ARAS_INFO[i].kod; Bunyi.klik(); }
  const D = await muat;
  if (!D) { t.classList.remove('on'); JALAN.tukar = false; return toast('Aras itu tidak dapat dimuatkan. Cuba lagi.'); }
  bina(D); $('alat').hidden = JALAN.on; $('sub').textContent = A.tajuk; location.hash = 'aras-' + A.kod.toLowerCase(); dalamSuasana();
  if (JALAN.on) letakSir('lif'); else kameraDalam(A); Bunyi.loceng(); await tidur(tenang ? 10 : 350);
  t.classList.remove('on'); JALAN.tukar = false; toast(A.tajuk);
  const Lx = LALUAN[A.id]; setTimeout(() => { const a = dalam.orang[Lx.sambut || Lx.meeting.ketua]; if (a) cakap(a, 'Selamat datang ke ' + A.tajuk.split('·')[0].trim() + ', Sir!', 4500); }, 900);
}
const tidur = (ms) => new Promise((r) => setTimeout(r, ms));
// kawalan: papan kekunci, tetikus/sentuhan seret, joystick
const taip = (e) => /input|textarea|select/i.test(e.target?.tagName || '') || e.target?.isContentEditable;
addEventListener('keydown', (e) => { if (!JALAN.on || taip(e)) return; const k = e.key.toLowerCase(); if (['w', 'a', 's', 'd', 'arrowup', 'arrowdown', 'arrowleft', 'arrowright', 'shift'].includes(k)) { JALAN.kekunci[k] = true; if (k.startsWith('arrow')) e.preventDefault(); } });
addEventListener('keyup', (e) => { JALAN.kekunci[e.key.toLowerCase()] = false; });
addEventListener('blur', () => { JALAN.kekunci = {}; });
// kamera mod jalan: seret satu jari untuk pusing, cubit dua jari untuk zum
const jarakCubit = () => { const [a, b] = [...JALAN.sentuh.values()]; return Math.hypot(a.x - b.x, a.y - b.y) || 1; };
renderer.domElement.addEventListener('pointerdown', (e) => { if (!JALAN.on) return; JALAN.sentuh.set(e.pointerId, { x: e.clientX, y: e.clientY }); JALAN.seretT = performance.now();
  if (JALAN.sentuh.size === 2) { JALAN.seret = null; JALAN.cubit = { d: jarakCubit(), j: JALAN.jarak }; } else if (JALAN.sentuh.size === 1) JALAN.seret = { id: e.pointerId, x: e.clientX, y: e.clientY }; });
addEventListener('pointermove', (e) => {
  if (!JALAN.on) return; const t = JALAN.sentuh.get(e.pointerId); if (t) { t.x = e.clientX; t.y = e.clientY; }
  if (JALAN.cubit && JALAN.sentuh.size === 2) { JALAN.jarak = THREE.MathUtils.clamp(JALAN.cubit.j * JALAN.cubit.d / jarakCubit(), 1.6, 9); JALAN.seretT = performance.now(); return; }
  const s = JALAN.seret; if (!s || s.id !== e.pointerId) return; const dx = e.clientX - s.x, dy = e.clientY - s.y; s.x = e.clientX; s.y = e.clientY; const kp = e.pointerType === 'mouse' ? 0.0055 : 0.0075; JALAN.yaw -= dx * kp; JALAN.pitch = THREE.MathUtils.clamp(JALAN.pitch + dy * kp * 0.8, -0.05, 1.15); JALAN.seretT = performance.now(); });
const lepasSentuh = (e) => { JALAN.sentuh.delete(e.pointerId); if (JALAN.sentuh.size < 2) JALAN.cubit = null; if (JALAN.seret?.id === e.pointerId) JALAN.seret = null; };
addEventListener('pointerup', lepasSentuh); addEventListener('pointercancel', lepasSentuh);
// butang kamera: tekan dan tahan untuk pusing, naik/turun atau zum
for (const b of document.querySelectorAll('#j-kam [data-kam]')) {
  const k = b.dataset.kam; const v = { kiri: ['yaw', 1], kanan: ['yaw', -1], naik: ['pitch', 1], turun: ['pitch', -1], dekat: ['zum', -1], jauh: ['zum', 1] }[k];
  const mula = (e) => { e.preventDefault(); e.stopPropagation(); try { b.setPointerCapture(e.pointerId); } catch {} JALAN.kam[v[0]] = v[1]; b.classList.add('on'); JALAN.seretT = performance.now(); Bunyi.klik(); };
  const henti = () => { JALAN.kam[v[0]] = 0; b.classList.remove('on'); JALAN.seretT = performance.now(); };
  b.addEventListener('pointerdown', mula); b.addEventListener('pointerup', henti); b.addEventListener('pointercancel', henti); b.addEventListener('lostpointercapture', henti); b.addEventListener('contextmenu', (e) => e.preventDefault());
}
$('jk-ikut').onclick = () => { JALAN.ikut = !JALAN.ikut; $('jk-ikut').setAttribute('aria-pressed', String(JALAN.ikut)); simpan.set('kamIkut', JALAN.ikut); Bunyi.klik(); toast(JALAN.ikut ? 'Kamera ikut belakang Sir bila berjalan' : 'Kamera kekal di tempat yang Sir pilih'); };
renderer.domElement.addEventListener('wheel', (e) => { if (!JALAN.on) return; e.preventDefault(); JALAN.jarak = THREE.MathUtils.clamp(JALAN.jarak * (e.deltaY > 0 ? 1.1 : 0.9), 1.6, 9); }, { passive: false });
function jsTengah() { const n = $('js')?.querySelector('i'); if (n) n.style.transform = ''; }
{
  const js = $('js'), knob = js.querySelector('i'), R = 46;
  const set = (e) => { const b = js.getBoundingClientRect(); let dx = e.clientX - (b.left + b.width / 2), dy = e.clientY - (b.top + b.height / 2); const d = Math.hypot(dx, dy); if (d > R) { dx *= R / d; dy *= R / d; } knob.style.transform = `translate(${dx}px,${dy}px)`; JALAN.js.x = dx / R; JALAN.js.y = -dy / R; JALAN.js.m = Math.min(1, d / R); };
  js.addEventListener('pointerdown', (e) => { e.preventDefault(); e.stopPropagation(); JALAN.js.id = e.pointerId; js.setPointerCapture(e.pointerId); js.classList.add('aktif'); set(e); });
  js.addEventListener('pointermove', (e) => { if (JALAN.js.id === e.pointerId) set(e); });
  const lepas = (e) => { if (JALAN.js.id !== e.pointerId) return; JALAN.js.id = null; JALAN.js.x = JALAN.js.y = JALAN.js.m = 0; js.classList.remove('aktif'); jsTengah(); };
  js.addEventListener('pointerup', lepas); js.addEventListener('pointercancel', lepas);
}
$('j-keluar').onclick = () => { Bunyi.klik(); keLuar(); };
$('j-atas').onclick = () => { Bunyi.klik(); hentiJalan(); };
$('j-meet').onclick = () => { Bunyi.klik(); MEET ? (MEET_DUDUK ? bukaMeetChat() : toast('Semua sedang ke bilik meeting')) : meeting(); };
$('j-pasukan').onclick = () => { $('pasukan').classList.toggle('buka'); Bunyi.klik(); };
$('lif-tutup').onclick = () => { $('lif').hidden = true; Bunyi.klik(); };

// ---------------------------------------------------------------- gelung
const jam = new THREE.Clock(); let tSuasana = 0;
renderer.setAnimationLoop(() => {
  const dt = Math.min(jam.getDelta(), 0.05), now = performance.now();
  if (terbang) { terbang.u += dt / terbang.masa; const k = lembut(Math.min(1, terbang.u)); cam.position.lerpVectors(terbang.p0, terbang.p1, k); ctl.target.lerpVectors(terbang.t0, terbang.t1, k); if (terbang.u >= 1) { const f = terbang.siap; terbang = null; f && f(); } }
  if (JALAN.on) geraJalan(dt); else ctl.update(); geraHujan(dt);
  if (now > tSuasana) { tSuasana = now + 30000; const m0 = S.malam; kiraSuasana(); if (m0 !== S.malam) kemasSuasana(); }
  if (MOD === 'luar') { if (luar.siap) { renderer.render(luar.scene, cam); lr.render(luar.scene, cam); } }
  else { geraOrang(dt, now); bualRawak(now); lambaiPerlu(now); renderer.render(dalam.scene, cam); lr.render(dalam.scene, cam); }
});

// ---------------------------------------------------------------- mula
(async () => {
  binaPil(); kiraSuasana();
  cam.position.set(-60, 70, 140); ctl.target.set(0, 8, 0);
  try { await muatLuar((p) => $('m-isi').style.width = (3 + p * 97) + '%'); }
  catch (e) { console.error(e); $('m-teks').textContent = 'Bangunan tidak dapat dimuatkan di peranti ini. Cuba muat semula.'; return; }
  luarSuasana(); $('muat').classList.add('hilang'); pandangLuar(3.2); ctl.autoRotate = !tenang;
  setTimeout(() => semakCuaca(false), 1200);
  const h = location.hash.match(/^#aras-(\w)/); if (h) { const A = ARAS_INFO.find((x) => x.kod.toLowerCase() === h[1]); if (A?.fail) { pilihAras(A); setTimeout(() => masuk(A), 900); } }
  self.__siap = 1;
})();
}
