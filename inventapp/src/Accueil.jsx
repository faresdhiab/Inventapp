// src/components/Accueil.jsx
import React, { useState } from 'react';
import './Accueil.css'; // Ton style ici

function Accueil() {
  const [objet, setObjet] = useState('');
  const [dateAchat, setDateAchat] = useState('');
  const [cout, setCout] = useState('');
  const [emprunteur, setEmprunteur] = useState('');
  const [dateEmprunt, setDateEmprunt] = useState('');
  const [departement, setDepartement] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();

    const newItem = {
      objet,
      dateAchat,
      cout,
      emprunteur,
      dateEmprunt,
      departement,
    };

    try {
      const response = await fetch('http://localhost:8080/api/inventory', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(newItem),
      });

      if (response.ok) {
        alert('Matériel ajouté avec succès !');

        // Réinitialisation des champs
        setObjet('');
        setDateAchat('');
        setCout('');
        setEmprunteur('');
        setDateEmprunt('');
        setDepartement('');
      } else {
        alert("Erreur lors de l'ajout du matériel.");
      }
    } catch (error) {
      console.error('Erreur de connexion au serveur :', error);
      alert('Impossible de se connecter au serveur.');
    }
  };

  return (
    <div className="accueil-container">
      <h2>Ajouter un objet à l'inventaire</h2>
      <form onSubmit={handleSubmit} className="accueil-form">

        <input
          type="text"
          placeholder="Nom du matériel"
          value={objet}
          onChange={(e) => setObjet(e.target.value)}
          required
        />

        <input
          type="date"
          placeholder="Date d'achat"
          value={dateAchat}
          onChange={(e) => setDateAchat(e.target.value)}
          required
        />

        <input
          type="number"
          placeholder="Coût (dt)"
          value={cout}
          onChange={(e) => setCout(e.target.value)}
          required
        />

        <h3>Informations sur l'emprunt</h3>

        <input
          type="text"
          placeholder="Nom de l'emprunteur"
          value={emprunteur}
          onChange={(e) => setEmprunteur(e.target.value)}
        />

        <input
          type="date"
          placeholder="Date d'emprunt"
          value={dateEmprunt}
          onChange={(e) => setDateEmprunt(e.target.value)}
        />

        <select
          value={departement}
          onChange={(e) => setDepartement(e.target.value)}
          disabled={!objet}
          required={!!emprunteur}
        >
          <option value="">Sélectionnez un département</option>
          <option value="Grombalia">Grombalia</option>
          <option value="Tunis">Tunis</option>
          <option value="Bizerte">Bizerte</option>
        </select>

        <button type="submit">Confirmer</button>
      </form>
    </div>
  );
}

export default Accueil;
