import { type NextRequest, NextResponse } from "next/server"

// Mock database - in real app this would be MongoDB
const notifications = [
  {
    id: "1",
    message: "You have reached 80% of your weekly limit.",
    type: "warning",
    date: "2024-08-24",
    read: false,
  },
  {
    id: "2",
    message: "Monthly budget exceeded by $150.00",
    type: "error",
    date: "2024-08-23",
    read: false,
  },
  {
    id: "3",
    message: "Weekly spending summary: $573.00 spent",
    type: "info",
    date: "2024-08-22",
    read: true,
  },
]

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const unreadOnly = searchParams.get("unreadOnly") === "true"

    let filteredNotifications = [...notifications]

    if (unreadOnly) {
      filteredNotifications = filteredNotifications.filter((n) => !n.read)
    }

    // Sort by date (newest first)
    filteredNotifications.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())

    return NextResponse.json({ notifications: filteredNotifications })
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch notifications" }, { status: 500 })
  }
}

export async function PATCH(request: NextRequest) {
  try {
    const { id, read } = await request.json()

    const notification = notifications.find((n) => n.id === id)
    if (!notification) {
      return NextResponse.json({ error: "Notification not found" }, { status: 404 })
    }

    notification.read = read

    return NextResponse.json({ notification })
  } catch (error) {
    return NextResponse.json({ error: "Failed to update notification" }, { status: 500 })
  }
}
