"use client"

import type React from "react"

import { createContext, useContext, useState } from "react"
import { useToast } from "@/hooks/use-toast"

interface Notification {
  id: string
  type: "warning" | "error" | "info"
  title: string
  message: string
  timestamp: Date
}

interface NotificationContextType {
  notifications: Notification[]
  addNotification: (notification: Omit<Notification, "id" | "timestamp">) => void
  removeNotification: (id: string) => void
  checkBudgetLimits: (
    weeklySpending: number,
    monthlySpending: number,
    weeklyLimit: number,
    monthlyLimit: number,
  ) => void
}

const NotificationContext = createContext<NotificationContextType | undefined>(undefined)

export function NotificationProvider({ children }: { children: React.ReactNode }) {
  const [notifications, setNotifications] = useState<Notification[]>([])
  const { toast } = useToast()

  const addNotification = (notification: Omit<Notification, "id" | "timestamp">) => {
    const newNotification: Notification = {
      ...notification,
      id: Math.random().toString(36).substr(2, 9),
      timestamp: new Date(),
    }

    setNotifications((prev) => [newNotification, ...prev])

    // Show toast notification
    toast({
      title: notification.title,
      description: notification.message,
      variant: notification.type === "error" ? "destructive" : "default",
    })
  }

  const removeNotification = (id: string) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id))
  }

  const checkBudgetLimits = (
    weeklySpending: number,
    monthlySpending: number,
    weeklyLimit: number,
    monthlyLimit: number,
  ) => {
    const weeklyProgress = (weeklySpending / weeklyLimit) * 100
    const monthlyProgress = (monthlySpending / monthlyLimit) * 100

    // Check weekly limit
    if (weeklyProgress >= 100) {
      addNotification({
        type: "error",
        title: "Weekly Budget Exceeded",
        message: `You've exceeded your weekly budget by $${(weeklySpending - weeklyLimit).toFixed(2)}`,
      })
    } else if (weeklyProgress >= 80) {
      addNotification({
        type: "warning",
        title: "Weekly Budget Warning",
        message: `You've used ${weeklyProgress.toFixed(1)}% of your weekly budget`,
      })
    }

    // Check monthly limit
    if (monthlyProgress >= 100) {
      addNotification({
        type: "error",
        title: "Monthly Budget Exceeded",
        message: `You've exceeded your monthly budget by $${(monthlySpending - monthlyLimit).toFixed(2)}`,
      })
    } else if (monthlyProgress >= 80) {
      addNotification({
        type: "warning",
        title: "Monthly Budget Warning",
        message: `You've used ${monthlyProgress.toFixed(1)}% of your monthly budget`,
      })
    }
  }

  return (
    <NotificationContext.Provider
      value={{
        notifications,
        addNotification,
        removeNotification,
        checkBudgetLimits,
      }}
    >
      {children}
    </NotificationContext.Provider>
  )
}

export function useNotifications() {
  const context = useContext(NotificationContext)
  if (context === undefined) {
    throw new Error("useNotifications must be used within a NotificationProvider")
  }
  return context
}
