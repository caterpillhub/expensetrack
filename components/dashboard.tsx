import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { DollarSign, TrendingDown, Wallet, AlertTriangle, Target } from "lucide-react"

export function Dashboard() {
  const weeklyBudget = 50000
  const currentWeeklySpending = 47750
  const weeklyProgress = (currentWeeklySpending / weeklyBudget) * 100
  const isApproachingLimit = weeklyProgress >= 80
  const hasExceededLimit = weeklyProgress >= 100

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount)
  }

  return (
    <div className="flex flex-1 flex-col gap-4 p-4 pt-0">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
          <p className="text-muted-foreground">Overview of your expenses and spending patterns</p>
        </div>
      </div>

      {(isApproachingLimit || hasExceededLimit) && (
        <Alert
          className={
            hasExceededLimit
              ? "border-red-200 bg-red-50 dark:border-red-800 dark:bg-red-950"
              : "border-yellow-200 bg-yellow-50 dark:border-yellow-800 dark:bg-yellow-950"
          }
        >
          <AlertTriangle
            className={`h-4 w-4 ${hasExceededLimit ? "text-red-600 dark:text-red-400" : "text-yellow-600 dark:text-yellow-400"}`}
          />
          <AlertDescription
            className={hasExceededLimit ? "text-red-800 dark:text-red-200" : "text-yellow-800 dark:text-yellow-200"}
          >
            {hasExceededLimit
              ? `You've exceeded your weekly budget by ${formatCurrency(currentWeeklySpending - weeklyBudget)}. Consider reviewing your spending.`
              : `You've used ${weeklyProgress.toFixed(1)}% of your weekly budget. You're approaching your limit.`}
          </AlertDescription>
        </Alert>
      )}

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Expenses</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{formatCurrency(195800)}</div>
            <p className="text-xs text-muted-foreground">+20.1% from last month</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">This Week</CardTitle>
            <Wallet className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{formatCurrency(currentWeeklySpending)}</div>
            <p className="text-xs text-muted-foreground">+12% from last week</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Weekly Budget</CardTitle>
            <Target className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{formatCurrency(weeklyBudget)}</div>
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span>{weeklyProgress.toFixed(1)}% used</span>
                <Badge variant={hasExceededLimit ? "destructive" : isApproachingLimit ? "secondary" : "default"}>
                  {hasExceededLimit ? "Exceeded" : isApproachingLimit ? "Warning" : "On Track"}
                </Badge>
              </div>
              <Progress value={Math.min(weeklyProgress, 100)} className="h-1" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Top Category</CardTitle>
            <TrendingDown className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">Food</div>
            <p className="text-xs text-muted-foreground">{formatCurrency(20400)} this month</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
        <Card className="col-span-4">
          <CardHeader>
            <CardTitle>Recent Expenses</CardTitle>
            <CardDescription>Your latest expense entries</CardDescription>
          </CardHeader>
          <CardContent className="pl-2">
            <div className="space-y-4">
              <div className="flex items-center">
                <div className="ml-4 space-y-1">
                  <p className="text-sm font-medium leading-none">Lunch at Restaurant</p>
                  <p className="text-sm text-muted-foreground">Food • Today</p>
                </div>
                <div className="ml-auto font-medium">-{formatCurrency(2080)}</div>
              </div>
              <div className="flex items-center">
                <div className="ml-4 space-y-1">
                  <p className="text-sm font-medium leading-none">Gas Station</p>
                  <p className="text-sm text-muted-foreground">Travel • Yesterday</p>
                </div>
                <div className="ml-auto font-medium">-{formatCurrency(3750)}</div>
              </div>
              <div className="flex items-center">
                <div className="ml-4 space-y-1">
                  <p className="text-sm font-medium leading-none">Office Supplies</p>
                  <p className="text-sm text-muted-foreground">Others • 2 days ago</p>
                </div>
                <div className="ml-auto font-medium">-{formatCurrency(1290)}</div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="col-span-3">
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
            <CardDescription>Common tasks and shortcuts</CardDescription>
          </CardHeader>
          <CardContent className="space-y-2">
            <div className="rounded-lg border p-3 text-sm">
              <div className="font-medium">Add New Expense</div>
              <div className="text-muted-foreground">Record a new expense entry</div>
            </div>
            <div className="rounded-lg border p-3 text-sm">
              <div className="font-medium">View Reports</div>
              <div className="text-muted-foreground">Analyze spending patterns</div>
            </div>
            <div className="rounded-lg border p-3 text-sm">
              <div className="font-medium">Set Budget Limit</div>
              <div className="text-muted-foreground">Update weekly spending limit</div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
