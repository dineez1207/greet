import React from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

interface StatsPanelProps {
  usageCount: number;
}

export const StatsPanel: React.FC<StatsPanelProps> = ({ usageCount }) => {
  const data = [
    { name: 'Trial Users', count: usageCount, max: 100 },
  ];

  return (
    <div className="mt-20 border-t border-black/10 pt-8 pb-8 px-4 max-w-4xl mx-auto">
      <h3 className="font-sans text-xs uppercase tracking-widest text-gray-400 mb-4 text-center">System Metrics</h3>
      <div className="h-32 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} layout="vertical">
             <XAxis type="number" domain={[0, 100]} hide />
             <YAxis dataKey="name" type="category" width={100} tick={{fontSize: 12, fontFamily: 'Inter'}} />
             <Tooltip cursor={{fill: 'transparent'}} contentStyle={{ background: '#fdfbf7', border: '1px solid #ccc' }} />
             <Bar dataKey="count" fill="#4A6741" barSize={20} radius={[0, 4, 4, 0]} background={{ fill: '#eee' }} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};