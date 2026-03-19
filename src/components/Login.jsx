import React, { useState } from 'react';
import { authService } from '../services/authService';

function Login({ onLogin }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const data = await authService.login(username, password);
      if (data.token) {
        onLogin();
      }
    } catch (error) {
      setError('Usuario o contraseña incorrectos');
      console.error('Error login:', error);
    }
  };

  const handleSignup = async () => {
    try {
      await authService.signup(username, password);
      alert('Usuario creado exitosamente. Ahora inicia sesión.');
    } catch (error) {
      setError('Error al crear usuario');
    }
  };

  return (
    <div style={{ maxWidth: '400px', margin: '50px auto', padding: '20px' }}>
      <h2>Login</h2>
      {error && <div style={{ color: 'red' }}>{error}</div>}
      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: '10px' }}>
          <input
            type="text"
            placeholder="Usuario"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            style={{ width: '100%', padding: '8px' }}
            required
          />
        </div>
        <div style={{ marginBottom: '10px' }}>
          <input
            type="password"
            placeholder="Contraseña"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            style={{ width: '100%', padding: '8px' }}
            required
          />
        </div>
        <div style={{ display: 'flex', gap: '10px' }}>
          <button type="submit" style={{ flex: 1, padding: '10px' }}>
            Iniciar Sesión
          </button>
          <button 
            type="button" 
            onClick={handleSignup}
            style={{ flex: 1, padding: '10px' }}
          >
            Registrarse
          </button>
        </div>
      </form>
    </div>
  );
}

export default Login;