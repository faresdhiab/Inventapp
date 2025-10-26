import React, { useState } from 'react';
import './SignUp.css';

function SignUp() {
  const [service, setService] = useState('');
  const [username, setUsername] = useState('');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
  
    if (password !== confirmPassword) {
      alert("Les mots de passe ne correspondent pas.");
      return;
    }
  
    try {
      const response = await fetch('http://localhost:8080/api/auth/signup', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ service, username,name, email, password }),
      });
  
      const data = await response.json();
  
      if (response.ok) {
        alert(data.message);
        // Réinitialiser les champs
        setService('');
        setUsername('');
        setName('');
        setEmail('');
        setPassword('');
        setConfirmPassword('');
      } else {
        alert(data.message);
      }
    } catch (err) {
      console.error('Erreur:', err);
      alert("Erreur de connexion au serveur.");
    }
  };
  
  return (
    <div className="signup-container">
      <h2>Créer un compte</h2>
      <form onSubmit={handleSubmit} className="signup-form">

        <select
          value={service}
          onChange={(e) => setService(e.target.value)}
          className="signup-input"
          required
        >
          <option value="">-- Sélectionnez un service --</option>
          <option value="Informatique">Informatique</option>
          <option value="Maintenance">Maintenance</option>
          <option value="RH">Ressources Humaines</option>
          <option value="Commerciale">Commerciale</option>
          <option value="Autre">Autre</option>
        </select>

        <input
          type="text"
          placeholder="Prénom"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          className="signup-input"
          required
        />
        <input
          type="text"
          placeholder="Nom"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="signup-input"
          required
        />

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="signup-input"
          required
        />

        <input
          type="password"
          placeholder="Mot de passe"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="signup-input"
          required
        />

        <input
          type="password"
          placeholder="Confirmer le mot de passe"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          className="signup-input"
          required
        />

        <button type="submit" className="signup-button">Créer le compte</button>
      </form>
    </div>
  );
}


export default SignUp;
