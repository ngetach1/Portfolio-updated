import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../services/api';

function Projects() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    api.getAll('projects')
      .then((result) => { if (active) setProjects(result.data || []); })
      .catch((err) => { if (active) setError(err.message); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, []);

  return (
    <section className="projects-section">
      <div className="page-heading">
        <p className="welcome-text">MY WORK</p>
        <h2>Projects</h2>
        <p>Here are the projects stored in my portfolio database.</p>
      </div>
      {loading && <p className="api-status">Loading projects…</p>}
      {error && <div className="notice error-notice public-api-error">Unable to load projects: {error}. Please try again later.</div>}
      {!loading && !error && projects.length === 0 && <p className="api-status">No projects have been added yet.</p>}
      <div className="projects-container">
        {projects.map((project) => (
          <article className="project-card" key={project.id || project._id}>
            {project.image && <img src={project.image} alt={project.title} onError={(event) => { event.currentTarget.style.display = 'none'; }} />}
            <div className="project-content">
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              {project.completion && <p><strong>Completion Date:</strong> {new Date(project.completion).toLocaleDateString(undefined, { year: 'numeric', month: 'long' })}</p>}
            </div>
          </article>
        ))}
      </div>
      <p className="admin-edit-hint"><Link to="/admin/projects">Manage portfolio projects</Link></p>
    </section>
  );
}

export default Projects;
