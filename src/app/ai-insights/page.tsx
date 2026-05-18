"use client";

import { useState, useEffect } from 'react';
import { Sparkles, TrendingUp, AlertTriangle } from 'lucide-react';

export default function AIInsightsPage() {
  const [insights, setInsights] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchInsights = async () => {
      try {
        const res = await fetch('/api/ai-insights');
        const data = await res.json();
        if (data.success) {
          setInsights(data.data);
        }
      } catch (error) {
        console.error('Failed to fetch AI insights');
      } finally {
        setLoading(false);
      }
    };

    fetchInsights();
  }, []);

  return (
    <div>
      <header style={{ marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '2rem', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <Sparkles color="var(--primary)" />
          <span>AI Growth Consultant</span>
        </h1>
        <p style={{ color: 'var(--text-muted)' }}>Actionable advice tailored to your business metrics.</p>
      </header>

      <div className="grid grid-cols-2">
        <div className="card glass-panel animate-fade-in" style={{ gridColumn: 'span 2', background: 'linear-gradient(145deg, rgba(30,41,59,1) 0%, rgba(15,23,42,1) 100%)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
            <h3 style={{ fontSize: '1.25rem', fontWeight: 600 }}>Personalized Recommendations</h3>
            <span className="badge badge-success">Generated Just Now</span>
          </div>

          {loading ? (
            <div style={{ padding: '2rem', textAlign: 'center', color: 'var(--text-muted)' }}>
              <Sparkles className="animate-spin" style={{ margin: '0 auto', marginBottom: '1rem' }} />
              <p>Analyzing your latest business data...</p>
            </div>
          ) : (
            <div className="grid grid-cols-3">
              {insights.map((insight, idx) => (
                <div key={idx} className="card" style={{ 
                  background: 'rgba(15, 23, 42, 0.5)', 
                  border: '1px solid rgba(99, 102, 241, 0.2)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '1rem'
                }}>
                  <div style={{ 
                    width: '40px', height: '40px', 
                    borderRadius: '50%', 
                    background: 'rgba(99, 102, 241, 0.1)', 
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    color: 'var(--primary)',
                    fontWeight: 'bold'
                  }}>
                    {idx + 1}
                  </div>
                  <p style={{ lineHeight: 1.6 }}>{insight}</p>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="card" style={{ marginTop: '2rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
            <TrendingUp color="var(--secondary)" />
            <h3 style={{ fontWeight: 600 }}>How it works</h3>
          </div>
          <p style={{ color: 'var(--text-muted)', lineHeight: 1.6 }}>
            Vriddhi uses Google's advanced Gemini AI to analyze your recent sales, expenses, and customer acquisition metrics. 
            It identifies patterns and provides strategic advice to help you scale faster, cut unnecessary costs, and improve customer retention.
          </p>
        </div>

        <div className="card" style={{ marginTop: '2rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
            <AlertTriangle color="var(--danger)" />
            <h3 style={{ fontWeight: 600 }}>Data Privacy</h3>
          </div>
          <p style={{ color: 'var(--text-muted)', lineHeight: 1.6 }}>
            Your business data is analyzed securely and ephemerally. We do not use your personal financial data to train public models. 
            The insights are generated in real-time based purely on the aggregate numbers you log into the platform.
          </p>
        </div>
      </div>
    </div>
  );
}
