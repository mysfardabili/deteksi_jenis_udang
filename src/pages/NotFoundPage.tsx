import { Link } from 'react-router-dom';
import { Button } from '../components/ui/Button';

export default function NotFoundPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#f0f9ff] to-[#e0f2fe] flex items-center justify-center px-4">
      <div className="text-center max-w-md">
        <div className="text-8xl mb-6">🦐</div>
        <div className="text-9xl font-extrabold text-[#0077B6]/20 mb-4 leading-none">404</div>
        <h1 className="text-2xl font-extrabold text-gray-800 mb-3">Halaman Tidak Ditemukan</h1>
        <p className="text-gray-500 mb-8">
          Sepertinya udang yang Anda cari sudah bersembunyi di balik terumbu karang. 
          Halaman ini tidak ada atau sudah dipindahkan.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link to="/">
            <Button size="lg">🏠 Kembali ke Beranda</Button>
          </Link>
          <Link to="/identifikasi">
            <Button size="lg" variant="outline">🔍 Identifikasi Udang</Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
