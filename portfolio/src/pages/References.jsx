import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../services/api';

function References() {
  const [references, setReferences] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    api.getAll('references')
      .then((result) => { if (active) setReferences(result.data || []); })
      .catch((err) => { if (active) setError(err.message); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, []);

  return (
    <section className="references-section">
      <div className="page-heading">
        <p className="welcome-text">REFERENCES</p>
        <h2>What People Say</h2>
        <p>Testimonials and professional references stored in my portfolio database.</p>
      </div>
      {loading && <p className="api-status">Loading references…</p>}
      {error && <div className="notice error-notice public-api-error">Unable to load references: {error}. Please try again later.</div>}
      {!loading && !error && references.length === 0 && <p className="api-status">No references have been added yet.</p>}
      <div className="references-container">
        {references.map((reference) => (
          <article className="reference-card" key={reference.id || reference._id}>
            <div className="quote-mark">“</div>
            <p className="testimonial">{reference.testimonial}</p>
            <div className="reference-person">
              <h3>{reference.name}</h3>
              <p>{reference.company}</p>
              <span>{reference.position}</span>
            </div>
          </article>
        ))}
      </div>
      <p className="admin-edit-hint"><Link to="/admin/references">Manage references</Link></p>
    </section>
  );
}

export default References;
