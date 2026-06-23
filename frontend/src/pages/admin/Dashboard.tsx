import { useEffect, useState } from 'react';
import Navbar from '../../components/Navbar';
import { getAdminDashboard } from '../../api/dashboard';

interface Stats {
  totalUsers: number;
  totalStores: number;
  totalRatings: number;
}

export default function AdminDashboard() {
  const [stats, setStats] = useState<Stats>({ totalUsers: 0, totalStores: 0, totalRatings: 0 });

  useEffect(() => {
    getAdminDashboard().then((r) => setStats(r.data));
  }, []);

  const cards = [
    { label: 'Total Users', value: stats.totalUsers, color: 'bg-blue-500' },
    { label: 'Total Stores', value: stats.totalStores, color: 'bg-green-500' },
    { label: 'Total Ratings', value: stats.totalRatings, color: 'bg-yellow-500' },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="p-6 max-w-5xl mx-auto">
        <h1 className="text-2xl font-bold text-gray-900 mb-6">Admin Dashboard</h1>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {cards.map((c) => (
            <div key={c.label} className="bg-white rounded-xl shadow-sm border p-6 flex items-center gap-4">
              <div className={`${c.color} w-12 h-12 rounded-lg flex items-center justify-center text-white text-xl font-bold`}>
                {c.value}
              </div>
              <div>
                <div className="text-3xl font-bold text-gray-900">{c.value}</div>
                <div className="text-sm text-gray-500">{c.label}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
