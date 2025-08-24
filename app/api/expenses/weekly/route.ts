import { NextResponse } from "next/server"

// Mock database - in real app this would be MongoDB
const expenses = [
  { id: "1", amount: 25.0, category: "Food", description: "Lunch at Restaurant", date: "2024-08-24" },
  { id: "2", amount: 45.0, category: "Travel", description: "Gas Station", date: "2024-08-23" },
  { id: "3", amount: 15.5, category: "Others", description: "Office Supplies", date: "2024-08-22" },
  { id: "4", amount: 120.0, category: "Food", description: "Grocery Shopping", date: "2024-08-21" },
  { id: "5", amount: 80.0, category: "Travel", description: "Uber Ride", date: "2024-08-20" },
  { id: "6", amount: 35.0, category: "Food", description: "Coffee Shop", date: "2024-08-19" },
  { id: "7", amount: 200.0, category: "Others", description: "Monthly Subscription", date: "2024-08-18" },
  { id: "8", amount: 60.0, category: "Travel", description: "Parking Fee", date: "2024-08-17" },
]

export async function GET() {
  try {
    // Calculate current week's spending
    const now = new Date()
    const startOfWeek = new Date(now.setDate(now.getDate() - now.getDay()))
    const endOfWeek = new Date(now.setDate(startOfWeek.getDate() + 6))

    const weeklyExpenses = expenses.filter((expense) => {
      const expenseDate = new Date(expense.date)
      return expenseDate >= startOfWeek && expenseDate <= endOfWeek
    })

    const weeklyTotal = weeklyExpenses.reduce((sum, expense) => sum + expense.amount, 0)

    // Mock weekly data for the last 4 weeks
    const weeklyData = [
      { week: "Week 1", amount: 245.5, budget: 600 },
      { week: "Week 2", amount: 180.25, budget: 600 },
      { week: "Week 3", amount: 320.0, budget: 600 },
      { week: "Week 4", amount: weeklyTotal, budget: 600 },
    ]

    return NextResponse.json({
      currentWeek: {
        total: weeklyTotal,
        expenses: weeklyExpenses,
        budget: 600,
      },
      weeklyData,
    })
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch weekly data" }, { status: 500 })
  }
}
