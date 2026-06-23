import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import PrivateRoute from './components/PrivateRoute';
import RoleRoute from './components/RoleRoute';
import Login from './pages/Login';
import Register from './pages/Register';
import Unauthorized from './pages/Unauthorized';
import AdminDashboard from './pages/admin/Dashboard';
import AdminUsersList from './pages/admin/UsersList';
import AdminUserDetail from './pages/admin/UserDetail';
import AdminAddUser from './pages/admin/AddUser';
import AdminStoresList from './pages/admin/StoresList';
import AdminAddStore from './pages/admin/AddStore';
import UserStoresList from './pages/user/StoresList';
import UserChangePassword from './pages/user/ChangePassword';
import OwnerDashboard from './pages/storeowner/Dashboard';
import OwnerChangePassword from './pages/storeowner/ChangePassword';

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/unauthorized" element={<Unauthorized />} />

          <Route element={<PrivateRoute />}>
            <Route element={<RoleRoute roles={['admin']} />}>
              <Route path="/admin/dashboard" element={<AdminDashboard />} />
              <Route path="/admin/users" element={<AdminUsersList />} />
              <Route path="/admin/users/add" element={<AdminAddUser />} />
              <Route path="/admin/users/:id" element={<AdminUserDetail />} />
              <Route path="/admin/stores" element={<AdminStoresList />} />
              <Route path="/admin/stores/add" element={<AdminAddStore />} />
            </Route>

            <Route element={<RoleRoute roles={['user']} />}>
              <Route path="/stores" element={<UserStoresList />} />
              <Route path="/change-password" element={<UserChangePassword />} />
            </Route>

            <Route element={<RoleRoute roles={['store_owner']} />}>
              <Route path="/owner/dashboard" element={<OwnerDashboard />} />
              <Route path="/owner/change-password" element={<OwnerChangePassword />} />
            </Route>
          </Route>

          <Route path="/" element={<Navigate to="/login" replace />} />
          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}
