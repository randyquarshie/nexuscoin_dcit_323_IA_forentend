import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { authAPI, tokenAPI } from '../api';
import Navbar from '../components/Navbar';
import './Home.css'; // Reuse home styles

function Profile() {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const navigate = useNavigate();

    useEffect(() => {
        const fetchProfile = async () => {
            try {
                // Check if user is authenticated
                if (!tokenAPI.isAuthenticated()) {
                    navigate('/signin');
                    return;
                }

                const response = await authAPI.getProfile();
                if (response.success) {
                    setUser(response.user);
                } else {
                    setError('Failed to load profile');
                }
            } catch (err) {
                setError(err.message || 'Failed to load profile');
                // Redirect to login on auth failure
                if (err.message.includes('Unauthorized') || err.message.includes('token')) {
                    tokenAPI.removeToken();
                    navigate('/signin');
                }
            } finally {
                setLoading(false);
            }
        };

        fetchProfile();
    }, [navigate]);

    const handleLogout = async () => {
        try {
            await authAPI.logout();
            tokenAPI.removeToken();
            navigate('/signin');
        } catch (err) {
            console.error('Logout failed:', err);
        }
    };

    return (
        <div className="home-page">
            <Navbar />

            <main className="home-main">
                <section className="home-hero">
                    <div className="container">
                        <div style={{ maxWidth: '600px', margin: '0 auto', textAlign: 'center' }}>
                            {loading ? (
                                <div style={{ padding: '40px', textAlign: 'center' }}>
                                    <p style={{ fontSize: '18px', color: '#999' }}>Loading your profile...</p>
                                </div>
                            ) : error ? (
                                <div style={{
                                    padding: '40px',
                                    backgroundColor: '#fee',
                                    borderRadius: '8px',
                                    color: '#c33',
                                    marginTop: '20px'
                                }}>
                                    <p>{error}</p>
                                </div>
                            ) : user ? (
                                <div style={{
                                    padding: '40px',
                                    backgroundColor: '#f8f9fa',
                                    borderRadius: '12px',
                                    marginTop: '40px',
                                    border: '1px solid #e0e0e0'
                                }}>
                                    <div style={{ marginBottom: '30px' }}>
                                        <h1 style={{
                                            fontSize: '32px',
                                            fontWeight: '700',
                                            marginBottom: '10px',
                                            color: '#000'
                                        }}>Welcome, {user.name}!</h1>
                                        <p style={{
                                            fontSize: '16px',
                                            color: '#666',
                                            marginBottom: '30px'
                                        }}>Here's your profile information</p>
                                    </div>

                                    <div style={{
                                        display: 'flex',
                                        flexDirection: 'column',
                                        gap: '20px',
                                        alignItems: 'stretch',
                                        marginBottom: '30px'
                                    }}>
                                        <div style={{
                                            padding: '16px',
                                            backgroundColor: '#fff',
                                            borderRadius: '8px',
                                            border: '1px solid #ddd'
                                        }}>
                                            <p style={{ fontSize: '12px', color: '#999', marginBottom: '4px', textTransform: 'uppercase' }}>Full Name</p>
                                            <p style={{ fontSize: '18px', fontWeight: '600', color: '#000' }}>{user.name}</p>
                                        </div>

                                        <div style={{
                                            padding: '16px',
                                            backgroundColor: '#fff',
                                            borderRadius: '8px',
                                            border: '1px solid #ddd'
                                        }}>
                                            <p style={{ fontSize: '12px', color: '#999', marginBottom: '4px', textTransform: 'uppercase' }}>Email</p>
                                            <p style={{ fontSize: '18px', fontWeight: '600', color: '#000' }}>{user.email}</p>
                                        </div>

                                        <div style={{
                                            padding: '16px',
                                            backgroundColor: '#fff',
                                            borderRadius: '8px',
                                            border: '1px solid #ddd'
                                        }}>
                                            <p style={{ fontSize: '12px', color: '#999', marginBottom: '4px', textTransform: 'uppercase' }}>Member Since</p>
                                            <p style={{ fontSize: '18px', fontWeight: '600', color: '#000' }}>
                                                {new Date(user.createdAt).toLocaleDateString('en-US', {
                                                    year: 'numeric',
                                                    month: 'long',
                                                    day: 'numeric'
                                                })}
                                            </p>
                                        </div>
                                    </div>

                                    <div style={{
                                        display: 'flex',
                                        gap: '10px',
                                        justifyContent: 'center',
                                        flexWrap: 'wrap'
                                    }}>
                                        <button
                                            onClick={handleLogout}
                                            style={{
                                                padding: '12px 32px',
                                                backgroundColor: '#f0616d',
                                                color: 'white',
                                                border: 'none',
                                                borderRadius: '8px',
                                                fontWeight: '600',
                                                fontSize: '16px',
                                                cursor: 'pointer',
                                                transition: 'background-color 0.3s'
                                            }}
                                            onMouseEnter={(e) => e.target.style.backgroundColor = '#e05563'}
                                            onMouseLeave={(e) => e.target.style.backgroundColor = '#f0616d'}
                                        >
                                            Logout
                                        </button>
                                        <a
                                            href="/"
                                            style={{
                                                padding: '12px 32px',
                                                backgroundColor: '#0052ff',
                                                color: 'white',
                                                border: 'none',
                                                borderRadius: '8px',
                                                fontWeight: '600',
                                                fontSize: '16px',
                                                textDecoration: 'none',
                                                display: 'inline-block',
                                                cursor: 'pointer',
                                                transition: 'background-color 0.3s'
                                            }}
                                            onMouseEnter={(e) => e.target.style.backgroundColor = '#0047d9'}
                                            onMouseLeave={(e) => e.target.style.backgroundColor = '#0052ff'}
                                        >
                                            Back to Home
                                        </a>
                                    </div>
                                </div>
                            ) : null}
                        </div>
                    </div>
                </section>
            </main>
        </div>
    );
}

export default Profile;
