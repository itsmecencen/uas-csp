'use server'

import { createClient } from "@/lib/supabaseClient"
import { revalidatePath } from "next/cache"
import { redirect } from "next/navigation"

export async function signUp(formData: FormData) {
  const supabase = await createClient()

  const data = {
    email: formData.get('email') as string,
    password: formData.get('password') as string,
  }

  const { data: authData, error: authError } = await supabase.auth.signUp({
    email: data.email,
    password: data.password,
  })

  if (authError) {
    console.log(authError.message)
  }

  if (authData.user) {
     await supabase.from('profiles').insert({
        id: authData.user.id,
     })
  }

  revalidatePath('/', 'layout')

  redirect('/login')
}