import { Request, Response } from "express";
import { Class } from '../models/Class';

export async function createClass(req: Request, res: Response): Promise<void> {
    try {
        const { code, name, credits, maxStudents } = req.body;
        const newClass = await Class.create({ code, name, credits, maxStudents });
        res.status(201).json(newClass);
    } catch (error) {
        res.status(500).json({ error: error });
    }
}

export async function getClasses(_req: Request, res: Response): Promise<void> {
    try {
        const classes = await Class.findAll();
        res.status(200).json(classes);
    } catch (error) {
        res.status(500).json({ error: 'Internal Server Error' });
    }
}

export async function getClassById(req: Request<{id: string}>, res: Response): Promise<void> {
    try {
        const { id } = req.params;
        const classInstance = await Class.findByPk(id);
        if (classInstance) {
            res.status(200).json(classInstance);
        } else {
            res.status(404).json({ error: 'Class not found' });
        }
    }  catch (error) {
        res.status(500).json({ error: 'Internal Server Error' });
    }
}

export async function updateClass(req: Request<{id: string}>, res: Response): Promise<void> {
    try {
        const { id } = req.params;
        const { code, name, credits, maxStudents } = req.body;
        const classInstance = await Class.findByPk(id);
        if (classInstance) {
            classInstance.code = code || classInstance.code;
            classInstance.name = name || classInstance.name;
            classInstance.credits = credits || classInstance.credits;
            classInstance.maxStudents = maxStudents || classInstance.maxStudents;
            await classInstance.save();
            res.status(200).json(classInstance);
        } else {
            res.status(404).json({ error: 'Class not found' });
        }
    } catch (error) {
        res.status(500).json({ error: 'Internal Server Error' });
    }
}

export async function deleteClass(req: Request<{id: string}>, res: Response): Promise<void> {
    try {
        const { id } = req.params;
        const classInstance = await Class.findByPk(id);
        if (classInstance) {
            await classInstance.destroy();
            res.status(204).send();
        } else {
            res.status(404).json({ error: 'Class not found' });
        }
    } catch (error) {
        res.status(500).json({ error: 'Internal Server Error' });
    }
}