'use client'

import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'
import { TimeSeriesData } from '@/types'

interface TimeSeriesChartProps {
  data: TimeSeriesData[]
}

export default function TimeSeriesChart({ data }: TimeSeriesChartProps) {
  return (
    <ResponsiveContainer width="100%" height={400}>
      <LineChart data={data} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
        <XAxis
          dataKey="year"
          stroke="#666"
          label={{ value: 'Year', position: 'insideBottom', offset: -5 }}
        />
        <YAxis stroke="#666" />
        <Tooltip
          contentStyle={{
            backgroundColor: 'rgba(255, 255, 255, 0.95)',
            border: '1px solid #ccc',
            borderRadius: '8px',
          }}
        />
        <Legend />
        <Line
          type="monotone"
          dataKey="female_directors"
          stroke="#ec4899"
          strokeWidth={2}
          name="Female Directors"
          dot={{ r: 4 }}
        />
        <Line
          type="monotone"
          dataKey="male_directors"
          stroke="#3b82f6"
          strokeWidth={2}
          name="Male Directors"
          dot={{ r: 4 }}
        />
        <Line
          type="monotone"
          dataKey="diverse_directors"
          stroke="#8b5cf6"
          strokeWidth={2}
          name="Diverse Directors"
          dot={{ r: 4 }}
        />
      </LineChart>
    </ResponsiveContainer>
  )
}

