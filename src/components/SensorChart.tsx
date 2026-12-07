import React from 'react'
import {
  ComposedChart,
  Line,
  ReferenceLine,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts'
import { ChartRow } from '../utils'

interface Props {
  title: string
  unit: string
  data: ChartRow[]
  min: number
  max: number
  color: string
  observation: string
  yDomain?: [number | 'auto', number | 'auto']
}

interface TooltipEntry {
  name: string
  value: number
  color: string
}

interface CustomTooltipProps {
  active?: boolean
  payload?: TooltipEntry[]
  label?: string
  unit: string
}

const CustomTooltip: React.FC<CustomTooltipProps> = ({
  active,
  payload,
  label,
  unit,
}) => {
  if (!active || !payload || payload.length === 0) return null
  return (
    <div
      style={{
        background: '#fff',
        border: '1px solid #e5e7eb',
        borderRadius: 8,
        padding: '0.6rem 1rem',
        fontSize: '0.82rem',
        boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
      }}
    >
      <div style={{ fontWeight: 700, marginBottom: 4 }}>{label}</div>
      {payload.map((entry) => (
        <div key={entry.name} style={{ color: entry.color }}>
          {entry.name === 'real' ? 'Mesuré' : 'Prédiction IA'} :{' '}
          <strong>
            {entry.value} {unit}
          </strong>
        </div>
      ))}
    </div>
  )
}

export const SensorChart: React.FC<Props> = ({
  title,
  unit,
  data,
  min,
  max,
  color,
  observation,
  yDomain,
}) => {
  return (
    <div
      style={{
        background: '#ffffff',
        borderRadius: 12,
        padding: '1.5rem',
        boxShadow: '0 1px 4px rgba(0,0,0,0.08)',
      }}
    >
      <h3
        style={{
          margin: '0 0 1.2rem',
          fontSize: '1rem',
          fontWeight: 700,
          color: '#1a1a2e',
        }}
      >
        {title}
      </h3>

      <ResponsiveContainer width="100%" height={260}>
        <ComposedChart data={data} margin={{ top: 10, right: 30, left: 10, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
          <XAxis
            dataKey="time"
            tick={{ fontSize: 12, fill: '#888' }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            domain={yDomain ?? ['auto', 'auto']}
            tick={{ fontSize: 12, fill: '#888' }}
            axisLine={false}
            tickLine={false}
            unit={` ${unit}`}
          />
          <Tooltip
            content={(props) => (
              // eslint-disable-next-line @typescript-eslint/no-explicit-any
              <CustomTooltip {...(props as any)} unit={unit} />
            )}
          />
          <Legend
            formatter={(value) =>
              value === 'real'
                ? 'Mesures réelles'
                : 'Prédiction IA (12:00)'
            }
            iconType="circle"
            wrapperStyle={{ fontSize: '0.8rem' }}
          />

          {/* Min threshold */}
          <ReferenceLine
            y={min}
            stroke="#f59e0b"
            strokeDasharray="4 4"
            strokeWidth={1.5}
            label={{
              value: `Min ${min}`,
              position: 'insideBottomRight',
              fontSize: 11,
              fill: '#f59e0b',
            }}
          />

          {/* Max threshold */}
          <ReferenceLine
            y={max}
            stroke="#ef4444"
            strokeDasharray="4 4"
            strokeWidth={1.5}
            label={{
              value: `Max ${max}`,
              position: 'insideTopRight',
              fontSize: 11,
              fill: '#ef4444',
            }}
          />

          {/* Real data line — connectNulls bridges the 10:00 gap */}
          <Line
            type="monotone"
            dataKey="real"
            name="real"
            stroke={color}
            strokeWidth={2.5}
            dot={{ r: 4, fill: color, strokeWidth: 0 }}
            activeDot={{ r: 6 }}
            connectNulls
          />

          {/* Prediction line — dashed */}
          <Line
            type="monotone"
            dataKey="prediction"
            name="prediction"
            stroke={color}
            strokeWidth={2.5}
            strokeDasharray="6 4"
            dot={{ r: 5, fill: '#fff', stroke: color, strokeWidth: 2 }}
            activeDot={{ r: 6 }}
            connectNulls
          />
        </ComposedChart>
      </ResponsiveContainer>

      {/* Observation textuelle IA */}
      <div
        style={{
          marginTop: '1rem',
          padding: '0.75rem 1rem',
          borderRadius: 8,
          background: '#f8f9ff',
          borderLeft: `4px solid ${color}`,
          fontSize: '0.83rem',
          color: '#374151',
          lineHeight: 1.5,
        }}
      >
        <span style={{ fontWeight: 600, marginRight: 6 }}>🤖 Observation IA :</span>
        {observation}
      </div>
    </div>
  )
}
