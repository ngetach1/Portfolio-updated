import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../../services/api';
import { resourceLinks } from './resourceConfig';

function AdminDashboard() {
  const [counts, setCounts] = useState({});
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    Promise.all(resourceLinks.map(async (item) => {
      const result = await api.getAll(item.key);
      return [item.key, result.data?.length ?? 0];
    }))
      .then((entries) => { if (active) setCounts(Object.fromEntries(entries)); })
      .catch((err) => { if (active) setError(err.message); });
    return () => { active = false; };
  }, []);

  return (
    <section className="admin-page">
      <div className="admin-heading">
        <p className="welcome-text">PORTFOLIO MANAGEMENT</p>
        <h2>Admin Dashboard</h2>
        <p>Manage the information displayed across your portfolio. Choose a section to view and manage its records.</p>
      </div>
      {error && <div className="notice error-notice">Could not load dashboard totals: {error}</div>}
      <div className="admin-card-grid">
        {resourceLinks.map((item) => (
          <Link className="admin-stat-card" to={item.path} key={item.key}>
            <span className="admin-stat-icon">{item.icon}</span>
            <span className="admin-stat-number">{counts[item.key] ?? '—'}</span>
            <span className="admin-stat-label">{item.label}</span>
            <span className="admin-card-action">Manage {item.label.toLowerCase()} →</span>
          </Link>
        ))}
      </div>
      <div className="admin-note">
        <strong>Administrator workspace</strong>
        <p>This dashboard is not protected by authentication in this assignment. Add authentication before using it with sensitive or public-facing production data.</p>
      </div>
    </section>
  );
}

export default AdminDashboard;
