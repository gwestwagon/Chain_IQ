import React, { useState, useContext, useEffect } from 'react';
import { Navigate, useNavigate, useLocation } from 'react-router-dom';
import { DataContext } from './contexts/DataContext';

const LoginPage = () => {
  const { currentUser, login, register } = useContext(DataContext);
  const navigate = useNavigate();
  const location = useLocation();
  const [mode, setMode] = useState('login');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const searchParams = new URLSearchParams(location.search);
  const clientEmail = searchParams.get('clientEmail') || '';
  const clientName = searchParams.get('clientName') || '';
  const autoLogin = searchParams.get('autoLogin') === '1';

  useEffect(() => {
    setError('');
  }, [mode]);

  useEffect(() => {
    if (clientEmail) {
      setEmail(clientEmail);
      if (clientName) {
        setName(clientName);
      }
    }
  }, [clientEmail, clientName]);

  useEffect(() => {
    if (!autoLogin || currentUser || !clientEmail) return;

    const performAutoLogin = async () => {
      setLoading(true);
      try {
        await login(clientEmail, 'password123');
        navigate('/dashboard');
      } catch (loginError) {
        if (loginError?.message?.includes('Invalid email or password')) {
          const derivedName = clientName || clientEmail.split('@')[0].replace(/[._-]/g, ' ');
          try {
            await register({ name: derivedName, email: clientEmail, password: 'password123' });
            navigate('/dashboard');
          } catch (registerError) {
            setError(registerError?.message || 'Unable to create a simulated client account.');
          }
        } else {
          setError(loginError?.message || 'Unable to sign in the client.');
        }
      } finally {
        setLoading(false);
      }
    };

    performAutoLogin();
  }, [autoLogin, clientEmail, clientName, currentUser, login, navigate, register]);

  if (currentUser) {
    return <Navigate to="/dashboard" replace />;
  }

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');
    setLoading(true);

    try {
      if (mode === 'login') {
        await login(email, password);
      } else {
        await register({ name, email, password });
      }
      navigate('/dashboard');
    } catch (loginError) {
      setError(loginError?.message || 'Something went wrong.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '32px', background: '#0b1220', color: '#f8fafc' }}>
      <div style={{ width: '100%', maxWidth: '440px', background: '#111827', border: '1px solid rgba(148, 163, 184, 0.15)', borderRadius: '24px', padding: '36px', boxShadow: '0 30px 70px rgba(0,0,0,0.35)' }}>
        <div style={{ marginBottom: '28px' }}>
          <h1 style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>{mode === 'login' ? 'Login to Chain-IQ' : 'Create your account'}</h1>
          <p style={{ color: '#cbd5e1', lineHeight: 1.7 }}>
            {mode === 'login'
              ? 'Sign in with a simulated account. No database is required to use this demo.'
              : 'Register a new demo account that will persist in your browser until storage is cleared.'}
          </p>
        </div>

        <div style={{ display: 'flex', gap: '10px', marginBottom: '24px' }}>
          <button
            type="button"
            onClick={() => setMode('login')}
            style={{
              flex: 1,
              padding: '12px 16px',
              borderRadius: '12px',
              border: mode === 'login' ? '1px solid #fbbf24' : '1px solid transparent',
              background: mode === 'login' ? '#fbbf24' : '#111827',
              color: mode === 'login' ? '#0f172a' : '#f8fafc',
              cursor: 'pointer',
            }}
          >
            Login
          </button>
          <button
            type="button"
            onClick={() => setMode('signup')}
            style={{
              flex: 1,
              padding: '12px 16px',
              borderRadius: '12px',
              border: mode === 'signup' ? '1px solid #fbbf24' : '1px solid transparent',
              background: mode === 'signup' ? '#fbbf24' : '#111827',
              color: mode === 'signup' ? '#0f172a' : '#f8fafc',
              cursor: 'pointer',
            }}
          >
            Sign Up
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          {mode === 'signup' && (
            <label style={{ display: 'block', marginBottom: '16px' }}>
              <span style={{ display: 'block', marginBottom: '8px', color: '#cbd5e1' }}>Name</span>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Jane Doe"
                style={{ width: '100%', padding: '14px 16px', borderRadius: '14px', border: '1px solid #334155', background: '#111827', color: '#f8fafc' }}
                required={mode === 'signup'}
              />
            </label>
          )}

          <label style={{ display: 'block', marginBottom: '16px' }}>
            <span style={{ display: 'block', marginBottom: '8px', color: '#cbd5e1' }}>Email</span>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="john.doe@example.com"
              style={{ width: '100%', padding: '14px 16px', borderRadius: '14px', border: '1px solid #334155', background: '#111827', color: '#f8fafc' }}
              required
            />
          </label>

          <label style={{ display: 'block', marginBottom: '20px' }}>
            <span style={{ display: 'block', marginBottom: '8px', color: '#cbd5e1' }}>Password</span>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              style={{ width: '100%', padding: '14px 16px', borderRadius: '14px', border: '1px solid #334155', background: '#111827', color: '#f8fafc' }}
              required
            />
          </label>

          {error && (
            <div style={{ marginBottom: '16px', padding: '12px 14px', borderRadius: '14px', background: '#7f1d1d', color: '#fee2e2' }}>
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            style={{
              width: '100%',
              padding: '14px 16px',
              borderRadius: '14px',
              border: 'none',
              background: '#fbbf24',
              color: '#0f172a',
              fontWeight: 700,
              cursor: 'pointer',
            }}
          >
            {loading ? 'Working...' : mode === 'login' ? 'Sign In' : 'Create Account'}
          </button>
        </form>

        <div style={{ marginTop: '24px', color: '#94a3b8', fontSize: '0.95rem', lineHeight: 1.7 }}>
          {autoLogin
            ? `Logging in as ${clientEmail} with demo password password123. If the account does not exist yet, it will be created automatically.`
            : mode === 'login'
              ? 'Use the sample account: john.doe@example.com / password123'
              : 'This creates a simulated account in your browser only; no real backend database is needed.'}
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
