
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import { useLanguage } from '../context/LanguageContext';

const loginTranslations = {
  en: {
    welcome: 'WELCOME TO RUPEESENSE ML',
    welcomeBack: 'Welcome Back!',
    createAccount: 'Create Your Account',
    description: 'Manage your money with smarter insights.',
    login: 'Login',
    register: 'Register',
    fullName: 'Full Name',
    enterName: 'Enter your name',
    email: 'Email Address',
    enterEmail: 'Enter your email',
    password: 'Password',
    enterPassword: 'Enter your password',
    showPassword: 'Show Password',
    pleaseWait: 'Please wait...',
    loginAccount: 'Login to Account',
    create: 'Create Account',
    loginSuccess: 'Login successful!',
    registerSuccess: 'Registration successful! Please login.',
    somethingWrong: 'Something went wrong'
  },
  te: {
    welcome: 'రూపీసెన్స్ ML కి స్వాగతం',
    welcomeBack: 'మళ్లీ స్వాగతం!',
    createAccount: 'మీ ఖాతాను సృష్టించండి',
    description: 'తెలివైన సూచనలతో మీ డబ్బును నిర్వహించండి.',
    login: 'లాగిన్',
    register: 'రిజిస్టర్',
    fullName: 'పూర్తి పేరు',
    enterName: 'మీ పేరు నమోదు చేయండి',
    email: 'ఈమెయిల్ చిరునామా',
    enterEmail: 'మీ ఈమెయిల్ నమోదు చేయండి',
    password: 'పాస్‌వర్డ్',
    enterPassword: 'మీ పాస్‌వర్డ్ నమోదు చేయండి',
    showPassword: 'పాస్‌వర్డ్ చూపించు',
    pleaseWait: 'దయచేసి వేచి ఉండండి...',
    loginAccount: 'ఖాతాలోకి లాగిన్ అవ్వండి',
    create: 'ఖాతా సృష్టించండి',
    loginSuccess: 'లాగిన్ విజయవంతమైంది!',
    registerSuccess: 'రిజిస్ట్రేషన్ విజయవంతమైంది! దయచేసి లాగిన్ అవ్వండి.',
    somethingWrong: 'ఏదో తప్పు జరిగింది'
  },
  hi: {
    welcome: 'रूपीसेंस ML में आपका स्वागत है',
    welcomeBack: 'वापसी पर स्वागत है!',
    createAccount: 'अपना खाता बनाएं',
    description: 'बेहतर सुझावों के साथ अपना पैसा प्रबंधित करें।',
    login: 'लॉगिन',
    register: 'रजिस्टर',
    fullName: 'पूरा नाम',
    enterName: 'अपना नाम दर्ज करें',
    email: 'ईमेल पता',
    enterEmail: 'अपना ईमेल दर्ज करें',
    password: 'पासवर्ड',
    enterPassword: 'अपना पासवर्ड दर्ज करें',
    showPassword: 'पासवर्ड दिखाएं',
    pleaseWait: 'कृपया प्रतीक्षा करें...',
    loginAccount: 'खाते में लॉगिन करें',
    create: 'खाता बनाएं',
    loginSuccess: 'लॉगिन सफल रहा!',
    registerSuccess: 'रजिस्ट्रेशन सफल रहा! कृपया लॉगिन करें।',
    somethingWrong: 'कुछ गलत हो गया'
  },
  ta: {
    welcome: 'ரூபீசென்ஸ் ML-க்கு வரவேற்கிறோம்',
    welcomeBack: 'மீண்டும் வரவேற்கிறோம்!',
    createAccount: 'உங்கள் கணக்கை உருவாக்குங்கள்',
    description: 'சிறந்த ஆலோசனைகளுடன் உங்கள் பணத்தை நிர்வகிக்கவும்.',
    login: 'உள்நுழை',
    register: 'பதிவு செய்',
    fullName: 'முழு பெயர்',
    enterName: 'உங்கள் பெயரை உள்ளிடவும்',
    email: 'மின்னஞ்சல் முகவரி',
    enterEmail: 'உங்கள் மின்னஞ்சலை உள்ளிடவும்',
    password: 'கடவுச்சொல்',
    enterPassword: 'கடவுச்சொல்லை உள்ளிடவும்',
    showPassword: 'கடவுச்சொல்லைக் காட்டு',
    pleaseWait: 'காத்திருக்கவும்...',
    loginAccount: 'கணக்கில் உள்நுழை',
    create: 'கணக்கை உருவாக்கு',
    loginSuccess: 'உள்நுழைவு வெற்றிகரமாக முடிந்தது!',
    registerSuccess: 'பதிவு வெற்றிகரமாக முடிந்தது! உள்நுழையவும்.',
    somethingWrong: 'ஏதோ தவறு ஏற்பட்டது'
  },
  kn: {
    welcome: 'ರೂಪೀಸೆನ್ಸ್ ML ಗೆ ಸ್ವಾಗತ',
    welcomeBack: 'ಮತ್ತೆ ಸ್ವಾಗತ!',
    createAccount: 'ನಿಮ್ಮ ಖಾತೆಯನ್ನು ರಚಿಸಿ',
    description: 'ಉತ್ತಮ ಸಲಹೆಗಳೊಂದಿಗೆ ನಿಮ್ಮ ಹಣವನ್ನು ನಿರ್ವಹಿಸಿ.',
    login: 'ಲಾಗಿನ್',
    register: 'ನೋಂದಣಿ',
    fullName: 'ಪೂರ್ಣ ಹೆಸರು',
    enterName: 'ನಿಮ್ಮ ಹೆಸರನ್ನು ನಮೂದಿಸಿ',
    email: 'ಇಮೇಲ್ ವಿಳಾಸ',
    enterEmail: 'ನಿಮ್ಮ ಇಮೇಲ್ ನಮೂದಿಸಿ',
    password: 'ಪಾಸ್‌ವರ್ಡ್',
    enterPassword: 'ನಿಮ್ಮ ಪಾಸ್‌ವರ್ಡ್ ನಮೂದಿಸಿ',
    showPassword: 'ಪಾಸ್‌ವರ್ಡ್ ತೋರಿಸಿ',
    pleaseWait: 'ದಯವಿಟ್ಟು ಕಾಯಿರಿ...',
    loginAccount: 'ಖಾತೆಗೆ ಲಾಗಿನ್ ಮಾಡಿ',
    create: 'ಖಾತೆ ರಚಿಸಿ',
    loginSuccess: 'ಲಾಗಿನ್ ಯಶಸ್ವಿಯಾಗಿದೆ!',
    registerSuccess: 'ನೋಂದಣಿ ಯಶಸ್ವಿಯಾಗಿದೆ! ದಯವಿಟ್ಟು ಲಾಗಿನ್ ಮಾಡಿ.',
    somethingWrong: 'ಏನೋ ತಪ್ಪಾಗಿದೆ'
  },
  ml: {
    welcome: 'റൂപീസെൻസ് ML-ലേക്ക് സ്വാഗതം',
    welcomeBack: 'വീണ്ടും സ്വാഗതം!',
    createAccount: 'നിങ്ങളുടെ അക്കൗണ്ട് സൃഷ്ടിക്കുക',
    description: 'മികച്ച നിർദ്ദേശങ്ങളിലൂടെ നിങ്ങളുടെ പണം നിയന്ത്രിക്കുക.',
    login: 'ലോഗിൻ',
    register: 'രജിസ്റ്റർ',
    fullName: 'പൂർണ്ണമായ പേര്',
    enterName: 'നിങ്ങളുടെ പേര് നൽകുക',
    email: 'ഇമെയിൽ വിലാസം',
    enterEmail: 'നിങ്ങളുടെ ഇമെയിൽ നൽകുക',
    password: 'പാസ്‌വേഡ്',
    enterPassword: 'പാസ്‌വേഡ് നൽകുക',
    showPassword: 'പാസ്‌വേഡ് കാണിക്കുക',
    pleaseWait: 'ദയവായി കാത്തിരിക്കുക...',
    loginAccount: 'അക്കൗണ്ടിലേക്ക് ലോഗിൻ ചെയ്യുക',
    create: 'അക്കൗണ്ട് സൃഷ്ടിക്കുക',
    loginSuccess: 'ലോഗിൻ വിജയകരമായി!',
    registerSuccess: 'രജിസ്ട്രേഷൻ വിജയകരമായി! ദയവായി ലോഗിൻ ചെയ്യുക.',
    somethingWrong: 'എന്തോ പിശക് സംഭവിച്ചു'
  },
  mr: {
    welcome: 'रुपीसेंस ML मध्ये आपले स्वागत आहे',
    welcomeBack: 'पुन्हा स्वागत आहे!',
    createAccount: 'तुमचे खाते तयार करा',
    description: 'स्मार्ट सूचनांसह तुमचे पैसे व्यवस्थापित करा.',
    login: 'लॉगिन',
    register: 'नोंदणी',
    fullName: 'पूर्ण नाव',
    enterName: 'तुमचे नाव टाका',
    email: 'ईमेल पत्ता',
    enterEmail: 'तुमचा ईमेल टाका',
    password: 'पासवर्ड',
    enterPassword: 'तुमचा पासवर्ड टाका',
    showPassword: 'पासवर्ड दाखवा',
    pleaseWait: 'कृपया प्रतीक्षा करा...',
    loginAccount: 'खात्यात लॉगिन करा',
    create: 'खाते तयार करा',
    loginSuccess: 'लॉगिन यशस्वी झाले!',
    registerSuccess: 'नोंदणी यशस्वी झाली! कृपया लॉगिन करा.',
    somethingWrong: 'काहीतरी चूक झाली'
  }
};

function Login() {
  const { language } = useLanguage();
  const t = loginTranslations[language] || loginTranslations.en;

  const [isLogin, setIsLogin] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();
    setMessage('');
    setLoading(true);

    const endpoint = isLogin ? 'login' : 'register';

    const body = isLogin
      ? { email, password }
      : { name, email, password };

    try {
      const response = await fetch(
        `https://rupeesenseml.onrender.com/api/auth/${endpoint}`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify(body)
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || t.somethingWrong);
      }

      if (isLogin) {
        localStorage.setItem('token', data.token);
        localStorage.setItem('user', JSON.stringify(data.user));

        setMessage(t.loginSuccess);
        navigate('/dashboard');
      } else {
        setMessage(t.registerSuccess);
        setIsLogin(true);
        setPassword('');
      }

    } catch (error) {
      setMessage(error.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="app">
      <Navbar />

      <main className="features">
        <span className="tag">{t.welcome}</span>

        <h1 style={{ marginTop: 20 }}>
          {isLogin ? t.welcomeBack : t.createAccount}
        </h1>

        <p style={{ marginTop: 10 }}>
          {t.description}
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
              onClick={() => {
                setIsLogin(true);
                setMessage('');
              }}
            >
              {t.login}
            </button>

            <button
              type="button"
              className={!isLogin ? 'primary-btn' : 'secondary-btn'}
              onClick={() => {
                setIsLogin(false);
                setMessage('');
              }}
            >
              {t.register}
            </button>
          </div>

          {!isLogin && (
            <>
              <label>{t.fullName}</label>
              <input
                type="text"
                placeholder={t.enterName}
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </>
          )}

          <label>{t.email}</label>
          <input
            type="email"
            placeholder={t.enterEmail}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <label>{t.password}</label>
          <input
            type={showPassword ? 'text' : 'password'}
            placeholder={t.enterPassword}
            minLength="6"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <label style={{ display: 'flex', gap: 8, marginTop: 15 }}>
            <input
              type="checkbox"
              checked={showPassword}
              onChange={(e) => setShowPassword(e.target.checked)}
            />
            {t.showPassword}
          </label>

          {message && (
            <p style={{ marginTop: 15, color: '#0f5132' }}>
              {message}
            </p>
          )}

          <button
            type="submit"
            className="primary-btn"
            disabled={loading}
            style={{ width: '100%', marginTop: 25 }}
          >
            {loading
              ? t.pleaseWait
              : isLogin
                ? t.loginAccount
                : t.create}
          </button>
        </form>
      </main>
    </div>
  );
}

export default Login;

