import { createClient } from "@/lib/supabaseClient"
import Link from "next/link"
import { redirect } from 'next/navigation'
import { signOut } from "./action"
export default async function DashboardPage() {
    const supabase = await createClient()
        const { data: { user }, error } = await supabase.auth.getUser()
        if (error || !user) {
        redirect('/login')
    }
// Fetch data announcements
    const { data: notes } = await supabase.from('announcements').select()
    console.log(notes?.length)
    console.log(notes?.at(1))

        return (
        <div className="p-8">
            <h1>Welcome, {user.email}</h1>
            <form action={signOut}>
                <button className="text-sm text-red-600 font-semibold hover:text-red-800">
                    LOGOUT
                </button>
            </form>
            <ul style={{ marginTop: 16 }}>
            {notes?.map(note => (
            <li key={note.id} style={{ marginBottom: 24 }}>
                <div className="max-w rounded overflow-hidden bg-amber-50 text-black shadow-lg">
                    <div className="px-6 py-4"> 
                        <h2>{note.title}</h2>
                        <p>{note.content}</p>
                    </div>
                </div>
            </li>
            ))}
      </ul>
        </div>
    )
}