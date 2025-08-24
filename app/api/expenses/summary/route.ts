import { type NextRequest, NextResponse } from "next/server"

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

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const period = searchParams.get("period") || "month"

    // Group expenses by category
    const categoryTotals = expenses.reduce(
      (acc, expense) => {
        if (!acc[expense.category]) {
          acc[expense.category] = {
            category: expense.category,
            amount: 0,
            count: 0,
            color: getCategoryColor(expense.category),
          }
        }
        acc[expense.category].amount += expense.amount
        acc[expense.category].count += 1
        return acc
      },
      {} as Record<string, any>,
    )

    const summary = Object.values(categoryTotals)
    const totalAmount = summary.reduce((sum: number, item: any) => sum + item.amount, 0)
    const totalTransactions = summary.reduce((sum: number, item: any) => sum + item.count, 0)

    return NextResponse.json({
      summary,
      totals: {
        amount: totalAmount,
        transactions: totalTransactions,
        averageTransaction: totalAmount / totalTransactions,
      },
    })
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch expense summary" }, { status: 500 })
  }
}

function getCategoryColor(category: string): string {
  const colors: Record<string, string> = {
    Food: "hsl(var(--chart-1))",
    Travel: "hsl(var(--chart-2))",
    Others: "hsl(var(--chart-3))",
  }
  return colors[category] || "hsl(var(--chart-4))"
}
