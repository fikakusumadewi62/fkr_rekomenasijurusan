"""
Modul Python: Analisis Relasi & Fungsi Pemetaan Jurusan Kuliah
Menjelaskan konsep pemodelan fungsi f: A -> B secara matematis di backend.
"""

class SistemPemetaanJurusan:
    def __init__(self):
        # Himpunan Kodomain B (Program Studi & Aturan Batas Bawah Skor)
        self.kodomain_jurusan = [
            {"nama": "Informatika", "fakultas": "FST", "min_skor": 715, "tags": ["coding", "logika"]},
            {"nama": "Kedokteran", "fakultas": "FKIK", "min_skor": 720, "tags": ["logika", "teliti"]},
            {"nama": "Manajemen", "fakultas": "FEB", "min_skor": 675, "tags": ["bisnis", "teliti"]},
            {"nama": "Ilmu Hukum", "fakultas": "FH", "min_skor": 660, "tags": ["debat"]},
            {"nama": "Sistem Informasi", "fakultas": "FST", "min_skor": 685, "tags": ["coding", "bisnis"]}
        ]

    def fungsi_pemetaan(self, domain_skor: int, domain_tags: list) -> list:
        """
        Fungsi matematika f(A) yang memetakan elemen Domain A (skor & kepribadian) 
        ke dalam subset Kodomain B yang valid.
        """
        hasil_mapping = []
        for prodi in self.kodomain_jurusan:
            # Syarat 1: Skor user mendekati atau melebihi batas minimum prodi
            syarat_skor = domain_skor >= (prodi["min_skor"] - 50)
            
            # Syarat 2: Irisan himpunan tag kepribadian (Intersection A_tags & B_tags)
            syarat_tag = True
            if domain_tags:
                syarat_tag = any(tag in prodi["tags"] for tag in domain_tags)

            if syarat_skor and syarat_tag:
                hasil_mapping.append(prodi)
                
        return hasil_mapping

# Contoh simulasi pengujian fungsi di Python
if __name__ == "__main__":
    sistem = SistemPemetaanJurusan()
    
    # Simulasi input Domain A siswa A
    skor_siswa = 700
    tags_siswa = ["coding", "logika"]
    
    print(f"--- SIMULASI PEMETAAN FUNGSI f(A) ---")
    print(f"Domain A -> Skor: {skor_siswa}, Karakteristik: {tags_siswa}")
    
    rekomendasi = sistem.fungsi_pemetaan(skor_siswa, tags_siswa)
    print(f"Hasil Kodomain B yang terpetakan:")
    for r in rekomendasi:
        print(f"- {r['nama']} ({r['fakultas']}) | Min Skor: {r['min_skor']}")