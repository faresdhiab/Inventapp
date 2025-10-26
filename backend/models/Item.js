const mongoose = require('mongoose');

const itemSchema = new mongoose.Schema({
  objet: { type: String, required: true },
  dateAchat: { type: Date, required: true },
  cout: { type: Number, required: true },
  emprunteur: { type: String },
  dateEmprunt: { type: Date },
  departement: { type: String }
});

module.exports = mongoose.model('Item', itemSchema);
