import React from 'react';
import coinbaseLogo from '../assets/coinbase-logo-renamed.svg';

const Footer = () => {
  return (
    <footer className="footer" id="footer" style={{ borderTop: '1px solid #e0e0e0', marginTop: '60px' }}>
      <div className="container">
        {/* DISCLOSURE BANNER */}
        <div style={{
          backgroundColor: '#f8f9fa',
          padding: '20px',
          borderRadius: '8px',
          marginBottom: '40px',
          border: '1px solid #ddd',
          textAlign: 'center'
        }}>
          <p style={{ margin: 0, color: '#666', fontSize: '14px', lineHeight: '1.6' }}>
            <strong>⚠️ IMPORTANT DISCLAIMER:</strong> This is a <strong>demo project</strong> for educational purposes. 
            <strong> Do not enter real personal information, actual bank details, or your real-world passwords.</strong> 
            This application is for demonstration only and does not process real financial transactions.
          </p>
        </div>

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
              <li><a href="#">Tips & Tutorials</a></li>
              <li><a href="#">Market Updates</a></li>
            </ul>
          </div>
          <div className="footer-col">
            <h4 className="footer-col-title">Individuals</h4>
            <ul>
              <li><a href="#">Buy & Sell</a></li>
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
          <p>© 2026 NexusCoin. All rights reserved. Legal & Privacy · Cookie Policy · Cookie Preferences</p>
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
  );
};

export default Footer;
