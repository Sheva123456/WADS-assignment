import { assignments } from "@/data/assignments"
/**
 * @swagger
 * /assignments/{id}:
 *   put:
 *     summary: Update an assignment
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         schema:
 *           type: integer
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
 *                 format: date
 *               status:
 *                 type: string
 *               description:
 *                 type: string
 *     responses:
 *       200:
 *         description: Assignment updated
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 id:
 *                   type: integer
 *                 title:
 *                   type: string
 *                 dueDate:
 *                   type: string
 *                   format: date
 *                 status:
 *                   type: string
 *                 description:
 *                   type: string
 *   delete:
 *     summary: Delete an assignment
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Assignment deleted
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                 data:
 *                   type: object
 *                   properties:
 *                     id:
 *                       type: integer
 *                     title:
 *                       type: string
 *                     dueDate:
 *                       type: string
 *                       format: date
 *                     status:
 *                       type: string
 *                     description:
 *                       type: string
 */
export async function PUT(
  req: Request,
  context: { params: { id: string } }
) {
  const body = await req.json()
  const id = Number(context.params.id)

  const assignment = assignments.find(a => a.id === id)

  if (!assignment) {
    return new Response("Assignment not found", { status: 404 })
  }

  assignment.title = body.title
  assignment.dueDate = body.dueDate
  assignment.status = body.status
  assignment.description = body.description 

  return Response.json(assignment)
}

export async function DELETE(
    req: Request,
    {params}: {params: {id:string}}
){
    const id = Number(params.id)
    const index = assignments.findIndex(a => a.id === id)

    if (index ===-1){
        return new Response("Assingment not found," ,{status: 404})

    }
    const deletedAssignment = assignments.splice(index,1)

    return Response.json({
        message: "Assignment deleted",
        data: deletedAssignment[0]
    })
}