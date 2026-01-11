export const exportToCSV = (transactions) => {
    if (!transactions || transactions.length === 0) {
        alert("No data to export");
        return;
    }

    const headers = ["Date", "Description", "Category", "Type", "Amount (ZAR)"];
    
    const rows = transactions.map(t => {
        // IMPROVED: Check all possible keys for the description/text
        const rawDesc = t.description || t.text || t.title || t.name || "";
        
        // Clean the text for CSV (remove line breaks and escape quotes)
        const cleanDesc = rawDesc.toString().replace(/\n/g, ' ').replace(/"/g, '""');
        
        return [
            new Date(t.date).toLocaleDateString(),
            `"${cleanDesc}"`, 
            t.category || "General",
            t.type || "Expense",
            t.amount
        ];
    });

    const csvContent = [headers, ...rows]
        .map(e => e.join(","))
        .join("\n");

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.setAttribute("href", url);
    link.setAttribute("download", `Finance_Tracker_Export_${new Date().toISOString().split('T')[0]}.csv`);
    
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
};