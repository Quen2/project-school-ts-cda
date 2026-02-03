import { Request, Response } from 'express';
import { Subscription} from "../models/Subscription";

export async function createSubscription(req: Request, res: Response): Promise<void> {
    try {
        const { studentId, classId, subscriptionDate } = req.body;
        const newSubscription = await Subscription.create({ studentId, classId, subscriptionDate });
        res.status(201).json(newSubscription);
    } catch (error) {
        res.status(500).json({ error: error });
    }
}

export async function getSubscriptions(_req: Request, res: Response): Promise<void> {
    try {
        const subscriptions = await Subscription.findAll();
        res.status(200).json(subscriptions);
    } catch (error) {
        res.status(500).json({ error: 'Internal Server Error' });
    }
}

export async function getSubscriptionById(req: Request<{id: string}>, res: Response): Promise<void> {
    try {
        const { id } = req.params;
        const subscription = await Subscription.findByPk(id);
        if (subscription) {
            res.status(200).json(subscription);
        } else {
            res.status(404).json({ error: 'Subscription not found' });
        }
    } catch (error) {
        res.status(500).json({ error: 'Internal Server Error' });
    }
}

export async function deleteSubscription(req: Request<{id: string}>, res: Response): Promise<void> {
    try {
        const {id} = req.params;
        const subscription = await Subscription.findByPk(id);
        if (subscription) {
            await subscription.destroy();
            res.status(204).send();
        } else {
            res.status(404).json({error: 'Subscription not found'});
        }
    } catch (error) {
        res.status(500).json({error: 'Internal Server Error'});
    }
}

export async function updateSubscription(req: Request<{id: string}>, res: Response): Promise<void> {
    try {
        const { id } = req.params;
        const { studentId, classId, subscriptionDate } = req.body;
        const subscription = await Subscription.findByPk(id);
        if (subscription) {
            subscription.studentId = studentId || subscription.studentId;
            subscription.classId = classId || subscription.classId;
            subscription.subscriptionDate = subscriptionDate || subscription.subscriptionDate;
            await subscription.save();
            res.status(200).json(subscription);
        } else {
            res.status(404).json({ error: 'Subscription not found' });
        }
    } catch (error) {
        res.status(500).json({ error: 'Internal Server Error' });
    }
}