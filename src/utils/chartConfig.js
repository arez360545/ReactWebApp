export const getPieChartOptions = (theme, themeColors) => ({
  maintainAspectRatio: false,
  responsive: true,
  plugins: {
    legend: { 
      position: 'bottom',
      labels: { 
        color: themeColors.textPrimary,
        padding: 15,
        font: { size: 12, weight: 'bold' }
      }
    },
    tooltip: { 
      callbacks: { 
        label: (ctx) => `${ctx.label}: ₹${ctx.raw.toLocaleString('en-IN')}` 
      },
      backgroundColor: theme === 'dark' ? '#1e293b' : '#ffffff',
      titleColor: themeColors.textPrimary,
      bodyColor: themeColors.textPrimary,
      borderColor: themeColors.gridColor,
      borderWidth: 1
    }
  }
});

export const getLineChartOptions = (theme, themeColors) => ({
  maintainAspectRatio: false,
  responsive: true,
  plugins: {
    legend: { display: false },
    tooltip: {
      callbacks: {
        label: (ctx) => `₹${ctx.raw.toLocaleString('en-IN')}`
      },
      backgroundColor: theme === 'dark' ? '#1e293b' : '#ffffff',
      titleColor: themeColors.textPrimary,
      bodyColor: themeColors.textPrimary,
      borderColor: themeColors.gridColor,
      borderWidth: 1
    }
  },
  scales: {
    y: {
      beginAtZero: true,
      ticks: {
        color: themeColors.textPrimary,
        font: { size: 11 },
        callback: (value) => '₹' + value.toLocaleString('en-IN')
      },
      grid: {
        color: themeColors.gridColor,
        drawBorder: false
      },
      border: { display: false }
    },
    x: {
      ticks: {
        color: themeColors.textPrimary,
        font: { size: 11 }
      },
      grid: { display: false },
      border: { display: false }
    }
  }
});

export const getThemeColors = (theme) => {
  // Use explicit theme-based colors instead of reading from DOM
  // This ensures proper color update on theme switch
  return {
    textPrimary: theme === 'dark' ? '#f1f5f9' : '#0f172a',
    textSecondary: theme === 'dark' ? '#94a3b8' : '#64748b',
    gridColor: theme === 'dark' ? 'rgba(148, 163, 184, 0.1)' : 'rgba(15, 23, 42, 0.1)'
  };
};