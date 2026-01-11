import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable'; // Import it as a function

export const exportToPDF = (transactions, userName) => {
    if (!transactions || transactions.length === 0) {
        alert("No data to export");
        return;
    }

    const doc = new jsPDF();
    const date = new Date().toLocaleDateString();

    doc.setFontSize(20);
    doc.setTextColor(79, 70, 229);
    doc.text("Personal Finance Tracker", 14, 20);

    doc.setFontSize(10);
    doc.setTextColor(100);
    doc.text(`User: ${userName || 'Valued User'}`, 14, 30);
    doc.text(`Date: ${date}`, 14, 35);

    const tableRows = transactions.map(t => [
    new Date(t.date).toLocaleDateString(),
    // This checks 'description', then 'text', then 'title', then 'name'
    t.description || t.text || t.title || t.name || "N/A", 
    t.category,
    t.type.toUpperCase(),
    `R ${Number(t.amount).toFixed(2)}`
]);

    // Use the function directly instead of doc.autoTable
    autoTable(doc, {
        head: [["Date", "Description", "Category", "Type", "Amount"]],
        body: tableRows,
        startY: 45,
        headStyles: { fillColor: [79, 70, 229] },
    });

    doc.save(`Finance_Report_${date}.pdf`);
};