import React from 'react';
import Login from './components/Login';
import ListaPedidos from './components/ListaPedidos';
import { authService } from './services/authService';

function App() {
  const [isAuthenticated, setIsAuthenticated] = React.useState(
    authService.isAuthenticated()
  );

  const handleLogin = () => {
    setIsAuthenticated(true);
  };

  return (
    <div>
      {!isAuthenticated ? (
        <Login onLogin={handleLogin} />
      ) : (
        <ListaPedidos />
      )}
    </div>
  );
}

export default App;