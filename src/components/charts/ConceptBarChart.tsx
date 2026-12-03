import React from 'react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';

export interface ConceptBarDatum {
  name: string;
  masteryPercent: number;
}

interface ConceptBarChartProps {
  data: ConceptBarDatum[];
  height?: number;
}

export function ConceptBarChart({ data, height = 250 }: ConceptBarChartProps) {
  return (
    <div style={{ width: '100%', height }}>
      <ResponsiveContainer width="100%" height="100%">
        <BarChart
          data={data}
          layout="vertical"
          margin={{ top: 4, right: 20, left: 10, bottom: 4 }}
        >
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.1)" horizontal={false} />
          <XAxis
            type="number"
            domain={[0, 100]}
            stroke="#64748B"
            fontSize={12}
            tickLine={false}
            axisLine={false}
            tickFormatter={(v) => `${v}%`}
          />
          <YAxis
            type="category"
            dataKey="name"
            width={150}
            stroke="#94A3B8"
            fontSize={12}
            tickLine={false}
            axisLine={false}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: '#0B1120',
              border: '1px solid rgba(148,163,184,0.2)',
              borderRadius: '10px',
              color: '#F1F5F9',
              fontSize: '12px',
            }}
            formatter={(value) => [`${value ?? 0}%`, 'Mastery']}
          />
          <Bar dataKey="masteryPercent" radius={[0, 6, 6, 0]} barSize={18}>
            {data.map((entry) => {
              const fill =
                entry.masteryPercent >= 70
                  ? '#10B981'
                  : entry.masteryPercent >= 45
                    ? '#F59E0B'
                    : '#F43F5E';
              return <Cell key={entry.name} fill={fill} />;
            })}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
