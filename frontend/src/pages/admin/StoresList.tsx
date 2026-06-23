import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../../components/Navbar';
import SortableTable from '../../components/SortableTable';
import { getStores } from '../../api/stores';

interface Store {
  id: string;
  name: string;
  email: string;
  address: string;
  averageRating: number;
}

export default function AdminStoresList() {
  const [stores, setStores] = useState<Store[]>([]);
  const [filters, setFilters] = useState({ name: '', address: '' });

  const load = () => {
    const params = Object.fromEntries(Object.entries(filters).filter(([, v]) => v));
    getStores(params).then((r) => setStores(r.data));
  };

  useEffect(() => { load(); }, []);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') load();
  };

  const columns = [
    { key: 'name', label: 'Name' },
    { key: 'email', label: 'Email' },
    { key: 'address', label: 'Address' },
    {
      key: 'averageRating',
      label: 'Rating',
      render: (row: Store) => (
        <span className="flex items-center gap-1">
          <span className="text-yellow-500">★</span>
          <span className="font-medium">{row.averageRating.toFixed(1)}</span>
        </span>
      ),
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="p-6 max-w-6xl mx-auto">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold text-gray-900">Stores</h1>
          <Link
            to="/admin/stores/add"
            className="bg-blue-600 text-white px-4 py-2 rounded-md font-semibold hover:bg-blue-700 text-sm"
          >
            + Add Store
          </Link>
        </div>
        <div className="bg-white border rounded-xl p-4 mb-4 shadow-sm">
          <div className="grid grid-cols-2 gap-3">
            {(['name', 'address'] as const).map((f) => (
              <input
                key={f}
                placeholder={`Filter by ${f}`}
                value={filters[f]}
                onChange={(e) => setFilters((p) => ({ ...p, [f]: e.target.value }))}
                onKeyDown={handleKeyDown}
                className="border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            ))}
          </div>
          <button
            onClick={load}
            className="mt-3 bg-gray-800 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-gray-700"
          >
            Apply Filters
          </button>
        </div>
        <SortableTable columns={columns} data={stores} />
      </div>
    </div>
  );
}
