import { useState, useEffect } from 'react';
import './App.css';
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Filler,
  Title
} from 'chart.js';

// Components
import Sidebar from './components/Sidebar';
import SummaryCards from './components/SummaryCards';
import ExpenseForm from './components/ExpenseForm';
import PresetsSection from './components/PresetsSection';
import ExpenseFilters from './components/ExpenseFilters';
import ExpenseList from './components/ExpenseList';
import Pagination from './components/Pagination';
import PieChartSection from './components/PieChartSection';
import LineChartSection from './components/LineChartSection';
import LoginView from './components/LoginView';
import ExportButton from './components/ExportButton';

// Hooks
import { useExpenses } from './hooks/useExpenses';

// Utils
import { categoryColors, categoryEmojis } from './utils/constants';
import { getThemeColors } from './utils/chartConfig';

// Register Chart.js components
ChartJS.register(
  ArcElement,
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Filler,
  Title
);

function App() {
  // Use custom hook for expense management
  const { expenses, message, setMessage, addExpense, updateExpense, deleteExpense } = useExpenses();

  // Form state
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState('Food');
  const [note, setNote] = useState('');
  const [date, setDate] = useState('');
  const [editingId, setEditingId] = useState(null);

  // Filter and sort state
  const [searchTerm, setSearchTerm] = useState('');
  const [sortOption, setSortOption] = useState('newest');
  const [selectedMonth, setSelectedMonth] = useState('all');
  const [selectedYear, setSelectedYear] = useState('all');
  
  // UI state
  const [activeView, setActiveView] = useState('tracker');
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  
  // Pagination state
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);

  // Presets state
  const [presets, setPresets] = useState(() => {
    const saved = localStorage.getItem('expensePresets');
    return saved ? JSON.parse(saved) : [];
  });
  const [presetName, setPresetName] = useState('');
  const [presetAmount, setPresetAmount] = useState('');
  const [presetCategory, setPresetCategory] = useState('Food');
  const [presetNote, setPresetNote] = useState('');

  // Theme state
  const [theme, setTheme] = useState(() => {
    const saved = localStorage.getItem('theme');
    return saved || 'dark';
  });

  // Theme effect
  useEffect(() => {
    localStorage.setItem('theme', theme);
    document.documentElement.className = theme;
  }, [theme]);

  // Presets effect
  useEffect(() => {
    localStorage.setItem('expensePresets', JSON.stringify(presets));
  }, [presets]);

  // Form handlers
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!amount || isNaN(amount) || Number(amount) <= 0) {
      setMessage('Please enter a valid amount');
      return;
    }

    const selectedDate = date || new Date().toISOString().split('T')[0];

    const expense = {
      amount: Number(amount),
      category,
      note,
      date: selectedDate
    };

    if (editingId !== null) {
      updateExpense(editingId, expense).then(() => {
        resetForm();
      });
    } else {
      addExpense(expense).then(() => {
        resetForm();
      });
    }
  };

  const handleEdit = (exp) => {
    setAmount(exp.amount);
    setCategory(exp.category);
    setNote(exp.note);
    setDate(exp.date);
    setEditingId(exp.id);
    setMessage('');
    setActiveView('tracker');
  };

  const resetForm = () => {
    setAmount('');
    setCategory('Food');
    setNote('');
    setDate('');
    setEditingId(null);
    setMessage('');
  };

  // Preset handlers
  const applyPreset = (preset) => {
    setAmount(preset.amount);
    setCategory(preset.category);
    setNote(preset.note);
    setDate('');
    setMessage(`Preset "${preset.name}" applied!`);
  };

  const handleAddPreset = (e) => {
    e.preventDefault();
    if (!presetAmount || isNaN(presetAmount) || Number(presetAmount) <= 0 || !presetName.trim()) {
      setMessage('Invalid preset (name and amount required)');
      return;
    }

    const newPreset = {
      id: Date.now(),
      name: presetName.trim(),
      amount: Number(presetAmount),
      category: presetCategory,
      note: presetNote.trim()
    };

    setPresets([...presets, newPreset]);
    setPresetName('');
    setPresetAmount('');
    setPresetNote('');
    setMessage(`Preset "${newPreset.name}" added!`);
  };

  const handleDeletePreset = (id) => {
    setPresets(presets.filter(p => p.id !== id));
    setMessage('Preset deleted');
  };

  // Filtering and sorting logic
  const filteredExpenses = expenses.filter(exp => {
    const searchLower = searchTerm.toLowerCase();
    return (
      exp.note.toLowerCase().includes(searchLower) ||
      exp.category.toLowerCase().includes(searchLower) ||
      exp.amount.toString().includes(searchLower)
    );
  });

  const sortedExpenses = [...filteredExpenses].sort((a, b) => {
    if (sortOption === 'newest') {
      return new Date(b.date) - new Date(a.date);
    } else if (sortOption === 'oldest') {
      return new Date(a.date) - new Date(b.date);
    } else if (sortOption === 'amount-high') {
      return b.amount - a.amount;
    } else if (sortOption === 'amount-low') {
      return a.amount - b.amount;
    }
    return 0;
  });

  const filteredByMonth = sortedExpenses.filter(exp => {
    const dateParts = exp.date.split('-');
    if (dateParts.length < 2) return false;
    
    const [expYear, expMonth] = dateParts;
    const yearMatch = selectedYear === 'all' || expYear === selectedYear;
    const monthMatch = selectedMonth === 'all' || expMonth === selectedMonth;
    return yearMatch && monthMatch;
  });

  const isFiltered = selectedMonth !== 'all' || selectedYear !== 'all';

  // Pagination calculations
  const totalPages = Math.ceil(filteredByMonth.length / itemsPerPage);
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentExpenses = filteredByMonth.slice(indexOfFirstItem, indexOfLastItem);

  // Reset to page 1 when filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm, sortOption, selectedMonth, selectedYear, itemsPerPage]);

  // Summary calculations
  const getSelectedPeriodSummary = () => {
    const expensesToUse = isFiltered ? filteredByMonth : expenses;
    
    if (expensesToUse.length === 0) {
      return { periodTotal: '0.00', periodTopCategory: 'None', periodCount: 0 };
    }

    const periodTotal = expensesToUse.reduce((sum, exp) => sum + exp.amount, 0);

    const periodCategoryTotals = expensesToUse.reduce((acc, exp) => {
      acc[exp.category] = (acc[exp.category] || 0) + exp.amount;
      return acc;
    }, {});

    let periodTopCategory = 'None';
    let maxPeriod = 0;
    Object.keys(periodCategoryTotals).forEach(cat => {
      if (periodCategoryTotals[cat] > maxPeriod) {
        maxPeriod = periodCategoryTotals[cat];
        periodTopCategory = cat;
      }
    });

    return {
      periodTotal: periodTotal.toFixed(2),
      periodTopCategory,
      periodCount: expensesToUse.length
    };
  };

  const periodSummary = getSelectedPeriodSummary();

  // Chart data preparation
  const getPieChartData = () => {
    const expensesToUse = isFiltered ? filteredByMonth : expenses;
    
    if (expensesToUse.length === 0) {
      return null;
    }

    const categoryTotals = expensesToUse.reduce((acc, exp) => {
      acc[exp.category] = (acc[exp.category] || 0) + exp.amount;
      return acc;
    }, {});

    return {
      labels: Object.keys(categoryTotals),
      datasets: [{
        data: Object.values(categoryTotals),
        backgroundColor: Object.keys(categoryTotals).map(cat => categoryColors[cat] || '#a0aec0'),
        borderWidth: 3,
        borderColor: theme === 'dark' ? '#1e293b' : '#ffffff',
        hoverOffset: 10
      }]
    };
  };

  const getLineChartData = () => {
    const labels = [];
    const now = new Date();
    
    for (let i = 11; i >= 0; i--) {
      const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
      labels.push(d.toLocaleString('default', { month: 'short', year: 'numeric' }));
    }

    const monthly = Array(12).fill(0);
    const expensesToChart = isFiltered ? filteredByMonth : expenses;
    
    expensesToChart.forEach(exp => {
      const dateParts = exp.date.split('-');
      if (dateParts.length < 2) return;
      
      const [year, month] = dateParts.map(Number);
      const monthsAgo = (now.getFullYear() - year) * 12 + (now.getMonth() - (month - 1));
      
      if (monthsAgo >= 0 && monthsAgo < 12) {
        monthly[11 - monthsAgo] += exp.amount;
      }
    });

    return {
      labels,
      datasets: [{
        label: 'Monthly Spending',
        data: monthly,
        fill: true,
        backgroundColor: theme === 'dark' 
          ? 'rgba(59, 130, 246, 0.1)' 
          : 'rgba(59, 130, 246, 0.2)',
        borderColor: '#3b82f6',
        borderWidth: 3,
        tension: 0.4,
        pointRadius: 5,
        pointBackgroundColor: '#3b82f6',
        pointBorderColor: '#ffffff',
        pointBorderWidth: 2,
        pointHoverRadius: 7
      }]
    };
  };

  const pieChartData = getPieChartData();
  const lineChartData = getLineChartData();
  const themeColors = getThemeColors(theme);

  return (
    <div className="app-container">
      <Sidebar
        activeView={activeView}
        setActiveView={setActiveView}
        sidebarCollapsed={sidebarCollapsed}
        setSidebarCollapsed={setSidebarCollapsed}
        theme={theme}
        setTheme={setTheme}
      />

      <main className={`main-content ${sidebarCollapsed ? 'expanded' : ''}`}>
        {(activeView === 'tracker' || activeView === 'analytics') && (
          <SummaryCards periodSummary={periodSummary} isFiltered={isFiltered} />
        )}

        {activeView === 'tracker' && (
          <div className="tracker-view">
            <ExpenseForm
              amount={amount}
              setAmount={setAmount}
              category={category}
              setCategory={setCategory}
              note={note}
              setNote={setNote}
              date={date}
              setDate={setDate}
              editingId={editingId}
              message={message}
              onSubmit={handleSubmit}
              onCancel={resetForm}
            />

            <PresetsSection
              presets={presets}
              presetName={presetName}
              setPresetName={setPresetName}
              presetAmount={presetAmount}
              setPresetAmount={setPresetAmount}
              presetCategory={presetCategory}
              setPresetCategory={setPresetCategory}
              presetNote={presetNote}
              setPresetNote={setPresetNote}
              onApplyPreset={applyPreset}
              onAddPreset={handleAddPreset}
              onDeletePreset={handleDeletePreset}
            />
          </div>
        )}

        {activeView === 'analytics' && (
          <div className="analytics-view">
            <div className="analytics-grid">
              <div className="charts-column">
                <PieChartSection
                  pieChartData={pieChartData}
                  theme={theme}
                  themeColors={themeColors}
                />

                <LineChartSection
                  lineChartData={lineChartData}
                  theme={theme}
                  themeColors={themeColors}
                />
              </div>

              <div className="list-column">
                <div className="list-header">
                  <h2>📋 Your Expenses</h2>
                  <div className="list-header-actions">
                    {filteredByMonth.length > 0 && (
                      <span className="list-count">
                        Showing {indexOfFirstItem + 1}-{Math.min(indexOfLastItem, filteredByMonth.length)} of {filteredByMonth.length}
                      </span>
                    )}
                    <ExportButton expenses={filteredByMonth} isFiltered={isFiltered} />
                  </div>
                </div>

                <ExpenseFilters
                  searchTerm={searchTerm}
                  setSearchTerm={setSearchTerm}
                  sortOption={sortOption}
                  setSortOption={setSortOption}
                  selectedMonth={selectedMonth}
                  setSelectedMonth={setSelectedMonth}
                  selectedYear={selectedYear}
                  setSelectedYear={setSelectedYear}
                  itemsPerPage={itemsPerPage}
                  setItemsPerPage={setItemsPerPage}
                />

                <ExpenseList
                  expenses={currentExpenses}
                  onEdit={handleEdit}
                  onDelete={deleteExpense}
                  searchTerm={searchTerm}
                  selectedMonth={selectedMonth}
                  selectedYear={selectedYear}
                />

                <Pagination
                  currentPage={currentPage}
                  totalPages={totalPages}
                  onPageChange={setCurrentPage}
                />
              </div>
            </div>
          </div>
        )}

        {activeView === 'login' && <LoginView />}
      </main>
    </div>
  );
}

export default App;