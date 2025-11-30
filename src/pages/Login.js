import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const { showToast } = useToast();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState({});
  const [submitError, setSubmitError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const validate = () => {
    const newErrors = {};
    if (!email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    if (!password.trim()) {
      newErrors.password = 'Password is required';
    } else if (password.length < 5) {
      newErrors.password = 'Password should be at least 5 characters';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitError('');

    if (!validate()) return;

    try {
      setSubmitting(true);
      const ok = await login(email, password); // tumhara AuthContext ka login

      if (!ok) {
        setSubmitError('Invalid email or password. Please try again.');
        showToast(
          'Login failed. Please check your credentials.',
          'error'
        );
        return;
      }

      showToast('Login successful! Redirecting to dashboard…', 'success');
      setTimeout(() => navigate('/dashboard'), 800);
    } catch (err) {
      setSubmitError('Something went wrong during login. Please try again.');
      showToast('Unexpected error during login.', 'error');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="section">
      <div className="container" style={{ maxWidth: 420 }}>
        <div className="card" style={{ padding: 24, borderRadius: 20 }}>
          <h1 style={{ fontSize: 24, fontWeight: 700, marginBottom: 8 }}>
            Sign in
          </h1>
          <p className="text-muted" style={{ marginBottom: 16, fontSize: 13 }}>
            Use <strong>demo@example.com / demo123</strong> for user, or{' '}
            <strong>admin@confeasy.com / admin123</strong> for admin.
          </p>

          {submitError && (
            <div
              style={{
                marginBottom: 12,
                padding: '8px 10px',
                borderRadius: 8,
                background: '#fee2e2',
                color: '#b91c1c',
                fontSize: 13,
              }}
            >
              {submitError}
            </div>
          )}

          <form onSubmit={handleSubmit} style={{ display: 'grid', gap: 12 }}>
            <div>
              <label style={{ fontSize: 12, color: 'var(--muted)' }}>
                Email
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (errors.email)
                    setErrors((er) => ({ ...er, email: '' }));
                }}
                style={{
                  width: '100%',
                  padding: '10px 12px',
                  borderRadius: 8,
                  border: `1px solid ${
                    errors.email ? '#fca5a5' : 'var(--border)'
                  }`,
                  fontSize: 14,
                }}
              />
              {errors.email && (
                <p
                  style={{ fontSize: 11, color: '#b91c1c', marginTop: 4 }}
                >
                  {errors.email}
                </p>
              )}
            </div>

            <div>
              <label style={{ fontSize: 12, color: 'var(--muted)' }}>
                Password
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  if (errors.password)
                    setErrors((er) => ({ ...er, password: '' }));
                }}
                style={{
                  width: '100%',
                  padding: '10px 12px',
                  borderRadius: 8,
                  border: `1px solid ${
                    errors.password ? '#fca5a5' : 'var(--border)'
                  }`,
                  fontSize: 14,
                }}
              />
              {errors.password && (
                <p
                  style={{ fontSize: 11, color: '#b91c1c', marginTop: 4 }}
                >
                  {errors.password}
                </p>
              )}
            </div>

            <button
              type="submit"
              className="btn-primary"
              disabled={submitting}
              style={{
                opacity: submitting ? 0.7 : 1,
                cursor: submitting ? 'default' : 'pointer',
                marginTop: 4,
              }}
            >
              {submitting ? 'Signing in…' : 'Login'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
