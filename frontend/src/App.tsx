import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';

function App() {
  return (
    <Router>
      <Routes>
        {/* '/' path par Login khulega */}
        <Route path="/" element={<Login />} />
        
        {/* Agar koi galti se '/login' bhi type kare, toh use '/' par bhej do */}
        <Route path="/login" element={<Navigate to="/" />} />
        
        {/* Dashboard path */}
        <Route path="/dashboard" element={<Dashboard />} />
      </Routes>
    </Router>
  );
}
export default App;