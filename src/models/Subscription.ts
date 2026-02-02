import {Model, InferAttributes, CreationOptional, DataTypes, InferCreationAttributes} from 'sequelize';
import { sequelize } from '../config/database';

export class Subscription extends Model<InferAttributes<Subscription>, InferCreationAttributes<Subscription>> {
    declare id: CreationOptional<number>;
    declare studentId: number;
    declare classId: number;
    declare note: CreationOptional<number | null>;
    declare subscriptionDate: CreationOptional<Date>;
    declare createdAt: CreationOptional<Date>;
    declare updatedAt: CreationOptional<Date>;
}

Subscription.init(
    {
        id: {
            type: DataTypes.INTEGER,
            autoIncrement: true,
            primaryKey: true,
        },
        subscriptionDate: {
            type: DataTypes.DATE,
            allowNull: false,
        },
        note: {
            type: DataTypes.DECIMAL(5,2),
            allowNull: true,
            defaultValue: null,
        },
        studentId: {
            type: DataTypes.INTEGER,
            allowNull: false,
        },
        classId: {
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
        tableName: 'subscriptions',
        timestamps: true,
    }
);