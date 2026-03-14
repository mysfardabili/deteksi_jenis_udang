import { Link } from 'react-router-dom';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';

const features = [
  {
    icon: '⚡',
    title: 'Cepat',
    desc: 'Hasil identifikasi dalam hitungan detik menggunakan algoritma sistem pakar berbasis aturan.',
    color: 'from-blue-400 to-blue-600',
  },
  {
    icon: '🎯',
    title: 'Akurat',
    desc: 'Dibangun dari basis pengetahuan para ahli biologi UAD dengan tingkat akurasi tinggi.',
    color: 'from-teal-400 to-teal-600',
  },
  {
    icon: '📱',
    title: 'Mudah Digunakan',
    desc: 'Antarmuka sederhana, cukup pilih ciri-ciri udang dan sistem akan bekerja otomatis.',
    color: 'from-sky-400 to-sky-600',
  },
];

const steps = [
  {
    step: '01',
    title: 'Input Ciri-Ciri',
    desc: 'Pilih ciri-ciri fisik udang yang kamu temukan: habitat, warna, ukuran, rostrum, pola, dan tekstur cangkang.',
    icon: '📝',
  },
  {
    step: '02',
    title: 'Proses Analisis',
    desc: 'Sistem pakar menganalisis input berdasarkan basis pengetahuan dan aturan inferensi yang telah diprogram.',
    icon: '🧠',
  },
  {
    step: '03',
    title: 'Lihat Hasil',
    desc: 'Sistem menampilkan spesies yang cocok beserta tingkat kepercayaan, deskripsi, dan informasi lengkap.',
    icon: '✅',
  },
];

export default function LandingPage() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#03045E] via-[#0077B6] to-[#00B4D8] text-white py-24 px-4">
        {/* Decorative bubbles */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="absolute w-80 h-80 bg-white/5 rounded-full -top-20 -left-20 blur-3xl" />
          <div className="absolute w-60 h-60 bg-white/5 rounded-full -bottom-10 right-10 blur-2xl" />
          <div className="absolute w-40 h-40 bg-[#00B4D8]/30 rounded-full top-1/2 left-1/2 blur-2xl" />
        </div>

        <div className="relative max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-1.5 mb-6 text-sm">
            <span>🦐</span>
            <span>Sistem Pakar Berbasis Kecerdasan Buatan</span>
          </div>

          <h1 className="text-4xl md:text-6xl font-extrabold mb-6 leading-tight tracking-tight">
            Sistem Pakar<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#90E0EF] to-[#CAF0F8]">
              Pendeteksi Jenis Udang
            </span>
          </h1>

          <p className="text-lg md:text-xl text-blue-100 max-w-2xl mx-auto mb-10 leading-relaxed">
            Identifikasi spesies udang air tawar & laut secara otomatis hanya dengan memasukkan
            ciri-ciri fisiknya. Dikembangkan oleh Program Studi Biologi Universitas Ahmad Dahlan.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/identifikasi">
              <Button size="lg" variant="secondary" className="w-full sm:w-auto shadow-xl shadow-[#00B4D8]/30">
                🔍 Mulai Identifikasi
              </Button>
            </Link>
            <Link to="/database">
              <Button size="lg" variant="outline" className="w-full sm:w-auto border-white text-white hover:bg-white hover:text-[#0077B6]">
                📚 Lihat Database Udang
              </Button>
            </Link>
          </div>

          {/* Stats */}
          <div className="mt-16 grid grid-cols-3 gap-6 max-w-lg mx-auto">
            {[
              { value: '20+', label: 'Spesies Udang' },
              { value: '95%', label: 'Tingkat Akurasi' },
              { value: '6', label: 'Parameter Input' },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-3xl font-extrabold text-white">{stat.value}</div>
                <div className="text-blue-200 text-xs mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 text-[#0077B6] font-semibold text-sm mb-3">
              <span className="w-8 h-0.5 bg-[#0077B6] rounded" />
              Keunggulan Sistem
              <span className="w-8 h-0.5 bg-[#0077B6] rounded" />
            </div>
            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-800">
              Mengapa Menggunakan Sistem Ini?
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {features.map((f) => (
              <Card key={f.title} hover className="p-6 text-center">
                <div className={`w-16 h-16 bg-gradient-to-br ${f.color} rounded-2xl flex items-center justify-center text-3xl mx-auto mb-4 shadow-lg`}>
                  {f.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">{f.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{f.desc}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* How to Use Section */}
      <section className="py-20 px-4 bg-gradient-to-br from-[#f0f9ff] to-[#e0f2fe]">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 text-[#0077B6] font-semibold text-sm mb-3">
              <span className="w-8 h-0.5 bg-[#0077B6] rounded" />
              Panduan Penggunaan
              <span className="w-8 h-0.5 bg-[#0077B6] rounded" />
            </div>
            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-800">
              Cara Penggunaan
            </h2>
            <p className="text-gray-500 mt-3">3 langkah mudah untuk mengidentifikasi spesies udang</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {steps.map((s, i) => (
              <div key={s.step} className="relative">
                {i < steps.length - 1 && (
                  <div className="hidden md:block absolute top-10 left-full w-full h-0.5 bg-gradient-to-r from-[#0077B6] to-transparent z-0 -translate-x-1/2" />
                )}
                <Card className="p-6 text-center relative z-10">
                  <div className="w-14 h-14 bg-[#0077B6] rounded-2xl flex items-center justify-center text-2xl mx-auto mb-4 shadow-lg shadow-[#0077B6]/30">
                    {s.icon}
                  </div>
                  <div className="text-xs font-bold text-[#00B4D8] tracking-widest mb-1">LANGKAH {s.step}</div>
                  <h3 className="text-lg font-bold text-gray-800 mb-2">{s.title}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed">{s.desc}</p>
                </Card>
              </div>
            ))}
          </div>

          <div className="text-center mt-10">
            <Link to="/identifikasi">
              <Button size="lg">
                🚀 Coba Sekarang — Gratis!
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
