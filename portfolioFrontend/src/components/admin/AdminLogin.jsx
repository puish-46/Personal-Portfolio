import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { adminLogin } from '../../services/api';
import './Admin.css';

const AdminLogin = () => {
    const [credentials, setCredentials] = useState({ username: '', password: '' });
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const { login } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        try {
            const res = await adminLogin(credentials);
            login(res.data.token, res.data.admin);
            navigate('/admin/dashboard');
        } catch (err) {
            setError(err.response?.data?.message || 'Login failed. Please try again.');
        }
        setLoading(false);
    };

    return (
        <div className="admin-login">
            <div className="admin-login__card glass-card">
                <div className="admin-login__header">
                    <div className="admin-login__icon">
                        <i className="fas fa-shield-alt"></i>
                    </div>
                    <h2>Admin Login</h2>
                    <p>Sign in to manage your portfolio</p>
                </div>

                <form onSubmit={handleSubmit} className="admin-login__form">
                    <div className="contact__form-group">
                        <label htmlFor="admin-username">Username</label>
                        <input
                            type="text" id="admin-username"
                            placeholder="Enter username"
                            value={credentials.username}
                            onChange={(e) => setCredentials({ ...credentials, username: e.target.value })}
                            required
                        />
                    </div>
                    <div className="contact__form-group">
                        <label htmlFor="admin-password">Password</label>
                        <input
                            type="password" id="admin-password"
                            placeholder="Enter password"
                            value={credentials.password}
                            onChange={(e) => setCredentials({ ...credentials, password: e.target.value })}
                            required
                        />
                    </div>

                    {error && (
                        <div className="contact__form-status contact__form-status--error">
                            <i className="fas fa-exclamation-circle"></i> {error}
                        </div>
                    )}

                    <button type="submit" className="btn btn-primary" disabled={loading} style={{ width: '100%' }} id="admin-login-btn">
                        {loading ? 'Signing in...' : <><i className="fas fa-sign-in-alt"></i> Sign In</>}
                    </button>
                </form>

                <a href="/" className="admin-login__back">
                    <i className="fas fa-arrow-left"></i> Back to Portfolio
                </a>
            </div>
        </div>
    );
};

export default AdminLogin;
