const express = require('express');
const router = express.Router();
const { authenticate } = require('../middlewares/auth.middleware');
const { Notification } = require('../models');

router.use(authenticate);

router.get('/', async (req, res, next) => {
  try {
    const notifications = await Notification.findAll({
      where: { userId: req.user.id },
      order: [['id', 'DESC']],
      limit: 50,
    });
    res.json(notifications);
  } catch (err) { next(err); }
});

router.post('/:id/read', async (req, res, next) => {
  try {
    const notif = await Notification.findOne({ where: { id: req.params.id, userId: req.user.id } });
    if (!notif) return res.status(404).json({ message: 'Not found' });
    notif.isRead = true;
    await notif.save();
    res.json(notif);
  } catch (err) { next(err); }
});

router.post('/read-all', async (req, res, next) => {
  try {
    await Notification.update({ isRead: true }, { where: { userId: req.user.id, isRead: false } });
    res.json({ message: 'All notifications marked as read' });
  } catch (err) { next(err); }
});

module.exports = router;
