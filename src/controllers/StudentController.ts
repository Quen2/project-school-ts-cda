import { Request, Response } from 'express';
import { Student } from '../models/exports';

export async function createStudent(req: Request, res: Response): Promise<void> {
    try {
        const { firstname, lastname, email, birthDate, studentNumber } = req.body;
        const newStudent = await Student.create({ firstname, lastname, email, birthDate, studentNumber });
        res.status(201).json(newStudent);
    } catch (error) {
        res.status(500).json({ error: error });
    }
}

export async function getStudents(_req: Request, res: Response): Promise<void> {
    try {
        const students = await Student.findAll();
        res.status(200).json(students);
    } catch (error) {
        res.status(500).json({ error: 'Internal Server Error' });
    }
}

export async function getStudentById(req: Request<{id: string}>, res: Response): Promise<void> {
    try {
        const { id } = req.params;
        const student = await Student.findByPk(id);
        if (student) {
            res.status(200).json(student);
        } else {
            res.status(404).json({ error: 'Student not found' });
        }
    } catch (error) {
        res.status(500).json({ error: 'Internal Server Error' });
    }
}

export async function updateStudent(req: Request<{id: string}>, res: Response): Promise<void> {
    try {
        const { id } = req.params;
        const { firstname, lastname, email, birthDate, studentNumber } = req.body;
        const student = await Student.findByPk(id);
        if (student) {
            student.firstname = firstname || student.firstname;
            student.lastname = lastname || student.lastname;
            student.email = email || student.email;
            student.birthDate = birthDate || student.birthDate;
            student.studentNumber = studentNumber || student.studentNumber;
            await student.save();
            res.status(200).json(student);
        } else {
            res.status(404).json({ error: 'Student not found' });
        }
    } catch (error) {
        res.status(500).json({ error: 'Internal Server Error' });
    }
}

export async function deleteStudent(req: Request<{id: string}>, res: Response): Promise<void> {
    try {
        const { id } = req.params;
        const student = await Student.findByPk(id);
        if (student) {
            await student.destroy();
            res.status(204).send();
        } else {
            res.status(404).json({ error: 'Student not found' });
        }
    } catch (error) {
        res.status(500).json({ error: 'Internal Server Error' });
    }
}