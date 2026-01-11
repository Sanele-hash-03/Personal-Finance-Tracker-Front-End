import { useState } from 'react';
import API from '../api/axios';
import { PlusCircle, Edit3 } from 'lucide-react';

const TransactionForm = ({ onTransactionAdded }) => {
    const [formData, setFormData] = useState({ 
        text: '', 
        amount: '', 
        category: 'Food & Drinks', 
        type: 'expense' 
    });
    
    // State to track custom category input
    const [customCategory, setCustomCategory] = useState('');

    const categories = [
        'Food & Drinks', 'Rent/Mortgage', 'Shopping', 
        'Transport', 'Utilities', 'Entertainment', 
        'Salary', 'Freelance', 'Investment', 'Other',
        'Custom...' // Trigger for the text input
    ];

    const onSubmit = async (e) => {
        e.preventDefault();
        
        // Logic: Use customCategory if dropdown is set to "Custom..."
        const finalCategory = formData.category === 'Custom...' 
            ? customCategory 
            : formData.category;

        try {
            await API.post('/transactions', {
                ...formData,
                amount: parseFloat(formData.amount),
                category: finalCategory || 'General' // Fallback
            });
            
            // Reset everything
            setFormData({ text: '', amount: '', category: 'Food & Drinks', type: 'expense' });
            setCustomCategory('');
            onTransactionAdded(); 
        } catch (err) {
            alert(err.response?.data?.message || 'Error adding transaction');
        }
    };

    return (
        <div className="p-6">
            <div className="flex items-center gap-2 mb-6">
                <PlusCircle className="text-indigo-600" size={20} />
                <h3 className="font-bold text-lg text-gray-800">New Transaction</h3>
            </div>
            
            <form onSubmit={onSubmit} className="space-y-4">
                {/* Description */}
                <div>
                    <label className="block text-xs font-semibold text-gray-500 uppercase mb-1">Description</label>
                    <input 
                        type="text" 
                        placeholder="e.g. Funeral Policy" 
                        required 
                        className="w-full p-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none" 
                        value={formData.text} 
                        onChange={e => setFormData({...formData, text: e.target.value})} 
                    />
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                    {/* Amount */}
                    <div>
                        <label className="block text-xs font-semibold text-gray-500 uppercase mb-1">Amount (R)</label>
                        <input 
                            type="number" 
                            placeholder="0.00" 
                            step="0.01"
                            required 
                            className="w-full p-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
                            value={formData.amount} 
                            onChange={e => setFormData({...formData, amount: e.target.value})} 
                        />
                    </div>
                    {/* Type */}
                    <div>
                        <label className="block text-xs font-semibold text-gray-500 uppercase mb-1">Type</label>
                        <select 
                            className="w-full p-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none bg-white" 
                            value={formData.type} 
                            onChange={e => setFormData({...formData, type: e.target.value})}
                        >
                            <option value="expense">Expense</option>
                            <option value="income">Income</option>
                        </select>
                    </div>
                </div>

                {/* Category Selection */}
                <div>
                    <label className="block text-xs font-semibold text-gray-500 uppercase mb-1">Category</label>
                    <select 
                        className="w-full p-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none bg-white" 
                        value={formData.category} 
                        onChange={e => setFormData({...formData, category: e.target.value})}
                    >
                        {categories.map(cat => (
                            <option key={cat} value={cat}>{cat}</option>
                        ))}
                    </select>
                </div>

                {/* Conditional Custom Category Input */}
                {formData.category === 'Custom...' && (
                    <div className="animate-in fade-in slide-in-from-top-2 duration-300">
                        <label className="flex items-center gap-1 text-xs font-semibold text-indigo-600 uppercase mb-1">
                            <Edit3 size={12} /> Enter Custom Category
                        </label>
                        <input 
                            type="text" 
                            placeholder="e.g. Funeral Cover" 
                            required
                            className="w-full p-2.5 border border-indigo-200 bg-indigo-50 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
                            value={customCategory}
                            onChange={e => setCustomCategory(e.target.value)}
                        />
                    </div>
                )}

                <button 
                    type="submit" 
                    className="w-full bg-indigo-600 text-white py-3 rounded-lg font-bold hover:bg-indigo-700 shadow-md shadow-indigo-100 transition-all active:transform active:scale-[0.98]"
                >
                    Add Transaction
                </button>
            </form>
        </div>
    );
};

export default TransactionForm;