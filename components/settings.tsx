"use client"

import { useState } from "react"
import { useTheme } from "@/components/theme-provider"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { AlertTriangle, Bell, Save, Target, Moon, Sun, Monitor } from "lucide-react"
import { useToast } from "@/hooks/use-toast"

export function Settings() {
  const [weeklyLimit, setWeeklyLimit] = useState("50000")
  const [monthlyLimit, setMonthlyLimit] = useState("200000")
  const [notificationsEnabled, setNotificationsEnabled] = useState(true)
  const [warningThreshold, setWarningThreshold] = useState("80")
  const [emailNotifications, setEmailNotifications] = useState(false)
  const [pushNotifications, setPushNotifications] = useState(true)
  const { toast } = useToast()
  const { theme, setTheme } = useTheme()

  const currentWeeklySpending = 47750
  const currentMonthlySpending = 195800
  const weeklyProgress = (currentWeeklySpending / Number(weeklyLimit)) * 100
  const monthlyProgress = (currentMonthlySpending / Number(monthlyLimit)) * 100

  const handleSaveSettings = () => {
    // Here you would typically save to backend
    toast({
      title: "Settings saved",
      description: "Your budget limits and notification preferences have been updated.",
    })
  }

  const getBudgetStatus = (progress: number) => {
    if (progress >= 100) return { status: "exceeded", color: "destructive", text: "Budget Exceeded" }
    if (progress >= Number(warningThreshold)) return { status: "warning", color: "warning", text: "Approaching Limit" }
    return { status: "good", color: "success", text: "On Track" }
  }

  const weeklyStatus = getBudgetStatus(weeklyProgress)
  const monthlyStatus = getBudgetStatus(monthlyProgress)

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount)
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Settings</h1>
        <p className="text-muted-foreground">Configure your budget limits and notification preferences</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {/* Theme Settings */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Monitor className="h-5 w-5" />
              Appearance
            </CardTitle>
            <CardDescription>Choose your preferred theme</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-3 gap-2">
              <Button
                variant={theme === "light" ? "default" : "outline"}
                size="sm"
                onClick={() => setTheme("light")}
                className="flex items-center gap-2"
              >
                <Sun className="h-4 w-4" />
                Light
              </Button>
              <Button
                variant={theme === "dark" ? "default" : "outline"}
                size="sm"
                onClick={() => setTheme("dark")}
                className="flex items-center gap-2"
              >
                <Moon className="h-4 w-4" />
                Dark
              </Button>
              <Button
                variant={theme === "system" ? "default" : "outline"}
                size="sm"
                onClick={() => setTheme("system")}
                className="flex items-center gap-2"
              >
                <Monitor className="h-4 w-4" />
                System
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Budget Limits */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Target className="h-5 w-5" />
              Budget Limits
            </CardTitle>
            <CardDescription>Set your spending limits to stay on track with your financial goals</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="weekly-limit">Weekly Budget Limit</Label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">₹</span>
                <Input
                  id="weekly-limit"
                  type="number"
                  step="1"
                  value={weeklyLimit}
                  onChange={(e) => setWeeklyLimit(e.target.value)}
                  className="pl-8"
                />
              </div>
              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span>Current: {formatCurrency(currentWeeklySpending)}</span>
                  <Badge
                    variant={
                      weeklyStatus.color === "destructive"
                        ? "destructive"
                        : weeklyStatus.color === "warning"
                          ? "secondary"
                          : "default"
                    }
                  >
                    {weeklyStatus.text}
                  </Badge>
                </div>
                <Progress value={Math.min(weeklyProgress, 100)} className="h-2" />
                <div className="text-xs text-muted-foreground">{weeklyProgress.toFixed(1)}% of weekly budget used</div>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="monthly-limit">Monthly Budget Limit</Label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">₹</span>
                <Input
                  id="monthly-limit"
                  type="number"
                  step="1"
                  value={monthlyLimit}
                  onChange={(e) => setMonthlyLimit(e.target.value)}
                  className="pl-8"
                />
              </div>
              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span>Current: {formatCurrency(currentMonthlySpending)}</span>
                  <Badge
                    variant={
                      monthlyStatus.color === "destructive"
                        ? "destructive"
                        : monthlyStatus.color === "warning"
                          ? "secondary"
                          : "default"
                    }
                  >
                    {monthlyStatus.text}
                  </Badge>
                </div>
                <Progress value={Math.min(monthlyProgress, 100)} className="h-2" />
                <div className="text-xs text-muted-foreground">
                  {monthlyProgress.toFixed(1)}% of monthly budget used
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="warning-threshold">Warning Threshold (%)</Label>
              <Select value={warningThreshold} onValueChange={setWarningThreshold}>
                <SelectTrigger>
                  <SelectValue placeholder="Select threshold" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="70">70%</SelectItem>
                  <SelectItem value="75">75%</SelectItem>
                  <SelectItem value="80">80%</SelectItem>
                  <SelectItem value="85">85%</SelectItem>
                  <SelectItem value="90">90%</SelectItem>
                </SelectContent>
              </Select>
              <div className="text-xs text-muted-foreground">
                Get notified when you reach this percentage of your budget
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Notification Settings */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Bell className="h-5 w-5" />
              Notifications
            </CardTitle>
            <CardDescription>Configure how and when you receive spending alerts</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>Enable Notifications</Label>
                <div className="text-sm text-muted-foreground">Receive alerts about your spending</div>
              </div>
              <Switch checked={notificationsEnabled} onCheckedChange={setNotificationsEnabled} />
            </div>

            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>Push Notifications</Label>
                <div className="text-sm text-muted-foreground">Get instant alerts in your browser</div>
              </div>
              <Switch
                checked={pushNotifications}
                onCheckedChange={setPushNotifications}
                disabled={!notificationsEnabled}
              />
            </div>

            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>Email Notifications</Label>
                <div className="text-sm text-muted-foreground">Receive weekly spending summaries</div>
              </div>
              <Switch
                checked={emailNotifications}
                onCheckedChange={setEmailNotifications}
                disabled={!notificationsEnabled}
              />
            </div>

            {/* Current Alerts */}
            <div className="space-y-3">
              <Label>Current Alerts</Label>
              <div className="space-y-2">
                {weeklyProgress >= Number(warningThreshold) && (
                  <div className="flex items-center gap-2 p-3 rounded-lg bg-yellow-50 border border-yellow-200 dark:bg-yellow-950 dark:border-yellow-800">
                    <AlertTriangle className="h-4 w-4 text-yellow-600 dark:text-yellow-400" />
                    <div className="text-sm">
                      <div className="font-medium">Weekly Budget Warning</div>
                      <div className="text-muted-foreground">
                        You've used {weeklyProgress.toFixed(1)}% of your weekly budget
                      </div>
                    </div>
                  </div>
                )}

                {monthlyProgress >= 100 && (
                  <div className="flex items-center gap-2 p-3 rounded-lg bg-red-50 border border-red-200 dark:bg-red-950 dark:border-red-800">
                    <AlertTriangle className="h-4 w-4 text-red-600 dark:text-red-400" />
                    <div className="text-sm">
                      <div className="font-medium">Monthly Budget Exceeded</div>
                      <div className="text-muted-foreground">
                        You've exceeded your monthly budget by{" "}
                        {formatCurrency(currentMonthlySpending - Number(monthlyLimit))}
                      </div>
                    </div>
                  </div>
                )}

                {weeklyProgress < Number(warningThreshold) && monthlyProgress < 100 && (
                  <div className="flex items-center gap-2 p-3 rounded-lg bg-green-50 border border-green-200 dark:bg-green-950 dark:border-green-800">
                    <Target className="h-4 w-4 text-green-600 dark:text-green-400" />
                    <div className="text-sm">
                      <div className="font-medium">Budget On Track</div>
                      <div className="text-muted-foreground">Your spending is within healthy limits</div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Save Button */}
      <Card>
        <CardContent className="pt-6">
          <Button onClick={handleSaveSettings} className="w-full md:w-auto">
            <Save className="mr-2 h-4 w-4" />
            Save Settings
          </Button>
        </CardContent>
      </Card>

      {/* Budget Tips */}
      <Card>
        <CardHeader>
          <CardTitle>Budget Management Tips</CardTitle>
          <CardDescription>Make the most of your expense tracking</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            <div className="rounded-lg border p-3 text-sm">
              <div className="font-medium mb-1">Set Realistic Limits</div>
              <div className="text-muted-foreground">
                Base your budget on your actual spending patterns and financial goals.
              </div>
            </div>
            <div className="rounded-lg border p-3 text-sm">
              <div className="font-medium mb-1">Review Regularly</div>
              <div className="text-muted-foreground">
                Adjust your budget limits monthly based on your spending trends.
              </div>
            </div>
            <div className="rounded-lg border p-3 text-sm">
              <div className="font-medium mb-1">Use Categories</div>
              <div className="text-muted-foreground">
                Set different limits for different expense categories for better control.
              </div>
            </div>
            <div className="rounded-lg border p-3 text-sm">
              <div className="font-medium mb-1">Stay Informed</div>
              <div className="text-muted-foreground">
                Enable notifications to get timely alerts about your spending.
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
