
import { useState } from 'react';
import Navbar from '../components/Navbar';

function Login() {
  const [isLogin, setIsLogin] = useState(true);
  const [showPassword, setShowPassword] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    alert(
      isLogin
        ? 'Login UI ready! Authentication will be connected later.'
        : 'Registration UI ready! Database will be connected later.'
    );
  }

  return (
    <div className="app">
      <Navbar />

      <main className="features">
        <span className="tag">WELCOME TO RUPEESENSE ML</span>
        <h1 style={{ marginTop: 20 }}>
          {isLogin ? 'Welcome Back!' : 'Create Your Account'}
        </h1>
        <p style={{ marginTop: 10 }}>
          Manage your money with smarter insights.
        </p>

        <form
          onSubmit={handleSubmit}
          className="feature-card"
          style={{ maxWidth: 480, margin: '30px auto' }}
        >
          <div className="hero-actions">
            <button
              type="button"
              className={isLogin ? 'primary-btn' : 'secondary-btn'}
              onClick={() => setIsLogin(true)}
            >
              Login
            </button>

            <button
              type="button"
              className={!isLogin ? 'primary-btn' : 'secondary-btn'}
              onClick={() => setIsLogin(false)}
            >
              Register
            </button>
          </div>

          {!isLogin && (
            <>
              <label>Full Name</label>
              <input type="text" placeholder="Enter your name" required />
            </>
          )}

          <label>Email Address</label>
          <input type="email" placeholder="Enter your email" required />

          <label>Password</label>
          <input
            type={showPassword ? 'text' : 'password'}
            placeholder="Enter your password"
            minLength="6"
            required
          />

          <label style={{ display: 'flex', gap: 8, marginTop: 15 }}>
            <input
              type="checkbox"
              checked={showPassword}
              onChange={(e) => setShowPassword(e.target.checked)}
            />
            Show Password
          </label>

          <button
            type="submit"
            className="primary-btn"
            style={{ width: '100%', marginTop: 25 }}
          >
            {isLogin ? 'Login to Account' : 'Create Account'}
          </button>
        </form>
      </main>
    </div>
  );
}

export default Login;
