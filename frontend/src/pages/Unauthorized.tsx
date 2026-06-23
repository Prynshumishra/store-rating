import { useNavigate } from 'react-router-dom';

export default function Unauthorized() {
  const nav = useNavigate();
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="text-center">
        <div className="text-6xl font-bold text-red-400 mb-2">403</div>
        <h1 className="text-2xl font-bold text-gray-800 mb-2">Access Denied</h1>
        <p className="text-gray-500 mb-6">You don't have permission to access this page.</p>
        <button
          onClick={() => nav(-1)}
          className="bg-blue-600 text-white px-6 py-2 rounded-md font-semibold hover:bg-blue-700"
        >
          Go Back
        </button>
      </div>
    </div>
  );
}
