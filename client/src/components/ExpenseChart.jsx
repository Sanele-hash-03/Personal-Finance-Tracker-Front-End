import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';
import { Doughnut } from 'react-chartjs-2';
import { PieChart } from 'lucide-react';

ChartJS.register(ArcElement, Tooltip, Legend);

const ExpenseChart = ({ transactions }) => {
    const expenses = transactions.filter(t => t.type === 'expense');

    // EMPTY STATE LOGIC
    if (expenses.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center py-10 text-center h-full min-h-[300px]">
                <div className="bg-indigo-50 p-4 rounded-full mb-4">
                    <PieChart className="text-indigo-300" size={48} />
                </div>
                <h3 className="text-gray-800 font-bold text-lg">No Expenses Yet</h3>
                <p className="text-gray-400 text-sm max-w-[200px] mt-1">
                    Your spending breakdown will appear here once you log an expense.
                </p>
            </div>
        );
    }

    const categories = [...new Set(expenses.map(t => t.category))];
    const dataByCat = categories.map(cat => 
        expenses.filter(t => t.category === cat).reduce((sum, t) => sum + t.amount, 0)
    );

    const data = {
        labels: categories,
        datasets: [{
            data: dataByCat,
            backgroundColor: [
                '#4f46e5', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899'
            ],
            borderWidth: 2,
            borderColor: '#ffffff',
        }],
    };

    const options = {
        plugins: {
            legend: {
                position: 'bottom',
                labels: {
                    usePointStyle: true,
                    padding: 20,
                    font: { size: 12, weight: '600' }
                }
            }
        },
        cutout: '70%',
    };

    return (
        <div>
            <h3 className="font-bold text-gray-800 mb-6 flex items-center gap-2">
                <PieChart size={20} className="text-indigo-600" />
                Spending Breakdown
            </h3>
            <div className="max-w-[280px] mx-auto">
                <Doughnut data={data} options={options} />
            </div>
        </div>
    );
};

export default ExpenseChart;