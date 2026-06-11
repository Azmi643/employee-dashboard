import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/axiosInstance'; 

const Login = () => {
  const [role, setRole] = useState('Admin');
  const [employeeId, setEmployeeId] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      // Backend se login request
      const res = await api.post('/login', { 
        role, 
        employeeId, 
        password 
      });
      
      // Token aur role save karna
      localStorage.setItem('token', res.data.token);
      localStorage.setItem('role', res.data.role);

      // Alert hata diya gaya hai, seedha dashboard par redirect hoga
      navigate('/dashboard'); 
    } catch (err) {
      console.error("Login Error:", err);
      alert("Login Failed! Check your ID and Password.");
    }
  };

  return (
    <div className="relative min-h-screen w-full flex items-center justify-center">
      <div className="fixed inset-0 -z-10">
        <img src="/admin3.png" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-black/50"></div>
      </div>

      <div className="bg-white p-8 rounded shadow-2xl w-[400px] z-10">
        <h2 className="text-2xl font-bold text-center mb-6 text-gray-800">Sign In</h2>
        <form onSubmit={handleLogin}>
          <label className="block text-gray-600 font-bold mb-2">SELECT ROLE</label>
          <select 
            className="w-full p-3 border border-gray-300 rounded mb-5 outline-none bg-white"
            value={role}
            onChange={(e) => setRole(e.target.value)}
          >
            <option value="Admin">Admin</option>
            <option value="Employee">Employee</option>
          </select>

          <label className="block text-gray-600 font-bold mb-2">ID / USERNAME</label>
          <input 
            className="w-full p-3 border border-gray-300 rounded mb-5 outline-none" 
            placeholder="Enter ID or Name" 
            value={employeeId}
            onChange={(e) => setEmployeeId(e.target.value)} 
            required
          />

          <label className="block text-gray-600 font-bold mb-2">PASSWORD</label>
          <input 
            className="w-full p-3 border border-gray-300 rounded mb-6 outline-none" 
            type="password" 
            placeholder="Enter Password" 
            value={password}
            onChange={(e) => setPassword(e.target.value)} 
            required
          />

          <button type="submit" className="w-full bg-teal-600 text-white py-3 font-bold rounded hover:bg-teal-700 transition">
            SUBMIT
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;