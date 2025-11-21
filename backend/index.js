const express = require('express');
const dotenv = require('dotenv');

dotenv.config();

const app = express();

const PORT = process.env.PORT || 4000;


app.get('api/v1');
app.get('/', (req, res) => {
  res.send('Hello, Multi-Vendor Backend is running!');
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});