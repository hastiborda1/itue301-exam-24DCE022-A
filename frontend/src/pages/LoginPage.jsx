import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  async function submit(event) {
    event.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      const response = await fetch('http://localhost:5001/api/v1/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || 'Login failed');
      login(data.customer, data.token);
      navigate(data.role === 'agent' ? '/agent' : '/book');
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <main className="login-screen">
      <section className="login-visual">
        <div className="login-brand"><span className="brand-mark"><span /></span> Swift<span>Parcel</span></div>
        <div className="orbit-art" aria-hidden="true"><div className="orbit orbit-one" /><div className="orbit orbit-two" /><div className="parcel-cube">SP</div></div>
        <div className="visual-copy"><span className="eyebrow">Logistics network</span><h1>Every shipment.<br /><em>One clear view.</em></h1><p>Move, monitor and manage parcels from booking to final delivery.</p></div>
      </section>
      <section className="login-panel">
        <form className="login-form" onSubmit={submit}>
          <div className="form-heading"><span className="eyebrow">Secure portal</span><h2>Welcome back</h2><p>Sign in to your SwiftParcel workspace.</p></div>
          {error && <div className="alert alert-error">{error}</div>}
          <label>Email address<input type="email" placeholder="name@company.com" value={email} onChange={(event) => setEmail(event.target.value)} required /></label>
          <label>Password<input type="password" placeholder="Enter your password" value={password} onChange={(event) => setPassword(event.target.value)} required /></label>
          <button className="primary-button" type="submit" disabled={submitting}>{submitting ? 'Signing in...' : 'Sign in'} <span>→</span></button>
        </form>
      </section>
    </main>
  );
}
