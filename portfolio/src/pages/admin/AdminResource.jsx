import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../../services/api';
import { resourceConfig } from './resourceConfig';

const emptyForm = (fields) => Object.fromEntries(fields.map((field) => [field.name, '']));

function AdminResource({ resource }) {
  const config = resourceConfig[resource];
  const [records, setRecords] = useState([]);
  const [form, setForm] = useState(() => emptyForm(config.fields));
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');

  const loadRecords = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const result = await api.getAll(resource);
      setRecords(result.data || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [resource]);

  useEffect(() => { loadRecords(); }, [loadRecords]);

  function startEdit(record) {
    const nextForm = emptyForm(config.fields);
    config.fields.forEach((field) => {
      const value = record[field.name];
      nextForm[field.name] = field.type === 'date' && value
        ? new Date(value).toISOString().slice(0, 10)
        : (value ?? '');
    });
    setForm(nextForm);
    setEditingId(record.id || record._id);
    setNotice('');
    setError('');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function resetForm() {
    setForm(emptyForm(config.fields));
    setEditingId(null);
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setSaving(true);
    setError('');
    setNotice('');
    const body = { ...form };
    if (resource === 'users' && editingId && !body.password) delete body.password;
    try {
      if (editingId) {
        await api.update(resource, editingId, body);
        setNotice(`${config.singular} updated successfully.`);
      } else {
        await api.create(resource, body);
        setNotice(`${config.singular} created successfully.`);
      }
      resetForm();
      await loadRecords();
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(record) {
    const id = record.id || record._id;
    const label = record.title || record.name || `${record.firstname || ''} ${record.lastname || ''}`.trim() || 'this record';
    if (!window.confirm(`Delete ${label}? This action cannot be undone.`)) return;
    setError('');
    setNotice('');
    try {
      await api.remove(resource, id);
      if (editingId === id) resetForm();
      setNotice(`${config.singular} deleted successfully.`);
      await loadRecords();
    } catch (err) {
      setError(err.message);
    }
  }

  function recordTitle(record) {
    if (resource === 'users') return `${record.firstname} ${record.lastname}`;
    if (resource === 'references') return record.name;
    return record.title;
  }

  function recordDetails(record) {
    if (resource === 'projects') return `${record.description || ''} · ${record.completion ? new Date(record.completion).toLocaleDateString() : ''}`;
    if (resource === 'services') return record.description;
    if (resource === 'references') return `${record.position} · ${record.company} — ${record.testimonial}`;
    return record.email;
  }

  return (
    <section className="admin-page">
      <div className="admin-breadcrumb"><Link to="/admin">← Dashboard</Link></div>
      <div className="admin-heading">
        <p className="welcome-text">ADMINISTRATION</p>
        <h2>Manage {config.title}</h2>
        <p>{config.description}</p>
      </div>

      <div className="admin-workspace">
        <form className="admin-form-card" onSubmit={handleSubmit}>
          <h3>{editingId ? `Edit ${config.singular}` : `Add ${config.singular}`}</h3>
          {config.fields.map((field) => (
            <div className="admin-field" key={field.name}>
              <label htmlFor={`${resource}-${field.name}`}>{field.label}</label>
              {field.type === 'textarea' ? (
                <textarea id={`${resource}-${field.name}`} rows="4" required={field.required} value={form[field.name]} placeholder={field.placeholder || ''} onChange={(event) => setForm({ ...form, [field.name]: event.target.value })} />
              ) : (
                <input id={`${resource}-${field.name}`} type={field.type || 'text'} required={field.required && !(resource === 'users' && editingId && field.name === 'password')} value={form[field.name]} placeholder={field.placeholder || ''} onChange={(event) => setForm({ ...form, [field.name]: event.target.value })} />
              )}
              {field.help && <small>{field.help}</small>}
            </div>
          ))}
          <div className="admin-form-actions">
            <button className="button" type="submit" disabled={saving}>{saving ? 'Saving…' : editingId ? 'Save Changes' : `Add ${config.singular}`}</button>
            {editingId && <button className="button button-secondary" type="button" onClick={resetForm}>Cancel</button>}
          </div>
        </form>

        <div className="admin-list-card">
          <div className="admin-list-heading">
            <div><h3>Existing {config.title}</h3><p>{records.length} record(s)</p></div>
            <button type="button" className="refresh-button" onClick={loadRecords}>Refresh</button>
          </div>
          {notice && <div className="notice success-notice">{notice}</div>}
          {error && <div className="notice error-notice">{error}</div>}
          {loading ? <p className="empty-state">Loading records…</p> : records.length === 0 ? <p className="empty-state">No {config.title.toLowerCase()} found. Use the form to add the first one.</p> : (
            <div className="admin-record-list">
              {records.map((record) => {
                const id = record.id || record._id;
                return (
                  <article className="admin-record" key={id}>
                    <div className="admin-record-copy"><h4>{recordTitle(record)}</h4><p>{recordDetails(record)}</p></div>
                    <div className="admin-record-actions">
                      <button type="button" className="small-action edit-action" onClick={() => startEdit(record)}>Edit</button>
                      <button type="button" className="small-action delete-action" onClick={() => handleDelete(record)}>Delete</button>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

export default AdminResource;
