const express = require('express');

const app = express();
const homeRouter = require('./route/home');

app.get('/', (req, res) => {
  res.json({ 
    success: true,
    message: 'Hello World!',

    });
});
app.get('/api/data', (req, res) => {
  res.json({ 
    message: 'Data retrieved successfully',
  });
});

const port =3000;
app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});
