

import {assignments} from "../../../data/assignments"
/**
 * @swagger
 * /assignments:
 *   get:
 *     summary: Get all assignments
 *     responses:
 *       200:
 *         description: List of assignments
 *
 *   post:
 *     summary: Create a new assignment
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               title:
 *                 type: string
 *               dueDate:
 *                 type: string
 *               status:
 *                 type: string
 *               description:
 *                 type: string
 *     responses:
 *       200:
 *         description: Assignment created
 */
export async function GET(){
    return Response.json(assignments)
}

export async function POST(req:Request) {
    const body = await req.json()
    
    const newAssignment = {
        id: assignments.length + 1, 
        title: body.title,
        dueDate: body.dueDate,
        status: body.status,
        description: body.description

    };
    assignments.push(newAssignment);
    
    return Response.json(newAssignment); 
}