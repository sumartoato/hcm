module.exports = (sequelize, DataTypes) => {
  const Notification = sequelize.define('Notification', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    userId: { type: DataTypes.INTEGER, allowNull: false },
    title: { type: DataTypes.STRING(150), allowNull: false },
    message: DataTypes.TEXT,
    type: { type: DataTypes.STRING(30), defaultValue: 'info' },
    isRead: { type: DataTypes.BOOLEAN, defaultValue: false },
    link: DataTypes.STRING(255),
  }, { tableName: 'notifications' });

  return { Notification };
};
