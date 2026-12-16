
import { BrowserRouter, Routes, Route } from 'react-router-dom';

import Landing from './pages/Landing';
import Dashboard from './pages/Dashboard';
import AddExpense from './pages/AddExpense';
import Prediction from './pages/Prediction';
import Login from './pages/Login';
import History from './pages/History';
import Charts from './pages/Charts';
import Recurring from './pages/Recurring';
import Goals from './pages/Goals';
import Simulator from './pages/Simulator';

import './App.css';

function App() {
  return (
    <BrowserRouter basename="/RupeeSenseML">
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/add-expense" element={<AddExpense />} />
        <Route path="/prediction" element={<Prediction />} />
        <Route path="/login" element={<Login />} />
        <Route path="/history" element={<History />} />
        <Route path="/charts" element={<Charts />} />
        <Route path="/recurring" element={<Recurring />} />
        <Route path="/goals" element={<Goals />} />
        <Route path="/simulator" element={<Simulator />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;

