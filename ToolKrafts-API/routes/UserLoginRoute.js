const express = require('express');
const { login } = require('./controllers/authController');
const { verifyToken } = require('./Middleware/authMiddleware');

const router = express.Router();

router.post('/login', login);

// Protected route example
router.get('/protected', verifyToken, (req, res) => {
  res.json({ message: 'Protected route accessed successfully' });
});

module.exports = router;