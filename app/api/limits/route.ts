import { type NextRequest, NextResponse } from "next/server"

// Mock database - in real app this would be MongoDB
const budgetLimits = {
  id: "1",
  weeklyLimit: 600,
  monthlyLimit: 2400,
  warningThreshold: 80,
  updatedAt: new Date().toISOString(),
}

export async function GET() {
  try {
    return NextResponse.json({ limits: budgetLimits })
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch budget limits" }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const { weeklyLimit, monthlyLimit, warningThreshold } = await request.json()

    if (weeklyLimit !== undefined) {
      if (typeof weeklyLimit !== "number" || weeklyLimit <= 0) {
        return NextResponse.json({ error: "Weekly limit must be a positive number" }, { status: 400 })
      }
      budgetLimits.weeklyLimit = weeklyLimit
    }

    if (monthlyLimit !== undefined) {
      if (typeof monthlyLimit !== "number" || monthlyLimit <= 0) {
        return NextResponse.json({ error: "Monthly limit must be a positive number" }, { status: 400 })
      }
      budgetLimits.monthlyLimit = monthlyLimit
    }

    if (warningThreshold !== undefined) {
      if (typeof warningThreshold !== "number" || warningThreshold < 0 || warningThreshold > 100) {
        return NextResponse.json({ error: "Warning threshold must be between 0 and 100" }, { status: 400 })
      }
      budgetLimits.warningThreshold = warningThreshold
    }

    budgetLimits.updatedAt = new Date().toISOString()

    return NextResponse.json({ limits: budgetLimits })
  } catch (error) {
    return NextResponse.json({ error: "Failed to update budget limits" }, { status: 500 })
  }
}
