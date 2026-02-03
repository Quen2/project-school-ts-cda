import {Router} from 'express';
import * as classController from '../controllers/ClassController';

const classRouter = Router();
classRouter.post('/create', classController.createClass);
classRouter.get('/', classController.getClasses);
classRouter.get('/:id', classController.getClassById);
classRouter.put('/:id', classController.updateClass);
classRouter.delete('/:id', classController.deleteClass);

export default classRouter;