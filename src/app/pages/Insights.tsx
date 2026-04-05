import React, { useMemo } from 'react';
import { useApp } from '../context/AppContext';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { TrendingUp, TrendingDown, DollarSign, Calendar, Award, AlertCircle } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { Badge } from '../components/ui/badge';

export function Insights() {
  const { transactions } = useApp();

  // Calculate insights
  const insights = useMemo(() => {
    if (transactions.length === 0) {
      return null;
    }

    // Calculate spending by category
    const categoryTotals: Record<string, number> = {};
    transactions
      .filter(t => t.type === 'expense')
      .forEach(t => {
        categoryTotals[t.category] = (categoryTotals[t.category] || 0) + t.amount;
      });

    const sortedCategories = Object.entries(categoryTotals)
      .sort((a, b) => b[1] - a[1]);

    const highestSpendingCategory = sortedCategories[0];
    const lowestSpendingCategory = sortedCategories[sortedCategories.length - 1];

    // Calculate monthly data for the last 6 months
    const monthlyData: Record<string, { income: number; expenses: number; count: number }> = {};
    
    transactions.forEach(t => {
      const date = new Date(t.date);
      const monthKey = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
      
      if (!monthlyData[monthKey]) {
        monthlyData[monthKey] = { income: 0, expenses: 0, count: 0 };
      }
      
      if (t.type === 'income') {
        monthlyData[monthKey].income += t.amount;
      } else {
        monthlyData[monthKey].expenses += t.amount;
      }
      monthlyData[monthKey].count++;
    });

    const sortedMonthly = Object.entries(monthlyData)
      .sort((a, b) => a[0].localeCompare(b[0]))
      .slice(-6);

    // Calculate month-over-month comparison
    const currentMonth = sortedMonthly[sortedMonthly.length - 1];
    const previousMonth = sortedMonthly[sortedMonthly.length - 2];

    let monthComparison = null;
    if (currentMonth && previousMonth) {
      const currentExpenses = currentMonth[1].expenses;
      const previousExpenses = previousMonth[1].expenses;
      const expenseChange = currentExpenses - previousExpenses;
      const expenseChangePercent = ((expenseChange / previousExpenses) * 100).toFixed(1);

      const currentIncome = currentMonth[1].income;
      const previousIncome = previousMonth[1].income;
      const incomeChange = currentIncome - previousIncome;
      const incomeChangePercent = ((incomeChange / previousIncome) * 100).toFixed(1);

      monthComparison = {
        currentMonth: new Date(currentMonth[0] + '-01').toLocaleDateString('en-US', { month: 'long', year: 'numeric' }),
        previousMonth: new Date(previousMonth[0] + '-01').toLocaleDateString('en-US', { month: 'long', year: 'numeric' }),
        expenseChange,
        expenseChangePercent: parseFloat(expenseChangePercent),
        incomeChange,
        incomeChangePercent: parseFloat(incomeChangePercent),
        currentExpenses,
        previousExpenses,
        currentIncome,
        previousIncome
      };
    }

    // Calculate average transaction amount
    const incomeTransactions = transactions.filter(t => t.type === 'income');
    const expenseTransactions = transactions.filter(t => t.type === 'expense');
    
    const avgIncome = incomeTransactions.length > 0
      ? incomeTransactions.reduce((sum, t) => sum + t.amount, 0) / incomeTransactions.length
      : 0;
    
    const avgExpense = expenseTransactions.length > 0
      ? expenseTransactions.reduce((sum, t) => sum + t.amount, 0) / expenseTransactions.length
      : 0;

    // Find largest transactions
    const largestIncome = incomeTransactions.length > 0
      ? incomeTransactions.reduce((max, t) => t.amount > max.amount ? t : max)
      : null;
    
    const largestExpense = expenseTransactions.length > 0
      ? expenseTransactions.reduce((max, t) => t.amount > max.amount ? t : max)
      : null;

    // Prepare chart data
    const chartData = sortedMonthly.map(([month, data]) => ({
      month: new Date(month + '-01').toLocaleDateString('en-US', { month: 'short' }),
      income: data.income,
      expenses: data.expenses,
      savings: data.income - data.expenses,
      transactions: data.count
    }));

    // Calculate savings rate
    const totalIncome = transactions
      .filter(t => t.type === 'income')
      .reduce((sum, t) => sum + t.amount, 0);
    
    const totalExpenses = transactions
      .filter(t => t.type === 'expense')
      .reduce((sum, t) => sum + t.amount, 0);
    
    const savingsRate = totalIncome > 0 ? ((totalIncome - totalExpenses) / totalIncome * 100).toFixed(1) : 0;

    return {
      highestSpendingCategory,
      lowestSpendingCategory,
      categoryTotals: sortedCategories,
      monthComparison,
      avgIncome,
      avgExpense,
      largestIncome,
      largestExpense,
      chartData,
      savingsRate: parseFloat(savingsRate as string),
      totalCategories: sortedCategories.length
    };
  }, [transactions]);

  if (!insights) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-center">
          <TrendingUp className="w-16 h-16 mx-auto text-gray-400 mb-4" />
          <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">No Insights Available</h3>
          <p className="text-gray-600 dark:text-gray-400">Add some transactions to generate insights.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Insights</h1>
        <p className="text-gray-600 dark:text-gray-400 mt-1">Analyze your spending patterns and financial health</p>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Highest Spending Category */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-gray-600 dark:text-gray-400">
              Top Spending Category
            </CardTitle>
            <Award className="w-5 h-5 text-red-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-gray-900 dark:text-white">
              {insights.highestSpendingCategory[0]}
            </div>
            <p className="text-sm text-red-600 mt-1">
              ${insights.highestSpendingCategory[1].toLocaleString('en-US', { maximumFractionDigits: 0 })}
            </p>
          </CardContent>
        </Card>

        {/* Average Expense */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-gray-600 dark:text-gray-400">
              Avg. Expense
            </CardTitle>
            <TrendingDown className="w-5 h-5 text-orange-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-gray-900 dark:text-white">
              ${insights.avgExpense.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </div>
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
              per transaction
            </p>
          </CardContent>
        </Card>

        {/* Average Income */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-gray-600 dark:text-gray-400">
              Avg. Income
            </CardTitle>
            <TrendingUp className="w-5 h-5 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-gray-900 dark:text-white">
              ${insights.avgIncome.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </div>
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
              per transaction
            </p>
          </CardContent>
        </Card>

        {/* Savings Rate */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-gray-600 dark:text-gray-400">
              Savings Rate
            </CardTitle>
            <DollarSign className="w-5 h-5 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-gray-900 dark:text-white">
              {insights.savingsRate}%
            </div>
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
              {insights.savingsRate > 0 ? 'positive' : 'negative'} savings
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Monthly Comparison */}
      {insights.monthComparison && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Calendar className="w-5 h-5" />
              Monthly Comparison
            </CardTitle>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              {insights.monthComparison.currentMonth} vs {insights.monthComparison.previousMonth}
            </p>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Income Comparison */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-gray-600 dark:text-gray-400">Income</span>
                  <Badge
                    variant={insights.monthComparison.incomeChange >= 0 ? 'default' : 'secondary'}
                    className={
                      insights.monthComparison.incomeChange >= 0
                        ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
                        : 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'
                    }
                  >
                    {insights.monthComparison.incomeChange >= 0 ? '+' : ''}
                    {insights.monthComparison.incomeChangePercent}%
                  </Badge>
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600 dark:text-gray-400">Current:</span>
                    <span className="font-semibold text-green-600">
                      ${insights.monthComparison.currentIncome.toLocaleString('en-US', { maximumFractionDigits: 0 })}
                    </span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600 dark:text-gray-400">Previous:</span>
                    <span className="font-medium text-gray-900 dark:text-white">
                      ${insights.monthComparison.previousIncome.toLocaleString('en-US', { maximumFractionDigits: 0 })}
                    </span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600 dark:text-gray-400">Change:</span>
                    <span className={`font-semibold ${insights.monthComparison.incomeChange >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                      {insights.monthComparison.incomeChange >= 0 ? '+' : ''}$
                      {Math.abs(insights.monthComparison.incomeChange).toLocaleString('en-US', { maximumFractionDigits: 0 })}
                    </span>
                  </div>
                </div>
              </div>

              {/* Expense Comparison */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-gray-600 dark:text-gray-400">Expenses</span>
                  <Badge
                    variant={insights.monthComparison.expenseChange <= 0 ? 'default' : 'secondary'}
                    className={
                      insights.monthComparison.expenseChange <= 0
                        ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
                        : 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'
                    }
                  >
                    {insights.monthComparison.expenseChange >= 0 ? '+' : ''}
                    {insights.monthComparison.expenseChangePercent}%
                  </Badge>
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600 dark:text-gray-400">Current:</span>
                    <span className="font-semibold text-red-600">
                      ${insights.monthComparison.currentExpenses.toLocaleString('en-US', { maximumFractionDigits: 0 })}
                    </span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600 dark:text-gray-400">Previous:</span>
                    <span className="font-medium text-gray-900 dark:text-white">
                      ${insights.monthComparison.previousExpenses.toLocaleString('en-US', { maximumFractionDigits: 0 })}
                    </span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600 dark:text-gray-400">Change:</span>
                    <span className={`font-semibold ${insights.monthComparison.expenseChange <= 0 ? 'text-green-600' : 'text-red-600'}`}>
                      {insights.monthComparison.expenseChange >= 0 ? '+' : ''}$
                      {Math.abs(insights.monthComparison.expenseChange).toLocaleString('en-US', { maximumFractionDigits: 0 })}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Savings Trend Chart */}
      <Card>
        <CardHeader>
          <CardTitle>Monthly Savings Trend</CardTitle>
          <p className="text-sm text-gray-600 dark:text-gray-400">Track your monthly savings over time</p>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={insights.chartData}>
              <CartesianGrid strokeDasharray="3 3" className="stroke-gray-200 dark:stroke-gray-800" />
              <XAxis 
                dataKey="month" 
                className="text-xs"
                tick={{ fill: 'currentColor' }}
              />
              <YAxis 
                className="text-xs"
                tick={{ fill: 'currentColor' }}
                tickFormatter={(value) => `$${(value / 1000).toFixed(0)}k`}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: 'var(--background)',
                  border: '1px solid var(--border)',
                  borderRadius: '8px'
                }}
                formatter={(value: number) => `$${value.toLocaleString('en-US', { maximumFractionDigits: 0 })}`}
              />
              <Legend />
              <Bar dataKey="savings" fill="#3b82f6" name="Savings" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Category Breakdown */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Top Categories */}
        <Card>
          <CardHeader>
            <CardTitle>Top Spending Categories</CardTitle>
            <p className="text-sm text-gray-600 dark:text-gray-400">Your highest expense categories</p>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {insights.categoryTotals.slice(0, 5).map(([category, amount], index) => {
                const total = insights.categoryTotals.reduce((sum, [, amt]) => sum + amt, 0);
                const percentage = ((amount / total) * 100).toFixed(1);
                
                return (
                  <div key={category} className="space-y-2">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="font-medium text-sm text-gray-900 dark:text-white">
                          {index + 1}. {category}
                        </span>
                      </div>
                      <div className="text-right">
                        <span className="font-semibold text-gray-900 dark:text-white">
                          ${amount.toLocaleString('en-US', { maximumFractionDigits: 0 })}
                        </span>
                        <span className="text-xs text-gray-500 dark:text-gray-400 ml-2">
                          ({percentage}%)
                        </span>
                      </div>
                    </div>
                    <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                      <div
                        className="bg-blue-600 h-2 rounded-full transition-all"
                        style={{ width: `${percentage}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>

        {/* Notable Transactions */}
        <Card>
          <CardHeader>
            <CardTitle>Notable Transactions</CardTitle>
            <p className="text-sm text-gray-600 dark:text-gray-400">Largest income and expense</p>
          </CardHeader>
          <CardContent className="space-y-6">
            {insights.largestIncome && (
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <TrendingUp className="w-4 h-4 text-green-600" />
                  <span className="text-sm font-medium text-gray-600 dark:text-gray-400">Largest Income</span>
                </div>
                <div className="bg-green-50 dark:bg-green-950 border border-green-200 dark:border-green-800 rounded-lg p-4">
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="font-semibold text-gray-900 dark:text-white">
                        {insights.largestIncome.description}
                      </p>
                      <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                        {insights.largestIncome.category} • {new Date(insights.largestIncome.date).toLocaleDateString('en-US', {
                          month: 'short',
                          day: 'numeric',
                          year: 'numeric'
                        })}
                      </p>
                    </div>
                    <span className="text-xl font-bold text-green-600">
                      +${insights.largestIncome.amount.toLocaleString('en-US', { maximumFractionDigits: 0 })}
                    </span>
                  </div>
                </div>
              </div>
            )}

            {insights.largestExpense && (
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 text-red-600" />
                  <span className="text-sm font-medium text-gray-600 dark:text-gray-400">Largest Expense</span>
                </div>
                <div className="bg-red-50 dark:bg-red-950 border border-red-200 dark:border-red-800 rounded-lg p-4">
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="font-semibold text-gray-900 dark:text-white">
                        {insights.largestExpense.description}
                      </p>
                      <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                        {insights.largestExpense.category} • {new Date(insights.largestExpense.date).toLocaleDateString('en-US', {
                          month: 'short',
                          day: 'numeric',
                          year: 'numeric'
                        })}
                      </p>
                    </div>
                    <span className="text-xl font-bold text-red-600">
                      -${insights.largestExpense.amount.toLocaleString('en-US', { maximumFractionDigits: 0 })}
                    </span>
                  </div>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
