"use client"
import { signIn } from "next-auth/react"
import { useState } from "react"
import { useRouter } from "next/navigation"

export default function AdminLogin() {
  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")
  const router = useRouter()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const result = await signIn("credentials", {
      username,
      password,
      redirect: false,
    })

    if (result?.ok) {
      router.push("/admin")
    } else {
      alert("Invalid credentials")
    }
  }

  return (
    <div style={{ padding: "4rem", display: "flex", justifyContent: "center" }}>
       <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "1rem", width: "300px" }}>
         <h1>Admin Login</h1>
         <input 
           type="text" 
           placeholder="Username" 
           value={username}
           onChange={(e) => setUsername(e.target.value)}
           style={{ padding: "0.5rem" }}
         />
         <input 
           type="password" 
           placeholder="Password" 
           value={password}
           onChange={(e) => setPassword(e.target.value)}
           style={{ padding: "0.5rem" }}
         />
         <button type="submit" style={{ padding: "0.5rem", background: "var(--color-blue)", color: "white", border: "none" }}>
           Login
         </button>
       </form>
    </div>
  )
}
