const express = require('express');
const { authenticate, authorize } = require('../middlewares/auth.middleware');

/**
 * Builds a generic REST router (list/get/create/update/delete) for a Sequelize model.
 * options.include: array of associated models to eager-load
 * options.searchFields: string columns used for the `q` search query param
 * options.writeRoles: roles allowed to create/update/delete (default: all authenticated)
 */
function buildCrudRouter(model, options = {}) {
  const router = express.Router();
  const { include = [], searchFields = [], writeRoles = [] } = options;

  router.use(authenticate);

  router.get('/', async (req, res, next) => {
    try {
      const { q, page = 1, pageSize = 20 } = req.query;
      const where = {};
      if (q && searchFields.length) {
        const { Op } = require('sequelize');
        where[Op.or] = searchFields.map((f) => ({ [f]: { [Op.like]: `%${q}%` } }));
      }
      const limit = Math.min(parseInt(pageSize, 10) || 20, 100);
      const offset = (Math.max(parseInt(page, 10) || 1, 1) - 1) * limit;

      const { rows, count } = await model.findAndCountAll({
        where,
        include,
        limit,
        offset,
        order: [['id', 'DESC']],
      });

      res.json({ data: rows, total: count, page: Number(page), pageSize: limit });
    } catch (err) {
      next(err);
    }
  });

  router.get('/:id', async (req, res, next) => {
    try {
      const record = await model.findByPk(req.params.id, { include });
      if (!record) return res.status(404).json({ message: 'Not found' });
      res.json(record);
    } catch (err) {
      next(err);
    }
  });

  const writeGuard = writeRoles.length ? [authorize(...writeRoles)] : [];

  router.post('/', ...writeGuard, async (req, res, next) => {
    try {
      const record = await model.create(req.body);
      res.status(201).json(record);
    } catch (err) {
      next(err);
    }
  });

  router.put('/:id', ...writeGuard, async (req, res, next) => {
    try {
      const record = await model.findByPk(req.params.id);
      if (!record) return res.status(404).json({ message: 'Not found' });
      await record.update(req.body);
      res.json(record);
    } catch (err) {
      next(err);
    }
  });

  router.delete('/:id', ...writeGuard, async (req, res, next) => {
    try {
      const record = await model.findByPk(req.params.id);
      if (!record) return res.status(404).json({ message: 'Not found' });
      await record.destroy();
      res.status(204).end();
    } catch (err) {
      next(err);
    }
  });

  return router;
}

module.exports = buildCrudRouter;
