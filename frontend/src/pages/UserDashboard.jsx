import { useState, useEffect } from 'react';
import api from '../api';
import { Star } from 'lucide-react';

const UserDashboard = () => {
    const [stores, setStores] = useState([]);
    const [search, setSearch] = useState('');
    const [editingRating, setEditingRating] = useState(null);
    const [ratingValue, setRatingValue] = useState(0);

    useEffect(() => {
        fetchStores();
    }, [search]);

    const fetchStores = async () => {
        try {
            const res = await api.get('/stores', { params: { search } });
            setStores(res.data);
        } catch (err) {
            console.error(err);
        }
    };

    const handleRate = async (storeId) => {
        try {
            await api.post('/stores/rating', { storeId, rating: ratingValue });
            setEditingRating(null);
            fetchStores();
        } catch (err) {
            console.error(err);
        }
    };

    return (
        <div className="p-8 max-w-7xl mx-auto">
            <div className="flex justify-between items-center mb-8">
                <h1 className="text-3xl font-bold">Stores</h1>
                <input
                    type="text"
                    placeholder="Search stores..."
                    className="border p-2 rounded w-64"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {stores.map(store => (
                    <div key={store.id} className="bg-white p-6 rounded-lg shadow-md">
                        <h3 className="text-xl font-bold mb-2">{store.name}</h3>
                        <p className="text-gray-600 mb-2">{store.address}</p>
                        <div className="flex items-center gap-2 mb-4">
                            <Star className="text-yellow-400 fill-current" size={20} />
                            <span className="font-bold">{store.rating?.toFixed(1) || 'No ratings'}</span>
                        </div>

                        <div className="border-t pt-4">
                            <p className="text-sm text-gray-500 mb-2">Your Rating</p>
                            {editingRating === store.id ? (
                                <div className="flex items-center gap-2">
                                    <select
                                        value={ratingValue}
                                        onChange={(e) => setRatingValue(Number(e.target.value))}
                                        className="border p-1 rounded"
                                    >
                                        {[1, 2, 3, 4, 5].map(r => <option key={r} value={r}>{r}</option>)}
                                    </select>
                                    <button
                                        onClick={() => handleRate(store.id)}
                                        className="bg-blue-600 text-white px-3 py-1 rounded text-sm"
                                    >
                                        Submit
                                    </button>
                                    <button
                                        onClick={() => setEditingRating(null)}
                                        className="text-gray-500 text-sm"
                                    >
                                        Cancel
                                    </button>
                                </div>
                            ) : (
                                <div className="flex justify-between items-center">
                                    <span className="font-medium">{store.userRating ? `${store.userRating} Stars` : 'Not rated'}</span>
                                    <button
                                        onClick={() => {
                                            setEditingRating(store.id);
                                            setRatingValue(store.userRating || 5);
                                        }}
                                        className="text-blue-600 text-sm hover:underline"
                                    >
                                        {store.userRating ? 'Modify' : 'Rate'}
                                    </button>
                                </div>
                            )}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default UserDashboard;
