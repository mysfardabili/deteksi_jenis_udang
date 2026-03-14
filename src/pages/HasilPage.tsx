import { useLocation, useNavigate, Link } from 'react-router-dom';
import type { HasilIdentifikasi } from '../types';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { ProgressBar } from '../components/ui/ProgressBar';

const PLACEHOLDER_IMG = 'https://placehold.co/400x300/0077B6/white?text=Udang';

function getHabitatVariant(habitat: string): 'blue' | 'green' | 'teal' {
  if (habitat === 'Air Laut') return 'blue';
  if (habitat === 'Air Tawar') return 'green';
  return 'teal';
}

export default function HasilPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const hasil = location.state?.hasil as HasilIdentifikasi | undefined;

  if (!hasil || !hasil.hasil || hasil.hasil.length === 0) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-[#f0f9ff] to-[#e0f2fe] flex items-center justify-center px-4">
        <Card className="p-10 text-center max-w-md">
          <div className="text-6xl mb-4">🔍</div>
          <h2 className="text-2xl font-bold text-gray-800 mb-2">Tidak Ada Hasil</h2>
          <p className="text-gray-500 mb-6">
            Belum ada hasil identifikasi. Silakan lakukan identifikasi terlebih dahulu.
          </p>
          <Button onClick={() => navigate('/identifikasi')}>
            Mulai Identifikasi
          </Button>
        </Card>
      </div>
    );
  }

  const topResult = hasil.hasil[0];
  const otherResults = hasil.hasil.slice(1);

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#f0f9ff] to-[#e0f2fe] py-10 px-4">
      <div className="max-w-3xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 bg-green-100 text-green-700 rounded-full px-4 py-1.5 text-sm font-semibold mb-4">
            ✅ Identifikasi Berhasil
          </div>
          <h1 className="text-3xl font-extrabold text-gray-800">Hasil Identifikasi Spesies</h1>
          {hasil.pesan && <p className="text-gray-500 mt-2">{hasil.pesan}</p>}
        </div>

        {/* Main Result */}
        <Card className="overflow-hidden mb-6 border-2 border-[#0077B6]/20">
          {/* Top banner */}
          <div className="bg-gradient-to-r from-[#0077B6] to-[#00B4D8] px-6 py-3 flex items-center justify-between">
            <span className="text-white font-semibold text-sm">🏆 Hasil Utama (Kepercayaan Tertinggi)</span>
            <Badge variant="blue" className="bg-white/20 text-white border border-white/30 text-xs">
              {topResult.confidence.toFixed(0)}% Match
            </Badge>
          </div>

          <div className="p-6 md:p-8">
            <div className="flex flex-col md:flex-row gap-6">
              {/* Photo */}
              <div className="flex-shrink-0">
                <img
                  src={topResult.spesies.foto || PLACEHOLDER_IMG}
                  alt={topResult.spesies.nama_latin}
                  className="w-full md:w-56 h-44 object-cover rounded-xl shadow-md"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = PLACEHOLDER_IMG;
                  }}
                />
              </div>

              {/* Info */}
              <div className="flex-1">
                <div className="flex flex-wrap items-start justify-between gap-2 mb-3">
                  <div>
                    <h2 className="text-2xl font-extrabold text-gray-800 italic">
                      {topResult.spesies.nama_latin}
                    </h2>
                    <p className="text-[#0077B6] font-semibold text-lg">
                      {topResult.spesies.nama_lokal || topResult.spesies.nama_indonesia}
                    </p>
                  </div>
                  <Badge variant={getHabitatVariant(topResult.spesies.habitat)}>
                    🌊 {topResult.spesies.habitat}
                  </Badge>
                </div>

                {/* Confidence */}
                <div className="mb-4">
                  <ProgressBar
                    value={topResult.confidence}
                    label="Tingkat Kecocokan"
                    showLabel
                  />
                </div>

                {/* Description */}
                {topResult.spesies.deskripsi && (
                  <p className="text-gray-600 text-sm leading-relaxed mb-4">
                    {topResult.spesies.deskripsi}
                  </p>
                )}

                {/* Detail link */}
                <Link to={`/database/${topResult.spesies.id}`}>
                  <Button variant="outline" size="sm">
                    📖 Lihat Detail Lengkap
                  </Button>
                </Link>
              </div>
            </div>

            {/* Extra info */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-6 pt-6 border-t border-gray-100">
              {[
                { label: 'Habitat Asli', value: topResult.spesies.habitat, icon: '🌊' },
                { label: 'Persebaran', value: topResult.spesies.persebaran, icon: '🗺️' },
                { label: 'Nilai Ekonomis', value: topResult.spesies.nilai_ekonomis || 'Data tidak tersedia', icon: '💰' },
              ].map((info) => (
                <div key={info.label} className="bg-gray-50 rounded-xl p-4">
                  <div className="text-lg mb-1">{info.icon}</div>
                  <div className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-1">{info.label}</div>
                  <div className="text-gray-700 text-sm font-medium">{info.value}</div>
                </div>
              ))}
            </div>

            {topResult.keterangan && (
              <div className="mt-4 bg-blue-50 border border-blue-100 rounded-xl p-4 text-sm text-blue-700">
                <strong>Catatan:</strong> {topResult.keterangan}
              </div>
            )}
          </div>
        </Card>

        {/* Other Results */}
        {otherResults.length > 0 && (
          <div className="mb-8">
            <h3 className="text-lg font-bold text-gray-700 mb-3">
              🔄 Kemungkinan Lain ({otherResults.length} spesies)
            </h3>
            <div className="space-y-3">
              {otherResults.map((r, i) => (
                <Card key={i} hover className="p-4" onClick={() => navigate(`/database/${r.spesies.id}`)}>
                  <div className="flex items-center gap-4">
                    <img
                      src={r.spesies.foto || PLACEHOLDER_IMG}
                      alt={r.spesies.nama_latin}
                      className="w-16 h-12 object-cover rounded-lg flex-shrink-0"
                      onError={(e) => { (e.target as HTMLImageElement).src = PLACEHOLDER_IMG; }}
                    />
                    <div className="flex-1 min-w-0">
                      <div className="font-bold text-gray-800 italic text-sm truncate">{r.spesies.nama_latin}</div>
                      <div className="text-gray-500 text-xs">{r.spesies.nama_lokal}</div>
                      <div className="mt-1">
                        <ProgressBar value={r.confidence} showLabel />
                      </div>
                    </div>
                    <Badge variant={getHabitatVariant(r.spesies.habitat)} className="flex-shrink-0">
                      {r.spesies.habitat}
                    </Badge>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Button onClick={() => navigate('/identifikasi')} variant="primary" size="lg">
            🔄 Deteksi Ulang
          </Button>
          <Button onClick={() => navigate('/database')} variant="outline" size="lg">
            📚 Lihat Database Udang
          </Button>
        </div>
      </div>
    </div>
  );
}
