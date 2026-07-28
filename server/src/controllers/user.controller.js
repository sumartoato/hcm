const bcrypt = require('bcryptjs');
const { User, Role, Employee } = require('../models');

async function list(req, res, next) {
  try {
    const users = await User.findAll({
      include: [{ model: Role }, { model: Employee, attributes: ['id', 'firstName', 'lastName'] }],
      attributes: { exclude: ['passwordHash'] },
      order: [['id', 'DESC']],
    });
    res.json(users);
  } catch (err) { next(err); }
}

async function create(req, res, next) {
  try {
    const { username, email, password, roleId, employeeId } = req.body;
    if (!username || !email || !password || !roleId) {
      return res.status(400).json({ message: 'username, email, password, roleId are required' });
    }
    const passwordHash = await bcrypt.hash(password, 10);
    const user = await User.create({ username, email, passwordHash, roleId, employeeId: employeeId || null });
    const { passwordHash: _, ...safeUser } = user.toJSON();
    res.status(201).json(safeUser);
  } catch (err) { next(err); }
}

async function update(req, res, next) {
  try {
    const user = await User.findByPk(req.params.id);
    if (!user) return res.status(404).json({ message: 'Not found' });

    const { username, email, password, roleId, employeeId, isActive } = req.body;
    if (username !== undefined) user.username = username;
    if (email !== undefined) user.email = email;
    if (roleId !== undefined) user.roleId = roleId;
    if (employeeId !== undefined) user.employeeId = employeeId;
    if (isActive !== undefined) user.isActive = isActive;
    if (password) user.passwordHash = await bcrypt.hash(password, 10);

    await user.save();
    const { passwordHash: _, ...safeUser } = user.toJSON();
    res.json(safeUser);
  } catch (err) { next(err); }
}

async function remove(req, res, next) {
  try {
    const user = await User.findByPk(req.params.id);
    if (!user) return res.status(404).json({ message: 'Not found' });
    await user.destroy();
    res.status(204).end();
  } catch (err) { next(err); }
}

module.exports = { list, create, update, remove };
