import { DataTypes, Model, Optional } from 'sequelize';
import { sequelize } from '../../../config/database';

interface MeetingAttributes {
  id: number;
  userId: number;
  title: string;
  description: string | null;
  startTime: Date;
  endTime: Date;
  createdAt?: Date;
  updatedAt?: Date;
}

interface MeetingCreationAttributes extends Optional<MeetingAttributes, 'id' | 'description' | 'createdAt' | 'updatedAt'> {}

class Meeting extends Model<MeetingAttributes, MeetingCreationAttributes> implements MeetingAttributes {
  public id!: number;
  public userId!: number;
  public title!: string;
  public description!: string | null;
  public startTime!: Date;
  public endTime!: Date;
  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;
}

Meeting.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    userId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'users',
        key: 'id',
      },
    },
    title: {
      type: DataTypes.STRING(255),
      allowNull: false,
    },
    description: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    startTime: {
      type: DataTypes.DATE,
      allowNull: false,
    },
    endTime: {
      type: DataTypes.DATE,
      allowNull: false,
    },
    createdAt: {
      type: DataTypes.DATE,
      allowNull: false,
      defaultValue: DataTypes.NOW,
    },
    updatedAt: {
      type: DataTypes.DATE,
      allowNull: false,
      defaultValue: DataTypes.NOW,
    },
  },
  {
    sequelize,
    tableName: 'meetings',
    timestamps: true,
    underscored: false,
  }
);

export { Meeting, MeetingAttributes, MeetingCreationAttributes };

