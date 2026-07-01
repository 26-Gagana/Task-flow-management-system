import React, {useEffect, useState} from 'react';
import api from '../services/api';
import { Line } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend } from 'chart.js';
ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend);

export default function Dashboard(){
  const [analytics, setAnalytics] = useState(null);

  useEffect(()=>{ load(); }, []);
  async function load(){
    const res = await api.get('/analytics/');
    setAnalytics(res.data);
  }

  if(!analytics) return <div>Loading...</div>;

  const data = {
    labels: analytics.tasks_completed_by_day.map(d=>d.date),
    datasets: [{ label: 'Tasks completed', data: analytics.tasks_completed_by_day.map(d=>d.count), fill:false }]
  };

  return (
    <div>
      <h4>Analytics</h4>
      <div className="card p-3">
        <div style={{width:'100%', height:300}}>
          <Line data={data} />
        </div>
        <div className="mt-3">
          <strong>Avg focus seconds:</strong> {analytics.avg_focus_seconds || 0}
        </div>
      </div>
    </div>
  );
}
