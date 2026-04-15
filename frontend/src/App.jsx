import { useEffect, useState } from 'react';
import axios from 'axios';

function App() {
  const [greeting, setGreeting] = useState('');

  useEffect(() => {
    axios.get(`${import.meta.env.VITE_API_URL}/api/greeting`)
      .then(res => setGreeting(res.data.message))
      .catch(err => console.error(err));
  }, []);

  return (
    <div style={{ textAlign: 'center', marginTop: '100px', fontFamily: 'sans-serif' }}>
      <h1>{greeting || 'Loading data from MySQL...'}</h1>
      <p>Data flowed: MySQL → Node.js → React → You!</p>
    </div>
  );
}

export default App;