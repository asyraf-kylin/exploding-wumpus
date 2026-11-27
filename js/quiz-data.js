// Bank soal kuis ranjau: jawaban singkat & ramah pengunjung awam.
// `answer` = index jawaban benar di array `options`.
// Urutan opsi sudah diacak secara merata (0-3) dan tetap ikut teracak otomatis saat kuis tampil.
const QUIZ_BANK = [
    // --- SEPUTAR ITK & LOKASI ---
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
        options: ["Institut Teknik Kalimantan", "Institut Teknologi Kalimantan", "Institut Teknologi Kaltim", "Institut Terapan Kalimantan"],
        answer: 1
    },

    // --- WAWASAN IT POPULER & INTERNET ---
    {
        question: "Kawasan di Amerika Serikat yang menjadi pusat perusahaan teknologi dunia disebut...",
        options: ["Wall Street", "Hollywood", "Silicon Valley", "Area 51"],
        answer: 2
    },
    {
        question: "Maskot ikonik sistem operasi Linux berbentuk hewan apa?",
        options: ["Rubah", "Kucing", "Robot", "Penguin"],
        answer: 3
    },
    {
        question: "Layanan internet satelit milik Elon Musk (SpaceX) bernama...",
        options: ["Skynet", "Starlink", "Galileo", "Palapa"],
        answer: 1
    },
    {
        question: "Virus komputer yang mengunci data lalu meminta uang tebusan disebut...",
        options: ["Adware", "Spyware", "Freeware", "Ransomware"],
        answer: 3
    },
    {
        question: "Kode error '404' di browser berarti halaman...",
        options: ["Tidak ditemukan", "Sedang loading", "Terkena virus", "Berhasil dimuat"],
        answer: 0
    },
    {
        question: "Fitur tap pada HP untuk cek saldo atau bayar e-money menggunakan teknologi...",
        options: ["VPN", "BIOS", "NFC", "HDMI"],
        answer: 2
    },
    {
        question: "Sistem operasi smartphone yang memiliki logo robot hijau adalah...",
        options: ["iOS", "Android", "Windows", "Linux"],
        answer: 1
    },
    {
        question: "Tombol kombinasi di keyboard untuk menyalin (copy) teks adalah...",
        options: ["Ctrl + V", "Ctrl + X", "Ctrl + Z", "Ctrl + C"],
        answer: 3
    },

    // --- TEKNOLOGI MILITER POPULER ---
    {
        question: "Sistem pertahanan udara canggih milik Israel yang terkenal mencegat roket disebut...",
        options: ["Patriot", "Iron Dome", "S-400", "Aegis"],
        answer: 1
    },
    {
        question: "Teknologi GPS di HP awalnya diciptakan untuk keperluan...",
        options: ["Ojek online", "Game balapan", "Militer AS", "Siaran TV"],
        answer: 2
    },
    {
        question: "Pesawat tempur yang dirancang sulit terdeteksi radar disebut pesawat...",
        options: ["Supersonik", "Amfibi", "Otonom", "Siluman (Stealth)"],
        answer: 3
    },
    {
        question: "Pesawat tanpa awak yang dikendalikan dari jarak jauh disebut...",
        options: ["Drone", "Rover", "Sonar", "Satelit"],
        answer: 0
    },
    {
        question: "Alat pendeteksi kapal selam menggunakan gelombang suara di bawah air disebut...",
        options: ["Radar", "Lidar", "Sonar", "Infrared"],
        answer: 2
    },
    {
        question: "Kacamata khusus tentara untuk melihat di tempat gelap gulita disebut...",
        options: ["Virtual Reality", "Night Vision", "Augmented Reality", "3D Glasses"],
        answer: 1
    },

    // --- PENGETAHUAN DASAR KOMPUTER & CODING ---
    {
        question: "Apa kepanjangan dari IoT?",
        options: ["Internet of Tokens", "Internet of Transactions", "Internet of Telindung", "Internet of Things"],
        answer: 3
    },
    {
        question: "Angka yang digunakan dalam sistem biner komputer adalah...",
        options: ["1 dan 2", "0 dan 1", "0 sampai 9", "1 sampai 10"],
        answer: 1
    },
    {
        question: "Istilah untuk proses mencari dan memperbaiki error pada program adalah...",
        options: ["Compiling", "Rendering", "Debugging", "Browsing"],
        answer: 2
    },
    {
        question: "Manakah yang merupakan bahasa pemrograman?",
        options: ["HTTP", "HTML", "Wi-Fi", "Python"],
        answer: 3
    },
    {
        question: "Apa kepanjangan dari Wi-Fi?",
        options: ["Wireless Fidelity", "Wired Fiber", "Wide Frequency", "Wireless Finder"],
        answer: 0
    },
    {
        question: "Apa kepanjangan dari CPU?",
        options: ["Computer Personal Unit", "Central Processing Unit", "Central Program Unit", "Control Processing User"],
        answer: 1
    },
    {
        question: "Komponen komputer yang berfungsi sebagai memori sementara adalah...",
        options: ["Harddisk", "Monitor", "RAM", "Keyboard"],
        answer: 2
    },
    {
        question: "Apa kepanjangan dari AI?",
        options: ["Automatic Internet", "Advanced Input", "Active Interface", "Artificial Intelligence"],
        answer: 3
    },
    {
        question: "Bahasa dasar untuk membuat kerangka halaman web adalah...",
        options: ["SQL", "HTML", "Python", "C++"],
        answer: 1
    },
    {
        question: "Istilah untuk kesalahan atau cacat pada aplikasi/game disebut...",
        options: ["Fitur", "Server", "Bug", "Cloud"],
        answer: 2
    },
    {
        question: "Perangkat yang berfungsi memancarkan sinyal internet nirkabel di rumah disebut...",
        options: ["Processor", "Motherboard", "Scanner", "Router Wi-Fi"],
        answer: 3
    },
    {
        question: "Penyimpanan data online di internet (seperti Google Drive) disebut penyimpanan...",
        options: ["Cloud", "Floppy", "Flashdisk", "Harddisk"],
        answer: 0
    }
];
