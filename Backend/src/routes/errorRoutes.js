const express = require('express');
const router = express.Router();
const auth = require('../middlewares/authMiddleware');
const { triggerError, getAll } = require('../controllers/ErrorController');

router.use(auth);

router.get('/',        getAll);        // GET  /api/errors
router.get('/trigger', triggerError);  // GET  /api/errors/trigger → error intencional

module.exports = router;
