import express from 'express';
import { sequelize} from './models/exports';

const app = express();
const PORT = 3000

app.use(express.json());

async function start(): Promise<void> {

    await sequelize.authenticate();
    console.log('connexion has been established successfully.');

    await sequelize.sync({ alter: true });
    console.log('database connected');

    app.listen(PORT, () => {
        console.log(`Server started on port ${PORT}`);
    })
}

start();