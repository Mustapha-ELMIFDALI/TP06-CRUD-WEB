const express = require('express');
const cors = require('cors');
const db = require('./db');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// GET all users
app.get('/api/utilisateurs', async (req, res) => {
  try {
    const { search, role, statut } = req.query;
    let query = 'SELECT * FROM utilisateurs WHERE 1=1';
    const params = [];

    if (search) {
      query += ' AND (nom LIKE ? OR prenom LIKE ? OR email LIKE ?)';
      params.push(`%${search}%`, `%${search}%`, `%${search}%`);
    }
    if (role) {
      query += ' AND role = ?';
      params.push(role);
    }
    if (statut) {
      query += ' AND statut = ?';
      params.push(statut);
    }
    query += ' ORDER BY date_creation DESC';

    const [rows] = await db.query(query, params);
    res.json({ success: true, data: rows, total: rows.length });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// GET user by ID
app.get('/api/utilisateurs/:id', async (req, res) => {
  try {
    const [rows] = await db.query('SELECT * FROM utilisateurs WHERE id = ?', [req.params.id]);
    if (rows.length === 0) return res.status(404).json({ success: false, message: 'Utilisateur non trouvé' });
    res.json({ success: true, data: rows[0] });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// POST create user
app.post('/api/utilisateurs', async (req, res) => {
  try {
    const { nom, prenom, email, telephone, role, statut } = req.body;
    if (!nom || !prenom || !email) {
      return res.status(400).json({ success: false, message: 'Nom, prénom et email sont obligatoires' });
    }

    const [existing] = await db.query('SELECT id FROM utilisateurs WHERE email = ?', [email]);
    if (existing.length > 0) {
      return res.status(409).json({ success: false, message: 'Cet email est déjà utilisé' });
    }

    const [result] = await db.query(
      'INSERT INTO utilisateurs (nom, prenom, email, telephone, role, statut) VALUES (?, ?, ?, ?, ?, ?)',
      [nom, prenom, email, telephone || null, role || 'utilisateur', statut || 'actif']
    );
    const [newUser] = await db.query('SELECT * FROM utilisateurs WHERE id = ?', [result.insertId]);
    res.status(201).json({ success: true, data: newUser[0], message: 'Utilisateur créé avec succès' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// PUT update user
app.put('/api/utilisateurs/:id', async (req, res) => {
  try {
    const { nom, prenom, email, telephone, role, statut } = req.body;
    const { id } = req.params;

    const [existing] = await db.query('SELECT id FROM utilisateurs WHERE id = ?', [id]);
    if (existing.length === 0) return res.status(404).json({ success: false, message: 'Utilisateur non trouvé' });

    const [emailCheck] = await db.query('SELECT id FROM utilisateurs WHERE email = ? AND id != ?', [email, id]);
    if (emailCheck.length > 0) {
      return res.status(409).json({ success: false, message: 'Cet email est déjà utilisé' });
    }

    await db.query(
      'UPDATE utilisateurs SET nom=?, prenom=?, email=?, telephone=?, role=?, statut=? WHERE id=?',
      [nom, prenom, email, telephone || null, role, statut, id]
    );
    const [updated] = await db.query('SELECT * FROM utilisateurs WHERE id = ?', [id]);
    res.json({ success: true, data: updated[0], message: 'Utilisateur mis à jour avec succès' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// DELETE user
app.delete('/api/utilisateurs/:id', async (req, res) => {
  try {
    const [existing] = await db.query('SELECT id FROM utilisateurs WHERE id = ?', [req.params.id]);
    if (existing.length === 0) return res.status(404).json({ success: false, message: 'Utilisateur non trouvé' });

    await db.query('DELETE FROM utilisateurs WHERE id = ?', [req.params.id]);
    res.json({ success: true, message: 'Utilisateur supprimé avec succès' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// GET stats
app.get('/api/stats', async (req, res) => {
  try {
    const [total] = await db.query('SELECT COUNT(*) as total FROM utilisateurs');
    const [actifs] = await db.query("SELECT COUNT(*) as total FROM utilisateurs WHERE statut='actif'");
    const [inactifs] = await db.query("SELECT COUNT(*) as total FROM utilisateurs WHERE statut='inactif'");
    const [admins] = await db.query("SELECT COUNT(*) as total FROM utilisateurs WHERE role='admin'");
    res.json({
      success: true,
      data: {
        total: total[0].total,
        actifs: actifs[0].total,
        inactifs: inactifs[0].total,
        admins: admins[0].total
      }
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

app.listen(PORT, () => {
  console.log(`✅ Serveur démarré sur http://localhost:${PORT}`);
});
