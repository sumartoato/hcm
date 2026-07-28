const bcrypt = require('bcryptjs');
const { User, Role, Employee } = require('../models');
const { signAccessToken, signRefreshToken, verifyRefreshToken } = require('../utils/jwt');

async function login(req, res) {
  const { username, password } = req.body;
  if (!username || !password) {
    return res.status(400).json({ message: 'Username and password are required' });
  }

  const user = await User.findOne({
    where: { username },
    include: [{ model: Role }, { model: Employee }],
  });

  if (!user || !user.isActive) {
    return res.status(401).json({ message: 'Invalid credentials' });
  }

  const match = await bcrypt.compare(password, user.passwordHash);
  if (!match) {
    return res.status(401).json({ message: 'Invalid credentials' });
  }

  const payload = {
    id: user.id,
    username: user.username,
    role: user.Role.name,
    employeeId: user.employeeId,
  };

  const accessToken = signAccessToken(payload);
  const refreshToken = signRefreshToken({ id: user.id });

  user.lastLogin = new Date();
  await user.save();

  res.json({
    accessToken,
    refreshToken,
    user: {
      id: user.id,
      username: user.username,
      email: user.email,
      role: user.Role.name,
      employee: user.Employee || null,
    },
  });
}

async function refresh(req, res) {
  const { refreshToken } = req.body;
  if (!refreshToken) return res.status(400).json({ message: 'refreshToken is required' });

  try {
    const decoded = verifyRefreshToken(refreshToken);
    const user = await User.findByPk(decoded.id, { include: [{ model: Role }] });
    if (!user || !user.isActive) return res.status(401).json({ message: 'Invalid refresh token' });

    const accessToken = signAccessToken({
      id: user.id,
      username: user.username,
      role: user.Role.name,
      employeeId: user.employeeId,
    });
    res.json({ accessToken });
  } catch (err) {
    return res.status(401).json({ message: 'Invalid or expired refresh token' });
  }
}

async function me(req, res) {
  const user = await User.findByPk(req.user.id, {
    include: [{ model: Role }, { model: Employee }],
    attributes: { exclude: ['passwordHash'] },
  });
  if (!user) return res.status(404).json({ message: 'User not found' });
  res.json(user);
}

module.exports = { login, refresh, me };
