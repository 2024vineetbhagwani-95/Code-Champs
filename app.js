const express = require('express');
const cors = require('cors');
require('./config/db');

const componentRoutes = require('./routes/component.routes');
const pcbRoutes = require('./routes/pcb.routes')
console.log(typeof componentRoutes);
const app = express();

app.use(cors({
  origin: '*'
}));
app.use(express.json());

app.use('/api/components', componentRoutes);
app.use('/api/pcbs', pcbRoutes);

app.get('/', (req, res) => {
  res.send("Inventory Backend Running");
});

module.exports = app;
;


