import { useEffect, useState } from 'react';
import Navbar from '../../components/Navbar';
import RatingStars from '../../components/RatingStars';
import { getStores } from '../../api/stores';
import { submitRating, updateRating } from '../../api/ratings';

interface Store {
  id: string;
  name: string;
  email: string;
  address: string;
  averageRating: number;
  myRating: number | null;
  myRatingId: string | null;
}

export default function UserStoresList() {
  const [stores, setStores] = useState<Store[]>([]);
  const [search, setSearch] = useState({ name: '', address: '' });
  const [pending, setPending] = useState<Record<string, number>>({});
  const [submitting, setSubmitting] = useState<Record<string, boolean>>({});

  const load = () => {
    const params = Object.fromEntries(Object.entries(search).filter(([, v]) => v));
    getStores(params).then((r) => setStores(r.data));
  };

  useEffect(() => { load(); }, []);

  const handleRate = async (store: Store) => {
    const value = pending[store.id];
    if (!value) return;
    setSubmitting((s) => ({ ...s, [store.id]: true }));
    try {
      if (store.myRatingId) {
        await updateRating(store.myRatingId, { value });
      } else {
        await submitRating({ storeId: store.id, value });
      }
      await load();
      setPending((p) => { const n = { ...p }; delete n[store.id]; return n; });
    } catch (e: any) {
      alert(e.response?.data?.message ?? 'Failed to submit rating');
    } finally {
      setSubmitting((s) => ({ ...s, [store.id]: false }));
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="p-6 max-w-4xl mx-auto">
        <h1 className="text-2xl font-bold text-gray-900 mb-6">Browse Stores</h1>
        <div className="bg-white border rounded-xl p-4 mb-6 shadow-sm flex gap-3">
          <input
            placeholder="Search by store name..."
            value={search.name}
            onChange={(e) => setSearch((s) => ({ ...s, name: e.target.value }))}
            onKeyDown={(e) => e.key === 'Enter' && load()}
            className="flex-1 border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <input
            placeholder="Search by address..."
            value={search.address}
            onChange={(e) => setSearch((s) => ({ ...s, address: e.target.value }))}
            onKeyDown={(e) => e.key === 'Enter' && load()}
            className="flex-1 border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <button
            onClick={load}
            className="bg-blue-600 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-blue-700"
          >
            Search
          </button>
        </div>
        <div className="space-y-4">
          {stores.length === 0 && (
            <div className="text-center text-gray-400 py-12">No stores found</div>
          )}
          {stores.map((store) => (
            <div key={store.id} className="bg-white border rounded-xl p-5 shadow-sm">
              <div className="flex justify-between items-start mb-3">
                <div>
                  <h2 className="font-bold text-lg text-gray-900">{store.name}</h2>
                  <p className="text-sm text-gray-500 mt-0.5">{store.address}</p>
                  <p className="text-xs text-gray-400 mt-0.5">{store.email}</p>
                </div>
                <div className="text-right">
                  <p className="text-xs text-gray-400 mb-0.5">Overall Rating</p>
                  <div className="flex items-center gap-1">
                    <span className="text-yellow-500 text-xl">★</span>
                    <span className="text-2xl font-bold text-gray-900">{store.averageRating.toFixed(1)}</span>
                    <span className="text-gray-400 text-sm">/5</span>
                  </div>
                </div>
              </div>
              <div className="border-t pt-3 flex items-center gap-4">
                <div>
                  <p className="text-xs text-gray-400 mb-1">
                    {store.myRatingId
                      ? `Your rating: ${store.myRating}/5 — click to modify`
                      : 'Rate this store:'}
                  </p>
                  <RatingStars
                    value={pending[store.id] ?? store.myRating ?? null}
                    onChange={(v) => setPending((p) => ({ ...p, [store.id]: v }))}
                  />
                </div>
                {pending[store.id] != null && pending[store.id] !== store.myRating && (
                  <button
                    onClick={() => handleRate(store)}
                    disabled={submitting[store.id]}
                    className="bg-blue-600 text-white px-4 py-1.5 rounded-md text-sm font-medium hover:bg-blue-700 disabled:opacity-60"
                  >
                    {submitting[store.id] ? '...' : store.myRatingId ? 'Update' : 'Submit'}
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
