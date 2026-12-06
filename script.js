// Database Kodomain B: Himpunan Program Studi & Aturan Relasinya
const databaseJurusan = [
    {
        nama: "Ilmu Hukum",
        fakultas: "Fakultas Hukum (FH)",
        kampus: "UI, UGM, UNAIR, UNPAD",
        minSkor: 660,
        tags: ["debat"]
    },
    {
        nama: "Ilmu Pemerintahan",
        fakultas: "Fakultas Hukum (FH)",
        kampus: "UNDIP, UGM, UNPAD, IPDN",
        minSkor: 625,
        tags: ["bisnis", "debat"]
    },
    {
        nama: "Manajemen",
        fakultas: "Fakultas Ekonomi dan Bisnis (FEB)",
        kampus: "UI, UGM, SBM ITB, UNAIR",
        minSkor: 675,
        tags: ["bisnis", "teliti"]
    },
    {
        nama: "Akuntansi",
        fakultas: "Fakultas Ekonomi dan Bisnis (FEB)",
        kampus: "UI, UGM, UNAIR, UB, UNPAD",
        minSkor: 670,
        tags: ["teliti", "logika"]
    },
    {
        nama: "Bisnis Digital",
        fakultas: "Fakultas Ekonomi dan Bisnis (FEB)",
        kampus: "UNPAD, Telkom Univ, BINUS",
        minSkor: 650,
        tags: ["coding", "bisnis"]
    },
    {
        nama: "Kedokteran",
        fakultas: "Fakultas Kedokteran dan Ilmu Kesehatan (FKIK)",
        kampus: "UI, UGM, UNAIR, UNPAD",
        minSkor: 720,
        tags: ["logika", "teliti"]
    },
    {
        nama: "Ilmu Keperawatan",
        fakultas: "Fakultas Kedokteran dan Ilmu Kesehatan (FKIK)",
        kampus: "UI, UNAIR, UNPAD, UB",
        minSkor: 625,
        tags: ["curhat", "sabar"]
    },
    {
        nama: "Psikologi",
        fakultas: "Fakultas Kedokteran dan Ilmu Kesehatan (FKIK)",
        kampus: "UI, UGM, UNPAD, UNAIR",
        minSkor: 670,
        tags: ["curhat", "sabar"]
    },
    {
        nama: "Bimbingan Konseling",
        fakultas: "Fakultas Keguruan dan Ilmu Pendidikan (FKIP)",
        kampus: "UM, UPI, UNY, UNNES",
        minSkor: 585,
        tags: ["curhat", "sabar"]
    },
    {
        nama: "Pendidikan Matematika",
        fakultas: "Fakultas Keguruan dan Ilmu Pendidikan (FKIP)",
        kampus: "UPI, UNY, UM",
        minSkor: 595,
        tags: ["logika", "sabar"]
    },
    {
        nama: "Agribisnis",
        fakultas: "Fakultas Pertanian & Peternakan",
        kampus: "IPB, UGM, UB, UNPAD",
        minSkor: 615,
        tags: ["bisnis", "alam"]
    },
    {
        nama: "Kehutanan",
        fakultas: "Fakultas Pertanian & Peternakan",
        kampus: "IPB, UGM, UNMUL, UNHAS",
        minSkor: 595,
        tags: ["alam"]
    },
    {
        nama: "Sistem Informasi",
        fakultas: "Fakultas Sains dan Teknologi (FST)",
        kampus: "ITS, UI, BINUS, Telkom",
        minSkor: 685,
        tags: ["coding", "bisnis", "logika"]
    },
    {
        nama: "Informatika",
        fakultas: "Fakultas Sains dan Teknologi (FST)",
        kampus: "ITB, ITS, UI, BINUS",
        minSkor: 715,
        tags: ["coding", "logika"]
    },
    {
        nama: "Teknik Sipil",
        fakultas: "Fakultas Sains dan Teknologi (FST)",
        kampus: "ITB, ITS, UGM, UI",
        minSkor: 675,
        tags: ["logika", "alam"]
    }
];

// Navigasi Antar Halaman
function switchPage(pageId) {
    document.querySelectorAll('.page-content').forEach(el => el.classList.add('hidden'));
    document.getElementById(`page-${pageId}`).classList.remove('hidden');

    document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
    if(pageId === 'tujuan') {
        document.querySelectorAll('.tab-btn')[0].classList.add('active');
    } else {
        document.querySelectorAll('.tab-btn')[1].classList.add('active');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Sinkronisasi Slider dan Input Angka SNBT
const skorInput = document.getElementById('skorSnbt');
const skorRange = document.getElementById('skorRange');

skorInput.addEventListener('input', () => { skorRange.value = skorInput.value; });
skorRange.addEventListener('input', () => { skorInput.value = skorRange.value; });

// Interaksi Pemilihan Tag Kepribadian
const tagButtons = document.querySelectorAll('.tag-btn');
let selectedTags = [];

tagButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        btn.classList.toggle('active');
        const tag = btn.getAttribute('data-tag');
        if(selectedTags.includes(tag)) {
            selectedTags = selectedTags.filter(t => t !== tag);
        } else {
            selectedTags.push(tag);
        }
    });
});

// Penerapan Fungsi Pemetaan f(A) -> B
document.getElementById('btnCari').addEventListener('click', () => {
    const skorUser = parseInt(skorInput.value) || 600;
    const fakultasFilter = document.getElementById('filterFakultas').value;

    // Filter relasi berdasarkan Domain (skor, fakultas, dan kecocokan tag fungsi)
    const hasilMapping = databaseJurusan.filter(jurusan => {
        // Filter fakultas
        const matchFakultas = (fakultasFilter === 'Semua' || jurusan.fakultas === fakultasFilter);
        
        // Relasi skor: Batas toleransi nilai prodi tidak boleh jauh di atas skor user
        const matchSkor = skorUser >= (jurusan.minSkor - 75);

        // Relasi kecocokan tag kepribadian (irisan himpunan minimal 1 tag atau user tidak memilih tag)
        let matchTag = true;
        if(selectedTags.length > 0) {
            matchTag = jurusan.tags.some(t => selectedTags.includes(t));
        }

        return matchFakultas && matchSkor && matchTag;
    });

    tampilkanHasil(hasilMapping, skorUser);
});

function tampilkanHasil(data, skorUser) {
    const hasilSection = document.getElementById('hasilSection');
    const daftarHasil = document.getElementById('daftarHasil');
    const ringkasanSkor = document.getElementById('ringkasanSkor');

    hasilSection.classList.remove('hidden');
    daftarHasil.innerHTML = '';

    ringkasanSkor.innerHTML = `Berdasarkan fungsi domain <strong>Skor UTBK: ${skorUser}</strong> dan tag terpilih, ditemukan <strong>${data.length}</strong> elemen kodomain program studi yang terpetakan.`;

    if(data.length === 0) {
        daftarHasil.innerHTML = `<div class="card" style="grid-column: 1/-1; text-align: center;"><p>Tidak ada jurusan yang pas dengan kombinasi domain tersebut. Coba naikkan skor target atau pilih tag kepribadian lain!</p></div>`;
        return;
    }

    data.forEach(item => {
        // Menghitung status peluang berdasarkan selisih skor
        let selisih = skorUser - item.minSkor;
        let badgeClass = 'badge-aman';
        let badgeText = 'Peluang Lolos Tinggi';
        if(selisih < 0) {
            badgeClass = 'badge-ketat';
            badgeText = 'Kompetitif / Perlu Perjuangan';
        } else if(selisih < 25) {
            badgeClass = 'badge-sedang';
            badgeText = 'Peluang Moderat / Sedang';
        }

        const card = document.createElement('div');
        card.className = 'result-card';
        card.innerHTML = `
            <div>
                <div class="result-top">
                    <span class="fakultas-label">${item.fakultas}</span>
                    <span class="match-score">Target Min: ${item.minSkor}</span>
                </div>
                <h3>${item.nama}</h3>
                <div class="meta-info"><strong>Rekomendasi PTN:</strong> ${item.kampus}</div>
            </div>
            <div>
                <span class="badge ${badgeClass}">${badgeText}</span>
            </div>
        `;
        daftarHasil.appendChild(card);
    });

    hasilSection.scrollIntoView({ behavior: 'smooth' });
}