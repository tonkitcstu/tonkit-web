'use server'
import { revalidatePath } from "next/cache";
import { z } from 'zod'

export async function submitForm( state: {
    message: string;
  },
  formData: FormData,
) {
    const schema = z.object({
        name: z.string(),
        email: z.string().email(),
        topic: z.string(),
        message: z.string(),
    })

    const result = schema.safeParse({
        name: formData.get('name'),
        email: formData.get('email'),
        topic: formData.get('topic'),
        message: formData.get('message'),
    });

    await new Promise((resolve) => setTimeout(resolve, 1000));

   if(!result.success) {
      return { message: "Failed to submit form" }
    }
    const data = result.data;
      try{
        //TODO: change this when server is ready

        //mock server to make sure the form is submitted correctly
        //show data in the console
        console.log(data)
        revalidatePath("/");
        return { message: `Form submitted successfully with topic ${data.topic} and name ${data.name}` }
      } catch(err) {
        return { message: "Failed to submit form" }
   }
}