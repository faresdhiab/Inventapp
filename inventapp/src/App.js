import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './Navbar';
import SignIn from './SignIn';
import SignUp from './SignUp';
import Accueil from './Accueil';
import Historique from './Historique';



function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/signin" element={<SignIn />} />
        <Route path="/signup" element={<SignUp />} />
        <Route path="/accueil" element={<Accueil />} />
        <Route path ="/historique" element={<Historique/>} />
        
      </Routes>
    </Router>
  );
}

export default App;
