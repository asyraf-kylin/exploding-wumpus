// Bank soal kuis ranjau: seputar ITK, Wawasan IT, Teknologi Populer, dan Militer.
// `answer` = index jawaban benar di array `options`.
// Urutan opsi diacak otomatis saat kuis ditampilkan, jadi aman ditulis berurutan.
// Menambah soal: cukup tambah satu objek baru di bawah, game otomatis ikut mengacaknya.
const QUIZ_BANK = [
    // --- SEPUTAR ITK (RINGAN) ---
    {
        question: "Kota Balikpapan berada di provinsi apa?",
        options: ["Kalimantan Selatan", "Kalimantan Timur", "Kalimantan Utara", "Kalimantan Tengah"],
        answer: 1
    },
    {
        question: "Kampus ITK terletak di kelurahan apa?",
        options: ["Sepinggan", "Gunung Samarinda", "Manggar Baru", "Karang Joang"],
        answer: 3
    },
    {
        question: "Kampus ITK berada di jalan Soekarno-Hatta sekitar kilometer berapa?",
        options: ["KM 5", "KM 10", "KM 15", "KM 25"],
        answer: 2
    },
    {
        question: "Apa kepanjangan dari ITK?",
        options: ["Institut Teknologi Kalimantan", "Institut Teknik Kalimantan", "Institut Teknologi Kaltim", "Institut Terapan Kalimantan"],
        answer: 0
    },

    // --- WAWASAN IT GLOBAL & SEJARAH POPULER ---
    {
        question: "Kawasan di California, Amerika Serikat yang terkenal sebagai pusat perusahaan teknologi raksasa dunia disebut...",
        options: ["Silicon Valley", "Wall Street", "Hollywood", "Area 51"],
        answer: 0
    },
    {
        question: "Maskot ikonik dari sistem operasi Linux berbentuk hewan apa?",
        options: ["Penguin", "Rubah", "Kucing", "Robot"],
        answer: 0
    },
    {
        question: "Teknologi internet satelit berkecepatan tinggi milik SpaceX yang banyak digunakan di daerah terpencil bernama...",
        options: ["Starlink", "Skynet", "Galileo", "Palapa"],
        answer: 0
    },
    {
        question: "Istilah 'Cloud Computing' dalam dunia IT merujuk pada layanan komputasi yang berjalan melalui...",
        options: ["Internet", "Kabel LAN lokal", "Floppy Disk", "Bluetooth"],
        answer: 0
    },
    {
        question: "Apa nama serangan siber yang mengunci atau mengenkripsi data korban lalu meminta uang tebusan?",
        options: ["Ransomware", "Adware", "Spyware", "Freeware"],
        answer: 0
    },
    {
        question: "Siapa tokoh yang dijuluki sebagai salah satu pelopor kecerdasan buatan (AI) dan pemecah kode mesin Enigma di Perang Dunia II?",
        options: ["Alan Turing", "Elon Musk", "Mark Zuckerberg", "Jeff Bezos"],
        answer: 0
    },
    {
        question: "Kode error '404' yang sering muncul saat membuka halaman web berarti...",
        options: ["Halaman tidak ditemukan", "Koneksi internet terputus", "Komputer terkena virus", "Sandi akun salah"],
        answer: 0
    },
    {
        question: "Teknologi pembayaran nirkabel jarak dekat pada smartphone (seperti untuk tap e-money) disebut...",
        options: ["NFC", "VPN", "BIOS", "HDMI"],
        answer: 0
    },

    // --- TEKNOLOGI MILITER POPULER & VIRAL ---
    {
        question: "Sistem pertahanan udara canggih milik Israel yang dirancang untuk mencegat roket dan artileri jarak pendek disebut...",
        options: ["Iron Dome", "Patriot", "S-400", "Aegis"],
        answer: 0
    },
    {
        question: "Teknologi navigasi satelit (GPS) yang kita pakai sehari-hari di HP awalnya dikembangkan untuk keperluan...",
        options: ["Militer Amerika Serikat", "Aplikasi ojek online", "Game balapan", "Siaran televisi"],
        answer: 0
    },
    {
        question: "Pesawat tempur atau pembom yang dirancang khusus agar sulit dideteksi oleh gelombang radar musuh disebut teknologi...",
        options: ["Stealth (Siluman)", "Supersonic", "Autopilot", "Amphibious"],
        answer: 0
    },
    {
        question: "Pesawat nirawak yang dikendalikan dari jarak jauh atau otomatis dalam operasi pengintaian dan militer modern dikenal sebagai...",
        options: ["Drone (UAV)", "Rover", "Sonar", "Satelit"],
        answer: 0
    },
    {
        question: "Sistem deteksi bawah air yang menggunakan gelombang suara untuk mendeteksi kapal selam atau ranjau laut disebut...",
        options: ["Sonar", "Radar", "Lidar", "Infrared"],
        answer: 0
    },
    {
        question: "Kacamata khusus yang memungkinkan tentara melihat dengan jelas dalam kondisi gelap gulita disebut...",
        options: ["Night Vision", "Virtual Reality", "Augmented Reality", "3D Glasses"],
        answer: 0
    },

    // --- PENGETAHUAN UMUM IT & PEMROGRAMAN ---
    {
        question: "Apa kepanjangan dari IoT?",
        options: ["Internet of Things", "Internet of Tokens", "Internet of Transactions", "Internet of Telindung"],
        answer: 0
    },
    {
        question: "Dalam sistem biner komputer, angka berapa saja yang digunakan?",
        options: ["0 dan 1", "1 dan 2", "0 sampai 9", "1 sampai 10"],
        answer: 0
    },
    {
        question: "Dalam pemrograman, apa yang dimaksud dengan debugging?",
        options: ["Mencari dan memperbaiki kesalahan pada program", "Menghapus semua variabel", "Mengubah kode menjadi gambar", "Mengganti perangkat keras komputer"],
        answer: 0
    },
    {
        question: "Manakah yang merupakan contoh bahasa pemrograman?",
        options: ["HTTP", "HTML", "Python", "Wi-Fi"],
        answer: 2
    },
    {
        question: "Apa kepanjangan dari SQL?",
        options: ["System Question Language", "Software Query Logic", "Structured Query Language", "Standard Queue Link"],
        answer: 2
    },
    {
        question: "Apa yang dimaksud dengan open-source software?",
        options: ["Perangkat lunak yang hanya bisa digunakan tanpa internet", "Perangkat lunak yang tidak boleh dimodifikasi", "Perangkat lunak yang kode sumbernya terbuka dan dapat dipelajari/dimodifikasi", "Perangkat lunak yang selalu berbayar"],
        answer: 2
    },
    {
        question: "Apa kepanjangan CPU?",
        options: ["Central Processing Unit", "Computer Personal Unit", "Central Program Unit", "Control Processing User"],
        answer: 0
    },
    {
        question: "Apa fungsi RAM?",
        options: ["Penyimpanan permanen", "Memori penyimpanan sementara saat program berjalan", "Pendingin CPU", "Antivirus"],
        answer: 1
    },
    {
        question: "Apa kepanjangan AI?",
        options: ["Automatic Internet", "Advanced Input", "Artificial Intelligence", "Active Interface"],
        answer: 2
    },
    {
        question: "Bahasa markup standar untuk membuat struktur halaman web adalah...",
        options: ["HTML", "SQL", "Python", "C++"],
        answer: 0
    },
    {
        question: "Apa fungsi Git?",
        options: ["Mengedit foto", "Mengelola versi kode (version control)", "Memutar video", "Menghapus virus"],
        answer: 1
    },
    {
        question: "Apa fungsi CSS dalam pengembangan web?",
        options: ["Mengelola database", "Membuat server", "Mengatur tampilan dan gaya halaman web", "Menghapus kode"],
        answer: 2
    }
];
