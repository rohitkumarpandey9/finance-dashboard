import React from 'react';
import { useApp } from '../../context/AppContext';

export default function Navbar({ activePage, setActivePage }) {
  const { role, setRole, darkMode, setDarkMode } = useApp();

  return (
    <nav className={`navbar navbar-expand-lg sticky-top shadow-sm ${darkMode ? 'navbar-dark bg-dark' : 'navbar-light bg-white'}`} style={{ borderBottom: '1px solid var(--bs-border-color)' }}>
      <div className="container-fluid px-4">
        {/* Brand */}
        <a className="navbar-brand fw-bold fs-4 d-flex align-items-center gap-2" href="#" onClick={e => { e.preventDefault(); setActivePage('dashboard'); }}>
          <span style={{ background: 'linear-gradient(135deg,#3b82f6,#8b5cf6)', borderRadius: 8, width: 32, height: 32, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <i className="bi bi-bar-chart-fill text-white" style={{ fontSize: 16 }}></i>
          </span>
          <span>Fin<span className="text-primary">Sight</span></span>
        </a>

        <button className="navbar-toggler border-0" type="button" data-bs-toggle="collapse" data-bs-target="#navContent">
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navContent">
          {/* Nav links */}
          <ul className="navbar-nav mx-auto gap-1">
            {[['dashboard','grid-fill','Dashboard'], ['transactions','list-ul','Transactions'], ['insights','lightbulb-fill','Insights']].map(([page, icon, label]) => (
              <li key={page} className="nav-item">
                <button
                  className={`nav-link btn btn-link text-decoration-none px-3 py-2 rounded-3 d-flex align-items-center gap-2 ${activePage === page ? 'text-primary fw-semibold' : ''}`}
                  style={{ background: activePage === page ? 'rgba(59,130,246,0.1)' : 'transparent' }}
                  onClick={() => setActivePage(page)}
                >
                  <i className={`bi bi-${icon}`}></i> {label}
                </button>
              </li>
            ))}
          </ul>

          {/* Controls */}
          <div className="d-flex align-items-center gap-3 mt-2 mt-lg-0">
            {/* Role switcher */}
            <div className="d-flex align-items-center gap-2">
              <i className={`bi bi-person-circle ${role === 'Admin' ? 'text-primary' : 'text-secondary'}`}></i>
              <select
                className="form-select form-select-sm"
                style={{ width: 120, cursor: 'pointer' }}
                value={role}
                onChange={e => setRole(e.target.value)}
              >
                <option value="Admin">Admin</option>
                <option value="Viewer">Viewer</option>
              </select>
            </div>

            {/* Dark mode toggle */}
            <button
              className="btn btn-sm btn-outline-secondary d-flex align-items-center gap-2"
              onClick={() => setDarkMode(!darkMode)}
              title="Toggle dark mode"
            >
              <i className={`bi bi-${darkMode ? 'sun-fill' : 'moon-fill'}`}></i>
              <span className="d-none d-md-inline">{darkMode ? 'Light' : 'Dark'}</span>
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}
