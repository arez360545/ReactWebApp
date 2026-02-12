import React from 'react';
import { Line } from 'react-chartjs-2';
import { getLineChartOptions } from '../utils/chartConfig';

const LineChartSection = ({ lineChartData, theme, themeColors }) => {
  return (
    <div className="chart-container">
      <h3>📈 Monthly Spending Trend</h3>
      <div className="chart-wrapper">
        <Line
          key={`line-${theme}`}
          data={lineChartData}
          options={getLineChartOptions(theme, themeColors)}
        />
      </div>
    </div>
  );
};

export default LineChartSection;