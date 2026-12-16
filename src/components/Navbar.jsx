
import { Link, useNavigate } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';

export default function Navbar() {
  const { language, changeLanguage, t } = useLanguage();
  const navigate = useNavigate();
  const token = localStorage.getItem('token');

  const links = [
    { key: 'home', path: '/' },
    { key: 'dashboard', path: '/dashboard' },
    { key: 'addExpense', path: '/add-expense' },
    { key: 'prediction', path: '/prediction' },
    { key: 'history', path: '/history' },
    { key: 'charts', path: '/charts' },
    { key: 'recurring', path: '/recurring' },
    { key: 'goals', path: '/goals' },
    { key: 'simulator', path: '/simulator' }
  ];

  function handleLogout() {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/');
  }

  return (
    <nav className="main-navigation">
      <Link to="/" className="brand">
        🌿 RupeeSense ML
      </Link>

      <div className="navigation-links">
        {links.map((link) => (
          <Link key={link.path} to={link.path}>
            {t(link.key)}
          </Link>
        ))}

        <select
          value={language}
          onChange={(e) => changeLanguage(e.target.value)}
          className="language-select"
        >
          <option value="en">🇬🇧 English</option>
          <option value="te">🇮🇳 తెలుగు</option>
          <option value="hi">🇮🇳 हिन्दी</option>
          <option value="ta">🇮🇳 தமிழ்</option>
          <option value="kn">🇮🇳 ಕನ್ನಡ</option>
          <option value="ml">🇮🇳 മലയാളം</option>
          <option value="mr">🇮🇳 मराठी</option>
        </select>

        {token ? (
          <button onClick={handleLogout} className="logout-btn">
            {t('logout')}
          </button>
        ) : (
          <Link to="/login">{t('login')}</Link>
        )}
      </div>
    </nav>
  );
}

