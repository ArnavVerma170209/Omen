import * as z from 'zod';

const createFormSchema = z.object({
    title: z.string().trim().min(1, "Title is required").max(200),
})

export default createFormSchema