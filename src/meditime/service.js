// server.js
const jsonServer = require('json-server');
const auth = require('json-server-auth');
const cors = require('cors');
const middlewares = jsonServer.defaults();

const app = jsonServer.create();
const router = jsonServer.router('src/db/db.json');

const port = process.env.PORT || 3000;

app.db = router.db;

app.use(cors());
app.use(middlewares);
app.use(auth);
app.use(router);

app.listen(port, () => {
  console.log(`Servidor rodando na porta ${port}  :)`);
});
