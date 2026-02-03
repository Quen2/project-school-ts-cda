import {Router} from 'express';
import * as studentController from '../controllers/StudentController';

const studentRouter = Router();
studentRouter.post('/create', studentController.createStudent);
studentRouter.get('/', studentController.getStudents);
studentRouter.get('/:id', studentController.getStudentById);
studentRouter.put('/:id', studentController.updateStudent);
studentRouter.delete('/:id', studentController.deleteStudent);

export default studentRouter;