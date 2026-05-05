import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { authAPI, tokenAPI } from '../api';
import coinbaseLogo from '../assets/coinbase-logo-renamed.svg';
import './Auth.css';

function SignIn() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [successMessage, setSuccessMessage] = useState('');
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setSuccessMessage('');
        setLoading(true);

        try {
            if (!email.trim() || !password.trim()) {
                setError('Please fill in all fields');
                setLoading(false);
                return;
            }

            const response = await authAPI.login(email, password);
            
            if (response.success) {
                // Save token
                tokenAPI.setToken(response.token);
                setSuccessMessage('Login successful! Redirecting to home...');
                
                setTimeout(() => {
                    navigate('/profile');
                }, 1500);
            }
        } catch (err) {
            setError(err.message || 'Login failed. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="auth-page">
            {/* Minimal auth header */}
            <div className="auth-header">
                <Link to="/">
                    <svg viewBox="0 0 48 48" width="32" height="32" xmlns="http://www.w3.org/2000/svg">
                        <path d="M24,36c-6.63,0-12-5.37-12-12s5.37-12,12-12c5.94,0,10.87,4.33,11.82,10h12.09C46.89,9.68,36.58,0,24,0 C10.75,0,0,10.75,0,24s10.75,24,24,24c12.58,0,22.89-9.68,23.91-22H35.82C34.87,31.67,29.94,36,24,36z" fill="#FFFFFF" />
                    </svg>
                </Link>
            </div>

            <div className="auth-body">
                <form className="auth-card" onSubmit={handleSubmit}>
                    {/* Title */}
                    <div>
                        <h1 className="auth-title">Sign in to NexusCoin</h1>
                        <p className="auth-subtitle">Not your device? Use a private or incognito window to sign in.</p>
                        <p style={{ 
                            fontSize: '13px', 
                            color: '#d93025', 
                            fontWeight: '600', 
                            marginTop: '8px', 
                            textAlign: 'center',
                            backgroundColor: '#fce8e6',
                            padding: '8px',
                            borderRadius: '4px'
                        }}>
                            🔒 Demo app – do not use your real password
                        </p>
                    </div>

                    {/* Error message */}
                    {error && (
                        <div style={{
                            padding: '10px',
                            marginBottom: '15px',
                            backgroundColor: '#fee',
                            color: '#c33',
                            borderRadius: '4px',
                            fontSize: '14px'
                        }}>
                            {error}
                        </div>
                    )}

                    {/* Success message */}
                    {successMessage && (
                        <div style={{
                            padding: '10px',
                            marginBottom: '15px',
                            backgroundColor: '#efe',
                            color: '#3c3',
                            borderRadius: '4px',
                            fontSize: '14px'
                        }}>
                            {successMessage}
                        </div>
                    )}

                    {/* Email field */}
                    <div className="auth-field">
                        <label className="auth-label" htmlFor="signin-email">Email</label>
                        <input
                            className="auth-input"
                            id="signin-email"
                            type="email"
                            placeholder="Your email address"
                            autoComplete="username"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            disabled={loading}
                        />
                    </div>

                    {/* Password field */}
                    <div className="auth-field">
                        <label className="auth-label" htmlFor="signin-password">Password</label>
                        <div className="auth-password-wrapper">
                            <input
                                className="auth-input"
                                id="signin-password"
                                type={showPassword ? 'text' : 'password'}
                                placeholder="Your password"
                                autoComplete="current-password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                disabled={loading}
                            />
                            <button
                                type="button"
                                className="auth-password-toggle"
                                onClick={() => setShowPassword(!showPassword)}
                                aria-label={showPassword ? 'Hide password' : 'Show password'}
                                disabled={loading}
                            >
                                {showPassword ? 'Hide' : 'Show'}
                            </button>
                        </div>
                    </div>

                    {/* Continue */}
                    <button
                        className="auth-btn-primary"
                        type="submit"
                        disabled={!email.trim() || !password.trim() || loading}
                    >
                        {loading ? 'Signing in...' : 'Continue'}
                    </button>

                    {/* Divider */}
                    <div className="auth-divider">
                        <div className="auth-divider-line" />
                        <span className="auth-divider-text">or</span>
                        <div className="auth-divider-line" />
                    </div>

                    {/* OAuth */}
                    <div className="auth-oauth">
                        <button type="button" className="auth-btn-secondary">
                            <svg width="17" height="17" viewBox="0 0 17 17" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path fillRule="evenodd" clipRule="evenodd" d="M16.18 8.577c0-.567-.051-1.113-.146-1.636H8.5v3.094h4.306c-.186 1-.75 1.847-1.596 2.414v1.964h2.585c1.513-1.393 2.385-3.444 2.385-5.836z" fill="currentColor" />
                                <path fillRule="evenodd" clipRule="evenodd" d="M8.5 16.395c2.16 0 3.971-.716 5.295-1.938l-2.586-2.008c-.716.48-1.632.764-2.709.764-2.083 0-3.847-1.407-4.476-3.298H1.351v2.073c1.316 2.614 4.022 4.407 7.149 4.407z" fill="currentColor" />
                                <path fillRule="evenodd" clipRule="evenodd" d="M4.024 9.915A4.965 4.965 0 013.773 8.395c0-.527.091-1.04.251-1.52V4.802H1.351A8.383 8.383 0 00.5 8.395c0 1.291.309 2.513.851 3.593l2.673-2.073z" fill="currentColor" />
                                <path fillRule="evenodd" clipRule="evenodd" d="M8.5 3.577c1.175 0 2.23.404 3.058 1.196l2.295-2.294C12.467 1.188 10.656.395 8.5.395c-3.127 0-5.833 1.793-7.149 4.407l2.673 2.073C4.653 4.984 6.417 3.577 8.5 3.577z" fill="currentColor" />
                            </svg>
                            Sign in with Google
                        </button>

                        <button type="button" className="auth-btn-secondary">
                            <svg width="16" height="17" viewBox="0 0 16 17" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M14.187 13.178c-.232.535-.507 1.028-.825 1.482-.433.618-.788 1.046-1.062 1.284-.424.39-.878.59-1.365.601-.349 0-.77-.1-1.26-.301-.492-.2-.944-.3-1.357-.3-.433 0-.898.1-1.396.3-.5.202-.901.307-1.208.318-.467.02-.932-.186-1.396-.617-.296-.259-.667-.702-1.111-1.33-.476-.67-.868-1.447-1.174-2.333-.329-.957-.494-1.883-.494-2.78 0-1.028.222-1.914.667-2.657.35-.596.815-1.067 1.397-1.412.582-.346 1.211-.522 1.888-.533.37 0 .856.115 1.46.34.602.226.989.34 1.158.34.127 0 .557-.135 1.285-.401.689-.248 1.27-.35 1.746-.311 1.29.104 2.26.613 2.904 1.529-1.154.699-1.725 1.678-1.714 2.934.011.978.366 1.793 1.063 2.44.316.3.669.532 1.062.697-.085.247-.175.484-.271.711zM11.228 1.535c0 .767-.28 1.483-.839 2.146-.673.788-1.488 1.243-2.372 1.171a2.387 2.387 0 01-.018-.29c0-.737.321-1.525.889-2.17.284-.326.645-.597 1.084-.813.436-.213.85-.331 1.238-.352.012.103.018.206.018.308z" fill="currentColor" />
                            </svg>
                            Sign in with Apple
                        </button>
                    </div>

                    {/* Forgot password */}
                    <div style={{ textAlign: 'center' }}>
                        <a href="#" style={{ color: '#578bfa', fontSize: '14px', fontWeight: 600, textDecoration: 'none' }}>
                            Forgot password?
                        </a>
                    </div>

                    {/* Switch to sign up */}
                    <p className="auth-switch">
                        Don&rsquo;t have an account?{' '}
                        <Link to="/signup">Sign up</Link>
                    </p>

                    {/* Legal */}
                    <p className="auth-legal">
                        This site is protected by reCAPTCHA and the Google{' '}
                        <a href="#" target="_blank" rel="noopener noreferrer">Privacy Policy</a> and{' '}
                        <a href="#" target="_blank" rel="noopener noreferrer">Terms of Service</a> apply.
                    </p>
                </form>
            </div>
        </div>
    );
}

export default SignIn;

