import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useUdangList } from '../hooks/useUdangList';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { SkeletonCard } from '../components/ui/Skeleton';
import type { Udang } from '../types';
import { Modal } from '../components/ui/Modal';
import { Button } from '../components/ui/Button';


const PLACEHOLDER_IMG = 'https://placehold.co/400x300/0077B6/white?text=Udang';

function getHabitatVariant(habitat: string): 'blue' | 'green' | 'teal' {
  if (habitat === 'Air Laut') return 'blue';
  if (habitat === 'Air Tawar') return 'green';
  return 'teal';
}

type HabitatFilter = 'Semua' | 'Air Tawar' | 'Air Laut' | 'Payau';

export default function DatabasePage() {
  const { udangList, loading, error } = useUdangList();
  const [search, setSearch] = useState('');
  const [habitatFilter, setHabitatFilter] = useState<HabitatFilter>('Semua');
  const [selectedUdang, setSelectedUdang] = useState<Udang | null>(null);
  const navigate = useNavigate();

  const filters: HabitatFilter[] = ['Semua', 'Air Tawar', 'Air Laut', 'Payau'];

  const filtered = udangList.filter((u) => {
    const matchSearch =
      u.nama_latin.toLowerCase().includes(search.toLowerCase()) ||
      u.nama_lokal.toLowerCase().includes(search.toLowerCase()) ||
      (u.nama_indonesia || '').toLowerCase().includes(search.toLowerCase());
    const matchHabitat = habitatFilter === 'Semua' || u.habitat === habitatFilter;
    return matchSearch && matchHabitat;
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#f0f9ff] to-[#e0f2fe] py-10 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 bg-[#0077B6]/10 text-[#0077B6] rounded-full px-4 py-1.5 text-sm font-semibold mb-4">
            📚 Ensiklopedia Udang
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-gray-800 mb-2">
            Database Spesies Udang
          </h1>
          <p className="text-gray-500 max-w-xl mx-auto">
            Jelajahi semua spesies udang yang tersedia dalam basis pengetahuan sistem pakar UAD Biologi.
          </p>
        </div>

        {/* Search & Filter */}
        <div className="bg-white rounded-2xl shadow-md border border-blue-50 p-5 mb-6">
          <div className="flex flex-col sm:flex-row gap-4">
            {/* Search */}
            <div className="flex-1 relative">
              <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              <input
                type="text"
                placeholder="Cari nama udang..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-9 pr-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#0077B6]/40 focus:border-[#0077B6] transition-all"
              />
            </div>

            {/* Habitat Filter */}
            <div className="flex gap-2 flex-wrap">
              {filters.map((f) => (
                <button
                  key={f}
                  onClick={() => setHabitatFilter(f)}
                  className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all duration-200 ${
                    habitatFilter === f
                      ? 'bg-[#0077B6] text-white shadow-md'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>
          </div>

          {!loading && (
            <div className="mt-3 text-xs text-gray-400">
              Menampilkan {filtered.length} dari {udangList.length} spesies
            </div>
          )}
        </div>

        {/* Error State */}
        {error && (
          <div className="bg-red-50 border border-red-200 rounded-2xl p-6 text-center mb-6">
            <div className="text-4xl mb-2">⚠️</div>
            <div className="font-semibold text-red-700 mb-1">Gagal Memuat Data</div>
            <div className="text-red-600 text-sm">{error}</div>
          </div>
        )}

        {/* Loading Skeletons */}
        {loading && (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
            {[...Array(8)].map((_, i) => <SkeletonCard key={i} />)}
          </div>
        )}

        {/* Empty State */}
        {!loading && !error && filtered.length === 0 && (
          <div className="text-center py-16">
            <div className="text-6xl mb-4">🦐</div>
            <div className="text-xl font-bold text-gray-600 mb-2">Tidak ada spesies ditemukan</div>
            <div className="text-gray-400 text-sm">Coba ubah kata kunci pencarian atau filter habitat</div>
          </div>
        )}

        {/* Grid */}
        {!loading && filtered.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
            {filtered.map((udang) => (
              <Card
                key={udang.id}
                hover
                onClick={() => setSelectedUdang(udang)}
                className="overflow-hidden"
              >
                <div className="relative">
                  <img
                    src={udang.foto || PLACEHOLDER_IMG}
                    alt={udang.nama_latin}
                    className="w-full h-44 object-cover"
                    onError={(e) => { (e.target as HTMLImageElement).src = PLACEHOLDER_IMG; }}
                  />
                  <div className="absolute top-2 right-2">
                    <Badge variant={getHabitatVariant(udang.habitat)}>
                      {udang.habitat}
                    </Badge>
                  </div>
                </div>
                <div className="p-4">
                  <h3 className="font-bold text-gray-800 italic text-sm leading-tight mb-0.5">{udang.nama_latin}</h3>
                  <p className="text-[#0077B6] font-semibold text-xs">{udang.nama_lokal || udang.nama_indonesia}</p>
                  <p className="text-gray-500 text-xs mt-2 line-clamp-2">{udang.deskripsi}</p>
                  <button
                    onClick={(e) => { e.stopPropagation(); navigate(`/database/${udang.id}`); }}
                    className="mt-3 text-xs text-[#0077B6] font-semibold hover:underline"
                  >
                    Lihat Detail →
                  </button>
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>

      {/* Modal Preview */}
      {selectedUdang && (
        <Modal
          isOpen={!!selectedUdang}
          onClose={() => setSelectedUdang(null)}
          title={selectedUdang.nama_latin}
          size="md"
        >
          <div className="space-y-4">
            <img
              src={selectedUdang.foto || PLACEHOLDER_IMG}
              alt={selectedUdang.nama_latin}
              className="w-full h-52 object-cover rounded-xl"
              onError={(e) => { (e.target as HTMLImageElement).src = PLACEHOLDER_IMG; }}
            />
            <div className="flex items-center gap-2 flex-wrap">
              <Badge variant={getHabitatVariant(selectedUdang.habitat)}>{selectedUdang.habitat}</Badge>
              <span className="text-[#0077B6] font-semibold">{selectedUdang.nama_lokal || selectedUdang.nama_indonesia}</span>
            </div>
            <p className="text-gray-600 text-sm leading-relaxed">{selectedUdang.deskripsi}</p>
            <div className="grid grid-cols-2 gap-3">
              {[
                { label: 'Persebaran', value: selectedUdang.persebaran, icon: '🗺️' },
                { label: 'Nilai Ekonomis', value: selectedUdang.nilai_ekonomis || '-', icon: '💰' },
              ].map((info) => (
                <div key={info.label} className="bg-gray-50 rounded-xl p-3">
                  <div className="text-sm mb-0.5">{info.icon}</div>
                  <div className="text-xs text-gray-400 font-semibold">{info.label}</div>
                  <div className="text-sm text-gray-700 font-medium">{info.value}</div>
                </div>
              ))}
            </div>
            <Button
              className="w-full"
              onClick={() => { setSelectedUdang(null); navigate(`/database/${selectedUdang.id}`); }}
            >
              📖 Lihat Halaman Detail
            </Button>
          </div>
        </Modal>
      )}
    </div>
  );
}
