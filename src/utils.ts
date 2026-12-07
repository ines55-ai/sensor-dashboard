import { DataPoint } from './data'

/** Returns the last real data point that has a non-null value for a given field. */
export function getLatestValue(
  series: DataPoint[],
  field: 'temp' | 'flow'
): { time: string; value: number } | null {
  const real = series.filter((p) => p.type === 'real' && p[field] !== null)
  if (real.length === 0) return null
  const last = real[real.length - 1]
  return { time: last.time, value: last[field] as number }
}

/** Returns "Normal" or "Seuil dépassé" based on thresholds. */
export function getStatus(
  value: number,
  min: number,
  max: number
): 'Normal' | 'Seuil dépassé' {
  return value >= min && value <= max ? 'Normal' : 'Seuil dépassé'
}

/**
 * Builds a chart-ready array where null values are left as undefined
 * (Recharts connectNulls handles the gap without dropping to 0).
 * We split data into two Line series:
 *  - "real":       only real-type points
 *  - "prediction": only prediction-type points
 * Shared x-axis times are kept as-is.
 */
export type ChartRow = {
  time: string
  real?: number
  prediction?: number
  // used to draw threshold reference lines
}

export function buildChartData(
  series: DataPoint[],
  field: 'temp' | 'flow'
): ChartRow[] {
  return series.map((p) => {
    const val = p[field] ?? undefined
    return {
      time: p.time,
      real: p.type === 'real' && val !== undefined ? (val as number) : undefined,
      prediction:
        p.type === 'prediction' && val !== undefined ? (val as number) : undefined,
    }
  })
}

/** Generates an automatic observation for the AI prediction point. */
export function generateObservation(
  field: 'temp' | 'flow',
  predValue: number | null | undefined,
  min: number,
  max: number
): string {
  if (predValue == null) return 'Aucune prédiction disponible.'
  const unit = field === 'temp' ? '°C' : 'L/min'
  const label = field === 'temp' ? 'température' : 'flux'
  if (predValue < min) {
    return `La prédiction IA à 12:00 (${predValue} ${unit}) anticipe une ${label} en dessous du seuil minimum (${min} ${unit}). Une intervention préventive est conseillée.`
  }
  if (predValue > max) {
    return `La prédiction IA à 12:00 (${predValue} ${unit}) anticipe une ${label} au-dessus du seuil maximum (${max} ${unit}). Surveillance renforcée recommandée.`
  }
  return `La prédiction IA à 12:00 (${predValue} ${unit}) anticipe une ${label} stable dans la plage normale (${min}–${max} ${unit}).`
}
