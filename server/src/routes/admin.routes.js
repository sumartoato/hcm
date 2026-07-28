const express = require('express');
const router = express.Router();
const buildCrudRouter = require('../utils/crudFactory');
const { authenticate, authorize } = require('../middlewares/auth.middleware');
const { Role, SystemSetting, AuditLog } = require('../models');
const userCtrl = require('../controllers/user.controller');

router.use(authenticate);
router.use(authorize('Admin'));

router.get('/users', userCtrl.list);
router.post('/users', userCtrl.create);
router.put('/users/:id', userCtrl.update);
router.delete('/users/:id', userCtrl.remove);

router.use('/roles', buildCrudRouter(Role, { writeRoles: ['Admin'] }));
router.use('/settings', buildCrudRouter(SystemSetting, { writeRoles: ['Admin'] }));
router.use('/audit-logs', buildCrudRouter(AuditLog, { writeRoles: [] }));

module.exports = router;
