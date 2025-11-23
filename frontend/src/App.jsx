import { Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Navbar from './components/Navbar';
import ProtectedRoute from './components/ProtectedRoute';
import { useAuth } from './context/AuthContext';

import AdminDashboard from './pages/AdminDashboard';
import UserDashboard from './pages/UserDashboard';
import OwnerDashboard from './pages/OwnerDashboard';

function App() {
    const { user } = useAuth();

    return (
        <div className="min-h-screen bg-gray-50">
            <Navbar />
            <Routes>
                <Route path="/login" element={!user ? <Login /> : <Navigate to="/" />} />
                <Route path="/signup" element={!user ? <Signup /> : <Navigate to="/" />} />

                <Route element={<ProtectedRoute roles={['admin']} />}>
                    <Route path="/admin" element={<AdminDashboard />} />
                </Route>

                <Route element={<ProtectedRoute roles={['user']} />}>
                    <Route path="/dashboard" element={<UserDashboard />} />
                </Route>

                <Route element={<ProtectedRoute roles={['store_owner']} />}>
                    <Route path="/owner" element={<OwnerDashboard />} />
                </Route>

                <Route path="/" element={
                    user ? (
                        user.role === 'admin' ? <Navigate to="/admin" /> :
                            user.role === 'store_owner' ? <Navigate to="/owner" /> :
                                <Navigate to="/dashboard" />
                    ) : <Navigate to="/login" />
                } />
            </Routes>
        </div>
    );
}

export default App;
