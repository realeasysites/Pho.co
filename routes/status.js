const express = require('express');
const closure = require('../lib/closure');

const router = express.Router();

router.get('/status', (req, res) => {
  res.set('Cache-Control', 'no-store');
  const c = closure.current();
  res.json({ closed: c.closed, message: c.message });
});

module.exports = router;
