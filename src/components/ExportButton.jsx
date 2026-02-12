import React from 'react';

const ExportButton = ({ expenses, isFiltered }) => {
  const handleExportCSV = () => {
    if (expenses.length === 0) {
      alert('No expenses to export!');
      return;
    }

    // CSV Headers
    const headers = ['Date', 'Category', 'Amount', 'Note'];
    
    // Convert expenses to CSV rows
    const rows = expenses.map(exp => [
      exp.date,
      exp.category,
      exp.amount,
      exp.note || ''
    ]);

    // Combine headers and rows
    const csvContent = [
      headers.join(','),
      ...rows.map(row => 
        row.map(cell => {
          // Escape cells that contain commas or quotes
          const cellStr = String(cell);
          if (cellStr.includes(',') || cellStr.includes('"') || cellStr.includes('\n')) {
            return `"${cellStr.replace(/"/g, '""')}"`;
          }
          return cellStr;
        }).join(',')
      )
    ].join('\n');

    // Create blob and download
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    
    // Generate filename with current date
    const date = new Date().toISOString().split('T')[0];
    const filename = `expenses_${date}${isFiltered ? '_filtered' : ''}.csv`;
    
    link.setAttribute('href', url);
    link.setAttribute('download', filename);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <button 
      onClick={handleExportCSV} 
      className="btn-export"
      title="Download expenses as CSV"
    >
      📥 Export CSV
    </button>
  );
};

export default ExportButton;
