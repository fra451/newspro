import { Link, NavLink } from 'react-router-dom';
import ThemeToggle from './ThemeToggle.jsx';

const navItems = [
  { label: 'Home', to: '/' },
  { label: 'Politics', to: '/category/politics' },
  { label: 'Sports', to: '/category/sports' },
  { label: 'Technology', to: '/category/technology' },
  { label: 'Admin', to: '/admin' },
];

function Header({ darkMode, setDarkMode }) {
  return (
    <header className="header">
      <div className="header-inner">
        <Link to="/" className="logo">News Pro</Link>
        <nav className="nav-links">
          {navItems.map((item) => (
            <NavLink key={item.to} to={item.to} className={({ isActive }) => isActive ? 'active-link' : ''}>
              {item.label}
            </NavLink>
          ))}
          <Link to="/login">Login</Link>
        </nav>
        <ThemeToggle darkMode={darkMode} setDarkMode={setDarkMode} />
      </div>
    </header>
  );
}

export default Header;
