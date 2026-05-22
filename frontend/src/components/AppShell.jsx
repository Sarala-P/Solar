import { useEffect, useState } from 'react';
import { NavLink } from 'react-router-dom';

export default function AppShell({ children, wide }) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div className="app-shell">
      <header className={`app-header ${scrolled ? 'app-header--scrolled' : ''}`}>
        <div className={`app-header__inner ${wide ? 'app-header__inner--wide' : ''}`}>
          <NavLink to="/" className="brand-link">
            <span className="brand-logo">☀</span>
            <span>
              <span className="brand-title">Lumenor SolarIQ</span>
              <span className="brand-sub">Energy Analytics</span>
            </span>
          </NavLink>
          <nav className="app-nav">
            <NavLink
              to="/"
              className={({ isActive }) => `app-nav__link ${isActive ? 'app-nav__link--active' : ''}`}
              end
            >
              Calculator
            </NavLink>
            <NavLink
              to="/dashboard"
              className={({ isActive }) => `app-nav__link ${isActive ? 'app-nav__link--active' : ''}`}
            >
              Dashboard
            </NavLink>
          </nav>
        </div>
      </header>
      <main className={`app-main ${wide ? 'app-main--wide' : ''}`}>{children}</main>
      <footer className="app-footer">
        <div className={`app-footer__inner ${wide ? 'app-footer__inner--wide' : ''}`}>
          © {new Date().getFullYear()} Lumenor · PM Surya Ghar · Enterprise solar intelligence
        </div>
      </footer>
    </div>
  );
}
