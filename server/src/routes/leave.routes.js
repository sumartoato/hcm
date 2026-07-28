const express = require('express');
const router = express.Router();
const buildCrudRouter = require('../utils/crudFactory');
const { authenticate, authorize } = require('../middlewares/auth.middleware');
const { LeaveType, LeaveBalance, Employee } = require('../models');
const ctrl = require('../controllers/leave.controller');

router.use(authenticate);

router.get('/requests', ctrl.list);
router.post('/requests', ctrl.apply);
router.post('/requests/:id/approve', authorize('Admin', 'HR', 'Manager'), ctrl.approve);
router.post('/requests/:id/reject', authorize('Admin', 'HR', 'Manager'), ctrl.reject);

router.use('/types', buildCrudRouter(LeaveType, { writeRoles: ['Admin', 'HR'] }));
router.use('/balances', buildCrudRouter(LeaveBalance, {
  include: [{ model: Employee, attributes: ['id', 'firstName', 'lastName'] }],
  writeRoles: ['Admin', 'HR'],
}));

module.exports = router;
