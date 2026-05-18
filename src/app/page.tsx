"use client";

import { useEffect, useState } from 'react';
import MetricCard from '@/components/MetricCard';
import { DollarSign, CreditCard, Users, Zap } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

export default function Dashboard() {
  const [stats, setStats] = useState({
    sales: 0,
    expenses: 0,
    customers: 0,
    leads: 0,
  });
  const [chartData, setChartData] = useState([]);
  const [insights, setInsights] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [salesRes, expRes, custRes, aiRes] = await Promise.all([
          fetch('/api/sales'),
          fetch('/api/expenses'),
          fetch('/api/customers'),
          fetch('/api/ai-insights')
        ]);

        const sales = await salesRes.json();
        const expenses = await expRes.json();
        const customers = await custRes.json();
        const ai = await aiRes.json();

        const totalSales = sales.data?.reduce((acc: number, curr: any) => acc + curr.amount, 0) || 0;
        const totalExp = expenses.data?.reduce((acc: number, curr: any) => acc + curr.amount, 0) || 0;
        
        setStats({
          sales: totalSales,
          expenses: totalExp,
          customers: customers.data?.filter((c: any) => c.type !== 'Lead').length || 0,
          leads: customers.data?.filter((c: any) => c.type === 'Lead').length || 0,
        });

        if (ai.success) {
          setInsights(ai.data);
        }

        // Generate dummy chart data for now based on totals
        setChartData([
          { name: 'Week 1', sales: totalSales * 0.2, expenses: totalExp * 0.1 },
          { name: 'Week 2', sales: totalSales * 0.3, expenses: totalExp * 0.2 },
          { name: 'Week 3', sales: totalSales * 0.1, expenses: totalExp * 0.4 },
          { name: 'Week 4', sales: totalSales * 0.4, expenses: totalExp * 0.3 },
        ] as any);

      } catch (error) {
        console.error('Error fetching data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) {
    return <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100%' }}>Loading...</div>;
  }

  return (
    <div>
      <header style={{ marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '2rem', fontWeight: 700 }}>Overview</h1>
        <p style={{ color: 'var(--text-muted)' }}>Welcome back to Vriddhi. Here is what is happening with your MSME today.</p>
      </header>

      <div className="grid grid-cols-4" style={{ marginBottom: '2rem' }}>
        <MetricCard title="Total Revenue" value={`$${stats.sales.toFixed(2)}`} icon={DollarSign} trend="12% vs last month" trendUp={true} />
        <MetricCard title="Total Expenses" value={`$${stats.expenses.toFixed(2)}`} icon={CreditCard} trend="4% vs last month" trendUp={false} />
        <MetricCard title="Active Customers" value={stats.customers.toString()} icon={Users} trend="2 new this week" trendUp={true} />
        <MetricCard title="Active Leads" value={stats.leads.toString()} icon={Zap} />
      </div>

      <div className="grid grid-cols-3" style={{ marginBottom: '2rem' }}>
        <div className="card" style={{ gridColumn: 'span 2' }}>
          <h3 style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: '1.5rem' }}>Revenue vs Expenses</h3>
          <div style={{ width: '100%', height: 300, minWidth: 0 }}>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                <XAxis dataKey="name" stroke="var(--text-muted)" />
                <YAxis stroke="var(--text-muted)" />
                <Tooltip 
                  contentStyle={{ backgroundColor: 'var(--surface)', border: '1px solid var(--border)', borderRadius: '8px' }}
                  itemStyle={{ color: 'var(--text-main)' }}
                />
                <Line type="monotone" dataKey="sales" stroke="var(--primary)" strokeWidth={3} dot={{ r: 4 }} activeDot={{ r: 8 }} />
                <Line type="monotone" dataKey="expenses" stroke="var(--danger)" strokeWidth={3} dot={{ r: 4 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="card glass-panel" style={{ background: 'linear-gradient(145deg, rgba(30,41,59,1) 0%, rgba(15,23,42,1) 100%)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.5rem' }}>
            <Zap color="var(--primary)" />
            <h3 style={{ fontSize: '1.25rem', fontWeight: 600 }}>AI Growth Insights</h3>
          </div>
          {insights.length > 0 ? (
            <ul style={{ display: 'flex', flexDirection: 'column', gap: '1rem', listStyle: 'none' }}>
              {insights.map((insight, idx) => (
                <li key={idx} style={{ 
                  padding: '1rem', 
                  background: 'rgba(99, 102, 241, 0.05)', 
                  borderLeft: '3px solid var(--primary)',
                  borderRadius: '0 8px 8px 0',
                  fontSize: '0.9rem',
                  lineHeight: 1.5
                }}>
                  {insight}
                </li>
              ))}
            </ul>
          ) : (
            <p style={{ color: 'var(--text-muted)' }}>No insights available at the moment. Add more data to generate insights.</p>
          )}
        </div>
      </div>
    </div>
  );
}
