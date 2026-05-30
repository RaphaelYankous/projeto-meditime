require('dotenv').config();
const express = require('express');
const bodyParser = require('body-parser');
const mysql = require('mysql2/promise');

const app = express();
app.use(bodyParser.json());

async function getConnection() {
  if (process.env.DATABASE_URL) {
    // você pode adaptar para seu formato de connection string
    return mysql.createConnection(process.env.DATABASE_URL);
  }
  return mysql.createConnection({
    host: process.env.DB_HOST || '127.0.0.1',
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASS || '',
    database: process.env.DB_NAME || 'meditime'
  });
}

app.patch('/medicamentos/:id', async (req, res) => {
  const id = req.params.id;
  const { notificationId } = req.body;
  if (notificationId === undefined) return res.status(400).json({ error: 'notificationId obrigatório' });
  try {
    const conn = await getConnection();
    await conn.execute('UPDATE medicamentos SET notification_id = ? WHERE id = ?', [notificationId, id]);
    const [rows] = await conn.execute('SELECT * FROM medicamentos WHERE id = ?', [id]);
    await conn.end();
    if (rows.length === 0) return res.status(404).json({ error: 'medicamento não encontrado' });
    return res.json(rows[0]);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: 'erro interno' });
  }
});

app.patch('/consultas/:id', async (req, res) => {
  const id = req.params.id;
  const { notificationId } = req.body;
  if (notificationId === undefined) return res.status(400).json({ error: 'notificationId obrigatório' });
  try {
    const conn = await getConnection();
    await conn.execute('UPDATE consultas SET notification_id = ? WHERE id = ?', [notificationId, id]);
    const [rows] = await conn.execute('SELECT * FROM consultas WHERE id = ?', [id]);
    await conn.end();
    if (rows.length === 0) return res.status(404).json({ error: 'consulta não encontrada' });
    return res.json(rows[0]);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: 'erro interno' });
  }
});

const port = process.env.PORT || 3001;
app.listen(port, () => console.log(`Backend sample rodando em http://localhost:${port}`));