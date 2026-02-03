import express from 'express';
import { sequelize} from './models/exports';
import studentRouter from "./routes/StudentRouter";
import classRouter from "./routes/ClassRouter";
import SubscriptionRouter from "./routes/SubscriptionRouter";

const app = express();
const PORT = 3000

app.use(express.json());
app.use('/student', studentRouter);
app.use('/class', classRouter);
app.use('/subscription', SubscriptionRouter);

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