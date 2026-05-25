
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        const targetElement = document.querySelector(targetId);
        
        if (targetElement) {
            targetElement.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

const tombolDaftar = document.querySelectorAll('button, a[href="#hubungi-kami"]');
tombolDaftar.forEach(tombol => {
    // Memastikan kita hanya memberi efek alert pada tombol submit final di paling bawah
    if (tombol.tagName === 'BUTTON') {
        tombol.addEventListener('click', function () {
            alert('Terima kasih! Data pendaftaran Anda berhasil disimulasikan. Kelompok XI RPL siap menuju tahap backend!');
        });
    }
});

console.log("Slicing UI & Pendekatan Mobile-First SMK Budi Bakti Berhasil Dimuat!");
// Logika untuk Klik Tombol Titik Tiga (Hamburger Menu)
const menuBtn = document.getElementById('menu-btn');
const dropdownMenu = document.getElementById('dropdown-menu');

// Pas tombol diklik, hapus/tambah class 'hidden' biar muncul atau sembunyi
menuBtn.addEventListener('click', (e) => {
    e.stopPropagation(); // Mencegah bentrok klik dengan dokumen
    dropdownMenu.classList.toggle('hidden');
});

// Kalau layar di-klik di tempat lain, menunya otomatis menutup sendiri
document.addEventListener('click', () => {
    if (!dropdownMenu.classList.contains('hidden')) {
        dropdownMenu.classList.add('hidden');
    }
});
// Ambil elemen HTML yang dibutuhkan
const menuBtn = document.getElementById('menu-btn');
const dropdownMenu = document.getElementById('dropdown-menu');
const menuLinks = document.querySelectorAll('.menu-link');

// 1. Fungsi Buka-Tutup Menu pas Ikon Hamburger diklik
menuBtn.addEventListener('click', (e) => {
    e.stopPropagation(); // Biar kliknya ga bentrok
    dropdownMenu.classList.toggle('hidden');
});

// 2. Fungsi Otomatis Tutup Menu setelah kita klik salah satu Section tujuan
menuLinks.forEach(link => {
    link.addEventListener('click', () => {
        dropdownMenu.classList.add('hidden');
    });
});

// 3. Fungsi Tambahan: Kalau klik di luar menu, menu otomatis menutup sendiri
document.addEventListener('click', (e) => {
    if (!dropdownMenu.contains(e.target) && e.target !== menuBtn) {
        dropdownMenu.classList.add('hidden');
    }
});