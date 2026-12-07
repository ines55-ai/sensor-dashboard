import React from 'react'
import { getStatus } from '../utils'

interface Props {
  label: string
  unit: string
  time: string
  value: number
  min: number
  max: number
  color: string
}

export const SummaryCard: React.FC<Props> = ({
  label,
  unit,
  time,
  value,
  min,
  max,
  color,
}) => {
  const status = getStatus(value, min, max)
  const isNormal = status === 'Normal'

  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: '1.5rem',
        padding: '1rem 1.5rem',
        background: '#ffffff',
        borderRadius: '10px',
        boxShadow: '0 1px 4px rgba(0,0,0,0.08)',
        borderLeft: `5px solid ${color}`,
      }}
    >
      {/* Icon dot */}
      <div
        style={{
          width: 44,
          height: 44,
          borderRadius: '50%',
          background: color + '22',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          flexShrink: 0,
        }}
      >
        <span style={{ fontSize: '1.4rem' }}>
          {label === 'Température' ? '🌡️' : '💧'}
        </span>
      </div>

      {/* Main info */}
      <div style={{ flex: 1 }}>
        <div style={{ fontSize: '0.78rem', color: '#888', marginBottom: 2 }}>
          {label} · dernière mesure à{' '}
          <strong style={{ color: '#444' }}>{time}</strong>
        </div>
        <div style={{ fontSize: '1.6rem', fontWeight: 700, color: '#1a1a2e' }}>
          {value}
          <span style={{ fontSize: '1rem', fontWeight: 400, marginLeft: 4 }}>
            {unit}
          </span>
        </div>
        <div style={{ fontSize: '0.75rem', color: '#aaa', marginTop: 2 }}>
          Seuils : {min} – {max} {unit}
        </div>
      </div>

      {/* Badge */}
      <div
        style={{
          padding: '0.35rem 0.9rem',
          borderRadius: 20,
          fontWeight: 600,
          fontSize: '0.8rem',
          background: isNormal ? '#d1fae5' : '#fee2e2',
          color: isNormal ? '#065f46' : '#991b1b',
          whiteSpace: 'nowrap',
        }}
      >
        {isNormal ? '✓ Normal' : '⚠ Seuil dépassé'}
      </div>
    </div>
  )
}
