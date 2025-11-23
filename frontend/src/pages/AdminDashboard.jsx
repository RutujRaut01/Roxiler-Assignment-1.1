import { useState, useEffect } from 'react';
import api from '../api';
import { Users, Store, Star } from 'lucide-react';

const AdminDashboard = () => {
    const [stats, setStats] = useState({ totalUsers: 0, totalStores: 0, totalRatings: 0 });
    const [users, setUsers] = useState([]);
    const [stores, setStores] = useState([]);
    const [activeTab, setActiveTab] = useState('stats');
    const [filters, setFilters] = useState({ search: '', role: '' });

    useEffect(() => {
        fetchStats();
    }, []);

    useEffect(() => {
        if (activeTab === 'users') fetchUsers();
        if (activeTab === 'stores') fetchStores();
    }, [activeTab, filters]);

    const fetchStats = async () => {
        try {
            const res = await api.get('/admin/dashboard');
            setStats(res.data);
        } catch (err) {
            console.error(err);
        }
    };

    const fetchUsers = async () => {
        try {
            const res = await api.get('/admin/users', { params: filters });
            setUsers(res.data);
        } catch (err) {
            console.error(err);
        }
    };

    const fetchStores = async () => {
        try {
            const res = await api.get('/admin/stores');
            setStores(res.data);
        } catch (err) {
            console.error(err);
        }
    };

    return (
        <div className="p-8 max-w-7xl mx-auto">
            <h1 className="text-3xl font-bold mb-8">Admin Dashboard</h1>

            <div className="flex gap-4 mb-8">
                <button
                    onClick={() => setActiveTab('stats')}
                    className={`px-4 py-2 rounded ${activeTab === 'stats' ? 'bg-blue-600 text-white' : 'bg-white text-gray-700'}`}
                >
                    Overview
                </button>
                <button
                    onClick={() => setActiveTab('users')}
                    className={`px-4 py-2 rounded ${activeTab === 'users' ? 'bg-blue-600 text-white' : 'bg-white text-gray-700'}`}
                >
                    Users
                </button>
                <button
                    onClick={() => setActiveTab('stores')}
                    className={`px-4 py-2 rounded ${activeTab === 'stores' ? 'bg-blue-600 text-white' : 'bg-white text-gray-700'}`}
                >
                    Stores
                </button>
            </div>

            {activeTab === 'stats' && (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="bg-white p-6 rounded-lg shadow-md flex items-center gap-4">
                        <div className="p-4 bg-blue-100 rounded-full text-blue-600"><Users size={24} /></div>
                        <div>
                            <p className="text-gray-500">Total Users</p>
                            <p className="text-2xl font-bold">{stats.totalUsers}</p>
                        </div>
                    </div>
                    <div className="bg-white p-6 rounded-lg shadow-md flex items-center gap-4">
                        <div className="p-4 bg-green-100 rounded-full text-green-600"><Store size={24} /></div>
                        <div>
                            <p className="text-gray-500">Total Stores</p>
                            <p className="text-2xl font-bold">{stats.totalStores}</p>
                        </div>
                    </div>
                    <div className="bg-white p-6 rounded-lg shadow-md flex items-center gap-4">
                        <div className="p-4 bg-yellow-100 rounded-full text-yellow-600"><Star size={24} /></div>
                        <div>
                            <p className="text-gray-500">Total Ratings</p>
                            <p className="text-2xl font-bold">{stats.totalRatings}</p>
                        </div>
                    </div>
                </div>
            )}

            {activeTab === 'users' && (
                <div className="bg-white p-6 rounded-lg shadow-md">
                    <div className="flex gap-4 mb-4">
                        <input
                            type="text"
                            placeholder="Search users..."
                            className="border p-2 rounded w-full"
                            value={filters.search}
                            onChange={(e) => setFilters({ ...filters, search: e.target.value })}
                        />
                        <select
                            className="border p-2 rounded"
                            value={filters.role}
                            onChange={(e) => setFilters({ ...filters, role: e.target.value })}
                        >
                            <option value="">All Roles</option>
                            <option value="admin">Admin</option>
                            <option value="user">User</option>
                            <option value="store_owner">Store Owner</option>
                        </select>
                    </div>
                    <table className="w-full text-left">
                        <thead>
                            <tr className="border-b">
                                <th className="p-2">Name</th>
                                <th className="p-2">Email</th>
                                <th className="p-2">Role</th>
                                <th className="p-2">Address</th>
                            </tr>
                        </thead>
                        <tbody>
                            {users.map(u => (
                                <tr key={u.id} className="border-b hover:bg-gray-50">
                                    <td className="p-2">{u.name}</td>
                                    <td className="p-2">{u.email}</td>
                                    <td className="p-2 capitalize">{u.role}</td>
                                    <td className="p-2">{u.address}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}

            {activeTab === 'stores' && (
                <div className="bg-white p-6 rounded-lg shadow-md">
                    <table className="w-full text-left">
                        <thead>
                            <tr className="border-b">
                                <th className="p-2">Name</th>
                                <th className="p-2">Email</th>
                                <th className="p-2">Address</th>
                                <th className="p-2">Rating</th>
                            </tr>
                        </thead>
                        <tbody>
                            {stores.map(s => (
                                <tr key={s.id} className="border-b hover:bg-gray-50">
                                    <td className="p-2">{s.name}</td>
                                    <td className="p-2">{s.email}</td>
                                    <td className="p-2">{s.address}</td>
                                    <td className="p-2">{s.rating?.toFixed(1) || 'N/A'}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
};

export default AdminDashboard;
