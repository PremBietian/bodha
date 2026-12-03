import React from 'react';
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import type { CohortTrendPoint } from '../../types/bodha';

interface MasteryTrendChartProps {
  data: CohortTrendPoint[];
  height?: number;
}

export function MasteryTrendChart({ data, height = 260 }: MasteryTrendChartProps) {
  return (
    <div style={{ width: '100%', height }}>
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data} margin={{ top: 10, right: 12, left: -16, bottom: 0 }}>
          <defs>
            <linearGradient id="bodhaMasteryFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#6366F1" stopOpacity={0.35} />
              <stop offset="95%" stopColor="#3B82F6" stopOpacity={0.02} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.12)" vertical={false} />
          <XAxis
            dataKey="week"
            stroke="#64748B"
            fontSize={12}
            tickLine={false}
            axisLine={false}
          />
          <YAxis
            domain={[0, 100]}
            stroke="#64748B"
            fontSize={12}
            tickLine={false}
            axisLine={false}
            tickFormatter={(val) => `${val}%`}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: '#0B1120',
              border: '1px solid rgba(148,163,184,0.2)',
              borderRadius: '10px',
              color: '#F1F5F9',
              fontSize: '12px',
            }}
            formatter={(value) => [`${value ?? 0}%`, 'Avg. Mastery']}
          />
          <Area
            type="monotone"
            dataKey="averageMastery"
            stroke="#6366F1"
            strokeWidth={2.25}
            fillOpacity={1}
            fill="url(#bodhaMasteryFill)"
            activeDot={{ r: 5, fill: '#3B82F6', stroke: '#F8FAFC', strokeWidth: 1.5 }}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
