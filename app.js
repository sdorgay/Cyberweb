// App.js
import { useState } from 'react';
import './App.css';

function App() {
  const [page, setPage] = useState('login');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [target, setTarget] = useState('');
  const [ports, setPorts] = useState([]);
  const [strength, setStrength] = useState('');

  const login = async () => {
    const res = await fetch('http://127.0.0.1:5000/api/login', {
      method: 'POST',
      headers: {'Content-Type': 'application/json'},
      body: JSON.stringify({username, password})
    });
    if(res.ok) setPage('dashboard');
  };

  const scan = async () => {
    const res = await fetch('http://127.0.0.1:5000/api/scan', {
      method: 'POST',
      headers: {'Content-Type': 'application/json'},
      body: JSON.stringify({target})
    });
    const data = await res.json();
    setPorts(data.ports);
  };

  const checkPassword = async () => {
    const res = await fetch('http://127.0.0.1:5000/api/password-check', {
      method: 'POST',
      headers: {'Content-Type': 'application/json'},
      body: JSON.stringify({password})
    });
    const data = await res.json();
    setStrength(data.strength);
  };

  if(page === 'login') {
    return (
      <div className="container">
        <h1>Cyberweb Login</h1>
        <input placeholder="Username" onChange={e=>setUsername(e.target.value)} />
        <input type="password" placeholder="Password" onChange={e=>setPassword(e.target.value)} />
        <button onClick={login}>Login</button>
      </div>
    );
  }

  return (
    <div className="container">
      <h1>Cyberweb Dashboard 🔐</h1>

      <h2>Port Scanner</h2>
      <input placeholder="Enter IP" onChange={e=>setTarget(e.target.value)} />
      <button onClick={scan}>Scan</button>
      <ul>
        {ports.map(p => <li key={p}>Port {p}</li>)}
      </ul>

      <h2>Password Checker</h2>
      <input type="text" placeholder="Enter password" onChange={e=>setPassword(e.target.value)} />
      <button onClick={checkPassword}>Check</button>
      <p>{strength}</p>
    </div>
  );
}

export default App;


