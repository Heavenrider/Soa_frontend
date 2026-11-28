import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import reportApi from '../api/reportApi';
import { DailySummaryReport, MonthlySummaryReport, CategoryWiseSummary } from '../types';
import LoadingSpinner from '../components/common/LoadingSpinner';
import AlertBadge from '../components/common/AlertBadge';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884d8', '#82ca9d'];

const ReportsPage: React.FC = () => {
  const { user } = useAuth();
  const [tab, setTab] = useState<'daily'|'monthly'|'category'>('monthly');
  const [loading, setLoading] = useState(false);
  
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [month, setMonth] = useState(new Date().getMonth() + 1);
  const [year, setYear] = useState(new Date().getFullYear());

  const [dailyReport, setDailyReport] = useState<DailySummaryReport | null>(null);
  const [monthlyReport, setMonthlyReport] = useState<MonthlySummaryReport | null>(null);
  const [categorySummary, setCategorySummary] = useState<CategoryWiseSummary[]>([]);

  useEffect(() => {
    if (!user) return;
    const fetchReport = async () => {
      setLoading(true);
      try {
        if (tab === 'daily') {
          setDailyReport(await reportApi.getDailyReport(user.userId, date));
        } else if (tab === 'monthly') {
          setMonthlyReport(await reportApi.getMonthlyReport(user.userId, month, year));
        } else if (tab === 'category') {
          setCategorySummary(await reportApi.getCategoryWiseSummary(user.userId, month, year));
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchReport();
  }, [user, tab, date, month, year]);

  const renderDaily = () => {
    if (!dailyReport) return null;
    const catData = Object.entries(dailyReport.categoryBreakdown).map(([name, value]) => ({ name, value }));
    const pmData = Object.entries(dailyReport.paymentModeBreakdown).map(([name, value]) => ({ name, value }));

    return (
      <div className="space-y-6">
        <div className="flex space-x-4 mb-4">
          <input type="date" value={date} onChange={e => setDate(e.target.value)} className="border px-3 py-2 rounded" />
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-white p-4 rounded shadow">
            <h3 className="text-sm text-gray-500">Total Amount</h3>
            <p className="text-xl font-bold">${dailyReport.totalAmount.toFixed(2)}</p>
          </div>
          <div className="bg-white p-4 rounded shadow">
            <h3 className="text-sm text-gray-500">Total Expenses</h3>
            <p className="text-xl font-bold">{dailyReport.totalExpenses}</p>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-white p-4 rounded shadow h-80">
            <h3 className="mb-2 font-semibold">Category Breakdown</h3>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={catData}><CartesianGrid strokeDasharray="3 3"/><XAxis dataKey="name"/><YAxis/><Tooltip/><Bar dataKey="value" fill="#3B82F6"/></BarChart>
            </ResponsiveContainer>
          </div>
          <div className="bg-white p-4 rounded shadow h-80">
            <h3 className="mb-2 font-semibold">Payment Mode</h3>
            <ResponsiveContainer width="100%" height="100%">
              <PieChart><Pie data={pmData} cx="50%" cy="50%" outerRadius={80} fill="#8884d8" dataKey="value" label>{pmData.map((_,i) => <Cell key={i} fill={COLORS[i%COLORS.length]}/>)}</Pie><Tooltip/></PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    );
  };

  const renderMonthly = () => {
    if (!monthlyReport) return null;
    const catData = Object.entries(monthlyReport.categoryBreakdown).map(([name, value]) => ({ name, value }));

    return (
      <div className="space-y-6">
        <div className="flex space-x-4 mb-4">
          <input type="number" min="1" max="12" value={month} onChange={e => setMonth(parseInt(e.target.value))} className="border px-3 py-2 rounded w-24" />
          <input type="number" value={year} onChange={e => setYear(parseInt(e.target.value))} className="border px-3 py-2 rounded w-24" />
        </div>
        <div className="grid grid-cols-3 gap-4">
          <div className="bg-white p-4 rounded shadow"><h3 className="text-sm text-gray-500">Total</h3><p className="text-xl font-bold">${monthlyReport.totalAmount.toFixed(2)}</p></div>
          <div className="bg-white p-4 rounded shadow"><h3 className="text-sm text-gray-500">Avg Daily Spend</h3><p className="text-xl font-bold">${monthlyReport.averageDailySpend.toFixed(2)}</p></div>
          <div className="bg-white p-4 rounded shadow"><h3 className="text-sm text-gray-500">Highest Day</h3><p className="text-xl font-bold">{monthlyReport.highestSpendingDay || 'N/A'}</p></div>
        </div>
        <div className="bg-white p-4 rounded shadow h-80">
          <h3 className="mb-2 font-semibold">Category Breakdown</h3>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={catData}><CartesianGrid strokeDasharray="3 3"/><XAxis dataKey="name"/><YAxis/><Tooltip/><Bar dataKey="value" fill="#10B981"/></BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    );
  };

  const renderCategoryWise = () => {
    return (
      <div className="space-y-6">
        <div className="flex space-x-4 mb-4">
          <input type="number" min="1" max="12" value={month} onChange={e => setMonth(parseInt(e.target.value))} className="border px-3 py-2 rounded w-24" />
          <input type="number" value={year} onChange={e => setYear(parseInt(e.target.value))} className="border px-3 py-2 rounded w-24" />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {categorySummary.map(c => (
            <div key={c.categoryId} className="bg-white p-4 rounded shadow border border-gray-100">
              <div className="flex justify-between items-center mb-2">
                <h3 className="font-semibold">{c.categoryName}</h3>
                <AlertBadge type={c.isBreached ? 'breached' : 'ok'} message={c.isBreached ? 'Breached' : 'Within limit'} />
              </div>
              <p className="text-sm text-gray-600 mb-2">Spent: ${c.totalSpent.toFixed(2)} / ${c.monthlyThreshold.toFixed(2)}</p>
              <div className="w-full bg-gray-200 rounded-full h-2.5">
                <div className={`h-2.5 rounded-full ${c.isBreached ? 'bg-red-600' : 'bg-primary'}`} style={{ width: `${Math.min(c.percentageUsed, 100)}%` }}></div>
              </div>
              <p className="text-xs text-right mt-1 text-gray-500">{c.percentageUsed.toFixed(1)}%</p>
            </div>
          ))}
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-gray-900">Reports</h1>
      <div className="flex space-x-4 border-b border-gray-200 pb-2">
        <button onClick={() => setTab('daily')} className={`font-medium ${tab === 'daily' ? 'text-primary border-b-2 border-primary' : 'text-gray-500'}`}>Daily</button>
        <button onClick={() => setTab('monthly')} className={`font-medium ${tab === 'monthly' ? 'text-primary border-b-2 border-primary' : 'text-gray-500'}`}>Monthly</button>
        <button onClick={() => setTab('category')} className={`font-medium ${tab === 'category' ? 'text-primary border-b-2 border-primary' : 'text-gray-500'}`}>Category-wise</button>
      </div>
      {loading ? <LoadingSpinner /> : (
        tab === 'daily' ? renderDaily() : tab === 'monthly' ? renderMonthly() : renderCategoryWise()
      )}
    </div>
  );
};

export default ReportsPage;
