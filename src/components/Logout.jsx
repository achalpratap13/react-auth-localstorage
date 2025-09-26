import React from 'react'
import { useNavigate } from 'react-router-dom';

const Logout = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate('/login');
  }

  return (
    <div style={{ display:'inline', marginLeft:'78%'}}>
      <button onClick={handleLogout} style={{ padding: '10px 20px', backgroundColor: 'lightgreen', color: 'white', border: 'none', borderRadius: '5px', fontSize: '16px', cursor: 'pointer', hover:{ backgroundColor: 'darkgreen' } }}>Logout</button>
    </div>
  )
}

export default Logout
