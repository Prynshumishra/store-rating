import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import Navbar from '../../components/Navbar';
import PasswordField from '../../components/PasswordField';
import { changePassword } from '../../api/users';
import { changePasswordSchema } from '../../utils/validation';

type Fields = z.infer<typeof changePasswordSchema>;

export default function OwnerChangePassword() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<Fields>({ resolver: zodResolver(changePasswordSchema) });

  const onSubmit = async (data: Fields) => {
    try {
      await changePassword(data);
      alert('Password updated successfully!');
      reset();
    } catch (e: any) {
      const msg = e.response?.data?.message;
      alert(Array.isArray(msg) ? msg.join(', ') : msg ?? 'Failed to update password');
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="p-6 max-w-md mx-auto">
        <h1 className="text-2xl font-bold text-gray-900 mb-6">Change Password</h1>
        <form onSubmit={handleSubmit(onSubmit)} className="bg-white border rounded-xl p-6 shadow-sm space-y-4">
          <PasswordField
            label="New Password (8–16 chars, uppercase + special)"
            registration={register('newPassword')}
            error={errors.newPassword?.message}
          />
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-blue-600 text-white py-2 rounded-md font-semibold hover:bg-blue-700 disabled:opacity-60 transition-colors"
          >
            {isSubmitting ? 'Updating...' : 'Update Password'}
          </button>
        </form>
      </div>
    </div>
  );
}
