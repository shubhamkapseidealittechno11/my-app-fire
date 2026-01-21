import './App.css'
import Navbar from './compnents/Navbar'
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Login from './pages/Login';
import Signup from './pages/Signup';
import { useLocation } from 'react-router-dom';
import { useContext } from 'react';
import { authContext } from './contexts/userContext.jsx';
import  Home from './pages/Home';

function App() {

      const location = useLocation();
  console.log("location-->", location.pathname);
    const {loading , user} = useContext(authContext);
  return (

    <>
      {location.pathname !== "/" && location.pathname !== "/signup" && <Navbar />}


      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="home" element={loading ? (<div>Loading...</div>) : user ? <Home/> : <div>user not found</div>} />
      </Routes>


    </>
  )
}

export default App
