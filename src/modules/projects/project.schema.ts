import {z} from "zod"

export const createProjectSchema = z.object({
    title: z.string().min(1, "title должен быть не кароче 1"),
    description: z.string().min(1, "description должен быть не кароче 1")
})

export const updateProjectSchema = z.object({
    title: z.string().min(1, "title должен быть не кароче 1"),
    description: z.string().min(1, "description должен быть не кароче 1")
})

