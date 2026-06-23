import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useNavigate, Link } from 'react-router-dom';
import Navbar from '../../components/Navbar';
import { createStore } from '../../api/stores';
import { getUsers } from '../../api/users';
import { createStoreSchema } from '../../utils/validation';

type Fields = z.infer<typeof createStoreSchema>;

interface Owner {
  id: string;
  name: string;
  email: string;
}

export default function AdminAddStore() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<Fields>({ resolver: zodResolver(createStoreSchema) });
  const nav = useNavigate();
  const [owners, setOwners] = useState<Owner[]>([]);

  useEffect(() => {
    getUsers({ role: 'store_owner' }).then((r) => setOwners(r.data));
  }, []);

  const onSubmit = async (data: Fields) => {
    try {
      const payload = { ...data, ownerId: data.ownerId || undefined };
      await createStore(payload);
      nav('/admin/stores');
    } catch (e: any) {
      const msg = e.response?.data?.message;
      alert(Array.isArray(msg) ? msg.join(', ') : msg ?? 'Failed to create store');
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="p-6 max-w-lg mx-auto">
        <div className="mb-4">
          <Link to="/admin/stores" className="text-blue-600 hover:underline text-sm">← Back to Stores</Link>
        </div>
        <h1 className="text-2xl font-bold text-gray-900 mb-6">Add Store</h1>
        <form onSubmit={handleSubmit(onSubmit)} className="bg-white border rounded-xl p-6 shadow-sm space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Store Name <span className="text-gray-400 font-normal">(20–60 chars)</span>
            </label>
            <input {...register('name')} className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
            {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name.message}</p>}
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
            <input {...register('email')} type="email" className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
            {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>}
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Address <span className="text-gray-400 font-normal">(max 400 chars)</span>
            </label>
            <textarea {...register('address')} rows={3} className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none" />
            {errors.address && <p className="text-red-500 text-xs mt-1">{errors.address.message}</p>}
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Owner (optional)</label>
            <select {...register('ownerId')} className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500">
              <option value="">None</option>
              {owners.map((o) => (
                <option key={o.id} value={o.id}>
                  {o.name} ({o.email})
                </option>
              ))}
            </select>
          </div>
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-blue-600 text-white py-2 rounded-md font-semibold hover:bg-blue-700 disabled:opacity-60 transition-colors"
          >
            {isSubmitting ? 'Creating...' : 'Create Store'}
          </button>
        </form>
      </div>
    </div>
  );
}
