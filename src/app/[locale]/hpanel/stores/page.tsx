import Link from 'next/link';
import Loading from '../_componanet/Loading';

export default function StoresIndex() {
  const loading = false;
  if (loading) {
    return (
      <Loading />
    );
  }

  return (
    
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex justify-between items-center mb-4">
            <div>
              <h1 className="text-3xl font-bold text-gray-800">Stores</h1>
              <p className="text-gray-600 mt-1">Manage your online stores</p>
            </div>
            <Link
              href="/hpanel/stores/create"
              className="bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition duration-200 shadow-md"
            >
              + Create Store
            </Link>
          </div>

      
        </div>


      </div>
    </div>
  );
}