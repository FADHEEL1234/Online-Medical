import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import LocalHospitalIcon from '@mui/icons-material/LocalHospital';
import VerifiedUserIcon from '@mui/icons-material/VerifiedUser';
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';
import { authAPI } from '../api/api';
import useBackendStatus from '../hooks/useBackendStatus';

function Login() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ username: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [successState, setSuccessState] = useState(null);
  const { backendUp, error: backendError } = useBackendStatus();

  useEffect(() => {
    if (!successState) return undefined;
    const timer = window.setTimeout(() => navigate(successState.redirectTo), 1800);
    return () => window.clearTimeout(timer);
  }, [navigate, successState]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!backendUp) {
      setError('Cannot log in because backend is not reachable');
      return;
    }
    setError('');
    setLoading(true);

    try {
      const resp = await authAPI.login(formData);
      const isStaff = resp.data.is_staff;
      setSuccessState({
        redirectTo: isStaff ? '/admin' : '/dashboard',
        title: 'Login imefanikiwa',
        subtitle: isStaff
          ? 'Unaelekezwa kwenye admin dashboard sasa hivi.'
          : 'Unaelekezwa kwenye dashboard yako sasa hivi.',
      });
    } catch (err) {
      setError(err.response?.data?.detail || 'Login failed. Please check your credentials.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="login-page">
      <section className="login-brand-panel">
        <div className="login-brand-logo">
          <LocalHospitalIcon />
          <span>Well-Being</span>
        </div>
        <div className="login-brand-copy">
          <span className="login-brand-kicker">Online medical care</span>
          <h1>Afya yako,<br />kwenye mkono wako.</h1>
          <p>Panga miadi, tafuta madaktari na ufuatilie matibabu yako kwa mfumo mmoja salama.</p>
        </div>
        <div className="login-benefits">
          <div><VerifiedUserIcon /><span><strong>Salama</strong><small>Taarifa zako zimelindwa</small></span></div>
          <div><CalendarMonthIcon /><span><strong>Haraka</strong><small>Panga miadi kwa dakika</small></span></div>
        </div>
        <div className="login-brand-shape login-brand-shape-one"></div>
        <div className="login-brand-shape login-brand-shape-two"></div>
      </section>

      <section className="login-form-panel">
        <div className="card login-card">
          <div className="login-heading">
            <span className="login-kicker">Karibu tena</span>
            <h2>Ingia kwenye account</h2>
            <p>Weka taarifa zako ili kuendelea.</p>
          </div>

          {backendError && <div className="message message-error">{backendError}</div>}
          {error && <div className="message message-error">{error}</div>}

          <form onSubmit={handleSubmit}>
            {!backendUp && (
              <div className="message message-error login-server-message">
                Backend haipatikani – anzisha server kisha urefresh.
              </div>
            )}
            <div className="form-group">
              <label htmlFor="username">Username</label>
              <input type="text" id="username" name="username" value={formData.username} onChange={handleChange} placeholder="Weka username" required />
            </div>

            <div className="form-group">
              <label htmlFor="password">Password</label>
              <input type="password" id="password" name="password" value={formData.password} onChange={handleChange} placeholder="Weka password" required />
            </div>

            <button type="submit" className="btn btn-primary login-submit" disabled={loading || !backendUp || Boolean(successState)}>
              {loading ? 'Inaingia...' : 'Ingia kwenye account'}
            </button>
          </form>

          <p className="login-footer">
            Huna account? <Link to="/register" className="register-link">Jisajili sasa</Link>
          </p>
        </div>
      </section>

      {successState && (
        <div className="login-success-overlay" role="status" aria-live="polite">
          <div className="login-success-card">
            <div className="login-success-burst" aria-hidden="true">
              <span className="burst-ring burst-ring-one"></span>
              <span className="burst-ring burst-ring-two"></span>
              <span className="burst-dot burst-dot-one"></span>
              <span className="burst-dot burst-dot-two"></span>
              <span className="burst-dot burst-dot-three"></span>
            </div>
            <div className="login-success-badge" aria-hidden="true"><span className="login-success-check"></span></div>
            <h3>{successState.title}</h3>
            <p>{successState.subtitle}</p>
            <span className="login-success-caption">Karibu ndani</span>
          </div>
        </div>
      )}
    </main>
  );
}

export default Login;
