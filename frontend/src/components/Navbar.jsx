import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { LogOut, User, Store, LayoutDashboard } from 'lucide-react';

const Navbar = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    if (!user) return null;

    return (
        <nav className="bg-white shadow-md p-4 flex justify-between items-center">
            <div className="text-xl font-bold text-blue-600">StoreRating</div>
            <div className="flex items-center gap-6">
                {user.role === 'admin' && (
                    <Link to="/admin" className="flex items-center gap-2 text-gray-600 hover:text-blue-600">
                        <LayoutDashboard size={20} /> Admin
                    </Link>
                )}
                {user.role === 'store_owner' && (
                    <Link to="/owner" className="flex items-center gap-2 text-gray-600 hover:text-blue-600">
                        <Store size={20} /> My Store
                    </Link>
                )}
                {user.role === 'user' && (
                    <Link to="/dashboard" className="flex items-center gap-2 text-gray-600 hover:text-blue-600">
                        <Store size={20} /> Stores
                    </Link>
                )}

                <div className="flex items-center gap-4 border-l pl-4">
                    <span className="text-sm font-medium">{user.name}</span>
                    <button onClick={handleLogout} className="text-red-500 hover:text-red-700">
                        <LogOut size={20} />
                    </button>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
