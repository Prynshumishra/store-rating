import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import Navbar from '../../components/Navbar';
import { getUser } from '../../api/users';
import { getOwnerStats } from '../../api/dashboard';

interface User {
  id: string;
  name: string;
  email: string;
  address: string;
  role: string;
}

export default function AdminUserDetail() {
  const { id } = useParams<{ id: string }>();
  const [user, setUser] = useState<User | null>(null);
  const [ownerData, setOwnerData] = useState<{ averageRating: number } | null>(null);

  useEffect(() => {
    if (!id) return;
    getUser(id).then((r) => {
      setUser(r.data);
      if (r.data.role === 'store_owner') {
        getOwnerStats(id).then((dr) => setOwnerData(dr.data));
      }
    });
  }, [id]);

  const roleLabel = (role: string) =>
    role === 'store_owner' ? 'Store Owner' : role.charAt(0).toUpperCase() + role.slice(1);

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="p-6 max-w-2xl mx-auto">
        <div className="flex items-center gap-3 mb-6">
          <Link to="/admin/users" className="text-blue-600 hover:underline text-sm">← Back to Users</Link>
        </div>
        <h1 className="text-2xl font-bold text-gray-900 mb-6">User Detail</h1>
        {user ? (
          <div className="bg-white border rounded-xl p-6 shadow-sm space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-xs text-gray-400 uppercase tracking-wide mb-1">Name</p>
                <p className="font-medium text-gray-900">{user.name}</p>
              </div>
              <div>
                <p className="text-xs text-gray-400 uppercase tracking-wide mb-1">Role</p>
                <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                  user.role === 'admin' ? 'bg-purple-100 text-purple-700' :
                  user.role === 'store_owner' ? 'bg-green-100 text-green-700' :
                  'bg-blue-100 text-blue-700'
                }`}>
                  {roleLabel(user.role)}
                </span>
              </div>
              <div>
                <p className="text-xs text-gray-400 uppercase tracking-wide mb-1">Email</p>
                <p className="text-gray-700">{user.email}</p>
              </div>
              <div>
                <p className="text-xs text-gray-400 uppercase tracking-wide mb-1">Address</p>
                <p className="text-gray-700">{user.address}</p>
              </div>
            </div>
            {user.role === 'store_owner' && (
              <div className="border-t pt-4">
                <p className="text-xs text-gray-400 uppercase tracking-wide mb-1">Store Average Rating</p>
                <p className="text-2xl font-bold text-yellow-500">
                  {ownerData ? `${ownerData.averageRating} / 5` : 'Loading...'}
                </p>
              </div>
            )}
          </div>
        ) : (
          <div className="text-gray-400 text-center py-12">Loading...</div>
        )}
      </div>
    </div>
  );
}
