const express = require('express');
const router = express.Router();
const { authenticate, authorize } = require('../middlewares/auth.middleware');
const ctrl = require('../controllers/attendance.controller');

router.use(authenticate);

router.get('/', ctrl.list);
router.post('/clock-in', ctrl.clockIn);
router.post('/clock-out', ctrl.clockOut);
router.post('/', authorize('Admin', 'HR'), ctrl.create);
router.put('/:id', authorize('Admin', 'HR'), ctrl.update);
router.delete('/:id', authorize('Admin', 'HR'), ctrl.remove);

module.exports = router;
