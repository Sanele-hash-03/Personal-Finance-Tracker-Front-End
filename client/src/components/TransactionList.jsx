import API from '../api/axios';
import { Trash2 } from 'lucide-react'; // Elegant icon for delete

const TransactionList = ({ transactions, onDelete }) => {
    
    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to delete this transaction?')) {
            try {
                await API.delete(`/transactions/${id}`);
                onDelete(); // Refresh the parent state
            } catch (err) {
                console.error('Delete failed', err);
            }
        }
    };

    return (
        <div className="bg-white p-6 rounded-xl shadow-sm h-full">
            <h3 className="font-bold text-lg mb-4 border-b pb-2 text-gray-700">Recent Transactions</h3>
            <div className="overflow-y-auto max-h-[500px]">
                {transactions.length === 0 ? (
                    <p className="text-gray-500 text-center py-10">No transactions found. Add one to get started!</p>
                ) : (
                    <ul className="space-y-3">
                        {transactions.map((t) => (
                            <li key={t._id} className="flex justify-between items-center p-3 hover:bg-gray-50 rounded-lg border border-transparent hover:border-gray-200 transition">
                                <div className="flex flex-col">
                                    <span className="font-medium text-gray-800">{t.text}</span>
                                    <span className="text-xs text-gray-400">{new Date(t.date).toLocaleDateString()} • {t.category}</span>
                                </div>
                                <div className="flex items-center gap-4">
                                    <span className={`font-bold ${t.type === 'income' ? 'text-green-500' : 'text-red-500'}`}>
                                        {t.type === 'income' ? '+' : '-'}R{t.amount.toFixed(2)}
                                    </span>
                                    <button 
                                        onClick={() => handleDelete(t._id)}
                                        className="text-gray-300 hover:text-red-500 transition-colors"
                                    >
                                        <Trash2 size={18} />
                                    </button>
                                </div>
                            </li>
                        ))}
                    </ul>
                )}
            </div>
        </div>
    );
};

export default TransactionList;