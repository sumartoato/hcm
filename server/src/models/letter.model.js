module.exports = (sequelize, DataTypes) => {
  const LetterTemplate = sequelize.define('LetterTemplate', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    name: { type: DataTypes.STRING(150), allowNull: false },
    category: DataTypes.STRING(100),
    contentTemplate: DataTypes.TEXT,
  }, { tableName: 'letter_templates' });

  const GeneratedLetter = sequelize.define('GeneratedLetter', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    templateId: { type: DataTypes.INTEGER, allowNull: false },
    employeeId: { type: DataTypes.INTEGER, allowNull: false },
    letterNumber: DataTypes.STRING(50),
    issuedDate: DataTypes.DATEONLY,
    filePath: DataTypes.STRING(255),
  }, { tableName: 'generated_letters' });

  return { LetterTemplate, GeneratedLetter };
};
