import { Sequelize } from 'sequelize';

const sequelize = new Sequelize({
    host: 'localhost',
    // port: 3306,
    database: 'school-project-ts',
    username: 'root',
    password: '',
    dialect: 'mysql',

})

export { sequelize };