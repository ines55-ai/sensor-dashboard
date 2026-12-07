import React from 'react'
import { sensorData } from './data'
import { buildChartData, generateObservation, getLatestValue } from './utils'
import { SummaryCard } from './components/SummaryCard'
import { SensorChart } from './components/SensorChart'

const TEMP_COLOR = '#6366f1' // indigo
const FLOW_COLOR = '#06b6d4' // cyan

const App: React.FC = () => {
  const { device_id, thresholds, series } = sensorData

  // ── Summary data ──────────────────────────────────────────────
  const latestTemp = getLatestValue(series, 'temp')!
  const latestFlow = getLatestValue(series, 'flow')!

  // ── Chart data ────────────────────────────────────────────────
  const tempChartData = buildChartData(series, 'temp')
  const flowChartData = buildChartData(series, 'flow')

  // ── Predictions ───────────────────────────────────────────────
  const predictionPoint = series.find((p) => p.type === 'prediction')
  const tempObs = generateObservation(
    'temp',
    predictionPoint?.temp,
    thresholds.temp.min,
    thresholds.temp.max
  )
  const flowObs = generateObservation(
    'flow',
    predictionPoint?.flow,
    thresholds.flow.min,
    thresholds.flow.max
  )

  return (
    <div
      style={{
        minHeight: '100vh',
        background: '#f1f5f9',
        fontFamily: "'Inter', 'Segoe UI', system-ui, sans-serif",
        padding: '2rem',
        boxSizing: 'border-box',
      }}
    >
      {/* ── Header ── */}
      <header style={{ marginBottom: '2rem' }}>
        <div style={{ fontSize: '0.78rem', color: '#94a3b8', letterSpacing: 1 }}>
          TABLEAU DE BORD CAPTEURS
        </div>
        <h1
          style={{
            margin: '0.25rem 0 0.3rem',
            fontSize: '1.6rem',
            fontWeight: 800,
            color: '#1a1a2e',
          }}
        >
          {device_id.replace(/_/g, ' ')}
        </h1>
        <div style={{ fontSize: '0.82rem', color: '#94a3b8' }}>
          Données du jour · Plage 08:00 – 12:00
        </div>
      </header>

      {/* ── Synthèse ── */}
      <section style={{ marginBottom: '2rem' }}>
        <h2
          style={{
            fontSize: '0.9rem',
            fontWeight: 700,
            color: '#64748b',
            textTransform: 'uppercase',
            letterSpacing: 1,
            marginBottom: '0.9rem',
          }}
        >
          Synthèse
        </h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          <SummaryCard
            label="Température"
            unit="°C"
            time={latestTemp.time}
            value={latestTemp.value}
            min={thresholds.temp.min}
            max={thresholds.temp.max}
            color={TEMP_COLOR}
          />
          <SummaryCard
            label="Flux"
            unit="L/min"
            time={latestFlow.time}
            value={latestFlow.value}
            min={thresholds.flow.min}
            max={thresholds.flow.max}
            color={FLOW_COLOR}
          />
        </div>
      </section>

      {/* ── Graphiques ── */}
      <section>
        <h2
          style={{
            fontSize: '0.9rem',
            fontWeight: 700,
            color: '#64748b',
            textTransform: 'uppercase',
            letterSpacing: 1,
            marginBottom: '0.9rem',
          }}
        >
          Graphiques
        </h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <SensorChart
            title="Température (°C)"
            unit="°C"
            data={tempChartData}
            min={thresholds.temp.min}
            max={thresholds.temp.max}
            color={TEMP_COLOR}
            observation={tempObs}
            yDomain={[18, 28]}
          />
          <SensorChart
            title="Flux (L/min)"
            unit="L/min"
            data={flowChartData}
            min={thresholds.flow.min}
            max={thresholds.flow.max}
            color={FLOW_COLOR}
            observation={flowObs}
            yDomain={[40, 100]}
          />
        </div>
      </section>

      {/* ── Footer ── */}
      <footer
        style={{
          marginTop: '2.5rem',
          textAlign: 'center',
          fontSize: '0.75rem',
          color: '#cbd5e1',
        }}
      >
        Données manquantes à 10:00 gérées par interpolation · Prédiction IA en pointillés
      </footer>
    </div>
  )
}

export default App
