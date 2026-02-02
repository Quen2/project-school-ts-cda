import {Model, InferAttributes, CreationOptional, DataTypes, InferCreationAttributes} from 'sequelize';
import { sequelize } from '../config/database';

export class Student extends Model<InferAttributes<Student>, InferCreationAttributes<Student>> {
    declare id: CreationOptional<number>;
    declare firstname: string;
    declare lastname: string;
    declare email: string;
    declare birthDate: CreationOptional<Date>;
    declare studentNumber: string
    declare createdAt: CreationOptional<Date>;
    declare updatedAt: CreationOptional<Date>;
}

Student.init(
    {
        id: {
            type: DataTypes.INTEGER,
            autoIncrement: true,
            primaryKey: true,
        },
        firstname: {
            type: DataTypes.STRING,
            allowNull: false,
            validate: {
                length: [0,100],
            }
        },
        lastname: {
            type: DataTypes.STRING,
            allowNull: false,
            validate: {
                length: [0,100],
            }
        },
        email: {
            type: DataTypes.STRING,
            allowNull: false,
            unique: true,
            validate: {
                length: [0,255],
            }
        },
        birthDate: {
            type: DataTypes.DATE,
            allowNull: true,
        },
        studentNumber: {
            type: DataTypes.STRING,
            allowNull: false,
            unique: true,
            validate: {
                length: [0,20],
            }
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
        tableName: 'students',
        timestamps: true,
    }
)