import { type NextRequest, NextResponse } from "next/server"

// Mock database - in real app this would be MongoDB
const expenses = [
  {
    id: "1",
    amount: 25.0,
    category: "Food",
    description: "Lunch at Restaurant",
    date: "2024-08-24",
    createdAt: new Date().toISOString(),
  },
  {
    id: "2",
    amount: 45.0,
    category: "Travel",
    description: "Gas Station",
    date: "2024-08-23",
    createdAt: new Date().toISOString(),
  },
  {
    id: "3",
    amount: 15.5,
    category: "Others",
    description: "Office Supplies",
    date: "2024-08-22",
    createdAt: new Date().toISOString(),
  },
  {
    id: "4",
    amount: 120.0,
    category: "Food",
    description: "Grocery Shopping",
    date: "2024-08-21",
    createdAt: new Date().toISOString(),
  },
  {
    id: "5",
    amount: 80.0,
    category: "Travel",
    description: "Uber Ride",
    date: "2024-08-20",
    createdAt: new Date().toISOString(),
  },
  {
    id: "6",
    amount: 35.0,
    category: "Food",
    description: "Coffee Shop",
    date: "2024-08-19",
    createdAt: new Date().toISOString(),
  },
  {
    id: "7",
    amount: 200.0,
    category: "Others",
    description: "Monthly Subscription",
    date: "2024-08-18",
    createdAt: new Date().toISOString(),
  },
  {
    id: "8",
    amount: 60.0,
    category: "Travel",
    description: "Parking Fee",
    date: "2024-08-17",
    createdAt: new Date().toISOString(),
  },
]

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const category = searchParams.get("category")
    const startDate = searchParams.get("startDate")
    const endDate = searchParams.get("endDate")
    const limit = searchParams.get("limit")

    let filteredExpenses = [...expenses]

    // Filter by category
    if (category && category !== "all") {
      filteredExpenses = filteredExpenses.filter((expense) => expense.category === category)
    }

    // Filter by date range
    if (startDate) {
      filteredExpenses = filteredExpenses.filter((expense) => expense.date >= startDate)
    }
    if (endDate) {
      filteredExpenses = filteredExpenses.filter((expense) => expense.date <= endDate)
    }

    // Apply limit
    if (limit) {
      filteredExpenses = filteredExpenses.slice(0, Number.parseInt(limit))
    }

    // Sort by date (newest first)
    filteredExpenses.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())

    return NextResponse.json({ expenses: filteredExpenses })
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch expenses" }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const { amount, category, description, date } = await request.json()

    if (!amount || !category || !description || !date) {
      return NextResponse.json({ error: "All fields are required" }, { status: 400 })
    }

    if (typeof amount !== "number" || amount <= 0) {
      return NextResponse.json({ error: "Amount must be a positive number" }, { status: 400 })
    }

    const newExpense = {
      id: (expenses.length + 1).toString(),
      amount: Number.parseFloat(amount.toFixed(2)),
      category: category.trim(),
      description: description.trim(),
      date: date,
      createdAt: new Date().toISOString(),
    }

    expenses.push(newExpense)

    return NextResponse.json({ expense: newExpense }, { status: 201 })
  } catch (error) {
    return NextResponse.json({ error: "Failed to create expense" }, { status: 500 })
  }
}
