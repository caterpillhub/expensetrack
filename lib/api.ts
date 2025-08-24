// API client functions for frontend components

export interface Expense {
  id: string
  amount: number
  category: string
  description: string
  date: string
  createdAt: string
}

export interface Category {
  id: string
  name: string
  createdAt: string
}

export interface BudgetLimits {
  id: string
  weeklyLimit: number
  monthlyLimit: number
  warningThreshold: number
  updatedAt: string
}

export interface Notification {
  id: string
  message: string
  type: "warning" | "error" | "info"
  date: string
  read: boolean
}

// Categories API
export const categoriesApi = {
  getAll: async (): Promise<Category[]> => {
    const response = await fetch("/api/categories")
    if (!response.ok) throw new Error("Failed to fetch categories")
    const data = await response.json()
    return data.categories
  },

  create: async (name: string): Promise<Category> => {
    const response = await fetch("/api/categories", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name }),
    })
    if (!response.ok) {
      const error = await response.json()
      throw new Error(error.error || "Failed to create category")
    }
    const data = await response.json()
    return data.category
  },
}

// Expenses API
export const expensesApi = {
  getAll: async (filters?: { category?: string; startDate?: string; endDate?: string; limit?: number }): Promise<
    Expense[]
  > => {
    const params = new URLSearchParams()
    if (filters?.category) params.append("category", filters.category)
    if (filters?.startDate) params.append("startDate", filters.startDate)
    if (filters?.endDate) params.append("endDate", filters.endDate)
    if (filters?.limit) params.append("limit", filters.limit.toString())

    const response = await fetch(`/api/expenses?${params}`)
    if (!response.ok) throw new Error("Failed to fetch expenses")
    const data = await response.json()
    return data.expenses
  },

  create: async (expense: Omit<Expense, "id" | "createdAt">): Promise<Expense> => {
    const response = await fetch("/api/expenses", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(expense),
    })
    if (!response.ok) {
      const error = await response.json()
      throw new Error(error.error || "Failed to create expense")
    }
    const data = await response.json()
    return data.expense
  },

  getSummary: async (period?: string) => {
    const params = new URLSearchParams()
    if (period) params.append("period", period)

    const response = await fetch(`/api/expenses/summary?${params}`)
    if (!response.ok) throw new Error("Failed to fetch expense summary")
    return response.json()
  },

  getWeeklyData: async () => {
    const response = await fetch("/api/expenses/weekly")
    if (!response.ok) throw new Error("Failed to fetch weekly data")
    return response.json()
  },
}

// Budget Limits API
export const limitsApi = {
  get: async (): Promise<BudgetLimits> => {
    const response = await fetch("/api/limits")
    if (!response.ok) throw new Error("Failed to fetch budget limits")
    const data = await response.json()
    return data.limits
  },

  update: async (
    limits: Partial<Pick<BudgetLimits, "weeklyLimit" | "monthlyLimit" | "warningThreshold">>,
  ): Promise<BudgetLimits> => {
    const response = await fetch("/api/limits", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(limits),
    })
    if (!response.ok) {
      const error = await response.json()
      throw new Error(error.error || "Failed to update budget limits")
    }
    const data = await response.json()
    return data.limits
  },
}

// Notifications API
export const notificationsApi = {
  getAll: async (unreadOnly?: boolean): Promise<Notification[]> => {
    const params = new URLSearchParams()
    if (unreadOnly) params.append("unreadOnly", "true")

    const response = await fetch(`/api/notifications?${params}`)
    if (!response.ok) throw new Error("Failed to fetch notifications")
    const data = await response.json()
    return data.notifications
  },

  markAsRead: async (id: string): Promise<Notification> => {
    const response = await fetch("/api/notifications", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, read: true }),
    })
    if (!response.ok) throw new Error("Failed to update notification")
    const data = await response.json()
    return data.notification
  },
}
