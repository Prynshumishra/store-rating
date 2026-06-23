import { useEffect, useState } from 'react';
import Navbar from '../../components/Navbar';
import SortableTable from '../../components/SortableTable';
import { getOwnerDashboard } from '../../api/dashboard';

interface Rater {
  userId: string;
  userName: string;
  userEmail: string;
  rating: number;
  submittedAt: string;
}

interface DashboardData {
  store: { name: string; address: string; email: string } | null;
  averageRating: number;
  raters: Rater[];
}

export default function OwnerDashboard() {
  const [data, setData] = useState<DashboardData | null>(null);

  useEffect(() => {
    getOwnerDashboard().then((r) => setData(r.data));
  }, []);

  const columns = [
    { key: 'userName', label: 'Name' },
    { key: 'userEmail', label: 'Email' },
    {
      key: 'rating',
      label: 'Rating',
      render: (r: Rater) => (
        <span className="flex items-center gap-1">
          <span className="text-yellow-500">★</span>
          <span className="font-medium">{r.rating}</span>
          <span className="text-gray-400">/5</span>
        </span>
      ),
    },
    {
      key: 'submittedAt',
      label: 'Date',
      render: (r: Rater) => new Date(r.submittedAt).toLocaleDateString(),
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="p-6 max-w-5xl mx-auto">
        <h1 className="text-2xl font-bold text-gray-900 mb-6">My Store Dashboard</h1>
        {data?.store ? (
          <>
            <div className="bg-white border rounded-xl p-6 shadow-sm mb-6">
              <h2 className="font-bold text-xl text-gray-900 mb-1">{data.store.name}</h2>
              <p className="text-gray-500 text-sm">{data.store.address}</p>
              <p className="text-gray-400 text-xs mt-0.5">{data.store.email}</p>
              <div className="mt-4 flex items-center gap-2">
                <span className="text-yellow-500 text-3xl">★</span>
                <span className="text-4xl font-bold text-gray-900">{data.averageRating.toFixed(1)}</span>
                <span className="text-gray-400">/5 average rating</span>
                <span className="text-sm text-gray-400 ml-2">({data.raters.length} {data.raters.length === 1 ? 'rating' : 'ratings'})</span>
              </div>
            </div>
            <h2 className="text-lg font-semibold text-gray-800 mb-3">
              Customers who rated your store
            </h2>
            <SortableTable columns={columns} data={data.raters} />
          </>
        ) : (
          <div className="bg-white border rounded-xl p-12 shadow-sm text-center text-gray-400">
            {data === null ? 'Loading...' : 'No store has been assigned to your account yet.'}
          </div>
        )}
      </div>
    </div>
  );
}
