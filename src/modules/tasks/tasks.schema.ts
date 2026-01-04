import {z} from "zod"

export const createTasksSchema = z.object({
    title: z.string().min(1),
    description: z.string().min(1)
})

export const updateTaskSchema = z.object({
  title: z.string().min(1),
  description: z.string().min(1),
  status: z.enum(["todo", "in_progress", "done"]),
});

export const deleteTaskSchema = z.object({
    taskId: z.string().min(1),
    projectId: z.string().min(1),
    
})