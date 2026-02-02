import { sequelize } from '../config/database';
import {Student} from "./Student";
import {Class} from "./Class";
import {Subscription} from "./Subscription";

Student.hasMany(Subscription, {foreignKey: 'studentId', as: 'student_subscription'});
Class.hasMany(Subscription, {foreignKey: 'classId', as: 'class_subscription'});

export { sequelize, Student, Class, Subscription };