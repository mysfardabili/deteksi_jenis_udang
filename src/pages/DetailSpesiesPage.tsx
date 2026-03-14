import { useParams, useNavigate } from 'react-router-dom';
import { useUdangDetail } from '../hooks/useUdangDetail';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { Card } from '../components/ui/Card';
import { SkeletonDetail } from '../components/ui/Skeleton';

const PLACEHOLDER_IMG = 'https://placehold.co/800x400/0077B6/white?text=Udang';

function getHabitatVariant(habitat: string): 'blue' | 'green' | 'teal' {
  if (habitat === 'Air Laut') return 'blue';
  if (habitat === 'Air Tawar') return 'green';
  return 'teal';
}

export default function DetailSpesiesPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { udang, loading, error } = useUdangDetail(id);

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#f0f9ff] to-[#e0f2fe] py-10 px-4">
      <div className="max-w-3xl mx-auto">
        {/* Back button */}
        <Button
          variant="ghost"
          size="sm"
          onClick={() => navigate(-1)}
          className="mb-6 text-gray-600"
        >
          ← Kembali ke Database
        </Button>

        {/* Loading */}
        {loading && <SkeletonDetail />}

        {/* Error */}
        {error && !loading && (
          <Card className="p-10 text-center">
            <div className="text-5xl mb-4">⚠️</div>
            <h2 className="text-xl font-bold text-red-700 mb-2">Gagal Memuat Data</h2>
            <p className="text-gray-500 text-sm mb-6">{error}</p>
            <Button onClick={() => navigate('/database')}>
              ← Kembali ke Database
            </Button>
          </Card>
        )}

        {/* Content */}
        {udang && !loading && (
          <>
            {/* Hero Image */}
            <Card className="overflow-hidden mb-6">
              <div className="relative">
                <img
                  src={udang.foto || PLACEHOLDER_IMG}
                  alt={udang.nama_latin}
                  className="w-full h-72 object-cover"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = PLACEHOLDER_IMG;
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute bottom-0 left-0 p-6">
                  <div className="flex items-end gap-3">
                    <div>
                      <h1 className="text-2xl md:text-3xl font-extrabold text-white italic mb-1">
                        {udang.nama_latin}
                      </h1>
                      <p className="text-blue-200 font-semibold text-lg">
                        {udang.nama_lokal || udang.nama_indonesia}
                      </p>
                    </div>
                    <Badge variant={getHabitatVariant(udang.habitat)} className="ml-auto mb-1">
                      🌊 {udang.habitat}
                    </Badge>
                  </div>
                </div>
              </div>
            </Card>

            {/* Info Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
              {[
                { icon: '🌊', label: 'Habitat', value: udang.habitat },
                { icon: '🗺️', label: 'Persebaran', value: udang.persebaran },
                { icon: '💰', label: 'Nilai Ekonomis', value: udang.nilai_ekonomis || 'Tidak tersedia' },
              ].map((info) => (
                <Card key={info.label} className="p-4 text-center">
                  <div className="text-2xl mb-1">{info.icon}</div>
                  <div className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-1">{info.label}</div>
                  <div className="text-gray-800 font-semibold text-sm">{info.value}</div>
                </Card>
              ))}
            </div>

            {/* Description */}
            <Card className="p-6 mb-4">
              <h2 className="text-lg font-bold text-gray-800 mb-3 flex items-center gap-2">
                📄 Deskripsi Spesies
              </h2>
              <p className="text-gray-600 leading-relaxed">{udang.deskripsi}</p>
            </Card>

            {/* Physical characteristics */}
            {udang.ciri_fisik && (
              <Card className="p-6 mb-4">
                <h2 className="text-lg font-bold text-gray-800 mb-3 flex items-center gap-2">
                  🔬 Ciri Fisik
                </h2>
                <p className="text-gray-600 leading-relaxed">{udang.ciri_fisik}</p>
              </Card>
            )}

            {/* Taxonomy-like detail table */}
            <Card className="p-6 mb-6">
              <h2 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
                📋 Karakteristik Identifikasi
              </h2>
              <div className="divide-y divide-gray-100">
                {[
                  { label: 'Nama Latin', value: udang.nama_latin },
                  { label: 'Nama Lokal', value: udang.nama_lokal || udang.nama_indonesia || '-' },
                  { label: 'Habitat', value: udang.habitat },
                  { label: 'Warna Tubuh', value: udang.warna || '-' },
                  { label: 'Ukuran Tubuh', value: udang.ukuran || '-' },
                  { label: 'Rostrum', value: udang.rostrum || '-' },
                  { label: 'Pola Tubuh', value: udang.pola || '-' },
                  { label: 'Tekstur Cangkang', value: udang.tekstur_cangkang || '-' },
                  { label: 'Persebaran Geografis', value: udang.persebaran },
                  { label: 'Nilai Ekonomis', value: udang.nilai_ekonomis || '-' },
                ].map((row) => (
                  <div key={row.label} className="flex py-3 gap-4">
                    <dt className="w-44 flex-shrink-0 text-sm text-gray-400 font-medium">{row.label}</dt>
                    <dd className="text-sm text-gray-800 font-semibold">{row.value}</dd>
                  </div>
                ))}
              </div>
            </Card>

            {/* Actions */}
            <div className="flex flex-col sm:flex-row gap-3">
              <Button onClick={() => navigate('/database')} variant="outline" size="lg" className="flex-1">
                ← Database Udang
              </Button>
              <Button onClick={() => navigate('/identifikasi')} size="lg" className="flex-1">
                🔍 Identifikasi Sekarang
              </Button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
