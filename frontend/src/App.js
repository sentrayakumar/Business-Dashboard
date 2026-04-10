import React, { useState, useEffect } from 'react';
import axios from 'axios';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
import { Bar } from 'react-chartjs-2';

// Chart.js-ஐ பதிவு செய்தல்
ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

function App() {
  const [chartData, setChartData] = useState(null);

  useEffect(() => {
    // Django API-லிருந்து தரவுகளைப் பெறுதல்
    axios.get('http://127.0.0.1:8000/api/sales-data/')
      .then(res => {
        setChartData({
          labels: res.data.labels,
          datasets: [
            {
              label: 'Monthly Sales (₹)',
              data: res.data.sales,
              backgroundColor: 'rgba(54, 162, 235, 0.6)',
              borderColor: 'rgba(54, 162, 235, 1)',
              borderWidth: 1,
            },
            {
              label: 'Monthly Profit (₹)',
              data: res.data.profit,
              borderColor: 'rgba(255, 99, 132, 1)',
              backgroundColor: 'rgba(255, 99, 132, 0.5)',
              type: 'line', // லாபத்தை கோடாக (Line) காட்ட
              tension: 0.4
            }
          ]
        });
      })
      .catch(err => {
        console.error("API Error:", err);
      });
  }, []);

  return (
    <div style={{ padding: '30px', fontFamily: 'Arial', backgroundColor: '#f0f2f5', minHeight: '100vh' }}>
      <h2 style={{ textAlign: 'center', color: '#1a73e8' }}>VETRI BUSINESS DASHBOARD</h2>

      <div style={{
        maxWidth: '800px',
        margin: '30px auto',
        backgroundColor: 'white',
        padding: '20px',
        borderRadius: '12px',
        boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
      }}>
        {chartData ? (
          <Bar
            data={chartData}
            options={{
              responsive: true,
              plugins: {
                legend: { position: 'top' },
                title: { display: true, text: 'Sales & Profit Analysis (Jan - Jun)' }
              }
            }}
          />
        ) : (
          <p style={{ textAlign: 'center' }}>Connecting to Django Server... Please wait.</p>
        )}
      </div>
    </div>
  );
}

export default App;