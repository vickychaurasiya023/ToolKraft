const express = require('express');
const bodyParser = require('body-parser');
const routes = require('./routes/UserLoginRoute');

const app = express();
const PORT = 3000;

app.use(bodyParser.json());

app.use('/UserLoginRoute', routes);

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
