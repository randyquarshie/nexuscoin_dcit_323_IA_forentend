import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { cryptoAPI, tokenAPI } from '../api';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import './Home.css'; // Reuse home styles

function AddCrypto() {
    const [name, setName] = useState('');
    const [symbol, setSymbol] = useState('');
    const [price, setPrice] = useState('');
    const [image, setImage] = useState('');
    const [change24h, setChange24h] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setSuccess('');
        setLoading(true);

        try {
            // Check if user is authenticated (usually admin only, but we'll allow all for now)
            if (!tokenAPI.isAuthenticated()) {
                navigate('/signin');
                return;
            }

            if (!name || !symbol || !price || !image) {
                setError('Please fill in all required fields');
                setLoading(false);
                return;
            }

            const response = await cryptoAPI.addCrypto(name, symbol, price, image, change24h);
            
            if (response.success) {
                setSuccess('Cryptocurrency added successfully!');
                // Reset form
                setName('');
                setSymbol('');
                setPrice('');
                setImage('');
                setChange24h('');
                
                setTimeout(() => {
                    navigate('/explore');
                }, 2000);
            }
        } catch (err) {
            setError(err.message || 'Failed to add cryptocurrency. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="home-page">
            <Navbar />

            <main className="home-main">
                <section className="home-hero">
                    <div className="container">
                        <div style={{ maxWidth: '500px', margin: '0 auto' }}>
                            <div style={{ 
                                padding: '40px', 
                                backgroundColor: '#fff', 
                                borderRadius: '12px', 
                                boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
                                border: '1px solid #e0e0e0',
                                marginTop: '40px'
                            }}>
                                <h1 style={{ fontSize: '28px', fontWeight: '700', marginBottom: '10px', textAlign: 'center' }}>Add New Asset</h1>
                                <p style={{ fontSize: '14px', color: '#666', marginBottom: '30px', textAlign: 'center' }}>
                                    Fill in the details below to list a new cryptocurrency on the platform.
                                </p>

                                {error && (
                                    <div style={{ padding: '12px', backgroundColor: '#fee', color: '#c33', borderRadius: '6px', marginBottom: '20px', fontSize: '14px' }}>
                                        {error}
                                    </div>
                                )}

                                {success && (
                                    <div style={{ padding: '12px', backgroundColor: '#efe', color: '#3c3', borderRadius: '6px', marginBottom: '20px', fontSize: '14px' }}>
                                        {success}
                                    </div>
                                )}

                                <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                                    <div>
                                        <label style={{ display: 'block', fontSize: '14px', fontWeight: '600', marginBottom: '8px' }}>Asset Name *</label>
                                        <input 
                                            type="text" 
                                            placeholder="e.g. Bitcoin" 
                                            value={name}
                                            onChange={(e) => setName(e.target.value)}
                                            style={{ width: '100%', padding: '12px', borderRadius: '8px', border: '1px solid #ddd', fontSize: '16px' }}
                                            required
                                        />
                                    </div>

                                    <div>
                                        <label style={{ display: 'block', fontSize: '14px', fontWeight: '600', marginBottom: '8px' }}>Symbol *</label>
                                        <input 
                                            type="text" 
                                            placeholder="e.g. BTC" 
                                            value={symbol}
                                            onChange={(e) => setSymbol(e.target.value)}
                                            style={{ width: '100%', padding: '12px', borderRadius: '8px', border: '1px solid #ddd', fontSize: '16px' }}
                                            required
                                        />
                                    </div>

                                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
                                        <div>
                                            <label style={{ display: 'block', fontSize: '14px', fontWeight: '600', marginBottom: '8px' }}>Price (USD) *</label>
                                            <input 
                                                type="number" 
                                                step="0.000001"
                                                placeholder="0.00" 
                                                value={price}
                                                onChange={(e) => setPrice(e.target.value)}
                                                style={{ width: '100%', padding: '12px', borderRadius: '8px', border: '1px solid #ddd', fontSize: '16px' }}
                                                required
                                            />
                                        </div>
                                        <div>
                                            <label style={{ display: 'block', fontSize: '14px', fontWeight: '600', marginBottom: '8px' }}>24h Change (%)</label>
                                            <input 
                                                type="number" 
                                                step="0.01"
                                                placeholder="e.g. 2.5" 
                                                value={change24h}
                                                onChange={(e) => setChange24h(e.target.value)}
                                                style={{ width: '100%', padding: '12px', borderRadius: '8px', border: '1px solid #ddd', fontSize: '16px' }}
                                            />
                                        </div>
                                    </div>

                                    <div>
                                        <label style={{ display: 'block', fontSize: '14px', fontWeight: '600', marginBottom: '8px' }}>Icon / Image (Emoji or URL) *</label>
                                        <input 
                                            type="text" 
                                            placeholder="e.g. ₿ or https://..." 
                                            value={image}
                                            onChange={(e) => setImage(e.target.value)}
                                            style={{ width: '100%', padding: '12px', borderRadius: '8px', border: '1px solid #ddd', fontSize: '16px' }}
                                            required
                                        />
                                    </div>

                                    <button 
                                        type="submit" 
                                        disabled={loading}
                                        style={{ 
                                            marginTop: '10px',
                                            padding: '14px', 
                                            backgroundColor: '#0052ff', 
                                            color: '#fff', 
                                            border: 'none', 
                                            borderRadius: '8px', 
                                            fontWeight: '600', 
                                            fontSize: '16px',
                                            cursor: 'pointer',
                                            opacity: loading ? 0.7 : 1
                                        }}
                                    >
                                        {loading ? 'Adding Asset...' : 'List Asset on NexusCoin'}
                                    </button>
                                </form>
                            </div>
                        </div>
                    </div>
                </section>
            </main>
            <Footer />
        </div>
    );
}

export default AddCrypto;
