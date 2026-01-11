import { useState } from 'react';

const BudgetTracker = ({ transactions }) => {
    const [monthlyLimit, setMonthlyLimit] = useState(5000); // Default R5000
    const [isEditing, setIsEditing] = useState(false);

    const totalExpenses = transactions
        .filter(t => t.type === 'expense')
        .reduce((acc, t) => acc + t.amount, 0);

    const percentage = Math.min((totalExpenses / monthlyLimit) * 100, 100);
    
    // Color logic: Green < 70%, Amber < 90%, Red > 90%
    const getBarColor = () => {
        if (percentage > 90) return 'bg-red-500';
        if (percentage > 70) return 'bg-amber-500';
        return 'bg-green-500';
    };

    return (
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 h-full">
            <div className="flex justify-between items-center mb-4">
                <h3 className="font-bold text-lg text-gray-800">Monthly Budget</h3>
                <button 
                    onClick={() => setIsEditing(!isEditing)}
                    className="text-xs text-indigo-600 font-bold hover:underline"
                >
                    {isEditing ? 'Save' : 'Set Limit'}
                </button>
            </div>

            {isEditing ? (
                <div className="mb-4">
                    <label className="text-xs text-gray-400 block mb-1">Set your Rand limit:</label>
                    <input 
                        type="number" 
                        className="w-full p-2 border rounded-lg outline-none focus:ring-2 focus:ring-indigo-500"
                        value={monthlyLimit}
                        onChange={(e) => setMonthlyLimit(e.target.value)}
                    />
                </div>
            ) : (
                <div className="mb-4">
                    <p className="text-2xl font-bold text-gray-800">
                        R{totalExpenses.toFixed(2)} 
                        <span className="text-gray-400 text-sm font-normal"> / R{monthlyLimit}</span>
                    </p>
                </div>
            )}

            {/* Progress Bar Container */}
            <div className="w-full bg-gray-100 rounded-full h-4 overflow-hidden">
                <div 
                    className={`h-full transition-all duration-500 ease-out ${getBarColor()}`}
                    style={{ width: `${percentage}%` }}
                ></div>
            </div>

            <p className="mt-3 text-sm text-gray-500">
                {percentage >= 100 
                    ? "⚠️ You've reached your limit!" 
                    : `You have R${(monthlyLimit - totalExpenses).toFixed(2)} remaining.`}
            </p>
        </div>
    );
};

export default BudgetTracker;