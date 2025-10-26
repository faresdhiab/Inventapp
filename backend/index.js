const express = require('express');
const mysql = require('mysql');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: '',         // ou ton mot de passe MySQL
  database: 'inventaire'
});

// 🔧 Test de connexion immédiate
db.connect((err) => {
  if (err) {
    console.error('❌ Erreur de connexion à la base de données :', err);
    return;
  }
  console.log('✅ Connexion à la base de données réussie !');
});

app.get('/api/inventory', (req, res) => {
  db.query('SELECT * FROM inventory', (err, results) => {
    if (err) {
      console.error('Erreur lors de la récupération :', err);
      res.status(500).json({ error: err });
    } else {
      res.json(results); // ✅ on retourne un tableau directement
    }
  });
});

app.listen(8080, () => {
  console.log('Serveur backend lancé sur le port 8080');
});
