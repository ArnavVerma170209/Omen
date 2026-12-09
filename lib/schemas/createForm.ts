import * as z from 'zod';

const createFormSchema = z.object({
    title : z.string().min(1), 
})

export default createFormSchema