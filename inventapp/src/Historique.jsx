import React, { useEffect, useState } from 'react';
import './Historique.css'; // pour le style

function Historique() {
  const [historique, setHistorique] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fonction pour récupérer l'historique depuis l'API
  const refreshHistorique = () => {
    setLoading(true);
    fetch('http://localhost:8080/api/inventory')
      .then((res) => res.json())
      .then((data) => {
        console.log("🚀 Données reçues depuis l'API :", data);
        setHistorique(data); // On suppose que data est un tableau
        setLoading(false);
      })
      .catch((err) => {
        console.error('Erreur API :', err);
        setLoading(false);
      });
  };

  // useEffect pour récupérer les données au chargement
  useEffect(() => {
    refreshHistorique();
  }, []);

  return (
    <div className="historique-container">
      <h2>Historique</h2>
      
      {loading ? (
        <p>Chargement...</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Objet</th>
              <th>Date Achat</th>
              <th>Coût</th>
              <th>Emprunteur</th>
              <th>Département</th>
              <th>Date Emprunt</th>
            </tr>
          </thead>
          <tbody>
            {historique.length === 0 ? (
              <tr>
                <td colSpan="6">Aucun historique disponible</td>
              </tr>
            ) : (
              historique.map((item) => (
                <tr key={item.id}>
                  <td>{item.objet}</td>
                  <td>{item.date_achat}</td>
                  <td>{item.cout}</td>
                  <td>{item.emprunteur || '-'}</td>
                  <td>{item.departement || '-'}</td>
                  <td>{item.date_emprunt || '-'}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default Historique;
