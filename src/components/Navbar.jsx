import { useState, useRef, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { authAPI } from '../api';
import coinbaseLogo from '../assets/coinnexus-logo.svg';
import individualPromoImg from '../assets/individual-promo.png';
import './Navbar.css';

/* Replace with actual imports later once added */
// import businessesPromoImg from '../assets/businesses-ddpi.png';
// import institutionsPromoImg from '../assets/institutions-ddpi.png';
// import developersPromoImg from '../assets/developers-ddpi.png';
// import companyPromoImg from '../assets/company-ddpi.png';

/* ── Dropdown data for each nav item ── */
const navDropdowns = {
    Individuals: {
        columns: [
            {
                items: [
                    { icon: '◎', name: 'Buy and sell', desc: 'Buy, sell, and use crypto', path: '/' },
                    { icon: '■', name: 'Base App', desc: 'Post, earn, trade, and chat, all in one place', path: '/' },
                    { icon: '◈', name: 'Nexuscoin One', desc: 'Get zero trading fees and more', path: '/' },
                    { icon: '◉', name: 'Private Client', desc: 'For trusts, family offices, UHNWIs', path: '/' },
                    { icon: '⌁', name: 'Onchain', desc: 'Dive into the world of onchain apps', path: '/' },
                    { icon: '◉', name: 'Learn', desc: 'Crypto tips and guides', path: '/' },
                ],
            },
            {
                items: [
                    { icon: '⊞', name: 'Advanced', desc: 'Professional-grade trading tools', path: '/' },
                    { icon: '%', name: 'Earn', desc: 'Stake your crypto and earn rewards', path: '/' },
                    { icon: '⊛', name: 'Nexuscoin Wealth', desc: 'Institutional-grade services for UHNW', path: '/' },
                    { icon: '▣', name: 'Credit Card', desc: 'Earn up to 4% bitcoin back', path: '/' },
                    { icon: '▤', name: 'Debit Card', desc: 'Spend crypto, get crypto back', path: '/' },
                ],
            },
        ],
        promo: {
            title: "System Update 2025\nThe next chapter of Nexuscoin.",
            cta: 'Learn more',
            image: individualPromoImg,
        },
    },
    Businesses: {
        columns: [
            {
                items: [
                    { icon: '⌂', name: 'Business', desc: 'Crypto trading and payments for startups and SMBs', path: '/' },
                    { icon: '⊞', name: 'Asset Listings', desc: 'List your asset on NexusCoin', path: '/add-crypto' },
                ],
            },
            {
                items: [
                    { icon: '▤', name: 'Payments', desc: 'The stablecoin payments stack for commerce platforms', path: '/' },
                    { icon: '↻', name: 'Token Manager', desc: 'The platform for token distributions, vesting, and lockups', path: '/' },
                ],
            },
        ],
        promo: {
            title: "Commerce Payments Protocol\nA new standard for onchain payments.",
            cta: 'Go to Payments',
            image: null, // Swap with businessesPromoImg
        },
    },
    Institutions: {
        columns: [
            {
                title: 'Prime',
                items: [
                    { icon: '◎', name: 'Trading and Financing', desc: 'Professional prime brokerage services', path: '/' },
                    { icon: '◈', name: 'Custody', desc: 'Securely store all your digital assets', path: '/' },
                    { icon: '%', name: 'Staking', desc: 'Explore staking across our products', path: '/' },
                    { icon: '⊡', name: 'Onchain Wallet', desc: 'Institutional-grade wallet to get onchain', path: '/' },
                ],
            },
            {
                title: 'Markets',
                items: [
                    { icon: '⊞', name: 'Exchange', desc: 'Spot markets for high-frequency trading', path: '/' },
                    { icon: '⊛', name: 'International Exchange', desc: 'Access perpetual futures markets', path: '/' },
                    { icon: '⊠', name: 'Derivatives Exchange', desc: 'Trade an accessible futures market', path: '/' },
                    { icon: '◉', name: 'Verified Pools', desc: 'Transparent, verified liquidity pools', path: '/' },
                ],
            },
        ],
        promo: {
            title: "Our clients\nTrusted by institutions and government.",
            cta: 'Learn more',
            image: null, // Swap with institutionsPromoImg
        },
    },
    Developers: {
        columns: [
            {
                title: 'Nexuscoin Developer Platform',
                items: [
                    { icon: '◎', name: 'Payments', desc: 'Fast and global stablecoin payments with a single integration', path: '/' },
                    { icon: '⌁', name: 'Trading', desc: 'Launch crypto trading and custody for your users', path: '/' },
                    { icon: '⌂', name: 'Wallets', desc: 'Deploy customizable and scalable wallets for your business', path: '/' },
                    { icon: '⊛', name: 'Stablecoins', desc: 'Access USDC and Nexuscoin Custom Stablecoins', path: '/' },
                ],
            },
            {
                title: 'Solutions for any company',
                items: [
                    { icon: '⊞', name: 'Banks & Brokerages', desc: 'Secure, regulated offerings for retail, private banking, & institutional clients', path: '/' },
                    { icon: '▤', name: 'Payment Firms', desc: 'Near-instant, low-cost, global payment rails for modern providers', path: '/' },
                    { icon: '◉', name: 'Startups', desc: "Launch your business with the world's leader in crypto", path: '/' },
                ],
            },
        ],
        promo: {
            title: "World class crypto infrastructure. Discover Nexuscoin's complete crypto-as-a-service platform.",
            cta: 'Learn more',
            image: null, // Swap with developersPromoImg
        },
    },
    Company: {
        columns: [
            {
                items: [
                    { icon: 'ⓘ', name: 'About', desc: 'Powering the crypto economy', path: '/' },
                    { icon: '⊡', name: 'Affiliates', desc: 'Help introduce the world to crypto', path: '/' },
                    { icon: '▤', name: 'Blog', desc: 'Read the latest from Nexuscoin', path: '/' },
                ],
            },
            {
                items: [
                    { icon: '⌂', name: 'Careers', desc: 'Work with us', path: '/' },
                    { icon: '▣', name: 'Support', desc: 'Find answers to your questions', path: '/' },
                    { icon: '◈', name: 'Security', desc: 'The most trusted & secure', path: '/' },
                ],
            },
        ],
        promo: {
            title: "Learn all about Nexuscoin:\nWe're building the open financial system.",
            cta: 'Create your account',
            image: null, // Swap with companyPromoImg
        },
    },
};

const dropdownKeys = ['Individuals', 'Businesses', 'Institutions', 'Developers', 'Company'];

export default function Navbar() {
    const [openMenu, setOpenMenu] = useState(null);
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const navigate = useNavigate();
    const timeoutRef = useRef(null);

    /* Close on Escape */
    useEffect(() => {
        const handleKey = (e) => { if (e.key === 'Escape') setOpenMenu(null); };
        window.addEventListener('keydown', handleKey);
        return () => window.removeEventListener('keydown', handleKey);
    }, []);

    // Determine auth state from server-side cookie session.
    useEffect(() => {
        let isMounted = true;
        const checkAuth = async () => {
            try {
                await authAPI.getProfile();
                if (isMounted) setIsAuthenticated(true);
            } catch {
                if (isMounted) setIsAuthenticated(false);
            }
        };
        checkAuth();
        return () => {
            isMounted = false;
        };
    }, []);

    const handleEnter = (key) => {
        clearTimeout(timeoutRef.current);
        setOpenMenu(key);
    };

    const handleLeave = () => {
        timeoutRef.current = setTimeout(() => setOpenMenu(null), 150);
    };

    const handleLogout = async () => {
        try {
            await authAPI.logout();
            setIsAuthenticated(false);
            navigate('/signin');
        } catch (err) {
            console.error('Logout failed:', err);
        }
    };

    return (
        <header className="header" id="header">
            <div className="container header-inner">
                <div className="header-left">
                    <Link to="/" className="logo" title="NexusCoin Home">
                        <img src={coinbaseLogo} alt="NexusCoin" width="28" height="28" />
                    </Link>

                    <nav className="nav-links">
                        {/* Explore — simple link, no dropdown */}
                        <Link to="/explore" className="nav-item-label">Explore</Link>

                        {/* Dropdown nav items */}
                        {dropdownKeys.map((key) => {
                            const data = navDropdowns[key];
                            const isOpen = openMenu === key;
                            return (
                                <div
                                    className={`nav-item ${isOpen ? 'open' : ''}`}
                                    key={key}
                                    onMouseEnter={() => handleEnter(key)}
                                    onMouseLeave={handleLeave}
                                >
                                    <button className="nav-item-label" aria-expanded={isOpen}>
                                        {key}
                                    </button>

                                    <div className="nav-dropdown" onMouseEnter={() => handleEnter(key)} onMouseLeave={handleLeave}>
                                        <div className="nav-dropdown-inner">
                                            {/* Link columns */}
                                            {data.columns.map((col, ci) => (
                                                <div className="dropdown-col" key={ci}>
                                                    {col.title && (
                                                        <div className="dropdown-col-title">
                                                            {col.title} <span className="arrow">›</span>
                                                        </div>
                                                    )}
                                                    {col.items.map((item) => (
                                                        <Link to={item.path || "#"} className="dropdown-link" key={item.name} onClick={() => setOpenMenu(null)}>
                                                            <div className="dropdown-link-icon">{item.icon}</div>
                                                            <div className="dropdown-link-text">
                                                                <span className="dropdown-link-name">{item.name}</span>
                                                                <span className="dropdown-link-desc">{item.desc}</span>
                                                            </div>
                                                        </Link>
                                                    ))}
                                                </div>
                                            ))}

                                            {/* Promo card */}
                                            {data.promo && (
                                                <div className="dropdown-promo">
                                                    <div className="dropdown-promo-image">
                                                        {data.promo.image ? (
                                                            <img src={data.promo.image} alt={data.promo.title.split('\n')[0]} />
                                                        ) : (
                                                            <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
                                                                <path d="M20.032 28.5c-4.705 0-8.516-3.804-8.516-8.5s3.81-8.5 8.516-8.5a8.51 8.51 0 0 1 8.388 7.083H37C36.276 9.857 28.96 3 20.032 3 10.629 3 3 10.615 3 20s7.629 17 17.032 17C28.959 37 36.276 30.143 37 21.417h-8.58a8.51 8.51 0 0 1-8.388 7.083" fill="white" />
                                                            </svg>
                                                        )}
                                                    </div>
                                                    <div className="dropdown-promo-text">
                                                        <div className="dropdown-promo-title">{data.promo.title}</div>
                                                        <a href="#" className="dropdown-promo-cta">{data.promo.cta}</a>
                                                    </div>
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </nav>
                </div>

                <div className="header-right">
                    {isAuthenticated ? (
                        <>
                            <Link to="/profile" className="btn btn-outline">My Profile</Link>
                            <button onClick={handleLogout} className="btn btn-primary" style={{ cursor: 'pointer' }}>Logout</button>
                        </>
                    ) : (
                        <>
                            <Link to="/signin" className="btn btn-outline">Sign in</Link>
                            <Link to="/signup" className="btn btn-primary">Sign up</Link>
                        </>
                    )}
                </div>
            </div>

            {/* Backdrop to close on click-away */}
            {openMenu && <div className="nav-backdrop" onClick={() => setOpenMenu(null)} />}
        </header>
    );
}
