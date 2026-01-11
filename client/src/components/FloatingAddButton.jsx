import { Plus } from 'lucide-react';

const FloatingAddButton = () => {
    const scrollToForm = () => {
        const formElement = document.getElementById('transaction-form');
        if (formElement) {
            formElement.scrollIntoView({ behavior: 'smooth' });
        }
    };

    return (
        <button
            onClick={scrollToForm}
            className="fixed bottom-6 right-6 p-4 bg-indigo-600 text-white rounded-full shadow-2xl shadow-indigo-400 hover:bg-indigo-700 transition-all transform active:scale-90 lg:hidden flex items-center justify-center z-50"
            aria-label="Add Transaction"
        >
            <Plus size={28} strokeWidth={3} />
        </button>
    );
};

export default FloatingAddButton;