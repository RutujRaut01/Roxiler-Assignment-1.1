import { useState, useEffect } from 'react';
import api from '../api';
import { Star } from 'lucide-react';

const OwnerDashboard = () => {
    const [store, setStore] = useState(null);

    useEffect(() => {
        fetchDashboard();
    }, []);

    const fetchDashboard = async () => {
        try {
            const res = await api.get('/owner/dashboard');
            setStore(res.data);
        } catch (err) {
            console.error(err);
        }
    };

    if (!store) return <div className="p-8">Loading...</div>;

    return (
        <div className="p-8 max-w-7xl mx-auto">
            <h1 className="text-3xl font-bold mb-8">My Store Dashboard</h1>

            <div className="bg-white p-6 rounded-lg shadow-md mb-8">
                <h2 className="text-2xl font-bold mb-4">{store.name}</h2>
                <div className="flex items-center gap-4">
                    <div className="flex items-center gap-2">
                        <Star className="text-yellow-400 fill-current" size={24} />
                        <span className="text-2xl font-bold">{store.rating?.toFixed(1) || '0.0'}</span>
                    </div>
                    <span className="text-gray-500">Average Rating</span>
                </div>
            </div>

            <h3 className="text-xl font-bold mb-4">Recent Ratings</h3>
            <div className="bg-white p-6 rounded-lg shadow-md">
                <table className="w-full text-left">
                    <thead>
                        <tr className="border-b">
                            <th className="p-2">User</th>
                            <th className="p-2">Email</th>
                            <th className="p-2">Rating</th>
                        </tr>
                    </thead>
                    <tbody>
                        {store.Ratings?.map(r => (
                            <tr key={r.id} className="border-b hover:bg-gray-50">
                                <td className="p-2">{r.User?.name || 'Unknown'}</td>
                                <td className="p-2">{r.User?.email || 'N/A'}</td>
                                <td className="p-2 flex items-center gap-1">
                                    {r.rating} <Star size={14} className="text-yellow-400 fill-current" />
                                </td>
                            </tr>
                        ))}
                        {(!store.Ratings || store.Ratings.length === 0) && (
                            <tr>
                                <td colSpan="3" className="p-4 text-center text-gray-500">No ratings yet</td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default OwnerDashboard;
