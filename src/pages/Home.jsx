import { Link } from 'react-router-dom';
import coinbaseLogo from '../assets/coinbase-logo-renamed.svg';
import Navbar from '../components/Navbar';
import './Home.css';

function Home() {
  return (
    <>
      {/* ====== HEADER ====== */}
      <Navbar />


      <main>
        {/* ====== HERO ====== */}
        <section className="hero" id="hero">
          <div className="container">
            <div className="hero-grid">
              <div className="hero-image">
                <img src="https://images.ctfassets.net/o10es7wu5gm1/4lbSrfvF333XkPz7WycixQ/afbeefb68eab9405594b2e9bfbb9a152/Hero__4_.png" alt="NexusCoin App - Crypto Portfolio" loading="eager" />
              </div>
              <div>
                <h1 className="hero-title">The future of<br />finance is here.</h1>
                <p className="hero-sub">Trade crypto and more on a platform you can trust.</p>
                <form className="hero-form" onSubmit={(e) => e.preventDefault()}>
                  <input className="hero-input" type="email" placeholder="satoshi@nakamoto.com" aria-label="Email address" id="email-signup" />
                  <button className="btn btn-primary" type="submit">Sign up</button>
                </form>
              </div>
              <p className="hero-disclaimer mt-0">Stocks and prediction markets not available in your jurisdiction.</p>

            </div>
          </div>
        </section>

        {/* ====== EXPLORE CRYPTO ====== */}
        <section className="explore" id="explore">
          <div className="container">
            <div className="explore-grid">
              <div>
                <h2 className="explore-title">Explore crypto like Bitcoin,<br />Ethereum, and Dogecoin.</h2>
                <p className="explore-sub">Simply and securely buy, sell, and manage hundreds of cryptocurrencies.</p>
                <a href="#" className="btn btn-dark">See more assets</a>
              </div>
              <div className="crypto-card">
                <div className="crypto-tabs">
                  <button className="crypto-tab active">Tradable</button>
                  <button className="crypto-tab">Top gainers</button>
                  <button className="crypto-tab">New on NexusCoin</button>
                </div>
                <div className="crypto-list">
                  <div className="crypto-row">
                    <div className="crypto-info">
                      <div className="crypto-icon btc">₿</div>
                      <div><div className="crypto-name">Bitcoin</div><div className="crypto-symbol">BTC</div></div>
                    </div>
                    <div className="crypto-price-col">
                      <div className="crypto-price">$87,431.36</div>
                      <div className="crypto-change up">▲ 2.65%</div>
                    </div>
                  </div>
                  <div className="crypto-row">
                    <div className="crypto-info">
                      <div className="crypto-icon eth">Ξ</div>
                      <div><div className="crypto-name">Ethereum</div><div className="crypto-symbol">ETH</div></div>
                    </div>
                    <div className="crypto-price-col">
                      <div className="crypto-price">$2,178.04</div>
                      <div className="crypto-change up">▲ 3.89%</div>
                    </div>
                  </div>
                  <div className="crypto-row">
                    <div className="crypto-info">
                      <div className="crypto-icon usdt">₮</div>
                      <div><div className="crypto-name">Tether</div><div className="crypto-symbol">USDT</div></div>
                    </div>
                    <div className="crypto-price-col">
                      <div className="crypto-price">$1.00</div>
                      <div className="crypto-change down">▼ 0.01%</div>
                    </div>
                  </div>
                  <div className="crypto-row">
                    <div className="crypto-info">
                      <div className="crypto-icon sol">◎</div>
                      <div><div className="crypto-name">Solana</div><div className="crypto-symbol">SOL</div></div>
                    </div>
                    <div className="crypto-price-col">
                      <div className="crypto-price">$138.72</div>
                      <div className="crypto-change up">▲ 4.12%</div>
                    </div>
                  </div>
                  <div className="crypto-row">
                    <div className="crypto-info">
                      <div className="crypto-icon xrp">✕</div>
                      <div><div className="crypto-name">XRP</div><div className="crypto-symbol">XRP</div></div>
                    </div>
                    <div className="crypto-price-col">
                      <div className="crypto-price">$2.28</div>
                      <div className="crypto-change up">▲ 5.71%</div>
                    </div>
                  </div>
                  <div className="crypto-row">
                    <div className="crypto-info">
                      <div className="crypto-icon doge">Ð</div>
                      <div><div className="crypto-name">Dogecoin</div><div className="crypto-symbol">DOGE</div></div>
                    </div>
                    <div className="crypto-price-col">
                      <div className="crypto-price">$0.1842</div>
                      <div className="crypto-change up">▲ 3.94%</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ====== ADVANCED TRADE ====== */}
        <section className="feature-section" id="advanced-trade">
          <div className="container">
            <div className="feature-grid reverse">
              <div>
                <div className="feature-label">Advanced Trade</div>
                <h2 className="feature-title">Powerful tools designed for the advanced trader.</h2>
                <p className="feature-sub">Access advanced charting, real-time order books, and an intuitive interface on NexusCoin Advanced.</p>
                <a href="#" className="btn btn-dark">Learn more</a>
              </div>
              <div className="chart-mock">
                <svg style={{ position: 'absolute', width: 0, height: 0 }}>
                  <defs>
                    <linearGradient id="blueGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                      <stop offset="0%" style={{ stopColor: '#0052FF', stopOpacity: 0.3 }} />
                      <stop offset="100%" style={{ stopColor: '#0052FF', stopOpacity: 0 }} />
                    </linearGradient>
                  </defs>
                </svg>
                <div className="chart-header">
                  <div>
                    <div className="chart-pair">BTC-USD</div>
                    <div className="chart-price-big">$87,431.36</div>
                    <span className="chart-change-tag positive">▲ +2.65%</span>
                  </div>
                  <div className="chart-time-tabs">
                    <span className="chart-time-tab">1H</span>
                    <span className="chart-time-tab active">1D</span>
                    <span className="chart-time-tab">1W</span>
                    <span className="chart-time-tab">1M</span>
                    <span className="chart-time-tab">1Y</span>
                  </div>
                </div>
                <div className="chart-grid-lines">
                  <div className="chart-grid-line"></div>
                  <div className="chart-grid-line"></div>
                  <div className="chart-grid-line"></div>
                  <div className="chart-grid-line"></div>
                  <div className="chart-grid-line"></div>
                </div>
                <div className="chart-line-container">
                  <svg viewBox="0 0 400 200" preserveAspectRatio="none">
                    <path className="area" d="M0,180 C30,160 60,140 90,120 C120,100 140,90 160,80 C180,70 200,110 230,100 C260,90 280,60 310,40 C340,20 360,30 400,10 L400,200 L0,200 Z" />
                    <path d="M0,180 C30,160 60,140 90,120 C120,100 140,90 160,80 C180,70 200,110 230,100 C260,90 280,60 310,40 C340,20 360,30 400,10" />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ====== NEXUSCOIN WALLET ====== */}
        <section className="feature-section alt-bg" id="wallet">
          <div className="container">
            <div className="feature-grid">
              <div className="wallet-card">
                <div className="wallet-stars">
                  <span className="wallet-star">★</span>
                  <span className="wallet-star">★</span>
                  <span className="wallet-star">★</span>
                  <span className="wallet-star">★</span>
                  <span className="wallet-star">★</span>
                </div>
                <div className="wallet-rating">4.7 out of 5 stars · 70K+ Reviews</div>
                <div className="wallet-app-preview">
                  <p style={{ fontSize: '12px', color: 'var(--gray-text)', marginBottom: '4px' }}>Total Balance</p>
                  <div className="wallet-balance">$4,283.19</div>
                  <p style={{ fontSize: '13px', color: 'var(--green)', fontWeight: 600 }}>+$127.42 (3.06%) ▲</p>
                  <div className="wallet-actions">
                    <div className="wallet-action" title="Send">↑</div>
                    <div className="wallet-action" title="Receive">↓</div>
                    <div className="wallet-action" title="Swap" style={{ background: 'var(--dark)' }}>⇄</div>
                  </div>
                </div>
              </div>
              <div>
                <div className="feature-label">NexusCoin Wallet</div>
                <h2 className="feature-title">Zero-trust, five-star reviews.</h2>
                <p className="feature-sub">The self-custody wallet with multi-chain support. Your keys, your crypto, your control.</p>
                <a href="#" className="btn btn-dark">Learn more</a>
              </div>
            </div>
          </div>
        </section>

        {/* ====== EARN CRYPTO ====== */}
        <section className="feature-section" id="earn">
          <div className="container">
            <div className="feature-grid reverse">
              <div>
                <div className="feature-label">NexusCoin Earn</div>
                <h2 className="feature-title">Countless ways to earn crypto with the Base App.</h2>
                <p className="feature-sub">Earn rewards, learn about new tokens, and start building your crypto portfolio — all for free.</p>
                <a href="#" className="btn btn-dark">Start earning</a>
              </div>
              <div className="earn-mock">
                <div className="earn-card-inner">
                  <div className="earn-reward">
                    <div className="earn-reward-icon">₿</div>
                    <div className="earn-reward-text">
                      <strong>Earn Bitcoin</strong>
                      <span className="earn-apy">Up to 6.00% APY</span>
                    </div>
                  </div>
                </div>
                <div className="earn-card-inner">
                  <div className="earn-reward">
                    <div className="earn-reward-icon" style={{ background: '#627EEA' }}>Ξ</div>
                    <div className="earn-reward-text">
                      <strong>Earn Ethereum</strong>
                      <span className="earn-apy">Up to 3.28% APY</span>
                    </div>
                  </div>
                </div>
                <div className="earn-card-inner">
                  <div className="earn-reward">
                    <div className="earn-reward-icon" style={{ background: '#2775CA' }}>$</div>
                    <div className="earn-reward-text">
                      <strong>Earn USDC</strong>
                      <span className="earn-apy">Up to 4.50% APY</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ====== CRYPTO BASICS ====== */}
        <section className="basics" id="learn">
          <div className="container">
            <div className="basics-header">
              <h2 className="basics-title">New to crypto?<br />Learn some<br /><span>crypto basics.</span></h2>
              <a href="#" className="btn btn-outline">View more →</a>
            </div>
            <div className="basics-grid">
              <a href="#" className="basics-card" id="basics-card-1">
                <div className="basics-card-img c1">
                  <svg width="80" height="80" viewBox="0 0 80 80" fill="none"><circle cx="40" cy="40" r="36" stroke="#0052FF" strokeWidth="3" fill="none" /><path d="M30 42L38 50L52 32" stroke="#0052FF" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" /></svg>
                </div>
                <div className="basics-card-body">
                  <h3 className="basics-card-title">What is the right crypto to invest in?</h3>
                  <p className="basics-card-desc">Understanding which cryptocurrency is right for you starts with research and understanding risk.</p>
                  <span className="basics-card-arrow">Learn more →</span>
                </div>
              </a>
              <a href="#" className="basics-card" id="basics-card-2">
                <div className="basics-card-img c2">
                  <svg width="80" height="80" viewBox="0 0 80 80" fill="none"><rect x="16" y="24" width="48" height="32" rx="4" stroke="#F7931A" strokeWidth="3" fill="none" /><circle cx="40" cy="40" r="8" stroke="#F7931A" strokeWidth="3" fill="none" /></svg>
                </div>
                <div className="basics-card-body">
                  <h3 className="basics-card-title">How to buy cryptocurrency safely and securely.</h3>
                  <p className="basics-card-desc">Tips for purchasing crypto on a trusted exchange and keeping your funds safe.</p>
                  <span className="basics-card-arrow">Learn more →</span>
                </div>
              </a>
              <a href="#" className="basics-card" id="basics-card-3">
                <div className="basics-card-img c3">
                  <svg width="80" height="80" viewBox="0 0 80 80" fill="none"><path d="M24 56V28L40 16L56 28V56H24Z" stroke="#09854f" strokeWidth="3" fill="none" strokeLinejoin="round" /><rect x="34" y="42" width="12" height="14" stroke="#09854f" strokeWidth="3" fill="none" /></svg>
                </div>
                <div className="basics-card-body">
                  <h3 className="basics-card-title">What is the best time to invest in crypto?</h3>
                  <p className="basics-card-desc">Timing strategies and long-term perspectives on cryptocurrency investing.</p>
                  <span className="basics-card-arrow">Learn more →</span>
                </div>
              </a>
            </div>
          </div>
        </section>

        {/* ====== TAKE CONTROL ====== */}
        <section className="take-control" id="take-control">
          <div className="container">
            <div className="icons-circle">
              <span className="coin-icon ci-cb">C</span>
              <span className="coin-icon ci-eth">Ξ</span>
              <span className="coin-icon ci-sol" style={{ fontSize: '16px' }}>◎</span>
              <span className="coin-icon ci-doge">Ð</span>
              <span className="coin-icon ci-btc">₿</span>
              <span className="coin-icon ci-usdc">$</span>
              <span className="coin-icon ci-ada">A</span>
            </div>
            <h2 className="take-control-title">Take control<br />of your money</h2>
            <p className="take-control-sub">NexusCoin makes it simple and safe to buy, sell, and hold cryptocurrency. Sign up today and start building your portfolio.</p>
            <a href="#" className="btn btn-primary">Sign up</a>
          </div>
        </section>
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
    </>
  );
}

export default Home;
