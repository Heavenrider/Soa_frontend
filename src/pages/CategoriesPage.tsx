import React, { useEffect, useState } from 'react';
import categoryApi from '../api/categoryApi';
import { Category } from '../types';
import LoadingSpinner from '../components/common/LoadingSpinner';

const CategoriesPage: React.FC = () => {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  
  // New Category State
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [monthlyThreshold, setMonthlyThreshold] = useState('');
  
  const fetchCategories = async () => {
    setLoading(true);
    try {
      const data = await categoryApi.getAllCategories();
      setCategories(data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await categoryApi.createCategory({ name, description, monthlyThreshold: parseFloat(monthlyThreshold) });
      setName('');
      setDescription('');
      setMonthlyThreshold('');
      fetchCategories();
    } catch (error) {
      console.error(error);
    }
  };

  const handleDelete = async (id: number) => {
    if (window.confirm('Delete this category?')) {
      try {
        await categoryApi.deleteCategory(id);
        fetchCategories();
      } catch (error) {
        console.error(error);
      }
    }
  };

  const handleUpdateThreshold = async (id: number, currentThreshold: number) => {
    const newThreshold = prompt('Enter new monthly threshold:', currentThreshold.toString());
    if (newThreshold && !isNaN(parseFloat(newThreshold))) {
      try {
        await categoryApi.updateThreshold(id, parseFloat(newThreshold));
        fetchCategories();
      } catch (error) {
        console.error(error);
      }
    }
  };

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-gray-900">Manage Categories</h1>

      <div className="bg-white p-6 rounded-lg shadow border border-gray-100">
        <h2 className="text-lg font-semibold mb-4">Add New Category</h2>
        <form onSubmit={handleCreate} className="flex gap-4 items-end flex-wrap">
          <div>
            <label className="block text-sm font-medium text-gray-700">Name</label>
            <input required type="text" value={name} onChange={e => setName(e.target.value)} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary focus:ring-primary sm:text-sm border px-3 py-2" />
          </div>
          <div className="flex-1">
            <label className="block text-sm font-medium text-gray-700">Description</label>
            <input required type="text" value={description} onChange={e => setDescription(e.target.value)} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary focus:ring-primary sm:text-sm border px-3 py-2" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Monthly Threshold</label>
            <input required type="number" step="0.01" value={monthlyThreshold} onChange={e => setMonthlyThreshold(e.target.value)} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary focus:ring-primary sm:text-sm border px-3 py-2" />
          </div>
          <button type="submit" className="bg-primary text-white px-4 py-2 rounded shadow hover:bg-blue-600">Create</button>
        </form>
      </div>

      {loading ? <LoadingSpinner /> : (
        <div className="bg-white rounded-lg shadow border border-gray-100 overflow-hidden">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Name</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Description</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Threshold</th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {categories.map(category => (
                <tr key={category.id}>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{category.name}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{category.description}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">${category.monthlyThreshold.toFixed(2)}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium space-x-2">
                    <button onClick={() => handleUpdateThreshold(category.id, category.monthlyThreshold)} className="text-blue-600 hover:text-blue-900">Edit Threshold</button>
                    <button onClick={() => handleDelete(category.id)} className="text-red-600 hover:text-red-900">Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default CategoriesPage;
