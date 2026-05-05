import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { cryptoAPI } from '../api';
import { cryptoAssets, topMovers, newOnCoinbase, marketStats } from '../data/cryptoData';
import coinbaseLogo from '../assets/coinbase-logo-renamed.svg';
import Navbar from '../components/Navbar';
import './Explore.css';

/* Tiny sparkline SVG component */
function Sparkline({ data, color = '#27ad75' }) {
    const max = Math.max(...data);
    const min = Math.min(...data);
    const range = max - min || 1;
    const w = 100;
    const h = 32;
    const points = data.map((v, i) =>
        `${(i / (data.length - 1)) * w},${h - ((v - min) / range) * h}`
    ).join(' ');
    return (
        <svg className="table-sparkline" viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="none">
            <polyline fill="none" stroke={color} strokeWidth="1.5" points={points} />
        </svg>
    );
}

function Explore() {
    const [activeFilter, setActiveFilter] = useState('all');
    const [searchQuery, setSearchQuery] = useState('');
    const [cryptos, setCryptos] = useState(cryptoAssets); // Fallback to local data
    const [gainers, setGainers] = useState(topMovers);
    const [newListings, setNewListings] = useState(newOnCoinbase);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    // Fetch cryptocurrencies from backend on mount
    useEffect(() => {
        const fetchCryptos = async () => {
            try {
                const response = await cryptoAPI.getAllCryptos();
                if (response.success && response.data.length > 0) {
                    setCryptos(response.data.map((crypto, index) => ({
                        ...crypto,
                        id: crypto._id,
                        icon: '🔹',
                        iconColor: '#e8f0fe',
                        sparkline: [100, 102, 98, 105, 101, 103],
                        marketCap: 'N/A',
                        volume: 'N/A',
                    })));
                }
            } catch (err) {
                console.log('Using fallback crypto data');
            }
        };

        const fetchGainers = async () => {
            try {
                const response = await cryptoAPI.getTopGainers();
                if (response.success && response.data.length > 0) {
                    setGainers(response.data.slice(0, 5));
                }
            } catch (err) {
                console.log('Using fallback gainers data');
            }
        };

        const fetchNewListings = async () => {
            try {
                const response = await cryptoAPI.getNewListings();
                if (response.success && response.data.length > 0) {
                    setNewListings(response.data.slice(0, 5));
                }
            } catch (err) {
                console.log('Using fallback new listings data');
            } finally {
                setLoading(false);
            }
        };

        fetchCryptos();
        fetchGainers();
        fetchNewListings();
    }, []);

    const filtered = cryptos.filter(a =>
        a.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        a.symbol.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const fmt = (n) => {
        if (!n) return 'N/A';
        if (n >= 1) return `$${Number(n).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
        return `$${Number(n).toFixed(4)}`;
    };

    return (
        <div className="explore-page">
            {/* ====== HEADER ====== */}
            <Navbar />


            <main>
                {/* ====== HERO ====== */}
                <section className="explore-hero">
                    <div className="container">
                        <div className="explore-hero-row">
                            <div>
                                <h1 className="explore-page-title">Explore crypto</h1>
                                <p className="explore-page-sub">NexusCoin Traders · {cryptos.length}+ CPFM ★</p>
                            </div>
                            <div className="explore-search">
                                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                                    <path d="M14 14L10 10M11.333 6.667a4.667 4.667 0 1 1-9.333 0 4.667 4.667 0 0 1 9.333 0z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                                </svg>
                                <input
                                    type="text"
                                    placeholder="Search for an asset"
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                />
                            </div>
                        </div>
                    </div>
                </section>

                {/* ====== MARKET STATS ====== */}
                <section className="market-stats">
                    <div className="container">
                        <h2 className="market-stats-title">Market stats</h2>
                        <div className="market-stats-grid">
                            <div className="stat-card">
                                <div className="stat-card-label">Total market cap</div>
                                <div className="stat-card-value">{marketStats.totalMarketCap.value}</div>
                                <div className={`stat-card-change ${marketStats.totalMarketCap.direction}`}>
                                    {marketStats.totalMarketCap.direction === 'up' ? '▲' : '▼'} {marketStats.totalMarketCap.change}%
                                </div>
                            </div>
                            <div className="stat-card">
                                <div className="stat-card-label">BTC dominance</div>
                                <div className="stat-card-value">{marketStats.btcDominance.value}</div>
                                <div className={`stat-card-change ${marketStats.btcDominance.direction}`}>
                                    {marketStats.btcDominance.direction === 'up' ? '▲' : '▼'} {marketStats.btcDominance.change}%
                                </div>
                            </div>
                            <div className="stat-card">
                                <div className="stat-card-label">24h trading volume</div>
                                <div className="stat-card-value">{marketStats.tradingVolume.value}</div>
                                <div className={`stat-card-change ${marketStats.tradingVolume.direction}`}>
                                    {marketStats.tradingVolume.direction === 'up' ? '▲' : '▼'} {marketStats.tradingVolume.change}%
                                </div>
                            </div>
                            <div className="stat-card">
                                <div className="stat-card-label">BTC price</div>
                                <div className="stat-card-value">{marketStats.btcPrice.value}</div>
                                <div className={`stat-card-change ${marketStats.btcPrice.direction}`}>
                                    {marketStats.btcPrice.direction === 'up' ? '▲' : '▼'} {marketStats.btcPrice.change}%
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* ====== CONTENT: TABLE + SIDEBAR ====== */}
                <div className="container">
                    <div className="explore-content">
                        {/* LEFT: CRYPTO TABLE */}
                        <div>
                            <div className="table-header">
                                <h2 className="table-title">
                                    Crypto market prices
                                    <span>{cryptos.length} assets</span>
                                </h2>
                                <div className="table-filters">
                                    <button className={`table-filter ${activeFilter === 'all' ? 'active' : ''}`} onClick={() => setActiveFilter('all')}>All assets</button>
                                    <button className={`table-filter ${activeFilter === 'gainers' ? 'active' : ''}`} onClick={() => setActiveFilter('gainers')}>Gainers</button>
                                    <button className={`table-filter ${activeFilter === 'losers' ? 'active' : ''}`} onClick={() => setActiveFilter('losers')}>Losers</button>
                                </div>
                            </div>
                            <table className="crypto-table">
                                <thead>
                                    <tr>
                                        <th>#</th>
                                        <th>Asset</th>
                                        <th>Market price</th>
                                        <th>Chart</th>
                                        <th>Change</th>
                                        <th>Mkt cap</th>
                                        <th>Volume</th>
                                        <th>Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {loading ? (
                                        <tr><td colSpan="8" style={{ textAlign: 'center', padding: '20px' }}>Loading cryptos...</td></tr>
                                    ) : filtered
                                        .filter((a) => {
                                            const change = a.change24h || a.change || 0;
                                            if (activeFilter === 'gainers') return change > 0;
                                            if (activeFilter === 'losers') return change < 0;
                                            return true;
                                        })
                                        .map((asset, i) => (
                                            <tr key={asset._id || asset.id}>
                                                <td className="table-asset-rank">{i + 1}</td>
                                                <td>
                                                    <div className="table-asset">
                                                        <div className="table-asset-icon" style={{ background: asset.iconColor }}>{asset.icon}</div>
                                                        <div>
                                                            <div className="table-asset-name">{asset.name}</div>
                                                            <div className="table-asset-symbol">{asset.symbol}</div>
                                                        </div>
                                                    </div>
                                                </td>
                                                <td>{fmt(asset.price)}</td>
                                                <td>
                                                    <Sparkline data={asset.sparkline || [100, 102, 98, 105, 101, 103]} color={(asset.change24h || asset.change || 0) >= 0 ? '#27ad75' : '#f0616d'} />
                                                </td>
                                                <td className={`table-change ${(asset.change24h || asset.change || 0) >= 0 ? 'up' : 'down'}`}>
                                                    {(asset.change24h || asset.change || 0) >= 0 ? '▲' : '▼'} {Math.abs(asset.change24h || asset.change || 0)}%
                                                </td>
                                                <td>{asset.marketCap || 'N/A'}</td>
                                                <td>{asset.volume || 'N/A'}</td>
                                                <td><button className="trade-btn">Trade</button></td>
                                            </tr>
                                        ))}
                                </tbody>
                            </table>

                            {/* Pagination */}
                            <div className="pagination">
                                <button className="page-btn active">1</button>
                                <button className="page-btn">2</button>
                                <button className="page-btn">3</button>
                                <button className="page-btn">→</button>
                            </div>
                        </div>

                        {/* RIGHT: SIDEBAR */}
                        <aside>
                            {/* Top Movers */}
                            <div className="sidebar-widget">
                                <div className="sidebar-title">
                                    Top movers
                                    <a href="#">→</a>
                                </div>
                                {gainers.slice(0, 5).map((m) => (
                                    <div className="mover-row" key={m._id || m.symbol}>
                                        <div className="mover-icon" style={{ background: m.iconColor || '#e8f0fe' }}>{m.icon || '🔹'}</div>
                                        <div>
                                            <div className="mover-name">{m.name}</div>
                                            <div className="mover-symbol">{m.symbol}</div>
                                        </div>
                                        <div className={`mover-change ${(m.change24h || m.change || 0) >= 0 ? 'up' : 'down'}`}>
                                            {(m.change24h || m.change || 0) >= 0 ? '▲' : '▼'} {Math.abs(m.change24h || m.change || 0)}%
                                        </div>
                                    </div>
                                ))}
                            </div>

                            {/* New on NexusCoin */}
                            <div className="sidebar-widget">
                                <div className="sidebar-title">
                                    New on NexusCoin
                                    <a href="#">→</a>
                                </div>
                                {newOnCoinbase.map((a) => (
                                    <div className="new-asset-row" key={a.symbol}>
                                        <div className="new-asset-icon" style={{ background: a.iconColor }}>{a.icon}</div>
                                        <div>
                                            <div className="new-asset-name">{a.name}</div>
                                            <div className="new-asset-symbol">{a.symbol}</div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </aside>
                    </div>

                    {/* ====== CTA BANNER ====== */}
                    <div className="explore-cta">
                        <div className="explore-cta-content">
                            <h2 className="explore-cta-title">Create a NexusCoin account to trade crypto. It&rsquo;s quick, easy, and secure.</h2>
                            <a href="#" className="btn btn-primary">Start Trading →</a>
                        </div>
                        <div className="explore-cta-visual">
                            <svg width="120" height="80" viewBox="0 0 120 80" fill="none">
                                <rect x="10" y="10" width="40" height="60" rx="6" stroke="white" strokeWidth="2" fill="none" />
                                <rect x="70" y="20" width="40" height="40" rx="6" stroke="white" strokeWidth="2" fill="none" />
                                <line x1="50" y1="40" x2="70" y2="40" stroke="white" strokeWidth="2" />
                            </svg>
                        </div>
                    </div>
                </div>
            </main>

            {/* ====== FOOTER ====== */}
            <footer className="footer" id="footer">
                <div className="container">
                    <div className="footer-grid">
                        <div className="footer-brand">
                            <div className="logo">
                                <img src={coinbaseLogo} alt="NexusCoin" width="28" height="28" />
                                <span>NexusCoin</span>
                            </div>
                            <p>© 2026 NexusCoin</p>
                        </div>
                        <div className="footer-col">
                            <h4 className="footer-col-title">Company</h4>
                            <ul>
                                <li><a href="#">About</a></li>
                                <li><a href="#">Careers</a></li>
                                <li><a href="#">Affiliates</a></li>
                                <li><a href="#">Blog</a></li>
                                <li><a href="#">Press</a></li>
                                <li><a href="#">Security</a></li>
                            </ul>
                        </div>
                        <div className="footer-col">
                            <h4 className="footer-col-title">Learn</h4>
                            <ul>
                                <li><a href="#">Buy Bitcoin</a></li>
                                <li><a href="#">Buy Ethereum</a></li>
                                <li><a href="#">Buy Solana</a></li>
                                <li><a href="#">Crypto Basics</a></li>
                                <li><a href="#">Tips &amp; Tutorials</a></li>
                                <li><a href="#">Market Updates</a></li>
                            </ul>
                        </div>
                        <div className="footer-col">
                            <h4 className="footer-col-title">Individuals</h4>
                            <ul>
                                <li><a href="#">Buy &amp; Sell</a></li>
                                <li><a href="#">Earn</a></li>
                                <li><a href="#">Card</a></li>
                                <li><a href="#">Wallet</a></li>
                                <li><a href="#">NFT</a></li>
                                <li><a href="#">Prices</a></li>
                            </ul>
                        </div>
                        <div className="footer-col">
                            <h4 className="footer-col-title">Businesses</h4>
                            <ul>
                                <li><a href="#">Prime</a></li>
                                <li><a href="#">Commerce</a></li>
                                <li><a href="#">Exchange</a></li>
                                <li><a href="#">International</a></li>
                                <li><a href="#">Asset Hub</a></li>
                                <li><a href="#">Cloud</a></li>
                            </ul>
                        </div>
                        <div className="footer-col">
                            <h4 className="footer-col-title">Developers</h4>
                            <ul>
                                <li><a href="#">Base</a></li>
                                <li><a href="#">Node</a></li>
                                <li><a href="#">Wallet SDK</a></li>
                                <li><a href="#">CDP</a></li>
                                <li><a href="#">Status</a></li>
                                <li><a href="#">Documentation</a></li>
                            </ul>
                        </div>
                    </div>
                    <div className="footer-bottom">
                        <p>© 2026 NexusCoin. All rights reserved. Legal &amp; Privacy · Cookie Policy · Cookie Preferences</p>
                        <div className="footer-socials">
                            <a href="#" title="Twitter" aria-label="Twitter">𝕏</a>
                            <a href="#" title="Instagram" aria-label="Instagram">📷</a>
                            <a href="#" title="Facebook" aria-label="Facebook">f</a>
                            <a href="#" title="YouTube" aria-label="YouTube">▶</a>
                            <a href="#" title="LinkedIn" aria-label="LinkedIn">in</a>
                        </div>
                    </div>
                </div>
            </footer>
        </div>
    );
}

export default Explore;
