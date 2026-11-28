import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import categoryApi from '../api/categoryApi';
import expenseApi from '../api/expenseApi';
import { useAuth } from '../context/AuthContext';
import { Category } from '../types';

const AddExpensePage: React.FC = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [categories, setCategories] = useState<Category[]>([]);
  
  const [categoryId, setCategoryId] = useState('');
  const [amount, setAmount] = useState('');
  const [description, setDescription] = useState('');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [paymentMode, setPaymentMode] = useState('CREDIT_CARD');
  const [error, setError] = useState('');

  useEffect(() => {
    categoryApi.getAllCategories().then(data => {
      setCategories(data);
      if (data.length > 0) setCategoryId(data[0].id.toString());
    }).catch(console.error);
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    try {
      await expenseApi.createExpense({
        userId: user?.userId,
        categoryId: parseInt(categoryId),
        amount: parseFloat(amount),
        description,
        date,
        paymentMode
      });
      navigate('/expenses');
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to add expense');
    }
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <h1 className="text-2xl font-bold text-gray-900">Add New Expense</h1>
      
      <div className="bg-white p-6 rounded-lg shadow border border-gray-100">
        <form onSubmit={handleSubmit} className="space-y-4">
          {error && <div className="text-red-500 text-sm">{error}</div>}
          
          <div>
            <label className="block text-sm font-medium text-gray-700">Category</label>
            <select required value={categoryId} onChange={e => setCategoryId(e.target.value)} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary focus:ring-primary sm:text-sm border px-3 py-2">
              {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">Amount</label>
            <input type="number" step="0.01" required value={amount} onChange={e => setAmount(e.target.value)} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary focus:ring-primary sm:text-sm border px-3 py-2" />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">Description</label>
            <input type="text" required value={description} onChange={e => setDescription(e.target.value)} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary focus:ring-primary sm:text-sm border px-3 py-2" />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">Date</label>
            <input type="date" required value={date} onChange={e => setDate(e.target.value)} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary focus:ring-primary sm:text-sm border px-3 py-2" />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">Payment Mode</label>
            <select required value={paymentMode} onChange={e => setPaymentMode(e.target.value)} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary focus:ring-primary sm:text-sm border px-3 py-2">
              <option value="CASH">Cash</option>
              <option value="CREDIT_CARD">Credit Card</option>
              <option value="DEBIT_CARD">Debit Card</option>
              <option value="UPI">UPI</option>
              <option value="BANK_TRANSFER">Bank Transfer</option>
            </select>
          </div>

          <div className="pt-4">
            <button type="submit" className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-primary hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary">
              Save Expense
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddExpensePage;
