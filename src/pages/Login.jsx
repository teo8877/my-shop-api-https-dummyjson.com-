import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Login = () => {
  const [username, setUsername] = useState(''); //test cho  username: michaelw password michaelwpass
  const [password, setPassword] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    //logic fetch API đăng nhập
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password }),
      });
      
      if (res.ok) {
        const data = await res.json();
        login(data); // Lưu thông tin user vào context
        navigate('/profile'); // Chuyển hướng
      } else {
        alert('Đăng nhập thất bại!');
      }
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="container mt-5" style={{ maxWidth: '400px' }}>
      <h2>Đăng nhập</h2>
      {/* Gợi ý tài khoản để test (UX tốt hơn là điền sẵn vào input) */}
      <div className="alert alert-info">
        <small>Account test: <b>emilys</b> / <b>emilyspass</b></small>
      </div>

      <form onSubmit={handleLogin}>
        <div className="mb-3">
          <label className="form-label">Username</label>
          <input 
            type="text" 
            className="form-control" 
            value={username} 
            onChange={e => setUsername(e.target.value)} 
            required // 2. FIX: Bắt buộc nhập
          />
        </div>
        <div className="mb-3">
          <label className="form-label">Password</label>
          <input 
            type="password" 
            className="form-control" 
            value={password} 
            onChange={e => setPassword(e.target.value)} 
            required // 2. FIX: Bắt buộc nhập
          />
        </div>
        <button type="submit" className="btn btn-primary w-100">Login</button>
      </form>
    </div>
  );
};

export default Login;