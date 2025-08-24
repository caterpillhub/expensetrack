import { type NextRequest, NextResponse } from "next/server"

// Mock database - in real app this would be MongoDB
const categories = [
  { id: "1", name: "Food", createdAt: new Date().toISOString() },
  { id: "2", name: "Travel", createdAt: new Date().toISOString() },
  { id: "3", name: "Others", createdAt: new Date().toISOString() },
]

export async function GET() {
  try {
    return NextResponse.json({ categories })
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch categories" }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const { name } = await request.json()

    if (!name || typeof name !== "string") {
      return NextResponse.json({ error: "Category name is required" }, { status: 400 })
    }

    // Check if category already exists
    const existingCategory = categories.find((cat) => cat.name.toLowerCase() === name.toLowerCase())
    if (existingCategory) {
      return NextResponse.json({ error: "Category already exists" }, { status: 409 })
    }

    const newCategory = {
      id: (categories.length + 1).toString(),
      name: name.trim(),
      createdAt: new Date().toISOString(),
    }

    categories.push(newCategory)

    return NextResponse.json({ category: newCategory }, { status: 201 })
  } catch (error) {
    return NextResponse.json({ error: "Failed to create category" }, { status: 500 })
  }
}
