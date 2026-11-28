import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../services/api';

function Services() {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    api.getAll('services')
      .then((result) => { if (active) setServices(result.data || []); })
      .catch((err) => { if (active) setError(err.message); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, []);

  return (
    <section className="services-section">
      <div className="page-heading">
        <p className="welcome-text">WHAT I OFFER</p>
        <h2>My Services</h2>
        <p>Services and skills maintained through the portfolio database.</p>
      </div>
      {loading && <p className="api-status">Loading services…</p>}
      {error && <div className="notice error-notice public-api-error">Unable to load services: {error}. Please try again later.</div>}
      {!loading && !error && services.length === 0 && <p className="api-status">No services have been added yet.</p>}
      <div className="services-container">
        {services.map((service, index) => (
          <article className="service-card" key={service.id || service._id}>
            <div className="service-icon">{String(index + 1).padStart(2, '0')}</div>
            <h3>{service.title}</h3>
            <p>{service.description}</p>
          </article>
        ))}
      </div>
      <p className="admin-edit-hint"><Link to="/admin/services">Manage services</Link></p>
    </section>
  );
}

export default Services;
