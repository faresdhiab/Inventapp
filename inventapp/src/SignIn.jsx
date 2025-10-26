import React, {useState} from 'react';
import './SignIn.css';

function SignIn() {
  
  const [service, setService] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Service:', service);
    console.log('email:', email);
    console.log('Mot de passe:', password);
  };

  return (
    <div className="signin-container">
      <h2>Sign In</h2>
      <form onSubmit={handleSubmit} className="signin-form">
        
        <select
          value={service}
          onChange={(e) => setService(e.target.value)}
          className="signin-input"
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
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="signin-input"
          required
        />
        
        <input
          type="password"
          placeholder="Mot de passe"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="signin-input"
          required
        />
        
        <button type="submit" className="signin-button">Se connecter</button>
      </form>
    </div>
  );
}


export default SignIn;
