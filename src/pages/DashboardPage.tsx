import React, { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import reportApi from '../api/reportApi';
import expenseApi from '../api/expenseApi';
import { MonthlySummaryReport, Expense } from '../types';
import LoadingSpinner from '../components/common/LoadingSpinner';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884d8', '#82ca9d'];

const DashboardPage: React.FC = () => {
  const { user } = useAuth();
  const [report, setReport] = useState<MonthlySummaryReport | null>(null);
  const [recentExpenses, setRecentExpenses] = useState<Expense[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      if (user) {
        try {
          const now = new Date();
          const [reportData, expensesData] = await Promise.all([
            reportApi.getMonthlyReport(user.userId, now.getMonth() + 1, now.getFullYear()),
            expenseApi.getExpensesByUserId(user.userId)
          ]);
          setReport(reportData);
          setRecentExpenses(expensesData.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()).slice(0, 5));
        } catch (error) {
          console.error('Failed to fetch dashboard data', error);
        } finally {
          setLoading(false);
        }
      }
    };
    fetchData();
  }, [user]);

  if (loading) return <LoadingSpinner />;

  const lineChartData = report ? Object.keys(report.dailyBreakdown).map(date => ({
    date,
    amount: report.dailyBreakdown[date]
  })) : [];

  const pieChartData = report ? Object.keys(report.categoryBreakdown).map(category => ({
    name: category,
    value: report.categoryBreakdown[category]
  })) : [];

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white p-4 rounded-lg shadow border border-gray-100">
          <h3 className="text-gray-500 text-sm">Total Spent This Month</h3>
          <p className="text-2xl font-bold text-gray-900">${report?.totalAmount.toFixed(2) || '0.00'}</p>
        </div>
        <div className="bg-white p-4 rounded-lg shadow border border-gray-100">
          <h3 className="text-gray-500 text-sm">Total Expenses</h3>
          <p className="text-2xl font-bold text-gray-900">{report?.totalExpenses || 0}</p>
        </div>
        <div className="bg-white p-4 rounded-lg shadow border border-gray-100">
          <h3 className="text-gray-500 text-sm">Categories Used</h3>
          <p className="text-2xl font-bold text-gray-900">{Object.keys(report?.categoryBreakdown || {}).length}</p>
        </div>
        <div className="bg-white p-4 rounded-lg shadow border border-gray-100">
          <h3 className="text-gray-500 text-sm">Threshold Breaches</h3>
          <p className="text-2xl font-bold text-red-600">{report?.thresholdBreaches.length || 0}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-4 rounded-lg shadow border border-gray-100 h-80">
          <h3 className="text-lg font-semibold mb-4">Daily Spending (This Month)</h3>
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={lineChartData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="date" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="amount" stroke="#3B82F6" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white p-4 rounded-lg shadow border border-gray-100 h-80">
          <h3 className="text-lg font-semibold mb-4">Spending by Category</h3>
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie data={pieChartData} cx="50%" cy="50%" innerRadius={60} outerRadius={80} fill="#8884d8" paddingAngle={5} dataKey="value">
                {pieChartData.map((_, index) => <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />)}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {report && report.thresholdBreaches.length > 0 && (
        <div className="bg-red-50 p-4 rounded-lg border border-red-200">
          <h3 className="text-lg font-semibold text-red-800 mb-2">Alerts</h3>
          <ul className="list-disc pl-5">
            {report.thresholdBreaches.map((breach, idx) => (
              <li key={idx} className="text-red-700">
                You have exceeded the monthly threshold for <strong>{breach.categoryName}</strong> by ${breach.exceededBy.toFixed(2)}. (Limit: ${breach.monthlyThreshold}, Spent: ${breach.totalSpent})
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="bg-white rounded-lg shadow border border-gray-100">
        <div className="p-4 border-b border-gray-200 flex justify-between items-center">
          <h3 className="text-lg font-semibold">Recent Expenses</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Category</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Description</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Amount</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {recentExpenses.map(expense => (
                <tr key={expense.id}>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{expense.date}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{expense.categoryName}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{expense.description}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">${expense.amount.toFixed(2)}</td>
                </tr>
              ))}
              {recentExpenses.length === 0 && (
                <tr>
                  <td colSpan={4} className="px-6 py-4 text-center text-sm text-gray-500">No recent expenses found.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
