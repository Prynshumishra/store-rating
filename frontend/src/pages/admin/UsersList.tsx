import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../../components/Navbar';
import SortableTable from '../../components/SortableTable';
import { getUsers } from '../../api/users';

interface User {
  id: string;
  name: string;
  email: string;
  address: string;
  role: string;
}

export default function AdminUsersList() {
  const [users, setUsers] = useState<User[]>([]);
  const [filters, setFilters] = useState({ name: '', email: '', address: '', role: '' });

  const load = () => {
    const params = Object.fromEntries(Object.entries(filters).filter(([, v]) => v));
    getUsers(params).then((r) => setUsers(r.data));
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
      key: 'role',
      label: 'Role',
      render: (row: User) => (
        <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${
          row.role === 'admin' ? 'bg-purple-100 text-purple-700' :
          row.role === 'store_owner' ? 'bg-green-100 text-green-700' :
          'bg-blue-100 text-blue-700'
        }`}>
          {row.role.replace('_', ' ')}
        </span>
      ),
    },
    {
      key: 'actions',
      label: 'Actions',
      sortable: false,
      render: (row: User) => (
        <Link to={`/admin/users/${row.id}`} className="text-blue-600 hover:underline text-sm font-medium">
          View Details
        </Link>
      ),
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="p-6 max-w-6xl mx-auto">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold text-gray-900">Users</h1>
          <Link
            to="/admin/users/add"
            className="bg-blue-600 text-white px-4 py-2 rounded-md font-semibold hover:bg-blue-700 text-sm"
          >
            + Add User
          </Link>
        </div>
        <div className="bg-white border rounded-xl p-4 mb-4 shadow-sm">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {(['name', 'email', 'address'] as const).map((f) => (
              <input
                key={f}
                placeholder={`Filter by ${f}`}
                value={filters[f]}
                onChange={(e) => setFilters((p) => ({ ...p, [f]: e.target.value }))}
                onKeyDown={handleKeyDown}
                className="border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            ))}
            <select
              value={filters.role}
              onChange={(e) => setFilters((p) => ({ ...p, role: e.target.value }))}
              className="border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="">All Roles</option>
              <option value="admin">Admin</option>
              <option value="user">User</option>
              <option value="store_owner">Store Owner</option>
            </select>
          </div>
          <button
            onClick={load}
            className="mt-3 bg-gray-800 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-gray-700"
          >
            Apply Filters
          </button>
        </div>
        <SortableTable columns={columns} data={users} />
      </div>
    </div>
  );
}
