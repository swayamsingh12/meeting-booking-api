import { sequelize } from './database';
import { User } from '../modules/user/module';
import { Meeting } from '../modules/meeting/module';


User.hasMany(Meeting, {
  foreignKey: 'userId',
  as: 'meetings',
});

Meeting.belongsTo(User, {
  foreignKey: 'userId',
  as: 'user',
});


const models = {
  User,
  Meeting,
  sequelize,
};

export default models;

