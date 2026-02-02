import {Model, InferAttributes, CreationOptional, DataTypes, InferCreationAttributes} from 'sequelize';
import { sequelize } from '../config/database';

export class Class extends Model<InferAttributes<Class>, InferCreationAttributes<Class>> {
    declare id: CreationOptional<number>;
    declare code: string;
    declare name: string;
    declare description: CreationOptional<string>;
    declare credits: number;
    declare maxStudents: number
    declare createdAt: CreationOptional<Date>;
    declare updatedAt: CreationOptional<Date>;
}

Class.init(
    {
        id: {
            type: DataTypes.INTEGER,
            autoIncrement: true,
            primaryKey: true,
        },
        code: {
            type: DataTypes.STRING,
            allowNull: false,
            unique: true,
            validate: {
                len: [0, 20],
            }
        },
        name: {
            type: DataTypes.STRING,
            allowNull: false,
            validate: {
                len: [0, 200],
            }
        },
        description: {
            type: DataTypes.TEXT,
            allowNull: true,
        },
        credits: {
            type: DataTypes.INTEGER,
            allowNull: false,
        },
        maxStudents: {
            type: DataTypes.INTEGER,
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
    }, {
        sequelize,
        tableName: 'classes',
        timestamps: true,
    }
)
