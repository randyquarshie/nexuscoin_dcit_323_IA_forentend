import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { authAPI, tokenAPI } from '../api';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import './Home.css'; 

function Profile() {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const navigate = useNavigate();

    useEffect(() => {
        const fetchProfile = async () => {
            try {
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

    const handleDeposit = async () => {
        const amount = window.prompt('Enter amount to deposit (Demo Only):', '100');
        if (amount && !isNaN(amount)) {
            try {
                const response = await authAPI.deposit(Number(amount));
                if (response.success) {
                    setUser({ ...user, balance: response.balance });
                }
            } catch (err) {
                alert(err.message);
            }
        }
    };

    const handleWithdraw = async () => {
        const amount = window.prompt('Enter amount to withdraw (Demo Only):', '100');
        if (amount && !isNaN(amount)) {
            try {
                const response = await authAPI.withdraw(Number(amount));
                if (response.success) {
                    setUser({ ...user, balance: response.balance });
                }
            } catch (err) {
                alert(err.message);
            }
        }
    };

    if (loading) {
        return (
            <div style={{ background: 'var(--background)', minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <div style={{ width: '40px', height: '40px', border: '3px solid var(--muted)', borderTopColor: 'var(--primary)', borderRadius: '50%', animation: 'spin 1s linear infinite' }}></div>
                <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
            </div>
        );
    }

    return (
        <div style={{ background: 'var(--muted)', minHeight: '100vh', color: 'var(--foreground)', fontFamily: 'Inter, sans-serif' }}>
            <Navbar />

            <main className="container" style={{ padding: '60px 24px', maxWidth: '1000px', margin: '0 auto' }}>
                {/* Profile Header */}
                <div style={{ 
                    background: 'var(--card)', 
                    padding: '40px', 
                    borderRadius: '24px', 
                    border: '1px solid var(--border)', 
                    marginBottom: '32px',
                    boxShadow: '0 4px 12px rgba(0,0,0,0.03)',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    flexWrap: 'wrap',
                    gap: '24px'
                }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '24px' }}>
                        <div style={{ 
                            width: '80px', 
                            height: '80px', 
                            borderRadius: '50%', 
                            background: 'var(--primary)', 
                            color: 'white', 
                            display: 'flex', 
                            alignItems: 'center', 
                            justifyContent: 'center',
                            fontSize: '32px',
                            fontWeight: '700'
                        }}>
                            {user?.name.charAt(0)}
                        </div>
                        <div>
                            <h1 style={{ fontSize: '28px', fontWeight: '700', marginBottom: '4px' }}>{user?.name}</h1>
                            <p style={{ color: 'var(--muted-foreground)', fontSize: '16px' }}>{user?.email}</p>
                        </div>
                    </div>
                    <button 
                        onClick={handleLogout}
                        style={{ 
                            padding: '12px 24px', 
                            borderRadius: '12px', 
                            background: '#fff', 
                            color: 'var(--destructive)', 
                            fontSize: '14px', 
                            fontWeight: '600',
                            border: '1px solid #fee',
                            cursor: 'pointer',
                            transition: 'all 0.2s',
                            boxShadow: '0 2px 6px rgba(207, 32, 47, 0.05)'
                        }}
                        onMouseEnter={(e) => {
                            e.target.style.background = '#fff5f5';
                            e.target.style.borderColor = '#fcc';
                        }}
                        onMouseLeave={(e) => {
                            e.target.style.background = '#fff';
                            e.target.style.borderColor = '#fee';
                        }}
                    >
                        Sign Out
                    </button>
                </div>

                {/* Dashboard Grid */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '32px' }}>
                    
                    {/* Main Stats */}
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
                        {/* Balance Card */}
                        <div style={{ 
                            background: 'var(--primary)', 
                            padding: '32px', 
                            borderRadius: '24px', 
                            color: 'var(--primary-foreground)',
                            boxShadow: '0 20px 40px rgba(0, 82, 255, 0.15)'
                        }}>
                            <p style={{ fontSize: '14px', opacity: 0.8, marginBottom: '8px', fontWeight: '500' }}>Current Balance</p>
                            <h2 style={{ fontSize: '42px', fontWeight: '700', marginBottom: '24px' }}>
                                ${user?.balance?.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                            </h2>
                            <div style={{ display: 'flex', gap: '12px' }}>
                                <button onClick={handleDeposit} style={{ flex: 1, background: 'rgba(255,255,255,0.2)', padding: '12px', borderRadius: '12px', fontSize: '14px', fontWeight: '600', cursor: 'pointer', border: 'none', color: 'white' }}>Deposit</button>
                                <button onClick={handleWithdraw} style={{ flex: 1, background: 'rgba(255,255,255,0.2)', padding: '12px', borderRadius: '12px', fontSize: '14px', fontWeight: '600', cursor: 'pointer', border: 'none', color: 'white' }}>Withdraw</button>
                            </div>
                        </div>

                        {/* Account Info */}
                        <div style={{ background: 'var(--card)', padding: '32px', borderRadius: '24px', border: '1px solid var(--border)' }}>
                            <h3 style={{ fontSize: '18px', fontWeight: '700', marginBottom: '24px' }}>Account Information</h3>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', paddingBottom: '16px', borderBottom: '1px solid var(--border)' }}>
                                    <span style={{ color: 'var(--muted-foreground)', fontSize: '14px' }}>Registration Date</span>
                                    <span style={{ fontWeight: '600', fontSize: '14px' }}>{new Date(user?.createdAt).toLocaleDateString()}</span>
                                </div>
                                <div style={{ display: 'flex', justifyContent: 'space-between', paddingBottom: '16px', borderBottom: '1px solid var(--border)' }}>
                                    <span style={{ color: 'var(--muted-foreground)', fontSize: '14px' }}>Account Level</span>
                                    <span style={{ fontWeight: '600', fontSize: '14px', color: 'var(--primary)' }}>Level 1 Verified</span>
                                </div>
                                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                                    <span style={{ color: 'var(--muted-foreground)', fontSize: '14px' }}>User ID</span>
                                    <span style={{ fontWeight: '500', fontSize: '14px', fontFamily: 'monospace' }}>{user?.id.substring(0, 8)}...</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Secondary Column */}
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
                        {/* Security Alert Card */}
                        <div style={{ 
                            background: 'var(--secondary)', 
                            padding: '32px', 
                            borderRadius: '24px', 
                            border: '1px solid rgba(0, 82, 255, 0.1)',
                            color: 'var(--primary)'
                        }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
                                <span style={{ fontSize: '24px' }}>🛡️</span>
                                <h4 style={{ fontWeight: '700', fontSize: '18px' }}>Security Status</h4>
                            </div>
                            <p style={{ color: 'var(--foreground)', fontSize: '14px', lineHeight: '1.6', marginBottom: '20px', opacity: 0.8 }}>
                                Your account is currently running in **Demo Mode**. For your safety, do not reuse passwords from other sites.
                            </p>
                            <div style={{ 
                                background: 'white', 
                                padding: '8px 16px', 
                                borderRadius: '100px', 
                                display: 'inline-block', 
                                fontSize: '12px', 
                                fontWeight: '700',
                                boxShadow: '0 2px 4px rgba(0,0,0,0.05)'
                            }}>
                                SECURE CONNECTION
                            </div>
                        </div>

                        {/* Recent Activity Placeholder */}
                        <div style={{ 
                            background: 'var(--card)', 
                            padding: '32px', 
                            borderRadius: '24px', 
                            border: '1px solid var(--border)',
                            flex: 1,
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center',
                            justifyContent: 'center',
                            textAlign: 'center',
                            minHeight: '200px'
                        }}>
                            <div style={{ fontSize: '40px', marginBottom: '16px', opacity: 0.3 }}>📈</div>
                            <h4 style={{ fontWeight: '600', marginBottom: '8px' }}>No activity yet</h4>
                            <p style={{ color: 'var(--muted-foreground)', fontSize: '14px' }}>Your crypto purchases and trades will appear here.</p>
                        </div>
                    </div>
                </div>
            </main>

            <Footer />
        </div>
    );
}

export default Profile;
