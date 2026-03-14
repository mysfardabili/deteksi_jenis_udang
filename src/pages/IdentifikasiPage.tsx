import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { useIdentifikasi } from '../hooks/useIdentifikasi';
import type { FormInput } from '../types';

const formFields: {
  label: string;
  name: keyof FormInput;
  options: { value: string; label: string }[];
  emoji: string;
}[] = [
  {
    label: 'Habitat',
    name: 'habitat',
    emoji: '🌊',
    options: [
      { value: 'Air Tawar', label: 'Air Tawar' },
      { value: 'Air Laut', label: 'Air Laut' },
      { value: 'Payau', label: 'Payau (Campuran)' },
    ],
  },
  {
    label: 'Warna Tubuh',
    name: 'warna_tubuh',
    emoji: '🎨',
    options: [
      { value: 'Transparan', label: 'Transparan / Bening' },
      { value: 'Putih', label: 'Putih' },
      { value: 'Merah', label: 'Merah / Oranye' },
      { value: 'Coklat', label: 'Coklat' },
      { value: 'Hijau', label: 'Hijau' },
      { value: 'Biru', label: 'Biru' },
      { value: 'Abu-abu', label: 'Abu-abu / Hitam' },
    ],
  },
  {
    label: 'Ukuran Tubuh',
    name: 'ukuran_tubuh',
    emoji: '📏',
    options: [
      { value: 'Kecil', label: 'Kecil (< 5 cm)' },
      { value: 'Sedang', label: 'Sedang (5 – 15 cm)' },
      { value: 'Besar', label: 'Besar (> 15 cm)' },
    ],
  },
  {
    label: 'Bentuk Rostrum',
    name: 'bentuk_rostrum',
    emoji: '📌',
    options: [
      { value: 'Panjang melengkung', label: 'Panjang & Melengkung' },
      { value: 'Pendek lurus', label: 'Pendek & Lurus' },
      { value: 'Tidak ada', label: 'Tidak Ada / Sangat Kecil' },
    ],
  },
  {
    label: 'Pola Tubuh',
    name: 'pola_tubuh',
    emoji: '🖊️',
    options: [
      { value: 'Polos', label: 'Polos (Tidak bermotif)' },
      { value: 'Berbintik', label: 'Berbintik / Bertotol' },
      { value: 'Bergaris', label: 'Bergaris / Berpita' },
    ],
  },
  {
    label: 'Tekstur Cangkang',
    name: 'tekstur_cangkang',
    emoji: '🪨',
    options: [
      { value: 'Keras', label: 'Keras & Tebal' },
      { value: 'Lunak', label: 'Lunak & Tipis' },
    ],
  },
];

const defaultForm: FormInput = {
  habitat: '',
  warna_tubuh: '',
  ukuran_tubuh: '',
  bentuk_rostrum: '',
  pola_tubuh: '',
  tekstur_cangkang: '',
};

export default function IdentifikasiPage() {
  const [form, setForm] = useState<FormInput>(defaultForm);
  const { identifikasi, loading, error } = useIdentifikasi();
  const navigate = useNavigate();

  const isFormValid = Object.values(form).every((v) => v !== '');

  const handleChange = (name: keyof FormInput, value: string) => {
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isFormValid) return;
    const result = await identifikasi(form);
    if (result) {
      navigate('/hasil', { state: { hasil: result } });
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#f0f9ff] to-[#e0f2fe] py-10 px-4">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 bg-[#0077B6]/10 text-[#0077B6] rounded-full px-4 py-1.5 text-sm font-semibold mb-4">
            🔍 Form Identifikasi Spesies
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-gray-800 mb-2">
            Identifikasi Udang
          </h1>
          <p className="text-gray-500">
            Pilih ciri-ciri fisik udang yang Anda temukan. Isi semua field untuk hasil terbaik.
          </p>
        </div>

        {/* Progress indicator */}
        <div className="mb-6">
          <div className="flex justify-between text-xs text-gray-400 mb-1">
            <span>Progress pengisian</span>
            <span>{Object.values(form).filter(Boolean).length} / {Object.keys(form).length} field</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div
              className="h-2 bg-gradient-to-r from-[#0077B6] to-[#00B4D8] rounded-full transition-all duration-500"
              style={{
                width: `${(Object.values(form).filter(Boolean).length / Object.keys(form).length) * 100}%`,
              }}
            />
          </div>
        </div>

        {/* Form */}
        <Card className="p-6 md:p-8">
          <form onSubmit={handleSubmit} className="space-y-5">
            {formFields.map((field) => (
              <div key={field.name}>
                <label htmlFor={field.name} className="flex items-center gap-2 text-sm font-semibold text-gray-700 mb-2">
                  <span>{field.emoji}</span>
                  <span>{field.label}</span>
                  <span className="text-red-400">*</span>
                </label>
                <select
                  id={field.name}
                  value={form[field.name]}
                  onChange={(e) => handleChange(field.name, e.target.value)}
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 text-gray-700 bg-white focus:outline-none focus:ring-2 focus:ring-[#0077B6]/40 focus:border-[#0077B6] transition-all appearance-none cursor-pointer text-sm"
                >
                  <option value="">-- Pilih {field.label} --</option>
                  {field.options.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>
            ))}

            {/* Error Message */}
            {error && (
              <div className="bg-red-50 border border-red-200 rounded-xl p-4 flex items-start gap-3">
                <span className="text-red-500 text-xl">⚠️</span>
                <div>
                  <div className="font-semibold text-red-700 text-sm">Identifikasi Gagal</div>
                  <div className="text-red-600 text-sm mt-0.5">{error}</div>
                </div>
              </div>
            )}

            {/* Submit Button */}
            <div className="pt-2">
              <Button
                type="submit"
                size="lg"
                loading={loading}
                disabled={!isFormValid || loading}
                className="w-full"
              >
                {loading ? 'Sedang Menganalisis...' : '🔬 Deteksi Sekarang'}
              </Button>
              {!isFormValid && (
                <p className="text-center text-xs text-gray-400 mt-2">
                  Lengkapi semua field untuk mengaktifkan tombol deteksi
                </p>
              )}
            </div>
          </form>
        </Card>

        {/* Info box */}
        <div className="mt-4 bg-blue-50 border border-blue-100 rounded-xl p-4 flex items-start gap-3">
          <span className="text-2xl">💡</span>
          <div className="text-sm text-blue-700">
            <strong>Tips:</strong> Semakin akurat ciri-ciri yang Anda masukkan, semakin tinggi tingkat
            kepercayaan hasil identifikasi yang diberikan oleh sistem.
          </div>
        </div>
      </div>
    </div>
  );
}
