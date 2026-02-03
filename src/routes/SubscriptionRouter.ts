import {Router} from 'express';
import * as subscriptionController from '../controllers/SubscriptionController';

const subscriptionRouter = Router();
subscriptionRouter.post('/create', subscriptionController.createSubscription);
subscriptionRouter.get('/', subscriptionController.getSubscriptions);
subscriptionRouter.get('/:id', subscriptionController.getSubscriptionById);
subscriptionRouter.put('/:id', subscriptionController.updateSubscription);
subscriptionRouter.delete('/:id', subscriptionController.deleteSubscription);

export default subscriptionRouter;