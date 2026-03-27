const express = require('express');
const cors = require('cors');
const itemsRoutes = require('./routes/items.routes');

const app = express();
const PORT = process.env.PORT || 3000;


app.use(cors());
app.use(express.json());

app.use('/api/items', itemsRoutes);

app.get('/health', (req, res) => {
  res.json({status: 'ok', uptime: process.uptime()});
});

app.listen(PORT, () => {
  console.log(`Сервер запущен. API доступно по адресу: http://localhost:${PORT}/api/items`);
});
