
import { Link } from 'react-router-dom';

export default function Navbar() {
  const links = [
    { name: 'Home', path: '/' },
    { name: 'Dashboard', path: '/dashboard' },
    { name: 'Add Expense', path: '/add-expense' },
    { name: 'Prediction', path: '/prediction' },
    { name: 'History', path: '/history' },
    { name: 'Charts', path: '/charts' },
    { name: 'Recurring', path: '/recurring' },
    { name: 'Goals', path: '/goals' },
    { name: 'Simulator', path: '/simulator' },
    { name: 'Login', path: '/login' }
  ];

  return (
    <nav className="main-navigation">
      <Link to="/" className="brand">
        🌿 RupeeSense ML
      </Link>

      <div className="navigation-links">
        {links.map((link) => (
          <Link key={link.path} to={link.path}>
            {link.name}
          </Link>
        ))}
      </div>
    </nav>
  );
}
