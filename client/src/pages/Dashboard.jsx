import { useState, useEffect, useContext } from 'react';
import API from '../api/axios';
import { AuthContext } from '../context/AuthContext';
import { Wallet, LogOut, FileText, Table, History } from 'lucide-react';

// Component Imports
import SummaryCards from '../components/SummaryCards';
import TransactionForm from '../components/TransactionForm';
import TransactionList from '../components/TransactionList';
import ExpenseChart from '../components/ExpenseChart';
import BudgetTracker from '../components/BudgetTracker';
import FloatingAddButton from '../components/FloatingAddButton';

// Utility Imports
import { exportToCSV } from '../utils/exportData';
import { exportToPDF } from '../utils/exportPDF';

const Dashboard = () => {
    const [transactions, setTransactions] = useState([]);
    const { logout, user } = useContext(AuthContext);

    const fetchTransactions = async () => {
        try {
            const { data } = await API.get('/transactions');
            setTransactions(data);
        } catch (err) {
            console.error('Failed to fetch', err);
        }
    };

    useEffect(() => {
        fetchTransactions();
    }, []);

    return (
        <div className="min-h-screen bg-gray-50 pb-24 md:pb-12">
            {/* STICKY HEADER */}
            <header className="bg-white border-b border-gray-200 mb-8 px-4 py-4 md:px-8 sticky top-0 z-40">
                <div className="max-w-7xl mx-auto flex justify-between items-center">
                    <div className="flex items-center gap-2">
                        <div className="bg-indigo-600 p-2 rounded-lg shadow-sm">
                            <Wallet className="text-white" size={24} />
                        </div>
                        <span className="text-xl font-bold text-gray-900 tracking-tight hidden sm:block">
                            Personal <span className="text-indigo-600">Finance</span> Tracker
                        </span>
                    </div>

                    <div className="flex items-center gap-4">
                        <div className="text-right hidden md:block">
                            <p className="text-sm font-bold text-gray-800">Hello, {user?.name || user?.username || user?.displayName || 'User'} 👋</p>
                            <p className="text-xs text-gray-400 font-medium">ZAR Profile</p>
                        </div>
                        <button 
                            onClick={logout} 
                            className="bg-red-50 text-red-600 px-4 py-2 rounded-xl font-bold hover:bg-red-100 transition-all text-sm flex items-center gap-2"
                        >
                            <LogOut size={18} />
                            <span className="hidden sm:inline">Logout</span>
                        </button>
                    </div>
                </div>
            </header>

            <main className="max-w-7xl mx-auto px-4 md:px-8">
                {/* 1. OVERVIEW SECTION */}
                <SummaryCards transactions={transactions} />

                {/* 2. ANALYTICS & INPUT SECTION */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-8">
                    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
                        <BudgetTracker transactions={transactions} />
                    </div>

                    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
                        <ExpenseChart transactions={transactions} />
                    </div>

                    <div id="transaction-form" className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 scroll-mt-28">
                        <TransactionForm onTransactionAdded={fetchTransactions} />
                    </div>
                </div>

                {/* 3. HISTORY & EXPORT SECTION */}
                <div className="mt-12">
                    <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4">
                        <div className="flex items-center gap-2">
                            <History className="text-indigo-600" size={24} />
                            <h2 className="text-xl font-bold text-gray-800">Transaction History</h2>
                        </div>
                        
                        {/* EXPORT BUTTON GROUP */}
                        <div className="flex gap-3 w-full md:w-auto">
                            <button 
                                onClick={() => exportToCSV(transactions)}
                                className="flex-1 md:flex-none flex items-center justify-center gap-2 bg-white border border-gray-200 text-gray-600 px-4 py-2.5 rounded-xl text-sm font-bold hover:bg-gray-50 transition-all shadow-sm active:scale-95"
                            >
                                <Table size={16} className="text-emerald-500" />
                                <span>Export CSV</span>
                            </button>
                            <button 
                                onClick={() => exportToPDF(transactions, user?.name)}
                                className="flex-1 md:flex-none flex items-center justify-center gap-2 bg-white border border-gray-200 text-gray-600 px-4 py-2.5 rounded-xl text-sm font-bold hover:bg-gray-50 transition-all shadow-sm active:scale-95"
                            >
                                <FileText size={16} className="text-rose-500" />
                                <span>PDF Report</span>
                            </button>
                        </div>
                    </div>

                    {/* TRANSACTION LIST */}
                    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                        <TransactionList transactions={transactions} onDelete={fetchTransactions} />
                    </div>
                </div>
            </main>

            {/* FLOATING ACTION BUTTON */}
            <FloatingAddButton />
        </div>
    );
};

export default Dashboard;