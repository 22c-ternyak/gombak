import { useState, useEffect } from 'react'
import './App.css'
import GombakList from './components/GombakList';
import GombakForm from './components/GombakForm';
import { Routes, Route } from 'react-router-dom';
import NavBar from './components/Navbar';
import { AuthProvider } from './context/LoginContext';
import ProtectedRoute from './components/ProtectedRoute';
import Login from './components/Login';
import Details from './components/Details';

function App() {
  const [gombakData, setGombakData] = useState([]);

  const handleGombakData = (data) => {
    setGombakData((prevData) => [...prevData, data]);
    getGombakData();
  };

  const getGombakData = async () => {
    try {
      const response = await fetch('http://localhost:3000/products');

      if (response.ok) {
        const data = await response.json();
        setGombakData(data);
      } else {
        console.error('Hiba az adatok lekérésekor');
      }
    } catch (error) {
      console.error('Hiba:', error);
    }
  };

  useEffect(() => {
    getGombakData();
  }, []);

  const deleteGomba = (id) => {
    getGombakData();
  };

  return (
    <AuthProvider>
      <NavBar />
      <Routes>
        <Route path="/" element={ <GombakList gombak={gombakData} deleteGomba={deleteGomba}/>} />

        <Route path="form" element={ <ProtectedRoute> <GombakForm sendDataToApp={handleGombakData} /> </ProtectedRoute>}/>

        <Route path="login" element={<Login />} />

        <Route path="details/:id" element={<Details gombak={gombakData} />}/>
      </Routes>
    </AuthProvider>
  );
}

export default App;