const SummaryCards = ({ transactions }) => {
    const income = transactions
        .filter(t => t.type === 'income')
        .reduce((acc, t) => acc + t.amount, 0);

    const expense = transactions
        .filter(t => t.type === 'expense')
        .reduce((acc, t) => acc + t.amount, 0);

    const balance = income - expense;

    return (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-xl shadow-sm border-l-4 border-blue-500">
                <p className="text-gray-500 text-sm uppercase font-bold">Total Balance</p>
                <p className={`text-3xl font-bold ${balance >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                    R{balance.toFixed(2)}
                </p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-sm border-l-4 border-green-500">
                <p className="text-gray-500 text-sm uppercase font-bold">Income</p>
                <p className="text-3xl font-bold text-green-600">+R{income.toFixed(2)}</p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-sm border-l-4 border-red-500">
                <p className="text-gray-500 text-sm uppercase font-bold">Expenses</p>
                <p className="text-3xl font-bold text-red-600">-R{expense.toFixed(2)}</p>
            </div>
        </div>
    );
};

export default SummaryCards;