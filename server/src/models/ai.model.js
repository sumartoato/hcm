module.exports = (sequelize, DataTypes) => {
  const AiConversation = sequelize.define('AiConversation', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    userId: { type: DataTypes.INTEGER, allowNull: false },
    title: { type: DataTypes.STRING(150), defaultValue: 'New conversation' },
  }, { tableName: 'ai_conversations' });

  const AiMessage = sequelize.define('AiMessage', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    conversationId: { type: DataTypes.INTEGER, allowNull: false },
    role: { type: DataTypes.ENUM('user', 'assistant'), allowNull: false },
    content: { type: DataTypes.TEXT, allowNull: false },
  }, { tableName: 'ai_messages' });

  return { AiConversation, AiMessage };
};
