import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const roleLinks: Record<string, { to: string; label: string }[]> = {
  admin: [
    { to: '/admin/dashboard', label: 'Dashboard' },
    { to: '/admin/users', label: 'Users' },
    { to: '/admin/stores', label: 'Stores' },
  ],
  user: [
    { to: '/stores', label: 'Stores' },
    { to: '/change-password', label: 'Change Password' },
  ],
  store_owner: [
    { to: '/owner/dashboard', label: 'Dashboard' },
    { to: '/owner/change-password', label: 'Change Password' },
  ],
};

export default function Navbar() {
  const { user, logout } = useAuth();
  const nav = useNavigate();

  const handleLogout = () => {
    logout();
    nav('/login');
  };

  const links = user ? roleLinks[user.role] ?? [] : [];

  return (
    <nav className="bg-blue-700 text-white px-6 py-3 flex items-center justify-between shadow">
      <span className="font-bold text-xl tracking-tight">StoreRating</span>
      <div className="flex gap-6 items-center">
        {links.map((l) => (
          <Link key={l.to} to={l.to} className="hover:underline text-sm font-medium">
            {l.label}
          </Link>
        ))}
        {user && (
          <button
            onClick={handleLogout}
            className="bg-white text-blue-700 px-3 py-1 rounded text-sm font-semibold hover:bg-blue-50"
          >
            Logout
          </button>
        )}
      </div>
    </nav>
  );
}
