import { getServerSession } from "next-auth"
import { redirect } from "next/navigation"
import { authOptions } from "@/lib/auth"
import prisma from "@/lib/prisma"

export default async function AdminDashboard() {
  const session = await getServerSession(authOptions)

  if (!session) {
    redirect("/admin/login")
  }

  // Fetch all content blocks (mock for now if empty)
  const blocks = await prisma.contentBlock.findMany()

  return (
    <div style={{ padding: "2rem" }}>
      <h1>Dashboard Content Manager</h1>
      <p>Welcome, {session.user?.name}</p>
      
      <div style={{ marginTop: "2rem" }}>
        {blocks.length === 0 ? (
          <p>No content blocks found. Run seed or create manually.</p>
        ) : (
          <ul>
            {blocks.map(block => (
              <li key={block.id}>
                {block.key} ({block.locale}): {block.content}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  )
}
